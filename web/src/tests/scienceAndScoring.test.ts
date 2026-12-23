import { describe, expect, it } from 'vitest';
import { CATALOG_METADATA, SCIENTIFIC_CATALOG } from '../data/ingredientsCatalog';
import { validateBarcode } from '../services/gtin';
import { buildOcrProduct, evaluateOcrConfidence } from '../services/ocr';
import {
  buildPersonalizedAlerts,
  calculateNutriScore2023,
  estimateNova,
  matchCatalogEntries,
  matchSingleIngredientToCatalog,
  tokenizeIngredients
} from '../services/scoring';
import { DEFAULT_PREFERENCES } from '../services/storage';

describe('Scientific Catalog Integrity (LUME Science)', () => {
  it('has versioned v2.1.0 metadata and unique ids/codes with verifiable HTTPS references', () => {
    expect(CATALOG_METADATA.version).toBe('2.1.0');
    expect(CATALOG_METADATA.entryCount).toBe(SCIENTIFIC_CATALOG.length);
    expect(SCIENTIFIC_CATALOG.length).toBe(95);

    const ids = new Set<string>();
    const codes = new Set<string>();

    for (const entry of SCIENTIFIC_CATALOG) {
      expect(ids.has(entry.id)).toBe(false);
      expect(codes.has(entry.code)).toBe(false);
      ids.add(entry.id);
      codes.add(entry.code);

      expect(entry.name.pt.trim().length).toBeGreaterThan(1);
      expect(entry.name.en.trim().length).toBeGreaterThan(1);
      expect(entry.origin.pt.trim().length).toBeGreaterThan(5);
      expect(entry.origin.en.trim().length).toBeGreaterThan(5);
      expect(entry.hazardVsExposureVsRisk.pt.trim().length).toBeGreaterThan(10);
      expect(entry.hazardVsExposureVsRisk.en.trim().length).toBeGreaterThan(10);
      expect(entry.lastReviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entry.references.length).toBeGreaterThan(0);

      for (const ref of entry.references) {
        expect(ref.url.startsWith('https://')).toBe(true);
        expect(ref.year).toBeGreaterThanOrEqual(1960);
        expect(ref.title.trim().length).toBeGreaterThan(5);
      }
    }
  });

  it('covers all 6 Southampton Six dyes and all 4 scientific classifications', () => {
    const southamptonCodes = ['E102', 'E104', 'E110', 'E122', 'E124', 'E129'];
    for (const code of southamptonCodes) {
      const entry = SCIENTIFIC_CATALOG.find((item) => item.code === code);
      expect(entry, `Missing Southampton Six dye ${code}`).toBeDefined();
      expect(entry?.isSouthamptonSix).toBe(true);
    }

    const classifications = new Set(SCIENTIFIC_CATALOG.map((e) => e.classification));
    expect(classifications.has('GENERALLY_BENEFICIAL')).toBe(true);
    expect(classifications.has('GENERALLY_NEUTRAL')).toBe(true);
    expect(classifications.has('CONTEXTUAL_CONCERN')).toBe(true);
    expect(classifications.has('INSUFFICIENT_EVIDENCE')).toBe(true);
  });

  it('matches common Portuguese supermarket label ingredients & additives accurately', () => {
    const ptLabel =
      'Farinha de trigo, água, azeite virgem extra (4%), dextrose, emulsionantes (E471, E472e), conservante (E282), levedantes (E450, E500), maltodextrina, antioxidante (E392)';
    const matched = matchCatalogEntries(ptLabel, ['en:e472e', 'en:e450'], SCIENTIFIC_CATALOG);
    const matchedCodes = new Set(matched.map((m) => m.code));

    expect(matchedCodes.has('ING-AZEITE')).toBe(true);
    expect(matchedCodes.has('ING-DEXTROSE')).toBe(true);
    expect(matchedCodes.has('ING-MALTODEXTRINA')).toBe(true);
    expect(matchedCodes.has('E471')).toBe(true);
    expect(matchedCodes.has('E472e')).toBe(true);
    expect(matchedCodes.has('E282')).toBe(true);
    expect(matchedCodes.has('E450')).toBe(true);
    expect(matchedCodes.has('E500')).toBe(true);
    expect(matchedCodes.has('E392')).toBe(true);
  });
});

describe('GTIN Barcode Validation', () => {
  it('validates real EAN-13 and EAN-8 barcodes and rejects invalid checksums', () => {
    expect(validateBarcode('5411188112709').valid).toBe(true);
    expect(validateBarcode('5449000054227').format).toBe('EAN-13');
    expect(validateBarcode('96385074').valid).toBe(true); // valid EAN-8
    expect(validateBarcode('96385074').format).toBe('EAN-8');

    const badChecksum = validateBarcode('5411188112700');
    expect(badChecksum.valid).toBe(false);
    expect(badChecksum.reason).toBe('invalid_checksum');

    const tooShort = validateBarcode('12345');
    expect(tooShort.valid).toBe(false);
    expect(tooShort.reason).toBe('too_short');
  });
});

describe('Nutri-Score 2023 & NOVA Scoring', () => {
  it('classifies plain water as A and penalizes sweetened beverages', () => {
    const water = calculateNutriScore2023(
      { energyKj: 0, energyKcal: 0, fatG: 0, saturatedFatG: 0, carbsG: 0, sugarsG: 0, fiberG: 0, proteinG: 0, saltG: 0, fruitsVegetablesLegumesPct: 0, hasSweeteners: false },
      true,
      true
    );
    expect(water.grade).toBe('A');

    const dietSoda = calculateNutriScore2023(
      { energyKj: 1, energyKcal: 0, fatG: 0, saturatedFatG: 0, carbsG: 0, sugarsG: 0, fiberG: 0, proteinG: 0, saltG: 0.01, fruitsVegetablesLegumesPct: 0, hasSweeteners: true },
      true,
      false
    );
    expect(dietSoda.negativePoints).toBe(4);
    expect(dietSoda.grade).toBe('C');
  });

  it('never invents Nutri-Score when required nutrients are missing', () => {
    const missing = calculateNutriScore2023(
      { energyKj: null, energyKcal: null, fatG: null, saturatedFatG: null, carbsG: null, sugarsG: null, fiberG: null, proteinG: null, saltG: null, fruitsVegetablesLegumesPct: null, hasSweeteners: false },
      false,
      false
    );
    expect(missing.grade).toBe('UNKNOWN');
    expect(missing.source).toBe('UNAVAILABLE');
  });

  it('excludes protein points when negative >= 11 for solid foods', () => {
    const spread = calculateNutriScore2023(
      { energyKj: 2252, energyKcal: 539, fatG: 30.9, saturatedFatG: 10.6, carbsG: 57.5, sugarsG: 56.3, fiberG: 3.4, proteinG: 6.3, saltG: 0.107, fruitsVegetablesLegumesPct: 0, hasSweeteners: false },
      false,
      false
    );
    expect(spread.grade).toBe('E');
    const proteinComp = spread.components.find((c) => c.key === 'protein');
    expect(proteinComp?.points).toBe(0);
  });

  it('estimates NOVA 1, 3, and 4 transparently with triggers', () => {
    expect(estimateNova('Flocos de aveia integrais', []).group).toBe(1);
    expect(estimateNova('Grão-de-bico, água, sal', []).group).toBe(3);

    const matched = matchCatalogEntries('Água, açúcar, lecitina de soja (E322), aroma artificial', [], SCIENTIFIC_CATALOG);
    const nova4 = estimateNova('Água, açúcar, lecitina de soja (E322), aroma artificial', matched);
    expect(nova4.group).toBe(4);
    expect(nova4.triggerIngredients.length).toBeGreaterThan(0);
  });

  it('tokenizes nested parenthetical ingredients and matches individual ingredients', () => {
    const tokens = tokenizeIngredients('Água, amêndoa (2,5%), emulsionante: lecitina (E322), sal');
    expect(tokens.length).toBe(4);
    const e322 = matchSingleIngredientToCatalog(tokens[2], SCIENTIFIC_CATALOG);
    expect(e322?.code).toBe('E322');
  });
});

describe('Personalized Alerts & Local OCR Evaluation', () => {
  it('triggers allergen, custom avoid, kids, and pregnancy alerts', () => {
    const ocrProduct = buildOcrProduct(
      'Leite em pó, açúcar, cafeína, corante tartrazina (E102), conservante E250',
      'pt',
      82
    );
    const alerts = buildPersonalizedAlerts(ocrProduct, {
      ...DEFAULT_PREFERENCES,
      allergies: ['milk'],
      customAvoidList: ['E250'],
      kidsMode: true,
      pregnancyMode: true
    });

    expect(alerts.some((a) => a.kind === 'ALLERGEN')).toBe(true);
    expect(alerts.some((a) => a.kind === 'CUSTOM_INGREDIENT')).toBe(true);
    expect(alerts.some((a) => a.kind === 'KIDS' && a.id === 'kids_E102')).toBe(true);
    expect(alerts.some((a) => a.kind === 'PREGNANCY' && a.id === 'preg_caffeine')).toBe(true);
  });

  it('flags low OCR confidence accurately', () => {
    expect(evaluateOcrConfidence('Água, sal', 88)).toBe(true); // too short
    expect(evaluateOcrConfidence('Água, açúcar, ácido cítrico (E330)', 45)).toBe(true); // low confidence
    expect(evaluateOcrConfidence('Água, açúcar, ácido cítrico (E330)', 84)).toBe(false);
  });
});

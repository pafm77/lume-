import { SCIENTIFIC_CATALOG } from './ingredientsCatalog';
import { calculateNutriScore2023, estimateNova, matchCatalogEntries, tokenizeIngredients } from '../services/scoring';
import type { AppLanguage, FoodProduct } from '../types/lume';

export interface VerifiedSampleBarcode {
  code: string;
  label: { pt: string; en: string };
  originNote: string;
}

// All barcodes below were verified against world.openfoodfacts.org on 2026-12-23
export const VERIFIED_OFF_SAMPLES: VerifiedSampleBarcode[] = [
  { code: '5411188112709', label: { pt: 'Alpro Amêndoa (PT)', en: 'Alpro Almond (PT)' }, originNote: 'PT/UE' },
  { code: '5449000054227', label: { pt: 'Coca-Cola Original (PT)', en: 'Coca-Cola Original (PT)' }, originNote: 'PT/UE' },
  { code: '3046920029759', label: { pt: 'Lindt Chocolate Negro', en: 'Lindt Dark Chocolate' }, originNote: 'PT/UE' },
  { code: '3033490004743', label: { pt: 'Danone Skyr', en: 'Danone Skyr' }, originNote: 'PT/UE' }
];

export interface IllustrativePackDefinition {
  id: string;
  image: string;
  name: { pt: string; en: string };
  brand: { pt: string; en: string };
  subtitle: { pt: string; en: string };
  quantity: string;
  ingredients: { pt: string; en: string };
  allergensTags: string[];
  isBeverage: boolean;
  nutriments: FoodProduct['nutriments'];
}

export const ILLUSTRATIVE_PACKS: IllustrativePackDefinition[] = [
  {
    id: 'sample-milk',
    image: '/assets/milk.webp',
    name: { pt: 'Bebida de Amêndoa (Exemplo)', en: 'Almond Drink (Example)' },
    brand: { pt: 'Embalagem ilustrativa fictícia', en: 'Fictional illustrative pack' },
    subtitle: { pt: 'Exemplo offline · E322 (lecitina), E415 (goma xantana)', en: 'Offline example · E322 (lecithin), E415 (xanthan gum)' },
    quantity: '1 L',
    ingredients: {
      pt: 'Água, amêndoa (2,5%), sal marinho, estabilizante: goma xantana (E415), emulsionante: lecitina de girassol (E322).',
      en: 'Water, almond (2.5%), sea salt, stabilizer: xanthan gum (E415), emulsifier: sunflower lecithin (E322).'
    },
    allergensTags: ['en:nuts'],
    isBeverage: true,
    nutriments: {
      energyKj: 54,
      energyKcal: 13,
      fatG: 1.1,
      saturatedFatG: 0.1,
      carbsG: 0.1,
      sugarsG: 0.1,
      fiberG: 0.3,
      proteinG: 0.4,
      saltG: 0.14,
      fruitsVegetablesLegumesPct: 2.5,
      hasSweeteners: false
    }
  },
  {
    id: 'sample-oats',
    image: '/assets/oats.webp',
    name: { pt: 'Flocos de Aveia Integrais (Exemplo)', en: 'Wholegrain Oat Flakes (Example)' },
    brand: { pt: 'Embalagem ilustrativa fictícia', en: 'Fictional illustrative pack' },
    subtitle: { pt: 'Exemplo offline · 100% integral, sem aditivos', en: 'Offline example · 100% wholegrain, no additives' },
    quantity: '500 g',
    ingredients: {
      pt: 'Flocos de aveia integrais (100%).',
      en: 'Wholegrain oat flakes (100%).'
    },
    allergensTags: ['en:gluten'],
    isBeverage: false,
    nutriments: {
      energyKj: 1550,
      energyKcal: 370,
      fatG: 7.0,
      saturatedFatG: 1.2,
      carbsG: 58.7,
      sugarsG: 1.1,
      fiberG: 10.1,
      proteinG: 13.5,
      saltG: 0.02,
      fruitsVegetablesLegumesPct: 0,
      hasSweeteners: false
    }
  },
  {
    id: 'sample-yogurt',
    image: '/assets/yogurt.webp',
    name: { pt: 'Iogurte de Mirtilo (Exemplo)', en: 'Blueberry Yogurt (Example)' },
    brand: { pt: 'Embalagem ilustrativa fictícia', en: 'Fictional illustrative pack' },
    subtitle: { pt: 'Exemplo offline · E440 (pectina), E330 (ácido cítrico)', en: 'Offline example · E440 (pectin), E330 (citric acid)' },
    quantity: '125 g',
    ingredients: {
      pt: 'Leite pasteurizado, mirtilo (10%), açúcar, espessante: pectina (E440), regulador de acidez: ácido cítrico (E330), fermentos lácteos.',
      en: 'Pasteurized milk, blueberry (10%), sugar, thickener: pectin (E440), acidity regulator: citric acid (E330), live yogurt cultures.'
    },
    allergensTags: ['en:milk'],
    isBeverage: false,
    nutriments: {
      energyKj: 385,
      energyKcal: 92,
      fatG: 2.8,
      saturatedFatG: 1.8,
      carbsG: 12.6,
      sugarsG: 11.4,
      fiberG: 0.5,
      proteinG: 3.8,
      saltG: 0.12,
      fruitsVegetablesLegumesPct: 10,
      hasSweeteners: false
    }
  }
];

export function buildIllustrativeProduct(pack: IllustrativePackDefinition, lang: AppLanguage): FoodProduct {
  const ingText = pack.ingredients[lang];
  const matched = matchCatalogEntries(ingText, [], SCIENTIFIC_CATALOG);
  return {
    barcode: pack.id,
    name: pack.name[lang],
    brand: pack.brand[lang],
    quantity: pack.quantity,
    imageUrl: pack.image,
    categories: lang === 'en' ? 'Illustrative offline example' : 'Exemplo ilustrativo offline',
    categoryTag: null,
    countriesTags: ['en:portugal'],
    ingredientsText: ingText,
    parsedIngredients: tokenizeIngredients(ingText),
    allergensTags: pack.allergensTags,
    tracesTags: [],
    additivesTags: matched.filter((m) => m.kind === 'additive').map((m) => `en:${m.code.toLowerCase()}`),
    isBeverage: pack.isBeverage,
    isWater: false,
    nutriments: pack.nutriments,
    nutriScore: calculateNutriScore2023(pack.nutriments, pack.isBeverage, false),
    nova: estimateNova(ingText, matched),
    matchedCatalog: matched,
    dataSource: 'Exemplo Ilustrativo',
    lastUpdatedAt: '2026-12-23',
    completeness: {
      hasIngredients: true,
      hasNutriments: true,
      hasAllergensInfo: true,
      hasPhoto: true,
      isIncomplete: false,
      missingFields: []
    },
    isIllustrative: true
  };
}

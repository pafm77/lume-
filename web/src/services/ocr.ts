import { SCIENTIFIC_CATALOG } from '../data/ingredientsCatalog';
import type { AppLanguage, FoodProduct } from '../types/lume';
import { estimateNova, matchCatalogEntries, tokenizeIngredients } from './scoring';

export interface LocalOcrResult {
  text: string;
  confidence: number;
  isLowConfidence: boolean;
}

export const LOW_CONFIDENCE_THRESHOLD = 65;

export function cleanExtractedOcrText(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/[|]/g, 'I')
    .replace(/\n+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function evaluateOcrConfidence(text: string, confidence: number): boolean {
  const clean = cleanExtractedOcrText(text);
  return confidence < LOW_CONFIDENCE_THRESHOLD || clean.length < 15;
}

/**
 * Runs 100% local on-device OCR via Tesseract.js (lazy-loaded on demand).
 * Images are processed in a local browser Web Worker / WASM and NEVER uploaded externally.
 */
export async function runLocalOcr(
  file: File | Blob,
  lang: AppLanguage,
  onProgress?: (pct: number) => void
): Promise<LocalOcrResult> {
  const { createWorker } = await import('tesseract.js');
  const tessLang = lang === 'en' ? 'eng' : 'por';
  const worker = await createWorker(tessLang, 1, {
    logger: (m) => {
      if (m.status === 'recognizing text' && typeof m.progress === 'number') {
        onProgress?.(Math.round(m.progress * 100));
      }
    }
  });

  try {
    const result = await worker.recognize(file);
    const text = cleanExtractedOcrText(result.data.text ?? '');
    const confidence = Math.round(result.data.confidence ?? 0);
    return {
      text,
      confidence,
      isLowConfidence: evaluateOcrConfidence(text, confidence)
    };
  } finally {
    await worker.terminate();
  }
}

export function buildOcrProduct(
  rawText: string,
  lang: AppLanguage,
  confidence: number | null
): FoodProduct {
  const cleaned = cleanExtractedOcrText(rawText);
  const matchedCatalog = matchCatalogEntries(cleaned, [], SCIENTIFIC_CATALOG);
  const nova = estimateNova(cleaned, matchedCatalog);

  return {
    barcode: `ocr-${Date.now()}`,
    name: lang === 'en' ? 'Scanned label (local OCR)' : 'Rótulo lido (OCR local)',
    brand: lang === 'en' ? 'Processed on this device' : 'Processado neste dispositivo',
    quantity: null,
    imageUrl: null,
    categories: lang === 'en' ? 'Ingredients-only OCR' : 'Leitura de ingredientes por OCR',
    categoryTag: null,
    countriesTags: [],
    ingredientsText: cleaned,
    parsedIngredients: tokenizeIngredients(cleaned),
    allergensTags: [],
    tracesTags: [],
    additivesTags: matchedCatalog
      .filter((c) => c.kind === 'additive')
      .map((c) => `en:${c.code.toLowerCase()}`),
    isBeverage: false,
    isWater: false,
    nutriments: {
      energyKj: null,
      energyKcal: null,
      fatG: null,
      saturatedFatG: null,
      carbsG: null,
      sugarsG: null,
      fiberG: null,
      proteinG: null,
      saltG: null,
      fruitsVegetablesLegumesPct: null,
      hasSweeteners: matchedCatalog.some((c) => c.isSweetener)
    },
    nutriScore: {
      grade: 'UNKNOWN',
      source: 'UNAVAILABLE',
      totalPoints: null,
      negativePoints: 0,
      positivePoints: 0,
      isBeverage: false,
      isWater: false,
      components: [],
      note: {
        pt: 'Análise apenas da lista de ingredientes (sem tabela nutricional).',
        en: 'Ingredients-only analysis (no nutrition table provided).'
      }
    },
    nova,
    matchedCatalog,
    dataSource: 'OCR Local',
    lastUpdatedAt: new Date().toISOString().slice(0, 10),
    completeness: {
      hasIngredients: cleaned.length > 0,
      hasNutriments: false,
      hasAllergensInfo: cleaned.length > 0,
      hasPhoto: false,
      isIncomplete: true,
      missingFields: ['nutriments', 'quantity']
    },
    isFromOcr: true,
    ocrConfidence: confidence
  };
}

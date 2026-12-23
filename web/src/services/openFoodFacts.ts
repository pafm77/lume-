import { SCIENTIFIC_CATALOG } from '../data/ingredientsCatalog';
import type {
  AppLanguage,
  DataCompleteness,
  FoodProduct,
  MarketCountry,
  NovaResult,
  NutriScoreGrade,
  NutrimentsPer100g,
  SearchPageResult
} from '../types/lume';
import { cleanBarcode, validateBarcode } from './gtin';
import {
  calculateNutriScore2023,
  estimateNova,
  matchCatalogEntries,
  tokenizeIngredients
} from './scoring';
import {
  getCachedProduct,
  getCachedSearch,
  setCachedProduct,
  setCachedSearch
} from './storage';

const OFF_BASE = 'https://world.openfoodfacts.org';
const OFF_USER_AGENT = 'LumePWA/1.0 (https://github.com/pafm77/lume-; machadopafm@gmail.com)';
const PRODUCT_FIELDS = [
  'code',
  'product_name',
  'product_name_pt',
  'product_name_en',
  'brands',
  'quantity',
  'image_front_url',
  'image_front_small_url',
  'image_front_thumb_url',
  'image_small_url',
  'categories',
  'categories_tags',
  'countries_tags',
  'ingredients_text',
  'ingredients_text_pt',
  'ingredients_text_en',
  'allergens_tags',
  'traces_tags',
  'additives_tags',
  'nutriscore_grade',
  'nova_group',
  'nutriments',
  'last_modified_t'
].join(',');

interface OffNutrimentsRaw {
  'energy-kj_100g'?: number;
  'energy-kcal_100g'?: number;
  fat_100g?: number;
  'saturated-fat_100g'?: number;
  carbohydrates_100g?: number;
  sugars_100g?: number;
  fiber_100g?: number;
  proteins_100g?: number;
  salt_100g?: number;
  'fruits-vegetables-nuts-estimate-from-ingredients_100g'?: number;
  'fruits-vegetables-legumes-estimate-from-ingredients_100g'?: number;
}

export interface OffProductRaw {
  code?: string;
  product_name?: string;
  product_name_pt?: string;
  product_name_en?: string;
  brands?: string;
  quantity?: string;
  image_front_url?: string;
  image_front_small_url?: string;
  image_front_thumb_url?: string;
  image_small_url?: string;
  categories?: string;
  categories_tags?: string[];
  countries_tags?: string[];
  ingredients_text?: string;
  ingredients_text_pt?: string;
  ingredients_text_en?: string;
  allergens_tags?: string[];
  traces_tags?: string[];
  additives_tags?: string[];
  nutriscore_grade?: string;
  nova_group?: number;
  nutriments?: OffNutrimentsRaw;
  last_modified_t?: number;
}

export type BarcodeLookupResult =
  | { status: 'found'; product: FoodProduct; fromCache: boolean }
  | { status: 'not_found'; barcode: string }
  | { status: 'invalid'; barcode: string; reason: string }
  | { status: 'rate_limited' }
  | { status: 'error'; message: string };

function numOrNull(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

function parseGrade(raw: string | undefined): NutriScoreGrade {
  const g = raw?.trim().toUpperCase();
  if (g === 'A' || g === 'B' || g === 'C' || g === 'D' || g === 'E') return g;
  return 'UNKNOWN';
}

function cleanOffMarkup(text: string): string {
  return text.replace(/_([^_]+)_/g, '$1').replace(/\s{2,}/g, ' ').trim();
}

export function normalizeOffProduct(raw: OffProductRaw, lang: AppLanguage): FoodProduct {
  const barcode = cleanBarcode(raw.code ?? '');
  const name =
    lang === 'en'
      ? raw.product_name_en?.trim() || raw.product_name?.trim() || raw.product_name_pt?.trim() || barcode
      : raw.product_name_pt?.trim() || raw.product_name?.trim() || raw.product_name_en?.trim() || barcode;

  const rawIngredients =
    lang === 'en'
      ? raw.ingredients_text_en?.trim() || raw.ingredients_text?.trim() || raw.ingredients_text_pt?.trim() || ''
      : raw.ingredients_text_pt?.trim() || raw.ingredients_text?.trim() || raw.ingredients_text_en?.trim() || '';
  const ingredientsText = cleanOffMarkup(rawIngredients);

  const categoriesTags = raw.categories_tags ?? [];
  const isWater = categoriesTags.some(
    (t) => t.toLowerCase().includes('waters') && !t.toLowerCase().includes('sweetened')
  );
  const isBeverage =
    isWater ||
    categoriesTags.some((t) =>
      /(beverages|drinks|sodas|juices|milks|plant-based-beverages)/i.test(t)
    );

  const additivesTags = raw.additives_tags ?? [];
  const matchedCatalog = matchCatalogEntries(ingredientsText, additivesTags, SCIENTIFIC_CATALOG);
  const hasSweeteners =
    matchedCatalog.some((e) => e.isSweetener) ||
    /(edulcorante|sweetener)/i.test(ingredientsText);

  const n = raw.nutriments;
  const nutriments: NutrimentsPer100g = {
    energyKj: numOrNull(n?.['energy-kj_100g']),
    energyKcal: numOrNull(n?.['energy-kcal_100g']),
    fatG: numOrNull(n?.fat_100g),
    saturatedFatG: numOrNull(n?.['saturated-fat_100g']),
    carbsG: numOrNull(n?.carbohydrates_100g),
    sugarsG: numOrNull(n?.sugars_100g),
    fiberG: numOrNull(n?.fiber_100g),
    proteinG: numOrNull(n?.proteins_100g),
    saltG: numOrNull(n?.salt_100g),
    fruitsVegetablesLegumesPct: numOrNull(
      n?.['fruits-vegetables-legumes-estimate-from-ingredients_100g'] ??
        n?.['fruits-vegetables-nuts-estimate-from-ingredients_100g']
    ),
    hasSweeteners
  };

  const calculatedNutri = calculateNutriScore2023(nutriments, isBeverage, isWater);
  const offGrade = parseGrade(raw.nutriscore_grade);
  const nutriScore =
    offGrade !== 'UNKNOWN'
      ? {
          ...calculatedNutri,
          grade: offGrade,
          source: 'OPEN_FOOD_FACTS' as const,
          note: {
            pt: 'Nota obtida do Open Food Facts. Decomposição calculada localmente pelo algoritmo 2023 quando os nutrientes existem.',
            en: 'Grade supplied by Open Food Facts. Breakdown calculated locally using the 2023 algorithm when nutrients are available.'
          }
        }
      : calculatedNutri;

  const nova: NovaResult =
    raw.nova_group && [1, 2, 3, 4].includes(raw.nova_group)
      ? {
          group: raw.nova_group as 1 | 2 | 3 | 4,
          source: 'OPEN_FOOD_FACTS',
          triggerIngredients: matchedCatalog
            .filter((e) => e.isUltraProcessingMarker)
            .map((e) => `${e.code} (${e.name.pt})`),
          note: {
            pt: 'Grupo NOVA fornecido pelo Open Food Facts.',
            en: 'NOVA group supplied by Open Food Facts.'
          }
        }
      : estimateNova(ingredientsText, matchedCatalog);

  const hasIngredients = ingredientsText.length > 0;
  const hasNutriments =
    (nutriments.energyKj !== null || nutriments.energyKcal !== null) &&
    nutriments.sugarsG !== null &&
    nutriments.saltG !== null;
  const hasAllergensInfo =
    (raw.allergens_tags && raw.allergens_tags.length > 0) ||
    (raw.traces_tags && raw.traces_tags.length > 0) ||
    hasIngredients;
  const missingFields: DataCompleteness['missingFields'] = [];
  if (!hasIngredients) missingFields.push('ingredients');
  if (!hasNutriments) missingFields.push('nutriments');
  if (!hasAllergensInfo) missingFields.push('allergens');
  if (!raw.quantity?.trim()) missingFields.push('quantity');

  const safeImage = (url: string | undefined): string | null =>
    url && url.startsWith('https://') ? url : null;

  const resolvedImage =
    safeImage(raw.image_front_url) ??
    safeImage(raw.image_front_small_url) ??
    safeImage(raw.image_front_thumb_url) ??
    safeImage(raw.image_small_url);

  const lastUpdatedAt =
    typeof raw.last_modified_t === 'number' && raw.last_modified_t > 0
      ? new Date(raw.last_modified_t * 1000).toISOString().slice(0, 10)
      : null;

  return {
    barcode,
    name,
    brand: raw.brands?.trim() || '—',
    quantity: raw.quantity?.trim() || null,
    imageUrl: resolvedImage,
    categories: raw.categories?.trim() || null,
    categoryTag: categoriesTags.find((t) => t.startsWith('en:')) ?? categoriesTags[0] ?? null,
    countriesTags: raw.countries_tags ?? [],
    ingredientsText,
    parsedIngredients: tokenizeIngredients(ingredientsText),
    allergensTags: raw.allergens_tags ?? [],
    tracesTags: raw.traces_tags ?? [],
    additivesTags,
    isBeverage,
    isWater,
    nutriments,
    nutriScore,
    nova,
    matchedCatalog,
    dataSource: 'Open Food Facts',
    lastUpdatedAt,
    completeness: {
      hasIngredients,
      hasNutriments,
      hasAllergensInfo,
      hasPhoto: Boolean(resolvedImage),
      isIncomplete: missingFields.length > 0,
      missingFields
    }
  };
}

// In-flight deduplication map prevents repeated parallel requests for the same barcode
const inflightBarcodeRequests = new Map<string, Promise<BarcodeLookupResult>>();

export async function lookupProductByBarcode(
  rawBarcode: string,
  lang: AppLanguage
): Promise<BarcodeLookupResult> {
  const validation = validateBarcode(rawBarcode);
  if (!validation.valid) {
    return {
      status: 'invalid',
      barcode: validation.cleaned,
      reason: validation.reason ?? 'invalid_length'
    };
  }

  const barcode = validation.cleaned;
  const cached = await getCachedProduct(barcode, false);
  if (cached) {
    return { status: 'found', product: cached, fromCache: true };
  }

  const existingInflight = inflightBarcodeRequests.get(barcode);
  if (existingInflight) return existingInflight;

  const promise = (async (): Promise<BarcodeLookupResult> => {
    try {
      const url = `${OFF_BASE}/api/v2/product/${encodeURIComponent(barcode)}.json?fields=${encodeURIComponent(PRODUCT_FIELDS)}`;
      const res = await fetch(url, {
        headers: {
          Accept: 'application/json',
          'X-User-Agent': OFF_USER_AGENT
        }
      });

      if (res.status === 429) {
        return { status: 'rate_limited' };
      }
      if (res.status === 404) {
        return { status: 'not_found', barcode };
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = (await res.json()) as { status?: number; product?: OffProductRaw };
      if (data.status === 1 && data.product) {
        const product = normalizeOffProduct({ ...data.product, code: data.product.code ?? barcode }, lang);
        await setCachedProduct(product);
        return { status: 'found', product, fromCache: false };
      }

      return { status: 'not_found', barcode };
    } catch (err) {
      // Offline / network fallback to stale IndexedDB cache if available
      const stale = await getCachedProduct(barcode, true);
      if (stale) {
        return { status: 'found', product: stale, fromCache: true };
      }
      return {
        status: 'error',
        message: err instanceof Error ? err.message : 'Network error'
      };
    } finally {
      inflightBarcodeRequests.delete(barcode);
    }
  })();

  inflightBarcodeRequests.set(barcode, promise);
  return promise;
}

export interface ProductSearchOptions {
  query: string;
  country: MarketCountry;
  category?: string;
  page?: number;
  pageSize?: number;
  lang: AppLanguage;
}

export async function searchProducts(options: ProductSearchOptions): Promise<SearchPageResult> {
  const query = options.query.trim();
  const page = options.page ?? 1;
  const pageSize = options.pageSize ?? 12;
  const country = options.country;
  const category = options.category?.trim() || '';

  const cacheKey = `${country}|${category}|${query.toLowerCase()}|p${page}|s${pageSize}|${options.lang}`;
  const cached = await getCachedSearch(cacheKey);
  if (cached) return cached;

  // Direct barcode search shortcut inside Product Search
  if (/^\d{8,14}$/.test(query)) {
    const direct = await lookupProductByBarcode(query, options.lang);
    if (direct.status === 'found') {
      const result: SearchPageResult = {
        items: [direct.product],
        totalCount: 1,
        page: 1,
        pageSize,
        hasMore: false,
        fromCache: direct.fromCache
      };
      return result;
    }
    if (direct.status === 'not_found') {
      return { items: [], totalCount: 0, page: 1, pageSize, hasMore: false, fromCache: false };
    }
  }

  const params = new URLSearchParams({
    action: 'process',
    json: '1',
    search_simple: '1',
    page: String(page),
    page_size: String(pageSize),
    fields: PRODUCT_FIELDS
  });

  if (query) {
    params.set('search_terms', query);
  }
  if (country !== 'europe') {
    params.set('tagtype_0', 'countries');
    params.set('tag_contains_0', 'contains');
    params.set('tag_0', country);
  }
  if (category) {
    const idx = country !== 'europe' ? '1' : '0';
    params.set(`tagtype_${idx}`, 'categories');
    params.set(`tag_contains_${idx}`, 'contains');
    params.set(`tag_${idx}`, category);
  }

  // Use v2 search endpoint when browsing category/country without free-text (faster & more reliable),
  // and cgi/search.pl when searching free-text terms (name / brand).
  let url: string;
  if (!query) {
    const v2 = new URLSearchParams({
      sort_by: 'unique_scans_n',
      page: String(page),
      page_size: String(pageSize),
      fields: PRODUCT_FIELDS
    });
    if (country !== 'europe') v2.set('countries_tags_en', country);
    if (category) v2.set('categories_tags_en', category);
    url = `${OFF_BASE}/api/v2/search?${v2.toString()}`;
  } else {
    url = `${OFF_BASE}/cgi/search.pl?${params.toString()}`;
  }

  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'X-User-Agent': OFF_USER_AGENT
    }
  });

  if (res.status === 429) {
    throw new Error('RATE_LIMITED');
  }
  if (!res.ok) {
    throw new Error(`HTTP_${res.status}`);
  }

  const data = (await res.json()) as { count?: number; products?: OffProductRaw[] };
  const rawProducts = data.products ?? [];
  const items = rawProducts
    .filter((p) => Boolean(p.code && (p.product_name || p.product_name_pt || p.product_name_en)))
    .map((p) => normalizeOffProduct(p, options.lang));

  const totalCount = typeof data.count === 'number' ? data.count : items.length;
  const result: SearchPageResult = {
    items,
    totalCount,
    page,
    pageSize,
    hasMore: page * pageSize < totalCount && items.length > 0,
    fromCache: false
  };

  await setCachedSearch(cacheKey, result);
  return result;
}

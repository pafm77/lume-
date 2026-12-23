import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type {
  FoodProduct,
  HistoryRecord,
  IngredientHistoryRecord,
  SearchPageResult,
  UserPreferences
} from '../types/lume';

interface CachedProduct {
  barcode: string;
  product: FoodProduct;
  cachedAt: number;
}

interface CachedSearch {
  cacheKey: string;
  result: SearchPageResult;
  cachedAt: number;
}

interface LumeDbSchema extends DBSchema {
  history: {
    key: string;
    value: HistoryRecord;
    indexes: { 'by-date': number };
  };
  ingredientHistory: {
    key: string;
    value: IngredientHistoryRecord;
    indexes: { 'by-date': number };
  };
  favorites: {
    key: string;
    value: { barcode: string; product: FoodProduct; savedAt: number };
    indexes: { 'by-date': number };
  };
  productCache: {
    key: string;
    value: CachedProduct;
  };
  searchCache: {
    key: string;
    value: CachedSearch;
  };
  preferences: {
    key: string;
    value: UserPreferences;
  };
}

const DB_NAME = 'lume-local-db';
const DB_VERSION = 1;
const PRODUCT_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24h
const SEARCH_CACHE_TTL_MS = 30 * 60 * 1000; // 30min

export const DEFAULT_PREFERENCES: UserPreferences = {
  language: 'pt',
  theme: 'system',
  fontScale: 1,
  marketCountry: 'portugal',
  allergies: [],
  intolerances: [],
  diets: [],
  customAvoidList: [],
  kidsMode: false,
  pregnancyMode: false
};

let dbPromise: Promise<IDBPDatabase<LumeDbSchema>> | null = null;

function getDb(): Promise<IDBPDatabase<LumeDbSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<LumeDbSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('history')) {
          const store = db.createObjectStore('history', { keyPath: 'barcode' });
          store.createIndex('by-date', 'consultedAt');
        }
        if (!db.objectStoreNames.contains('ingredientHistory')) {
          const store = db.createObjectStore('ingredientHistory', { keyPath: 'id' });
          store.createIndex('by-date', 'consultedAt');
        }
        if (!db.objectStoreNames.contains('favorites')) {
          const store = db.createObjectStore('favorites', { keyPath: 'barcode' });
          store.createIndex('by-date', 'savedAt');
        }
        if (!db.objectStoreNames.contains('productCache')) {
          db.createObjectStore('productCache', { keyPath: 'barcode' });
        }
        if (!db.objectStoreNames.contains('searchCache')) {
          db.createObjectStore('searchCache', { keyPath: 'cacheKey' });
        }
        if (!db.objectStoreNames.contains('preferences')) {
          db.createObjectStore('preferences');
        }
      }
    });
  }
  return dbPromise;
}

export function resetDbConnectionForTests(): void {
  dbPromise = null;
}

export async function loadPreferences(): Promise<UserPreferences> {
  try {
    const db = await getDb();
    const stored = await db.get('preferences', 'user');
    return stored ? { ...DEFAULT_PREFERENCES, ...stored } : { ...DEFAULT_PREFERENCES };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

export async function savePreferences(prefs: UserPreferences): Promise<void> {
  const db = await getDb();
  await db.put('preferences', prefs, 'user');
}

export async function getProductHistory(): Promise<HistoryRecord[]> {
  const db = await getDb();
  const all = await db.getAllFromIndex('history', 'by-date');
  return all.reverse();
}

export async function recordProductHistory(
  product: FoodProduct,
  sourceType: HistoryRecord['sourceType']
): Promise<void> {
  const db = await getDb();
  await db.put('history', {
    barcode: product.barcode,
    product,
    consultedAt: Date.now(),
    sourceType
  });
}

export async function deleteProductHistoryItem(barcode: string): Promise<void> {
  const db = await getDb();
  await db.delete('history', barcode);
}

export async function clearProductHistory(): Promise<void> {
  const db = await getDb();
  await db.clear('history');
}

export async function getIngredientHistory(): Promise<IngredientHistoryRecord[]> {
  const db = await getDb();
  const all = await db.getAllFromIndex('ingredientHistory', 'by-date');
  return all.reverse();
}

export async function recordIngredientHistory(record: IngredientHistoryRecord): Promise<void> {
  const db = await getDb();
  await db.put('ingredientHistory', record);
}

export async function deleteIngredientHistoryItem(id: string): Promise<void> {
  const db = await getDb();
  await db.delete('ingredientHistory', id);
}

export async function clearIngredientHistory(): Promise<void> {
  const db = await getDb();
  await db.clear('ingredientHistory');
}

export async function getFavorites(): Promise<FoodProduct[]> {
  const db = await getDb();
  const all = await db.getAllFromIndex('favorites', 'by-date');
  return all.reverse().map((item) => item.product);
}

export async function isFavorite(barcode: string): Promise<boolean> {
  const db = await getDb();
  const item = await db.get('favorites', barcode);
  return Boolean(item);
}

export async function toggleFavoriteProduct(product: FoodProduct): Promise<boolean> {
  const db = await getDb();
  const existing = await db.get('favorites', product.barcode);
  if (existing) {
    await db.delete('favorites', product.barcode);
    return false;
  }
  await db.put('favorites', { barcode: product.barcode, product, savedAt: Date.now() });
  return true;
}

export async function getCachedProduct(barcode: string, allowStale = false): Promise<FoodProduct | null> {
  try {
    const db = await getDb();
    const item = await db.get('productCache', barcode);
    if (!item) return null;
    if (!allowStale && Date.now() - item.cachedAt > PRODUCT_CACHE_TTL_MS) return null;
    return item.product;
  } catch {
    return null;
  }
}

export async function setCachedProduct(product: FoodProduct): Promise<void> {
  try {
    const db = await getDb();
    await db.put('productCache', {
      barcode: product.barcode,
      product,
      cachedAt: Date.now()
    });
  } catch {
    // Non-fatal cache write failure
  }
}

export async function getCachedSearch(cacheKey: string): Promise<SearchPageResult | null> {
  try {
    const db = await getDb();
    const item = await db.get('searchCache', cacheKey);
    if (!item) return null;
    if (Date.now() - item.cachedAt > SEARCH_CACHE_TTL_MS) return null;
    return { ...item.result, fromCache: true };
  } catch {
    return null;
  }
}

export async function setCachedSearch(cacheKey: string, result: SearchPageResult): Promise<void> {
  try {
    const db = await getDb();
    await db.put('searchCache', {
      cacheKey,
      result,
      cachedAt: Date.now()
    });
  } catch {
    // Non-fatal cache write failure
  }
}

export async function clearAllCaches(): Promise<void> {
  const db = await getDb();
  await Promise.all([db.clear('productCache'), db.clear('searchCache')]);
}

export async function clearAllLocalData(): Promise<void> {
  const db = await getDb();
  await Promise.all([
    db.clear('history'),
    db.clear('ingredientHistory'),
    db.clear('favorites'),
    db.clear('productCache'),
    db.clear('searchCache'),
    db.clear('preferences')
  ]);
}

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { lookupProductByBarcode, normalizeOffProduct, searchProducts } from '../services/openFoodFacts';
import {
  clearAllLocalData,
  deleteProductHistoryItem,
  getFavorites,
  getProductHistory,
  recordProductHistory,
  toggleFavoriteProduct
} from '../services/storage';

describe('Open Food Facts Integration & Caching', () => {
  beforeEach(async () => {
    await clearAllLocalData();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('searches Portuguese and European products, supports pagination, and caches results', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        count: 25,
        products: [
          {
            code: '5411188112709',
            product_name_pt: 'Bebida de Amêndoa Sem Açúcares',
            brands: 'Alpro',
            quantity: '1 L',
            ingredients_text_pt: 'Água, amêndoa (2,3%), lecitina (E322)',
            nutriscore_grade: 'b',
            nova_group: 4,
            last_modified_t: 1734900000
          }
        ]
      })
    });
    vi.stubGlobal('fetch', fetchMock);

    const ptRes = await searchProducts({ query: 'amêndoa', country: 'portugal', page: 1, pageSize: 12, lang: 'pt' });
    expect(ptRes.items.length).toBe(1);
    expect(ptRes.hasMore).toBe(true);
    expect(ptRes.fromCache).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain('tag_0=portugal');

    // Second identical search serves from IndexedDB cache without hitting network
    const ptCached = await searchProducts({ query: 'amêndoa', country: 'portugal', page: 1, pageSize: 12, lang: 'pt' });
    expect(ptCached.fromCache).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // European search omits country tag filter
    await searchProducts({ query: 'oats', country: 'europe', page: 1, pageSize: 12, lang: 'en' });
    expect(String(fetchMock.mock.calls[1][0])).not.toContain('tag_0=portugal');
  });

  it('handles missing products (404), rate limits (429), and incomplete records honestly', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValueOnce({ ok: false, status: 404, json: async () => ({ status: 0 }) })
    );
    const notFound = await lookupProductByBarcode('5411188112709', 'pt');
    expect(notFound.status).toBe('not_found');

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValueOnce({ ok: false, status: 429, json: async () => ({}) })
    );
    const limited = await lookupProductByBarcode('5449000054227', 'pt');
    expect(limited.status).toBe('rate_limited');

    const incomplete = normalizeOffProduct({ code: '5449000054227', product_name_pt: 'Produto sem rótulo' }, 'pt');
    expect(incomplete.completeness.isIncomplete).toBe(true);
    expect(incomplete.completeness.missingFields).toContain('ingredients');
    expect(incomplete.completeness.missingFields).toContain('nutriments');
    expect(incomplete.nutriScore.grade).toBe('UNKNOWN');
  });

  it('persists local history with individual delete and local favorites in IndexedDB', async () => {
    const p1 = normalizeOffProduct({ code: '5411188112709', product_name_pt: 'Alpro Amêndoa', brands: 'Alpro' }, 'pt');
    const p2 = normalizeOffProduct({ code: '5449000054227', product_name_pt: 'Coca-Cola', brands: 'Coca-Cola' }, 'pt');

    await recordProductHistory(p1, 'scan');
    await recordProductHistory(p2, 'search');
    expect((await getProductHistory()).length).toBe(2);

    await deleteProductHistoryItem('5411188112709');
    const afterDelete = await getProductHistory();
    expect(afterDelete.length).toBe(1);
    expect(afterDelete[0].barcode).toBe('5449000054227');

    const added = await toggleFavoriteProduct(p2);
    expect(added).toBe(true);
    expect((await getFavorites()).length).toBe(1);

    const removed = await toggleFavoriteProduct(p2);
    expect(removed).toBe(false);
    expect((await getFavorites()).length).toBe(0);
  });
});

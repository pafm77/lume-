import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ChevronRight,
  Globe,
  Loader2,
  Search,
  X
} from 'lucide-react';
import { SCIENTIFIC_CATALOG } from '../data/ingredientsCatalog';
import { STRINGS } from '../i18n/translations';
import { searchProducts } from '../services/openFoodFacts';
import { normalizeText } from '../services/scoring';
import type {
  AppLanguage,
  CatalogEntry,
  FoodProduct,
  IngredientClassification,
  MarketCountry
} from '../types/lume';
import { ClassificationBadge, ProductCardRow } from '../components/ScoreVisuals';

interface SearchPageProps {
  lang: AppLanguage;
  defaultCountry: MarketCountry;
  favorites: FoodProduct[];
  kidsMode: boolean;
  onOpenProduct: (product: FoodProduct) => void;
  onOpenCatalogEntry: (entry: CatalogEntry, query: string) => void;
  onGoToOcr: () => void;
}

const COUNTRY_OPTIONS: Array<{ value: MarketCountry; pt: string; en: string }> = [
  { value: 'portugal', pt: 'Portugal (Prioritário)', en: 'Portugal (Priority)' },
  { value: 'europe', pt: 'União Europeia (Geral)', en: 'European Union (All)' },
  { value: 'spain', pt: 'Espanha', en: 'Spain' },
  { value: 'france', pt: 'França', en: 'France' },
  { value: 'germany', pt: 'Alemanha', en: 'Germany' },
  { value: 'italy', pt: 'Itália', en: 'Italy' }
];

const CATEGORY_OPTIONS = [
  { value: '', pt: 'Todas as categorias', en: 'All categories' },
  { value: 'dairies', pt: 'Laticínios', en: 'Dairies' },
  { value: 'beverages', pt: 'Bebidas', en: 'Beverages' },
  { value: 'breakfasts', pt: 'Cereais e pequeno-almoço', en: 'Breakfasts & cereals' },
  { value: 'biscuits-and-cakes', pt: 'Bolachas e bolos', en: 'Biscuits & cakes' },
  { value: 'plant-based-foods', pt: 'Origem vegetal', en: 'Plant-based' },
  { value: 'snacks', pt: 'Snacks', en: 'Snacks' }
];

export function SearchPage({
  lang,
  defaultCountry,
  favorites,
  kidsMode,
  onOpenProduct,
  onOpenCatalogEntry,
  onGoToOcr
}: SearchPageProps) {
  const t = STRINGS[lang];
  // Mandatory requirement 6.3: Products tab is ALWAYS default!
  const [subTab, setSubTab] = useState<'products' | 'ingredients'>('products');

  // Product search state — NEVER auto-focus the input on mount (requirement 6.3)!
  const [productQuery, setProductQuery] = useState('');
  const [country, setCountry] = useState<MarketCountry>(defaultCountry);
  const [category, setCategory] = useState('');
  const [items, setItems] = useState<FoodProduct[]>([]);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [fromCache, setFromCache] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Complementary ingredient search state
  const [ingQuery, setIngQuery] = useState('');
  const [classFilter, setClassFilter] = useState<'ALL' | IngredientClassification>('ALL');

  const requestSeqRef = useRef(0);
  const favSet = useMemo(() => new Set(favorites.map((f) => f.barcode)), [favorites]);

  const executeProductSearch = async (
    q: string,
    selectedCountry: MarketCountry,
    selectedCategory: string,
    targetPage: number,
    append: boolean
  ) => {
    const seq = ++requestSeqRef.current;
    setLoading(true);
    setError(null);
    setHasSearched(true);
    try {
      const res = await searchProducts({
        query: q,
        country: selectedCountry,
        category: selectedCategory,
        page: targetPage,
        pageSize: 12,
        lang
      });
      if (seq !== requestSeqRef.current) return;
      setItems((prev) => (append ? [...prev, ...res.items] : res.items));
      setTotalCount(res.totalCount);
      setPage(res.page);
      setHasMore(res.hasMore);
      setFromCache(res.fromCache);
    } catch (err) {
      if (seq !== requestSeqRef.current) return;
      const msg = err instanceof Error ? err.message : '';
      setError(msg === 'RATE_LIMITED' ? t.rateLimited : t.networkError);
    } finally {
      if (seq === requestSeqRef.current) {
        setLoading(false);
      }
    }
  };

  // Debounced product search (350ms) when user types >= 2 chars or picks a category
  useEffect(() => {
    if (subTab !== 'products') return;
    const trimmed = productQuery.trim();
    if (trimmed.length === 0 && !category) {
      return;
    }
    if (trimmed.length > 0 && trimmed.length < 2 && !/^\d+$/.test(trimmed)) {
      return;
    }
    const timer = window.setTimeout(() => {
      void executeProductSearch(trimmed, country, category, 1, false);
    }, 350);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productQuery, country, category, subTab, lang]);

  const filteredCatalog = useMemo(() => {
    const q = normalizeText(ingQuery.trim());
    return SCIENTIFIC_CATALOG.filter((entry) => {
      if (classFilter !== 'ALL' && entry.classification !== classFilter) return false;
      if (!q) return true;
      return (
        normalizeText(entry.code).includes(q) ||
        normalizeText(entry.name.pt).includes(q) ||
        normalizeText(entry.name.en).includes(q) ||
        normalizeText(entry.technologicalFunction.pt).includes(q) ||
        normalizeText(entry.technologicalFunction.en).includes(q) ||
        entry.synonyms.some((syn) => normalizeText(syn).includes(q))
      );
    });
  }, [ingQuery, classFilter]);

  return (
    <div className="stack">
      <div className="row-between">
        <h1>{t.searchTitle}</h1>
        <div className="tabs" role="tablist" aria-label={t.searchTitle}>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'products'}
            className={`tab-btn ${subTab === 'products' ? 'active' : ''}`}
            onClick={() => setSubTab('products')}
            data-testid="search-tab-products"
          >
            {t.searchTabProducts}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'ingredients'}
            className={`tab-btn ${subTab === 'ingredients' ? 'active' : ''}`}
            onClick={() => setSubTab('ingredients')}
            data-testid="search-tab-ingredients"
          >
            {t.searchTabIngredients} ({SCIENTIFIC_CATALOG.length})
          </button>
        </div>
      </div>

      {subTab === 'products' ? (
        <>
          <section className="card">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (productQuery.trim().length >= 2 || category) {
                  void executeProductSearch(productQuery.trim(), country, category, 1, false);
                }
              }}
              className="stack"
            >
              {/* Explicitly NO autoFocus attribute so mobile keyboard never pops up automatically */}
              <div className="input-wrap">
                <Search size={18} color="var(--sub)" aria-hidden="true" />
                <input
                  type="search"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder={t.searchProductsPlaceholder}
                  aria-label={t.searchTabProducts}
                  data-testid="product-search-input"
                />
                {productQuery && (
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => {
                      setProductQuery('');
                      setItems([]);
                      setHasSearched(false);
                      setError(null);
                    }}
                    aria-label="Limpar pesquisa"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="grid-2">
                <label className="stack" style={{ gap: 4 }}>
                  <span className="small" style={{ fontWeight: 600 }}>
                    <Globe size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
                    {t.countryLabel}
                  </span>
                  <select
                    className="select"
                    value={country}
                    onChange={(e) => setCountry(e.target.value as MarketCountry)}
                    data-testid="country-select"
                  >
                    {COUNTRY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c[lang]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="stack" style={{ gap: 4 }}>
                  <span className="small" style={{ fontWeight: 600 }}>
                    {lang === 'en' ? 'Category' : 'Categoria'}
                  </span>
                  <select
                    className="select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    data-testid="category-select"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c[lang]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </form>
          </section>

          {!hasSearched && !loading && (
            <section className="card-soft">
              <p className="muted">{t.searchEmptyHint}</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => void executeProductSearch('', country, category, 1, false)}
                data-testid="explore-popular-btn"
              >
                {t.explorePopular}
              </button>
            </section>
          )}

          {error && (
            <div className="alert-card ALLERGEN" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {loading && items.length === 0 && (
            <div className="card" style={{ textAlign: 'center', padding: 32 }} role="status">
              <Loader2 size={24} aria-hidden="true" style={{ marginBottom: 8 }} />
              <div className="muted">{t.searching}</div>
            </div>
          )}

          {hasSearched && !loading && !error && items.length === 0 && (
            <div className="card-soft" role="status">
              <p>{t.noProductsFound}</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={onGoToOcr}>
                {t.tryOcrBtn}
              </button>
            </div>
          )}

          {items.length > 0 && (
            <section className="card">
              <div className="row-between" style={{ marginBottom: 10 }}>
                <span className="small">
                  <strong>{totalCount.toLocaleString(lang === 'en' ? 'en-GB' : 'pt-PT')}</strong> {t.resultsCount}
                </span>
                {fromCache && <span className="badge soft">{t.cachedBadge}</span>}
              </div>

              <div>
                {items.map((product) => (
                  <ProductCardRow
                    key={product.barcode}
                    product={product}
                    lang={lang}
                    isFav={favSet.has(product.barcode)}
                    onClick={() => onOpenProduct(product)}
                  />
                ))}
              </div>

              {hasMore && (
                <div style={{ marginTop: 14, textAlign: 'center' }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    disabled={loading}
                    onClick={() => void executeProductSearch(productQuery.trim(), country, category, page + 1, true)}
                    data-testid="load-more-products-btn"
                  >
                    {loading ? t.searching : t.loadMore}
                  </button>
                </div>
              )}
            </section>
          )}
        </>
      ) : (
        /* Complementary Ingredient & Additive Search (Section 6.7) */
        <>
          <section className="card stack">
            <div className="input-wrap">
              <Search size={18} color="var(--sub)" aria-hidden="true" />
              <input
                type="search"
                value={ingQuery}
                onChange={(e) => setIngQuery(e.target.value)}
                placeholder={t.searchIngredientsPlaceholder}
                aria-label={t.searchTabIngredients}
                data-testid="ingredient-search-input"
              />
              {ingQuery && (
                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  onClick={() => setIngQuery('')}
                  aria-label="Limpar"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="row-wrap">
              {(
                [
                  ['ALL', t.filterAll],
                  ['GENERALLY_BENEFICIAL', t.filterBeneficial],
                  ['GENERALLY_NEUTRAL', t.filterNeutral],
                  ['CONTEXTUAL_CONCERN', t.filterContextual],
                  ['INSUFFICIENT_EVIDENCE', t.filterInsufficient]
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  className={`chip ${classFilter === val ? 'selected' : ''}`}
                  onClick={() => setClassFilter(val)}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            {filteredCatalog.length === 0 ? (
              <p className="muted">
                {lang === 'en'
                  ? 'No catalog entries match this filter.'
                  : 'Nenhuma entrada do catálogo científico corresponde a este filtro.'}
              </p>
            ) : (
              filteredCatalog.map((entry, idx) => (
                <button
                  key={entry.id}
                  type="button"
                  className="list-tile"
                  onClick={() => onOpenCatalogEntry(entry, ingQuery.trim() || entry.name[lang])}
                >
                  <span className={`code-pill v${idx % 3}`}>{entry.code}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="row-wrap" style={{ gap: 6 }}>
                      <strong>{entry.name[lang]}</strong>
                      <ClassificationBadge classification={entry.classification} lang={lang} />
                    </div>
                    <div className="small" style={{ marginTop: 3 }}>
                      {entry.technologicalFunction[lang]}
                    </div>
                    <div className="small" style={{ marginTop: 3 }}>
                      {kidsMode ? entry.kidsExplanation[lang] : entry.simpleExplanation[lang]}
                    </div>
                  </div>
                  <ChevronRight size={18} color="var(--sub)" aria-hidden="true" />
                </button>
              ))
            )}
          </section>
        </>
      )}
    </div>
  );
}

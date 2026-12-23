import { useCallback, useEffect, useState } from 'react';
import {
  Bookmark,
  FileScan,
  Home,
  Moon,
  RefreshCw,
  ScanBarcode,
  Search,
  Settings,
  Sun,
  WifiOff
} from 'lucide-react';
import { STRINGS } from './i18n/translations';
import { lookupProductByBarcode } from './services/openFoodFacts';
import {
  clearAllCaches,
  clearAllLocalData,
  clearIngredientHistory,
  clearProductHistory,
  DEFAULT_PREFERENCES,
  deleteIngredientHistoryItem,
  deleteProductHistoryItem,
  getFavorites,
  getIngredientHistory,
  getProductHistory,
  loadPreferences,
  recordIngredientHistory,
  recordProductHistory,
  savePreferences,
  toggleFavoriteProduct
} from './services/storage';
import type {
  CatalogEntry,
  FoodProduct,
  HistoryRecord,
  IngredientHistoryRecord,
  UserPreferences
} from './types/lume';
import { HomePage } from './pages/HomePage';
import { ScannerPage } from './pages/ScannerPage';
import { SearchPage } from './pages/SearchPage';
import { OcrPage } from './pages/OcrPage';
import { SavedPage } from './pages/SavedPage';
import { SettingsPage } from './pages/SettingsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { IngredientDetailPage } from './pages/IngredientDetailPage';

type MainTab = 'home' | 'scan' | 'search' | 'ocr' | 'saved' | 'settings';

type ActiveView =
  | { kind: 'tab'; tab: MainTab }
  | { kind: 'product'; product: FoodProduct; returnTab: MainTab }
  | { kind: 'ingredient'; entry: CatalogEntry; returnView: ActiveView };

export function App() {
  const [prefs, setPrefs] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [view, setView] = useState<ActiveView>({ kind: 'tab', tab: 'home' });
  const [savedSubTab, setSavedSubTab] = useState<'history' | 'favorites' | 'alerts'>('history');
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [ingredientHistory, setIngredientHistory] = useState<IngredientHistoryRecord[]>([]);
  const [favorites, setFavorites] = useState<FoodProduct[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [swWaiting, setSwWaiting] = useState<ServiceWorker | null>(null);

  const lang = prefs.language;
  const t = STRINGS[lang];

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Hydrate local IndexedDB state on startup
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [loadedPrefs, hist, ingHist, favs] = await Promise.all([
        loadPreferences(),
        getProductHistory(),
        getIngredientHistory(),
        getFavorites()
      ]);
      if (!mounted) return;
      setPrefs(loadedPrefs);
      setHistory(hist);
      setIngredientHistory(ingHist);
      setFavorites(favs);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Apply theme, lang, document title & font scale cleanly on <html>
  useEffect(() => {
    const html = document.documentElement;
    html.lang = prefs.language === 'en' ? 'en' : 'pt-PT';
    document.title = `LUME · ${STRINGS[prefs.language].slogan}`;
    html.style.setProperty('--font-scale', String(prefs.fontScale));

    const applyTheme = () => {
      const prefersDark =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldBeDark = prefs.theme === 'dark' || (prefs.theme === 'system' && prefersDark);
      html.classList.toggle('dark', shouldBeDark);
    };

    applyTheme();
    if (prefs.theme === 'system' && typeof window.matchMedia === 'function') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener?.('change', applyTheme);
      return () => mq.removeEventListener?.('change', applyTheme);
    }
    return undefined;
  }, [prefs.theme, prefs.language, prefs.fontScale]);

  // Online/offline reactivity
  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Register Service Worker with controlled update notification (Section 6.12)
  useEffect(() => {
    if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
    navigator.serviceWorker
      .register('/sw.js')
      .then((reg) => {
        if (reg.waiting) setSwWaiting(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              setSwWaiting(installing);
            }
          });
        });
      })
      .catch(() => {
        // Non-fatal SW registration failure
      });
  }, []);

  const handleUpdatePrefs = useCallback(async (next: UserPreferences) => {
    setPrefs(next);
    await savePreferences(next);
  }, []);

  const currentMainTab: MainTab =
    view.kind === 'tab'
      ? view.tab
      : view.kind === 'product'
        ? view.returnTab
        : view.returnView.kind === 'tab'
          ? view.returnView.tab
          : 'search';

  const openProduct = useCallback(
    async (product: FoodProduct, sourceType: HistoryRecord['sourceType'] = 'search') => {
      await recordProductHistory(product, sourceType);
      setHistory(await getProductHistory());
      setView({ kind: 'product', product, returnTab: currentMainTab });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentMainTab]
  );

  const handleQuickBarcodeLookup = useCallback(
    async (code: string) => {
      showToast(`${t.lookingUp} (${code})`);
      const res = await lookupProductByBarcode(code, lang);
      if (res.status === 'found') {
        await openProduct(res.product, 'scan');
      } else if (res.status === 'not_found') {
        showToast(t.notFoundTitle);
      } else if (res.status === 'rate_limited') {
        showToast(t.rateLimited);
      } else {
        showToast(t.networkError);
      }
    },
    [lang, openProduct, showToast, t]
  );

  const openCatalogEntry = useCallback(
    async (entry: CatalogEntry, query?: string) => {
      if (query) {
        await recordIngredientHistory({
          id: `${entry.code}-${Date.now()}`,
          query,
          code: entry.code,
          name: entry.name,
          consultedAt: Date.now()
        });
        setIngredientHistory(await getIngredientHistory());
      }
      setView((prev) => ({ kind: 'ingredient', entry, returnView: prev }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleToggleFavorite = useCallback(
    async (product: FoodProduct) => {
      const saved = await toggleFavoriteProduct(product);
      setFavorites(await getFavorites());
      showToast(
        saved
          ? lang === 'en'
            ? 'Saved to local favorites'
            : 'Guardado nos favoritos locais'
          : lang === 'en'
            ? 'Removed from favorites'
            : 'Removido dos favoritos'
      );
    },
    [lang, showToast]
  );

  const handleDeleteHistoryItem = useCallback(async (barcode: string) => {
    await deleteProductHistoryItem(barcode);
    setHistory(await getProductHistory());
  }, []);

  const handleDeleteIngredientHistoryItem = useCallback(async (id: string) => {
    await deleteIngredientHistoryItem(id);
    setIngredientHistory(await getIngredientHistory());
  }, []);

  const handleClearHistory = useCallback(async () => {
    await Promise.all([clearProductHistory(), clearIngredientHistory()]);
    setHistory([]);
    setIngredientHistory([]);
    showToast(lang === 'en' ? 'History cleared' : 'Histórico limpo');
  }, [lang, showToast]);

  const handleClearCache = useCallback(async () => {
    await clearAllCaches();
    showToast(lang === 'en' ? 'Search cache cleared' : 'Cache de pesquisas limpa');
  }, [lang, showToast]);

  const handleClearAllData = useCallback(async () => {
    await clearAllLocalData();
    setPrefs(DEFAULT_PREFERENCES);
    setHistory([]);
    setIngredientHistory([]);
    setFavorites([]);
    showToast(lang === 'en' ? 'All local data erased' : 'Todos os dados locais foram apagados');
  }, [lang, showToast]);

  const toggleQuickTheme = () => {
    const isDarkNow = document.documentElement.classList.contains('dark');
    void handleUpdatePrefs({ ...prefs, theme: isDarkNow ? 'light' : 'dark' });
  };

  const navItems: Array<{ id: MainTab; label: string; icon: typeof Home }> = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'scan', label: t.navScan, icon: ScanBarcode },
    { id: 'search', label: t.navSearch, icon: Search },
    { id: 'ocr', label: t.navOcr, icon: FileScan },
    { id: 'saved', label: t.navSaved, icon: Bookmark },
    { id: 'settings', label: t.navSettings, icon: Settings }
  ];

  const isDarkUi =
    prefs.theme === 'dark' ||
    (prefs.theme === 'system' &&
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  return (
    <>
      <header className="lume-header">
        <div className="lume-wrap lume-header-inner">
          {/* Transparent LUME logo in consistent position across light & dark themes */}
          <button
            type="button"
            className="lume-brand-btn"
            onClick={() => setView({ kind: 'tab', tab: 'home' })}
            aria-label={`LUME — ${t.slogan}`}
          >
            <span className="lume-logo-symbol" aria-hidden="true" />
            <span className="lume-brand-meta">
              <span className="lume-logo-word" aria-hidden="true" />
              <span className="lume-slogan-mini">{t.slogan}</span>
            </span>
          </button>

          <nav className="lume-nav" aria-label={lang === 'en' ? 'Main navigation' : 'Navegação principal'}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view.kind === 'tab' && view.tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`lume-nav-btn ${active ? 'active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setView({ kind: 'tab', tab: item.id })}
                  data-testid={`nav-${item.id}`}
                >
                  <Icon size={19} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="lume-header-actions">
            <button
              type="button"
              className="lume-icon-btn"
              onClick={toggleQuickTheme}
              aria-label={isDarkUi ? t.themeLight : t.themeDark}
              title={isDarkUi ? t.themeLight : t.themeDark}
              data-testid="header-theme-toggle"
            >
              {isDarkUi ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main className="lume-main" tabIndex={-1}>
        {isOffline && (
          <div className="lume-banner warn" role="status">
            <span className="row">
              <WifiOff size={18} aria-hidden="true" />
              <span>{t.offlineBanner}</span>
            </span>
          </div>
        )}

        {swWaiting && (
          <div className="lume-banner" role="status">
            <span>{t.pwaUpdateBanner}</span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                swWaiting.postMessage({ type: 'SKIP_WAITING' });
                window.location.reload();
              }}
            >
              <RefreshCw size={15} aria-hidden="true" />
              {t.pwaUpdateBtn}
            </button>
          </div>
        )}

        {view.kind === 'tab' && view.tab === 'home' && (
          <HomePage
            lang={lang}
            history={history}
            favorites={favorites}
            onNavigate={(tab, sub) => {
              if (sub) setSavedSubTab(sub);
              setView({ kind: 'tab', tab });
            }}
            onLookupBarcode={(code) => void handleQuickBarcodeLookup(code)}
            onOpenProduct={(p, src) => void openProduct(p, src)}
          />
        )}

        {view.kind === 'tab' && view.tab === 'scan' && (
          <ScannerPage
            lang={lang}
            onProductFound={(p, src) => void openProduct(p, src)}
            onGoToOcr={() => setView({ kind: 'tab', tab: 'ocr' })}
          />
        )}

        {view.kind === 'tab' && view.tab === 'search' && (
          <SearchPage
            lang={lang}
            defaultCountry={prefs.marketCountry}
            favorites={favorites}
            kidsMode={prefs.kidsMode}
            onOpenProduct={(p) => void openProduct(p, 'search')}
            onOpenCatalogEntry={(entry, q) => void openCatalogEntry(entry, q)}
            onGoToOcr={() => setView({ kind: 'tab', tab: 'ocr' })}
          />
        )}

        {view.kind === 'tab' && view.tab === 'ocr' && (
          <OcrPage
            lang={lang}
            onAnalyzeResult={(p) => void openProduct(p, 'ocr')}
          />
        )}

        {view.kind === 'tab' && view.tab === 'saved' && (
          <SavedPage
            key={savedSubTab}
            lang={lang}
            initialSubTab={savedSubTab}
            history={history}
            ingredientHistory={ingredientHistory}
            favorites={favorites}
            prefs={prefs}
            onOpenProduct={(p) => void openProduct(p, 'search')}
            onOpenCatalogEntry={(entry) => void openCatalogEntry(entry)}
            onDeleteHistoryItem={(b) => void handleDeleteHistoryItem(b)}
            onDeleteIngredientHistoryItem={(id) => void handleDeleteIngredientHistoryItem(id)}
            onClearHistory={() => void handleClearHistory()}
            onToggleFavorite={(p) => void handleToggleFavorite(p)}
            onUpdatePrefs={(next) => void handleUpdatePrefs(next)}
          />
        )}

        {view.kind === 'tab' && view.tab === 'settings' && (
          <SettingsPage
            prefs={prefs}
            historyCount={history.length}
            favoritesCount={favorites.length}
            onUpdatePrefs={(next) => void handleUpdatePrefs(next)}
            onClearCache={() => void handleClearCache()}
            onClearAllData={() => void handleClearAllData()}
          />
        )}

        {view.kind === 'product' && (
          <ProductDetailPage
            product={view.product}
            lang={lang}
            prefs={prefs}
            isFav={favorites.some((f) => f.barcode === view.product.barcode)}
            onBack={() => setView({ kind: 'tab', tab: view.returnTab })}
            onToggleFavorite={(p) => void handleToggleFavorite(p)}
            onOpenCatalogEntry={(entry) => void openCatalogEntry(entry)}
          />
        )}

        {view.kind === 'ingredient' && (
          <IngredientDetailPage
            entry={view.entry}
            lang={lang}
            kidsMode={prefs.kidsMode}
            onBack={() => setView(view.returnView)}
          />
        )}
      </main>

      <footer className="lume-footer">
        <p>{t.educationalFooter}</p>
        <p style={{ marginBottom: 0 }}>{t.odblFooter}</p>
      </footer>

      {toast && (
        <div className="lume-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}

import {
  Bell,
  ChevronRight,
  FileScan,
  History,
  ScanBarcode,
  Search,
  Star
} from 'lucide-react';
import { ILLUSTRATIVE_PACKS, VERIFIED_OFF_SAMPLES, buildIllustrativeProduct } from '../data/samples';
import { STRINGS } from '../i18n/translations';
import type { AppLanguage, FoodProduct, HistoryRecord } from '../types/lume';
import { ProductCardRow } from '../components/ScoreVisuals';

interface HomePageProps {
  lang: AppLanguage;
  history: HistoryRecord[];
  favorites: FoodProduct[];
  onNavigate: (tab: 'scan' | 'search' | 'ocr' | 'saved', savedSubTab?: 'history' | 'favorites' | 'alerts') => void;
  onLookupBarcode: (code: string) => void;
  onOpenProduct: (product: FoodProduct, sourceType?: HistoryRecord['sourceType']) => void;
}

export function HomePage({
  lang,
  history,
  favorites,
  onNavigate,
  onLookupBarcode,
  onOpenProduct
}: HomePageProps) {
  const t = STRINGS[lang];
  const favSet = new Set(favorites.map((f) => f.barcode));

  return (
    <div>
      {/* Approved LUME v0.4 Hero Banner */}
      <section className="lume-hero" aria-label="LUME">
        <div className="lume-hero-copy">
          <h1>
            {t.heroLine1}
            <br />
            <span>{t.heroLine2}</span>
          </h1>
          <p>{t.heroSub}</p>
          <div className="row-wrap">
            <button type="button" className="btn btn-gold" onClick={() => onNavigate('scan')}>
              <ScanBarcode size={18} aria-hidden="true" />
              {t.quickScan}
            </button>
            <button type="button" className="btn btn-light" onClick={() => onNavigate('search')}>
              <Search size={18} aria-hidden="true" />
              {t.quickSearch}
            </button>
          </div>
        </div>
        <div className="lume-hero-art" aria-hidden="true">
          <img src="/assets/can.webp" alt="" />
          <div className="lume-reticle">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </section>

      {/* Quick access tiles (Section 6.1) */}
      <section className="quick-grid" aria-label="Acesso rápido">
        <button type="button" className="quick-tile" onClick={() => onNavigate('scan')}>
          <span className="quick-tile-icon"><ScanBarcode size={18} aria-hidden="true" /></span>
          <span>{t.quickScan}</span>
        </button>
        <button type="button" className="quick-tile" onClick={() => onNavigate('search')}>
          <span className="quick-tile-icon"><Search size={18} aria-hidden="true" /></span>
          <span>{t.quickSearch}</span>
        </button>
        <button type="button" className="quick-tile" onClick={() => onNavigate('ocr')}>
          <span className="quick-tile-icon"><FileScan size={18} aria-hidden="true" /></span>
          <span>{t.quickOcr}</span>
        </button>
        <button type="button" className="quick-tile" onClick={() => onNavigate('saved', 'history')}>
          <span className="quick-tile-icon"><History size={18} aria-hidden="true" /></span>
          <span>{t.quickHistory} ({history.length})</span>
        </button>
        <button type="button" className="quick-tile" onClick={() => onNavigate('saved', 'favorites')}>
          <span className="quick-tile-icon"><Star size={18} aria-hidden="true" /></span>
          <span>{t.quickFavorites} ({favorites.length})</span>
        </button>
        <button type="button" className="quick-tile" onClick={() => onNavigate('saved', 'alerts')}>
          <span className="quick-tile-icon"><Bell size={18} aria-hidden="true" /></span>
          <span>{t.quickAlerts}</span>
        </button>
      </section>

      <div className="grid-2">
        {/* Verified real Open Food Facts samples + Recent history */}
        <section className="card">
          <div className="row-between" style={{ marginBottom: 12 }}>
            <h2>{t.recentTitle}</h2>
            {history.length > 0 && (
              <button type="button" className="btn btn-soft btn-sm" onClick={() => onNavigate('saved', 'history')}>
                {t.viewAll}
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="muted">{t.noRecent}</p>
          ) : (
            <div>
              {history.slice(0, 4).map((item) => (
                <ProductCardRow
                  key={item.barcode}
                  product={item.product}
                  lang={lang}
                  isFav={favSet.has(item.barcode)}
                  subtitleExtra={new Date(item.consultedAt).toLocaleDateString(lang === 'en' ? 'en-GB' : 'pt-PT')}
                  onClick={() => onOpenProduct(item.product, item.sourceType)}
                />
              ))}
            </div>
          )}

          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
            <div className="small" style={{ fontWeight: 600, marginBottom: 8 }}>
              {t.verifiedSamplesTitle}
            </div>
            <div className="row-wrap">
              {VERIFIED_OFF_SAMPLES.map((sample) => (
                <button
                  key={sample.code}
                  type="button"
                  className="chip"
                  onClick={() => onLookupBarcode(sample.code)}
                >
                  {sample.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Illustrative fictional offline packs */}
        <section className="card">
          <h2>{t.illustrativeTitle}</h2>
          <p className="muted" style={{ marginBottom: 12 }}>{t.illustrativeSub}</p>
          <div>
            {ILLUSTRATIVE_PACKS.map((pack) => (
              <button
                key={pack.id}
                type="button"
                className="list-tile"
                onClick={() => onOpenProduct(buildIllustrativeProduct(pack, lang), 'sample')}
              >
                <div className="thumb-box contain">
                  <img src={pack.image} alt={pack.name[lang]} loading="lazy" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong>{pack.name[lang]}</strong>
                  <div className="small">{pack.subtitle[lang]}</div>
                </div>
                <ChevronRight size={18} color="var(--sub)" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

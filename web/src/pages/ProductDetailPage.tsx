import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  Info,
  Package,
  ShieldAlert,
  Star
} from 'lucide-react';
import { SCIENTIFIC_CATALOG } from '../data/ingredientsCatalog';
import { STRINGS } from '../i18n/translations';
import { buildPersonalizedAlerts, matchSingleIngredientToCatalog } from '../services/scoring';
import type {
  AppLanguage,
  CatalogEntry,
  FoodProduct,
  UserPreferences
} from '../types/lume';
import { ClassificationBadge, NovaBadge, NutriScoreScale } from '../components/ScoreVisuals';

interface ProductDetailPageProps {
  product: FoodProduct;
  lang: AppLanguage;
  prefs: UserPreferences;
  isFav: boolean;
  onBack: () => void;
  onToggleFavorite: (product: FoodProduct) => void;
  onOpenCatalogEntry: (entry: CatalogEntry) => void;
}

function formatTagLabel(tag: string): string {
  return tag.replace(/^[a-z]{2}:/i, '').replace(/-/g, ' ');
}

export function ProductDetailPage({
  product,
  lang,
  prefs,
  isFav,
  onBack,
  onToggleFavorite,
  onOpenCatalogEntry
}: ProductDetailPageProps) {
  const t = STRINGS[lang];
  const [unmatchedIngredient, setUnmatchedIngredient] = useState<string | null>(null);

  const alerts = useMemo(() => buildPersonalizedAlerts(product, prefs), [product, prefs]);

  const nut = product.nutriments;
  const nutritionRows = [
    {
      label: lang === 'en' ? 'Energy' : 'Energia',
      val:
        nut.energyKj !== null || nut.energyKcal !== null
          ? `${nut.energyKj !== null ? `${Math.round(nut.energyKj)} kJ` : ''}${nut.energyKj !== null && nut.energyKcal !== null ? ' / ' : ''}${nut.energyKcal !== null ? `${Math.round(nut.energyKcal)} kcal` : ''}`
          : null
    },
    { label: lang === 'en' ? 'Fat' : 'Lípidos', val: nut.fatG !== null ? `${nut.fatG} g` : null },
    {
      label: lang === 'en' ? 'of which saturates' : 'dos quais saturados',
      val: nut.saturatedFatG !== null ? `${nut.saturatedFatG} g` : null
    },
    {
      label: lang === 'en' ? 'Carbohydrates' : 'Hidratos de carbono',
      val: nut.carbsG !== null ? `${nut.carbsG} g` : null
    },
    {
      label: lang === 'en' ? 'of which sugars' : 'dos quais açúcares',
      val: nut.sugarsG !== null ? `${nut.sugarsG} g` : null
    },
    { label: lang === 'en' ? 'Fiber' : 'Fibra', val: nut.fiberG !== null ? `${nut.fiberG} g` : null },
    { label: lang === 'en' ? 'Protein' : 'Proteínas', val: nut.proteinG !== null ? `${nut.proteinG} g` : null },
    { label: lang === 'en' ? 'Salt' : 'Sal', val: nut.saltG !== null ? `${nut.saltG} g` : null }
  ].filter((r) => r.val !== null);

  const componentNames: Record<string, { pt: string; en: string }> = {
    energy: { pt: 'Energia', en: 'Energy' },
    sugars: { pt: 'Açúcares', en: 'Sugars' },
    sat_fat: { pt: 'Gorduras saturadas', en: 'Saturated fat' },
    salt: { pt: 'Sal', en: 'Salt' },
    sweeteners: { pt: 'Edulcorantes (bebidas)', en: 'Sweeteners (beverages)' },
    fiber: { pt: 'Fibra', en: 'Fiber' },
    protein: { pt: 'Proteína', en: 'Protein' },
    fvl: { pt: 'Fruta / legumes / leguminosas', en: 'Fruit / veg / legumes' }
  };

  return (
    <div className="stack">
      <div className="row-between">
        <button type="button" className="btn btn-soft btn-sm" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t.back}
        </button>
        <button
          type="button"
          className={`btn btn-sm ${isFav ? 'btn-gold' : 'btn-outline'}`}
          onClick={() => onToggleFavorite(product)}
          data-testid="toggle-favorite-btn"
        >
          <Star size={16} fill={isFav ? 'currentColor' : 'none'} aria-hidden="true" />
          {isFav ? t.removeFavorite : t.saveFavorite}
        </button>
      </div>

      {/* Product Header Card */}
      <section className="card">
        <div className="row" style={{ alignItems: 'flex-start', gap: 16 }}>
          <div className={`thumb-box ${product.isIllustrative ? 'contain' : ''}`} style={{ width: 88, height: 88 }}>
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} />
            ) : (
              <Package size={32} color="var(--sub)" aria-hidden="true" />
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="small" style={{ fontWeight: 600 }}>{product.brand}</div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: 6 }}>{product.name}</h1>
            <div className="row-wrap small">
              {product.quantity && <span>{t.quantityLabel}: <strong>{product.quantity}</strong></span>}
              {!product.isFromOcr && !product.isIllustrative && (
                <span>{t.barcodeLabel}: <strong>{product.barcode}</strong></span>
              )}
              <span>{t.dataSourceLabel}: <strong>{product.dataSource}</strong></span>
              {product.lastUpdatedAt && (
                <span>{t.lastUpdatedLabel}: <strong>{product.lastUpdatedAt}</strong></span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Incomplete Data Indicator (Section 6.4) */}
      {product.completeness.isIncomplete && (
        <div className="notice" role="status">
          <strong>{t.incompleteBannerTitle}</strong>
          <div className="small" style={{ marginTop: 4 }}>
            {product.isFromOcr
              ? lang === 'en'
                ? 'Local OCR analyzes only the extracted ingredients text (no nutrition table). Always verify the physical package.'
                : 'O OCR local analisa apenas a lista de ingredientes extraída (sem tabela nutricional). Confirma sempre a embalagem física.'
              : t.incompleteBannerBody}
          </div>
        </div>
      )}

      {/* Personalized Alerts */}
      {alerts.length > 0 && (
        <section className="card stack">
          <h2>{t.alertsTitle} ({alerts.length})</h2>
          {alerts.map((alert) => (
            <div key={alert.id} className={`alert-card ${alert.kind}`}>
              <AlertTriangle size={18} aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} />
              <div>
                <strong>{alert.title[lang]}</strong>
                <div className="small" style={{ marginTop: 2, color: 'inherit' }}>{alert.message[lang]}</div>
                <div className="small" style={{ marginTop: 4, opacity: 0.8 }}>{alert.source}</div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Nutri-Score 2023 + NOVA Side-by-Side */}
      <section className="grid-2">
        <div className="card" style={{ marginBottom: 0 }}>
          <h3>{t.nutriScoreTitle}</h3>
          <div style={{ margin: '10px 0' }}>
            <NutriScoreScale grade={product.nutriScore.grade} />
          </div>
          <p className="small">{product.nutriScore.note[lang]}</p>
        </div>

        <div className="card" style={{ marginBottom: 0 }}>
          <h3>{t.novaTitle}</h3>
          <div style={{ margin: '10px 0' }}>
            <NovaBadge nova={product.nova} />
          </div>
          <p className="small">{product.nova.note[lang]}</p>
          {product.nova.triggerIngredients.length > 0 && (
            <div className="small" style={{ marginTop: 6 }}>
              <strong>{t.processingMarkers}:</strong> {product.nova.triggerIngredients.join(', ')}
            </div>
          )}
        </div>
      </section>

      <div className="small" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Info size={14} aria-hidden="true" />
        <span>{t.notDiagnosisNote}</span>
      </div>

      {/* Allergens & Traces (EU Reg. 1169/2011) */}
      <section className="card stack">
        <h2>{t.allergensTitle}</h2>
        {product.allergensTags.length > 0 ? (
          <div className="row-wrap">
            {product.allergensTags.map((tag) => (
              <span key={tag} className="badge caution">
                <ShieldAlert size={13} aria-hidden="true" />
                {formatTagLabel(tag)}
              </span>
            ))}
          </div>
        ) : (
          <p className="muted" style={{ marginBottom: 0 }}>{t.allergensNoneListed}</p>
        )}
        {product.tracesTags.length > 0 && (
          <div className="small">
            <strong>{t.tracesLabel}:</strong> {product.tracesTags.map(formatTagLabel).join(', ')}
          </div>
        )}
        <div className="notice" style={{ margin: 0 }}>
          {t.allergenSafetyWarning}
        </div>
      </section>

      {/* Interactive Clickable Ingredients (Section 6.4 mandatory!) */}
      <section className="card stack">
        <h2>{t.ingredientsTitle}</h2>
        {product.parsedIngredients.length > 0 ? (
          <>
            <div className="row-wrap">
              {product.parsedIngredients.map((token, idx) => {
                const matched = matchSingleIngredientToCatalog(token, SCIENTIFIC_CATALOG);
                return (
                  <button
                    key={`${token}-${idx}`}
                    type="button"
                    className={`ingredient-chip ${matched ? 'matched' : ''}`}
                    onClick={() => {
                      if (matched) {
                        setUnmatchedIngredient(null);
                        onOpenCatalogEntry(matched);
                      } else {
                        setUnmatchedIngredient(token);
                      }
                    }}
                  >
                    <span>{token}</span>
                    {matched && <span className="small">({matched.code})</span>}
                  </button>
                );
              })}
            </div>

            {unmatchedIngredient && (
              <div className="card-soft" style={{ marginBottom: 0 }} role="status">
                <strong>{unmatchedIngredient}</strong>
                <p className="small" style={{ marginTop: 4, marginBottom: 0 }}>
                  {t.ingredientModalNotInCatalog}
                </p>
              </div>
            )}

            <p className="small" style={{ marginBottom: 0 }}>
              <strong>{lang === 'en' ? 'Raw label text:' : 'Texto original do rótulo:'}</strong> {product.ingredientsText}
            </p>
          </>
        ) : (
          <p className="muted" style={{ marginBottom: 0 }}>{t.ingredientsMissing}</p>
        )}
      </section>

      {/* Matched Additives & Catalog Entries */}
      <section className="card">
        <h2>{t.additivesTitle} ({product.matchedCatalog.length})</h2>
        {product.matchedCatalog.length === 0 ? (
          <p className="muted">{t.noAdditivesRecognized}</p>
        ) : (
          product.matchedCatalog.map((entry, idx) => (
            <button
              key={entry.id}
              type="button"
              className="list-tile"
              onClick={() => onOpenCatalogEntry(entry)}
            >
              <span className={`code-pill v${idx % 3}`}>{entry.code}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="row-wrap" style={{ gap: 6 }}>
                  <strong>{entry.name[lang]}</strong>
                  <ClassificationBadge classification={entry.classification} lang={lang} />
                </div>
                <div className="small" style={{ marginTop: 3 }}>
                  {prefs.kidsMode ? entry.kidsExplanation[lang] : entry.simpleExplanation[lang]}
                </div>
              </div>
              <ChevronRight size={18} color="var(--sub)" aria-hidden="true" />
            </button>
          ))
        )}
      </section>

      {/* Nutrition Table */}
      <section className="card">
        <h2>{t.nutritionTitle}</h2>
        {nutritionRows.length === 0 ? (
          <p className="muted">{t.nutritionMissing}</p>
        ) : (
          <table className="nutri-table">
            <tbody>
              {nutritionRows.map((row) => (
                <tr key={row.label}>
                  <th>{row.label}</th>
                  <td>{row.val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {product.nutriScore.components.length > 0 && (
          <div style={{ marginTop: 18 }}>
            <h3>{t.nutriBreakdownTitle}</h3>
            <p className="small">
              {lang === 'en' ? 'Negative' : 'Negativos'}: <strong>{product.nutriScore.negativePoints}</strong> ·{' '}
              {lang === 'en' ? 'Positive' : 'Positivos'}: <strong>{product.nutriScore.positivePoints}</strong> ·{' '}
              Total: <strong>{product.nutriScore.totalPoints}</strong>
            </p>
            <table className="nutri-table">
              <tbody>
                {product.nutriScore.components.map((c) => (
                  <tr key={c.key}>
                    <th>{componentNames[c.key]?.[lang] ?? c.key}</th>
                    <td>
                      {c.isNegative ? '+' : '−'}
                      {c.points} / {c.maxPoints}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

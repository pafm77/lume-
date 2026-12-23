import { useState } from 'react';
import {
  Baby,
  HeartPulse,
  Lock,
  Plus,
  Trash2,
  X
} from 'lucide-react';
import { findCatalogEntryByIdOrCode } from '../data/ingredientsCatalog';
import { STRINGS } from '../i18n/translations';
import { DIET_OPTIONS, EU_ALLERGEN_OPTIONS, INTOLERANCE_OPTIONS } from '../services/scoring';
import type {
  AppLanguage,
  CatalogEntry,
  FoodProduct,
  HistoryRecord,
  IngredientHistoryRecord,
  UserPreferences
} from '../types/lume';
import { ProductCardRow } from '../components/ScoreVisuals';

interface SavedPageProps {
  lang: AppLanguage;
  initialSubTab: 'history' | 'favorites' | 'alerts';
  history: HistoryRecord[];
  ingredientHistory: IngredientHistoryRecord[];
  favorites: FoodProduct[];
  prefs: UserPreferences;
  onOpenProduct: (product: FoodProduct) => void;
  onOpenCatalogEntry: (entry: CatalogEntry) => void;
  onDeleteHistoryItem: (barcode: string) => void;
  onDeleteIngredientHistoryItem: (id: string) => void;
  onClearHistory: () => void;
  onToggleFavorite: (product: FoodProduct) => void;
  onUpdatePrefs: (next: UserPreferences) => void;
}

export function SavedPage({
  lang,
  initialSubTab,
  history,
  ingredientHistory,
  favorites,
  prefs,
  onOpenProduct,
  onOpenCatalogEntry,
  onDeleteHistoryItem,
  onDeleteIngredientHistoryItem,
  onClearHistory,
  onToggleFavorite,
  onUpdatePrefs
}: SavedPageProps) {
  const t = STRINGS[lang];
  const [subTab, setSubTab] = useState<'history' | 'favorites' | 'alerts'>(initialSubTab);
  const [customInput, setCustomInput] = useState('');
  const favSet = new Set(favorites.map((f) => f.barcode));

  const toggleListValue = (key: 'allergies' | 'intolerances' | 'diets', id: string) => {
    const current = prefs[key];
    const updated = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    onUpdatePrefs({ ...prefs, [key]: updated });
  };

  const addCustomAvoid = () => {
    const clean = customInput.trim();
    if (clean.length < 2) return;
    if (!prefs.customAvoidList.some((x) => x.toLowerCase() === clean.toLowerCase())) {
      onUpdatePrefs({ ...prefs, customAvoidList: [...prefs.customAvoidList, clean] });
    }
    setCustomInput('');
  };

  const removeCustomAvoid = (item: string) => {
    onUpdatePrefs({
      ...prefs,
      customAvoidList: prefs.customAvoidList.filter((x) => x !== item)
    });
  };

  return (
    <div className="stack">
      <div className="row-between">
        <h1>{t.savedTitle}</h1>
        <div className="tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'history'}
            className={`tab-btn ${subTab === 'history' ? 'active' : ''}`}
            onClick={() => setSubTab('history')}
          >
            {t.tabHistory} ({history.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'favorites'}
            className={`tab-btn ${subTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setSubTab('favorites')}
          >
            {t.tabFavorites} ({favorites.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'alerts'}
            className={`tab-btn ${subTab === 'alerts' ? 'active' : ''}`}
            onClick={() => setSubTab('alerts')}
          >
            {t.tabAlerts}
          </button>
        </div>
      </div>

      {subTab === 'history' && (
        <>
          <section className="card">
            <div className="row-between" style={{ marginBottom: 10 }}>
              <h2>{t.productsHistoryTitle}</h2>
              {(history.length > 0 || ingredientHistory.length > 0) && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={onClearHistory}
                  data-testid="clear-history-btn"
                >
                  <Trash2 size={15} aria-hidden="true" />
                  {t.clearHistoryBtn}
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="muted">{t.noRecent}</p>
            ) : (
              history.map((item) => (
                <div key={item.barcode} className="row" style={{ borderBottom: '1px solid var(--line)' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <ProductCardRow
                      product={item.product}
                      lang={lang}
                      isFav={favSet.has(item.barcode)}
                      subtitleExtra={new Date(item.consultedAt).toLocaleString(lang === 'en' ? 'en-GB' : 'pt-PT', {
                        dateStyle: 'short',
                        timeStyle: 'short'
                      })}
                      onClick={() => onOpenProduct(item.product)}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => onDeleteHistoryItem(item.barcode)}
                    aria-label={`${t.deleteItem} ${item.product.name}`}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              ))
            )}
          </section>

          <section className="card">
            <h2>{t.ingredientsHistoryTitle} ({ingredientHistory.length})</h2>
            {ingredientHistory.length === 0 ? (
              <p className="muted">
                {lang === 'en' ? 'No searched ingredients yet.' : 'Ainda não pesquisaste ingredientes ou aditivos.'}
              </p>
            ) : (
              ingredientHistory.map((item) => (
                <div key={item.id} className="row-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    style={{ justifyContent: 'flex-start', flex: 1, textAlign: 'left' }}
                    onClick={() => {
                      const entry = findCatalogEntryByIdOrCode(item.code);
                      if (entry) onOpenCatalogEntry(entry);
                    }}
                  >
                    <strong>{item.code}</strong> · {item.name[lang]}
                    <span className="small" style={{ marginLeft: 'auto' }}>
                      {new Date(item.consultedAt).toLocaleDateString(lang === 'en' ? 'en-GB' : 'pt-PT')}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => onDeleteIngredientHistoryItem(item.id)}
                    aria-label={t.deleteItem}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              ))
            )}
          </section>
        </>
      )}

      {subTab === 'favorites' && (
        <section className="card">
          <h2>{t.tabFavorites}</h2>
          {favorites.length === 0 ? (
            <p className="muted">{t.noFavorites}</p>
          ) : (
            favorites.map((product) => (
              <div key={product.barcode} className="row" style={{ borderBottom: '1px solid var(--line)' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <ProductCardRow product={product} lang={lang} isFav onClick={() => onOpenProduct(product)} />
                </div>
                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  onClick={() => onToggleFavorite(product)}
                  aria-label={`${t.removeFavorite} ${product.name}`}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </section>
      )}

      {subTab === 'alerts' && (
        <div className="stack">
          <div className="card-soft row" style={{ marginBottom: 0 }}>
            <Lock size={18} aria-hidden="true" style={{ flex: 'none' }} />
            <span className="small">{t.alertsPrivacyBanner}</span>
          </div>

          <div className="notice">{t.allergenSafetyWarning}</div>

          {/* Special Modes */}
          <section className="card stack">
            <h2>{t.specialModesSection}</h2>
            <label className="row-between" style={{ cursor: 'pointer' }}>
              <span className="row" style={{ flex: 1 }}>
                <Baby size={20} color="var(--kids)" aria-hidden="true" />
                <span>
                  <strong>{t.kidsModeTitle}</strong>
                  <div className="small">{t.kidsModeDesc}</div>
                </span>
              </span>
              <input
                type="checkbox"
                checked={prefs.kidsMode}
                onChange={(e) => onUpdatePrefs({ ...prefs, kidsMode: e.target.checked })}
                style={{ width: 20, height: 20 }}
              />
            </label>

            <label className="row-between" style={{ cursor: 'pointer' }}>
              <span className="row" style={{ flex: 1 }}>
                <HeartPulse size={20} color="var(--preg)" aria-hidden="true" />
                <span>
                  <strong>{t.pregnancyModeTitle}</strong>
                  <div className="small">{t.pregnancyModeDesc}</div>
                </span>
              </span>
              <input
                type="checkbox"
                checked={prefs.pregnancyMode}
                onChange={(e) => onUpdatePrefs({ ...prefs, pregnancyMode: e.target.checked })}
                style={{ width: 20, height: 20 }}
              />
            </label>
          </section>

          {/* 14 EU Allergens */}
          <section className="card stack">
            <h2>{t.allergiesSection}</h2>
            <div className="row-wrap">
              {EU_ALLERGEN_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`chip ${prefs.allergies.includes(opt.id) ? 'selected' : ''}`}
                  onClick={() => toggleListValue('allergies', opt.id)}
                >
                  {opt.label[lang]}
                </button>
              ))}
            </div>
          </section>

          {/* Intolerances & Diets */}
          <div className="grid-2">
            <section className="card stack" style={{ marginBottom: 0 }}>
              <h2>{t.intolerancesSection}</h2>
              <div className="row-wrap">
                {INTOLERANCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`chip ${prefs.intolerances.includes(opt.id) ? 'selected' : ''}`}
                    onClick={() => toggleListValue('intolerances', opt.id)}
                  >
                    {opt.label[lang]}
                  </button>
                ))}
              </div>
            </section>

            <section className="card stack" style={{ marginBottom: 0 }}>
              <h2>{t.dietsSection}</h2>
              <div className="row-wrap">
                {DIET_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`chip ${prefs.diets.includes(opt.id) ? 'selected' : ''}`}
                    onClick={() => toggleListValue('diets', opt.id)}
                  >
                    {opt.label[lang]}
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Custom avoided ingredients / E-codes */}
          <section className="card stack">
            <h2>{t.customAvoidTitle}</h2>
            <form
              className="row"
              onSubmit={(e) => {
                e.preventDefault();
                addCustomAvoid();
              }}
            >
              <input
                type="text"
                className="input"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={t.customAvoidPlaceholder}
                aria-label={t.customAvoidTitle}
              />
              <button type="submit" className="btn btn-primary btn-sm" disabled={customInput.trim().length < 2}>
                <Plus size={16} aria-hidden="true" />
                {t.addCustomBtn}
              </button>
            </form>
            {prefs.customAvoidList.length > 0 && (
              <div className="row-wrap">
                {prefs.customAvoidList.map((item) => (
                  <span key={item} className="badge caution">
                    {item}
                    <button
                      type="button"
                      onClick={() => removeCustomAvoid(item)}
                      style={{ border: 0, background: 'transparent', color: 'inherit', cursor: 'pointer', padding: 0, display: 'inline-flex' }}
                      aria-label={`Remover ${item}`}
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

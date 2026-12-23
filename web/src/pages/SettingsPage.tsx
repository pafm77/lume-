import { ChevronDown, Trash2 } from 'lucide-react';
import { getLegalDocs, STRINGS } from '../i18n/translations';
import type { AppLanguage, MarketCountry, ThemeMode, UserPreferences } from '../types/lume';

interface SettingsPageProps {
  prefs: UserPreferences;
  historyCount: number;
  favoritesCount: number;
  onUpdatePrefs: (next: UserPreferences) => void;
  onClearCache: () => void;
  onClearAllData: () => void;
}

export function SettingsPage({
  prefs,
  historyCount,
  favoritesCount,
  onUpdatePrefs,
  onClearCache,
  onClearAllData
}: SettingsPageProps) {
  const lang = prefs.language;
  const t = STRINGS[lang];
  const docs = getLegalDocs(lang);

  const handleEraseAll = () => {
    if (window.confirm(t.confirmClearAll)) {
      onClearAllData();
    }
  };

  return (
    <div className="stack">
      <h1>{t.settingsTitle}</h1>

      {/* Official transparent LUME logo — NO opaque background box, consistent in Light & Dark */}
      <section className="card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <span className="lume-logo-symbol" style={{ width: 64 }} aria-hidden="true" />
        <span className="lume-logo-word" style={{ width: 120 }} aria-hidden="true" />
        <div className="small">{t.slogan}</div>
      </section>

      <div className="grid-2">
        {/* Language */}
        <section className="card stack" style={{ marginBottom: 0 }}>
          <h2>{t.languageTitle}</h2>
          <div className="row-wrap">
            {(
              [
                ['pt', 'Português (Portugal)'],
                ['en', 'English']
              ] as Array<[AppLanguage, string]>
            ).map(([code, label]) => (
              <button
                key={code}
                type="button"
                className={`chip ${prefs.language === code ? 'selected' : ''}`}
                onClick={() => onUpdatePrefs({ ...prefs, language: code })}
                data-testid={`lang-btn-${code}`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        {/* Theme */}
        <section className="card stack" style={{ marginBottom: 0 }}>
          <h2>{t.themeTitle}</h2>
          <div className="row-wrap">
            {(
              [
                ['system', t.themeSystem],
                ['light', t.themeLight],
                ['dark', t.themeDark]
              ] as Array<[ThemeMode, string]>
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                className={`chip ${prefs.theme === mode ? 'selected' : ''}`}
                onClick={() => onUpdatePrefs({ ...prefs, theme: mode })}
                data-testid={`theme-btn-${mode}`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Accessibility font scale & Default market */}
      <div className="grid-2">
        <section className="card stack" style={{ marginBottom: 0 }}>
          <h2>
            {t.fontScaleTitle} ({Math.round(prefs.fontScale * 100)}%)
          </h2>
          <input
            type="range"
            min={0.85}
            max={1.3}
            step={0.05}
            value={prefs.fontScale}
            onChange={(e) => onUpdatePrefs({ ...prefs, fontScale: Number(e.target.value) })}
            aria-label={t.fontScaleTitle}
          />
        </section>

        <section className="card stack" style={{ marginBottom: 0 }}>
          <h2>{t.marketTitle}</h2>
          <select
            className="select"
            value={prefs.marketCountry}
            onChange={(e) => onUpdatePrefs({ ...prefs, marketCountry: e.target.value as MarketCountry })}
          >
            <option value="portugal">Portugal</option>
            <option value="europe">{lang === 'en' ? 'European Union' : 'União Europeia'}</option>
            <option value="spain">{lang === 'en' ? 'Spain' : 'Espanha'}</option>
            <option value="france">{lang === 'en' ? 'France' : 'França'}</option>
            <option value="germany">{lang === 'en' ? 'Germany' : 'Alemanha'}</option>
            <option value="italy">{lang === 'en' ? 'Italy' : 'Itália'}</option>
          </select>
        </section>
      </div>

      {/* Local Data Management */}
      <section className="card stack">
        <h2>{t.localDataTitle}</h2>
        <div className="small">
          {t.tabHistory}: <strong>{historyCount}</strong> · {t.tabFavorites}: <strong>{favoritesCount}</strong>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn btn-outline btn-sm" onClick={onClearCache}>
            {t.clearCacheBtn}
          </button>
          <button type="button" className="btn btn-danger btn-sm" onClick={handleEraseAll}>
            <Trash2 size={15} aria-hidden="true" />
            {t.clearAllDataBtn}
          </button>
        </div>
      </section>

      {/* Legal, Scientific Methodology & App Info */}
      <section className="stack">
        <details className="legal-accordion">
          <summary>
            <span>{t.legalPrivacyTitle}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <pre>{docs.privacy}</pre>
        </details>

        <details className="legal-accordion">
          <summary>
            <span>{t.legalTermsTitle}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <pre>{docs.terms}</pre>
        </details>

        <details className="legal-accordion">
          <summary>
            <span>{t.legalMethodologyTitle}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <pre>{docs.methodology}</pre>
        </details>

        <details className="legal-accordion">
          <summary>
            <span>{t.legalSourcesTitle}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <pre>{docs.sources}</pre>
        </details>

        <details className="legal-accordion">
          <summary>
            <span>{t.aboutAppTitle}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <pre>{docs.about}</pre>
        </details>
      </section>
    </div>
  );
}

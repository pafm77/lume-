import {
  AlertTriangle,
  ArrowLeft,
  Baby,
  ExternalLink,
  FlaskConical,
  HeartPulse,
  Scale,
  ShieldCheck
} from 'lucide-react';
import { STRINGS } from '../i18n/translations';
import type { AppLanguage, CatalogEntry } from '../types/lume';
import { ClassificationBadge, EvidenceBadge } from '../components/ScoreVisuals';

interface IngredientDetailPageProps {
  entry: CatalogEntry;
  lang: AppLanguage;
  kidsMode: boolean;
  onBack: () => void;
}

export function IngredientDetailPage({ entry, lang, kidsMode, onBack }: IngredientDetailPageProps) {
  const t = STRINGS[lang];

  return (
    <div className="stack">
      <div>
        <button type="button" className="btn btn-soft btn-sm" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t.back}
        </button>
      </div>

      {/* Header */}
      <section className="card stack">
        <div className="row-between">
          <span className="code-pill v0" style={{ fontSize: '1rem', padding: '8px 14px' }}>
            {entry.code}
          </span>
          <div className="row-wrap">
            <ClassificationBadge classification={entry.classification} lang={lang} />
            <EvidenceBadge level={entry.evidenceLevel} lang={lang} />
          </div>
        </div>

        <div>
          <h1 style={{ fontSize: '1.65rem', marginBottom: 4 }}>{entry.name[lang]}</h1>
          {entry.synonyms.length > 0 && (
            <div className="small">
              {lang === 'en' ? 'Synonyms' : 'Sinónimos'}: {entry.synonyms.join(', ')}
            </div>
          )}
        </div>

        <div className="grid-2">
          <div className="card-soft" style={{ marginBottom: 0 }}>
            <div className="small" style={{ fontWeight: 650 }}>{t.originLabel}</div>
            <p style={{ marginTop: 4, marginBottom: 0 }}>{entry.origin[lang]}</p>
          </div>
          <div className="card-soft" style={{ marginBottom: 0 }}>
            <div className="small" style={{ fontWeight: 650 }}>{t.functionLabel}</div>
            <p style={{ marginTop: 4, marginBottom: 0 }}>{entry.technologicalFunction[lang]}</p>
          </div>
        </div>
      </section>

      {/* Plain Explanation & Why Used */}
      <section className="card stack">
        <div>
          <h2>{t.explanationLabel}</h2>
          <p>{kidsMode ? entry.kidsExplanation[lang] : entry.simpleExplanation[lang]}</p>
        </div>
        <div>
          <h3>{t.whyUsedLabel}</h3>
          <p className="muted" style={{ marginBottom: 0 }}>{entry.whyUsed[lang]}</p>
        </div>
      </section>

      {/* Benefits & Risks */}
      <section className="grid-2">
        <div className="card" style={{ marginBottom: 0 }}>
          <h3 className="row" style={{ gap: 6 }}>
            <ShieldCheck size={18} color="var(--beneficial)" aria-hidden="true" />
            {t.benefitsLabel}
          </h3>
          <p style={{ marginBottom: 0 }}>{entry.benefits[lang]}</p>
        </div>
        <div className="card" style={{ marginBottom: 0 }}>
          <h3 className="row" style={{ gap: 6 }}>
            <AlertTriangle size={18} color="var(--caution)" aria-hidden="true" />
            {t.risksLabel}
          </h3>
          <p style={{ marginBottom: 0 }}>{entry.risks[lang]}</p>
        </div>
      </section>

      {/* Hazard vs Exposure vs Risk + ADI + Relevant Quantities */}
      <section className="card stack">
        <div>
          <h2 className="row" style={{ gap: 8 }}>
            <Scale size={18} aria-hidden="true" />
            {t.hazardRiskLabel}
          </h2>
          <p style={{ marginBottom: 0 }}>{entry.hazardVsExposureVsRisk[lang]}</p>
        </div>

        <div className="card-soft" style={{ marginBottom: 0 }}>
          <h3 style={{ marginTop: 0 }}>{t.adiLabel}</h3>
          <p style={{ fontWeight: 650, marginBottom: 4 }}>{entry.adi.text[lang]}</p>
          <p className="small" style={{ marginBottom: 4 }}>{entry.adi.thresholdNote[lang]}</p>
          <div className="small">
            {entry.adi.authority} ({entry.adi.reviewYear})
          </div>
        </div>

        <div>
          <h3>{t.quantitiesLabel}</h3>
          <p className="muted" style={{ marginBottom: 0 }}>{entry.relevantQuantities[lang]}</p>
        </div>
      </section>

      {/* Population Groups */}
      {(entry.populationGroups.children ||
        entry.populationGroups.pregnancy ||
        entry.populationGroups.specificSensitivities) && (
        <section className="card stack">
          <h2>{t.groupsLabel}</h2>
          {entry.populationGroups.children && (
            <div className="alert-card KIDS">
              <Baby size={18} aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} />
              <div>
                <strong>{t.childrenLabel}</strong>
                <div className="small" style={{ color: 'inherit', marginTop: 3 }}>
                  {entry.populationGroups.children[lang]}
                </div>
              </div>
            </div>
          )}
          {entry.populationGroups.pregnancy && (
            <div className="alert-card PREGNANCY">
              <HeartPulse size={18} aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} />
              <div>
                <strong>{t.pregnancyLabel}</strong>
                <div className="small" style={{ color: 'inherit', marginTop: 3 }}>
                  {entry.populationGroups.pregnancy[lang]}
                </div>
              </div>
            </div>
          )}
          {entry.populationGroups.specificSensitivities && (
            <div className="alert-card ALLERGEN">
              <AlertTriangle size={18} aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} />
              <div>
                <strong>{t.sensitivitiesLabel}</strong>
                <div className="small" style={{ color: 'inherit', marginTop: 3 }}>
                  {entry.populationGroups.specificSensitivities[lang]}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Verifiable Scientific References */}
      <section className="card stack">
        <div className="row-between">
          <h2 className="row" style={{ gap: 8 }}>
            <FlaskConical size={18} aria-hidden="true" />
            {t.referencesLabel}
          </h2>
          <EvidenceBadge level={entry.evidenceLevel} lang={lang} />
        </div>

        {entry.references.map((ref) => {
          const isSafeHttps = ref.url.startsWith('https://');
          return (
            <div key={`${ref.title}-${ref.year}`} className="card-soft" style={{ marginBottom: 0 }}>
              <div className="row-between" style={{ marginBottom: 4 }}>
                <span className="small" style={{ fontWeight: 650 }}>
                  {ref.authority} · {ref.year}
                </span>
                <span className="badge soft">{ref.studyType[lang]}</span>
              </div>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{ref.title}</div>
              {isSafeHttps && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row"
                  style={{ gap: 5, fontSize: '0.84rem', color: 'var(--brand)', fontWeight: 600 }}
                >
                  <span>{t.openReference}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          );
        })}

        <div className="small stack" style={{ gap: 4, paddingTop: 8, borderTop: '1px solid var(--line)' }}>
          <div><strong>{t.regulationLabel}:</strong> {entry.regulationNote}</div>
          <div><strong>{t.validationLabel}:</strong> {t.validationCurated}</div>
          <div><strong>{t.reviewDateLabel}:</strong> {entry.lastReviewed}</div>
        </div>
      </section>
    </div>
  );
}

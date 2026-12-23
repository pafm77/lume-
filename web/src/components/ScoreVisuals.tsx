import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Info,
  Package,
  Star
} from 'lucide-react';
import type {
  AppLanguage,
  EvidenceLevel,
  FoodProduct,
  IngredientClassification,
  NovaResult,
  NutriScoreGrade
} from '../types/lume';

export function NutriScoreScale({
  grade,
  compact = false
}: {
  grade: NutriScoreGrade;
  compact?: boolean;
}) {
  const letters: ('A' | 'B' | 'C' | 'D' | 'E')[] = ['A', 'B', 'C', 'D', 'E'];
  if (grade === 'UNKNOWN') {
    return (
      <span className="badge soft" aria-label="Nutri-Score indisponível">
        Nutri-Score ?
      </span>
    );
  }
  if (compact) {
    return (
      <span className={`nutri-cell selected ns-${grade}`} style={{ width: 28, height: 28, fontSize: '0.82rem' }}>
        {grade}
      </span>
    );
  }
  return (
    <div className="nutri-scale" role="img" aria-label={`Nutri-Score ${grade}`}>
      {letters.map((l) => (
        <span key={l} className={`nutri-cell ns-${l} ${grade === l ? 'selected' : ''}`}>
          {l}
        </span>
      ))}
    </div>
  );
}

export function NovaBadge({ nova }: { nova: NovaResult }) {
  if (!nova.group) {
    return <span className="nova-badge nova-none">NOVA ?</span>;
  }
  return <span className={`nova-badge nova-${nova.group}`}>NOVA {nova.group}</span>;
}

export function ClassificationBadge({
  classification,
  lang
}: {
  classification: IngredientClassification;
  lang: AppLanguage;
}) {
  switch (classification) {
    case 'GENERALLY_BENEFICIAL':
      return (
        <span className="badge beneficial">
          <CheckCircle2 size={14} aria-hidden="true" />
          {lang === 'en' ? 'Generally beneficial' : 'Geralmente benéfico'}
        </span>
      );
    case 'GENERALLY_NEUTRAL':
      return (
        <span className="badge neutral">
          <Info size={14} aria-hidden="true" />
          {lang === 'en' ? 'Generally neutral' : 'Geralmente neutro'}
        </span>
      );
    case 'CONTEXTUAL_CONCERN':
      return (
        <span className="badge caution">
          <AlertTriangle size={14} aria-hidden="true" />
          {lang === 'en' ? 'Contextual concern' : 'Atenção contextual'}
        </span>
      );
    case 'INSUFFICIENT_EVIDENCE':
      return (
        <span className="badge insufficient">
          <HelpCircle size={14} aria-hidden="true" />
          {lang === 'en' ? 'Insufficient evidence' : 'Evidência insuficiente'}
        </span>
      );
  }
}

export function EvidenceBadge({
  level,
  lang
}: {
  level: EvidenceLevel;
  lang: AppLanguage;
}) {
  const labels: Record<EvidenceLevel, { pt: string; en: string; cls: string }> = {
    HIGH: { pt: 'Evidência alta', en: 'High evidence', cls: 'beneficial' },
    MODERATE: { pt: 'Evidência moderada', en: 'Moderate evidence', cls: 'neutral' },
    LOW: { pt: 'Evidência baixa', en: 'Low evidence', cls: 'caution' },
    INSUFFICIENT: { pt: 'Evidência insuficiente', en: 'Insufficient evidence', cls: 'insufficient' }
  };
  const cfg = labels[level];
  return <span className={`badge ${cfg.cls}`}>{cfg[lang]}</span>;
}

export function ProductCardRow({
  product,
  lang = 'pt',
  isFav = false,
  subtitleExtra,
  onClick
}: {
  product: FoodProduct;
  lang?: AppLanguage;
  isFav?: boolean;
  subtitleExtra?: string;
  onClick: () => void;
}) {
  return (
    <button type="button" className="list-tile" onClick={onClick}>
      <div className={`thumb-box ${product.isIllustrative ? 'contain' : ''}`}>
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} loading="lazy" />
        ) : (
          <Package size={22} color="var(--sub)" aria-hidden="true" />
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="row" style={{ gap: 6 }}>
          <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {product.name}
          </strong>
          {isFav && <Star size={14} fill="var(--gold)" color="var(--gold)" aria-label={lang === 'en' ? 'Favorite' : 'Favorito'} />}
        </div>
        <div className="small" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {product.brand}
          {product.quantity ? ` · ${product.quantity}` : ''}
          {subtitleExtra ? ` · ${subtitleExtra}` : ''}
        </div>
        <div className="row-wrap" style={{ marginTop: 6 }}>
          <NutriScoreScale grade={product.nutriScore.grade} compact />
          <NovaBadge nova={product.nova} />
          {product.completeness.isIncomplete && (
            <span className="badge soft">{lang === 'en' ? 'Incomplete data' : 'Dados incompletos'}</span>
          )}
        </div>
      </div>
      <ChevronRight size={18} color="var(--sub)" aria-hidden="true" />
    </button>
  );
}

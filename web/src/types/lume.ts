export type AppLanguage = 'pt' | 'en';
export type ThemeMode = 'system' | 'light' | 'dark';
export type MarketCountry = 'portugal' | 'europe' | 'spain' | 'france' | 'germany' | 'italy';

export type BilingualText = {
  pt: string;
  en: string;
};

export type IngredientClassification =
  | 'GENERALLY_BENEFICIAL'
  | 'GENERALLY_NEUTRAL'
  | 'CONTEXTUAL_CONCERN'
  | 'INSUFFICIENT_EVIDENCE';

export type EvidenceLevel = 'HIGH' | 'MODERATE' | 'LOW' | 'INSUFFICIENT';

export type ValidationStatus = 'CURATED_PRIMARY_SOURCES' | 'PENDING_EXPERT_REVIEW';

export interface ScientificReference {
  title: string;
  year: number;
  authority: string;
  studyType: BilingualText;
  url: string;
  evidenceLevel: EvidenceLevel;
}

export interface AdiInfo {
  mgPerKgBwDay: number | null;
  text: BilingualText;
  thresholdNote: BilingualText;
  authority: string;
  reviewYear: number;
}

export interface CatalogEntry {
  id: string;
  code: string;
  kind: 'additive' | 'ingredient';
  name: BilingualText;
  synonyms: string[];
  origin: BilingualText;
  technologicalFunction: BilingualText;
  whyUsed: BilingualText;
  simpleExplanation: BilingualText;
  kidsExplanation: BilingualText;
  benefits: BilingualText;
  risks: BilingualText;
  relevantQuantities: BilingualText;
  adi: AdiInfo;
  hazardVsExposureVsRisk: BilingualText;
  populationGroups: {
    children: BilingualText | null;
    pregnancy: BilingualText | null;
    specificSensitivities: BilingualText | null;
  };
  isSouthamptonSix?: boolean;
  isSweetener?: boolean;
  isUltraProcessingMarker?: boolean;
  regulationNote: string;
  classification: IngredientClassification;
  evidenceLevel: EvidenceLevel;
  validationStatus: ValidationStatus;
  references: ScientificReference[];
  lastReviewed: string;
  changelog: string[];
}

export type NutriScoreGrade = 'A' | 'B' | 'C' | 'D' | 'E' | 'UNKNOWN';
export type ScoreSource = 'OPEN_FOOD_FACTS' | 'CALCULATED' | 'ESTIMATED' | 'UNAVAILABLE';

export interface NutriScoreComponent {
  key: 'energy' | 'sugars' | 'sat_fat' | 'salt' | 'sweeteners' | 'fiber' | 'protein' | 'fvl';
  valuePer100: number;
  unit: string;
  points: number;
  maxPoints: number;
  isNegative: boolean;
}

export interface NutriScoreResult {
  grade: NutriScoreGrade;
  source: ScoreSource;
  totalPoints: number | null;
  negativePoints: number;
  positivePoints: number;
  isBeverage: boolean;
  isWater: boolean;
  components: NutriScoreComponent[];
  note: BilingualText;
}

export interface NovaResult {
  group: 1 | 2 | 3 | 4 | null;
  source: ScoreSource;
  triggerIngredients: string[];
  note: BilingualText;
}

export interface NutrimentsPer100g {
  energyKj: number | null;
  energyKcal: number | null;
  fatG: number | null;
  saturatedFatG: number | null;
  carbsG: number | null;
  sugarsG: number | null;
  fiberG: number | null;
  proteinG: number | null;
  saltG: number | null;
  fruitsVegetablesLegumesPct: number | null;
  hasSweeteners: boolean;
}

export type AlertKind =
  | 'ALLERGEN'
  | 'INTOLERANCE'
  | 'DIET'
  | 'CUSTOM_INGREDIENT'
  | 'KIDS'
  | 'PREGNANCY';

export interface PersonalizedAlert {
  id: string;
  kind: AlertKind;
  title: BilingualText;
  message: BilingualText;
  source: string;
}

export interface DataCompleteness {
  hasIngredients: boolean;
  hasNutriments: boolean;
  hasAllergensInfo: boolean;
  hasPhoto: boolean;
  isIncomplete: boolean;
  missingFields: ('ingredients' | 'nutriments' | 'allergens' | 'quantity')[];
}

export interface FoodProduct {
  barcode: string;
  name: string;
  brand: string;
  quantity: string | null;
  imageUrl: string | null;
  categories: string | null;
  categoryTag: string | null;
  countriesTags: string[];
  ingredientsText: string;
  parsedIngredients: string[];
  allergensTags: string[];
  tracesTags: string[];
  additivesTags: string[];
  isBeverage: boolean;
  isWater: boolean;
  nutriments: NutrimentsPer100g;
  nutriScore: NutriScoreResult;
  nova: NovaResult;
  matchedCatalog: CatalogEntry[];
  dataSource: 'Open Food Facts' | 'OCR Local' | 'Exemplo Ilustrativo';
  lastUpdatedAt: string | null;
  completeness: DataCompleteness;
  isFromOcr?: boolean;
  isIllustrative?: boolean;
  ocrConfidence?: number | null;
}

export interface HistoryRecord {
  barcode: string;
  product: FoodProduct;
  consultedAt: number;
  sourceType: 'scan' | 'search' | 'ocr' | 'sample';
}

export interface IngredientHistoryRecord {
  id: string;
  query: string;
  code: string;
  name: BilingualText;
  consultedAt: number;
}

export interface UserPreferences {
  language: AppLanguage;
  theme: ThemeMode;
  fontScale: number;
  marketCountry: MarketCountry;
  allergies: string[];
  intolerances: string[];
  diets: string[];
  customAvoidList: string[];
  kidsMode: boolean;
  pregnancyMode: boolean;
}

export interface SearchPageResult {
  items: FoodProduct[];
  totalCount: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
  fromCache: boolean;
}

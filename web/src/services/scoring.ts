import type {
  CatalogEntry,
  FoodProduct,
  NovaResult,
  NutriScoreComponent,
  NutriScoreGrade,
  NutriScoreResult,
  NutrimentsPer100g,
  PersonalizedAlert,
  UserPreferences
} from '../types/lume';

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function containsWord(normalizedText: string, normalizedTerm: string): boolean {
  if (!normalizedTerm) return false;
  const escaped = normalizedTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`);
  return pattern.test(normalizedText);
}

export function tokenizeIngredients(text: string): string[] {
  if (!text.trim()) return [];
  const tokens: string[] = [];
  let current = '';
  let depth = 0;

  for (const ch of text) {
    if (ch === '(' || ch === '[') {
      depth += 1;
      current += ch;
    } else if ((ch === ')' || ch === ']') && depth > 0) {
      depth -= 1;
      current += ch;
    } else if ((ch === ',' || ch === ';') && depth === 0) {
      const cleaned = current.trim().replace(/\.$/, '').trim();
      if (cleaned.length > 0) tokens.push(cleaned);
      current = '';
    } else {
      current += ch;
    }
  }
  const tail = current.trim().replace(/\.$/, '').trim();
  if (tail.length > 0) tokens.push(tail);
  return tokens;
}

export function extractECodes(text: string): string[] {
  const matches = new Set<string>();
  const regex = /\be\s?([1-9]\d{2}[a-z]?)\b/gi;
  let m: RegExpExecArray | null = regex.exec(text);
  while (m !== null) {
    matches.add(`E${m[1].toUpperCase()}`);
    m = regex.exec(text);
  }
  return Array.from(matches);
}

export function matchCatalogEntries(
  ingredientsText: string,
  offAdditivesTags: string[],
  catalog: CatalogEntry[]
): CatalogEntry[] {
  const normIng = normalizeText(ingredientsText);
  const tagCodes = new Set(
    offAdditivesTags.map((tag) => tag.replace(/^[a-z]{2}:/i, '').replace(/-/g, '').toUpperCase())
  );
  const textCodes = new Set(extractECodes(ingredientsText));

  return catalog.filter((entry) => {
    const codeUpper = entry.code.toUpperCase();
    if (entry.kind === 'additive' && (tagCodes.has(codeUpper) || textCodes.has(codeUpper))) {
      return true;
    }
    return entry.synonyms.some((syn) => {
      const cleanSyn = normalizeText(syn);
      return cleanSyn.length >= 3 && containsWord(normIng, cleanSyn);
    });
  });
}

export function matchSingleIngredientToCatalog(
  ingredientToken: string,
  catalog: CatalogEntry[]
): CatalogEntry | null {
  const normToken = normalizeText(ingredientToken);
  const codes = new Set(extractECodes(ingredientToken));

  for (const entry of catalog) {
    if (entry.kind === 'additive' && codes.has(entry.code.toUpperCase())) {
      return entry;
    }
  }
  for (const entry of catalog) {
    if (
      containsWord(normToken, normalizeText(entry.name.pt)) ||
      containsWord(normToken, normalizeText(entry.name.en)) ||
      entry.synonyms.some((syn) => {
        const clean = normalizeText(syn);
        return clean.length >= 3 && containsWord(normToken, clean);
      })
    ) {
      return entry;
    }
  }
  return null;
}

function scoreThresholds(value: number, thresholds: number[]): number {
  let pts = 0;
  for (const t of thresholds) {
    if (value > t) pts += 1;
    else break;
  }
  return pts;
}

/**
 * Deterministic implementation of Nutri-Score 2023 algorithm
 * (Santé publique France / Nutri-Score Scientific Committee, 2023).
 * Never invents missing nutrients: returns UNAVAILABLE when required values are absent.
 */
export function calculateNutriScore2023(
  nutriments: NutrimentsPer100g,
  isBeverage: boolean,
  isWater: boolean
): NutriScoreResult {
  if (isBeverage && isWater) {
    return {
      grade: 'A',
      source: 'CALCULATED',
      totalPoints: 0,
      negativePoints: 0,
      positivePoints: 0,
      isBeverage: true,
      isWater: true,
      components: [],
      note: {
        pt: 'A água é a única bebida classificada automaticamente como Nutri-Score A (algoritmo 2023).',
        en: 'Water is the only beverage automatically classified as Nutri-Score A (2023 algorithm).'
      }
    };
  }

  const energyKj =
    nutriments.energyKj !== null
      ? nutriments.energyKj
      : nutriments.energyKcal !== null
        ? Math.round(nutriments.energyKcal * 4.184)
        : null;

  if (
    energyKj === null ||
    nutriments.sugarsG === null ||
    nutriments.saturatedFatG === null ||
    nutriments.saltG === null
  ) {
    return {
      grade: 'UNKNOWN',
      source: 'UNAVAILABLE',
      totalPoints: null,
      negativePoints: 0,
      positivePoints: 0,
      isBeverage,
      isWater: false,
      components: [],
      note: {
        pt: 'Dados nutricionais incompletos para calcular o Nutri-Score 2023 (não inventamos valores em falta).',
        en: 'Incomplete nutrition data to calculate Nutri-Score 2023 (missing values are never invented).'
      }
    };
  }

  const sugars = nutriments.sugarsG;
  const satFat = nutriments.saturatedFatG;
  const salt = nutriments.saltG;
  const fiber = nutriments.fiberG ?? 0;
  const protein = nutriments.proteinG ?? 0;
  const fvl = Math.max(0, Math.min(100, nutriments.fruitsVegetablesLegumesPct ?? 0));

  if (isBeverage) {
    const energyPts = scoreThresholds(energyKj, [30, 90, 150, 210, 240, 270, 300, 330, 360, 390]);
    const sugarsPts = scoreThresholds(sugars, [0.5, 2, 3.5, 5, 6, 7, 8, 9, 10, 11]);
    const satFatPts = scoreThresholds(satFat, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const saltPts = scoreThresholds(salt, [
      0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0,
      2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8, 4.0
    ]);
    const sweetenerPts = nutriments.hasSweeteners ? 4 : 0;
    const negativePoints = energyPts + sugarsPts + satFatPts + saltPts + sweetenerPts;

    const fiberPts = scoreThresholds(fiber, [3.0, 4.1, 5.2, 6.3, 7.4]);
    const proteinPts = scoreThresholds(protein, [1.2, 1.5, 1.8, 2.1, 2.4, 2.7, 3.0]);
    const fvlPts = fvl > 80 ? 6 : fvl > 60 ? 4 : fvl > 40 ? 2 : 0;

    const positivePoints = fiberPts + proteinPts + fvlPts;
    const totalPoints = negativePoints - positivePoints;
    const grade: NutriScoreGrade =
      totalPoints <= 2 ? 'B' : totalPoints <= 6 ? 'C' : totalPoints <= 9 ? 'D' : 'E';

    const components: NutriScoreComponent[] = [
      { key: 'energy', valuePer100: energyKj, unit: 'kJ', points: energyPts, maxPoints: 10, isNegative: true },
      { key: 'sugars', valuePer100: sugars, unit: 'g', points: sugarsPts, maxPoints: 10, isNegative: true },
      { key: 'sat_fat', valuePer100: satFat, unit: 'g', points: satFatPts, maxPoints: 10, isNegative: true },
      { key: 'salt', valuePer100: salt, unit: 'g', points: saltPts, maxPoints: 20, isNegative: true },
      { key: 'sweeteners', valuePer100: nutriments.hasSweeteners ? 1 : 0, unit: '', points: sweetenerPts, maxPoints: 4, isNegative: true },
      { key: 'fiber', valuePer100: fiber, unit: 'g', points: fiberPts, maxPoints: 5, isNegative: false },
      { key: 'protein', valuePer100: protein, unit: 'g', points: proteinPts, maxPoints: 7, isNegative: false },
      { key: 'fvl', valuePer100: fvl, unit: '%', points: fvlPts, maxPoints: 6, isNegative: false }
    ];

    return {
      grade,
      source: 'CALCULATED',
      totalPoints,
      negativePoints,
      positivePoints,
      isBeverage: true,
      isWater: false,
      components,
      note: nutriments.hasSweeteners
        ? {
            pt: 'Algoritmo 2023 (bebidas): presença de edulcorantes soma +4 pontos negativos. Apenas água obtém A.',
            en: '2023 algorithm (beverages): sweeteners add +4 negative points. Only water gets grade A.'
          }
        : {
            pt: 'Calculado localmente com o algoritmo Nutri-Score 2023 (bebidas). Apenas água obtém nota A.',
            en: 'Calculated locally using the 2023 Nutri-Score algorithm (beverages). Only water gets grade A.'
          }
    };
  }

  // General solid foods (Nutri-Score 2023)
  const energyPts = scoreThresholds(energyKj, [335, 670, 1005, 1340, 1675, 2010, 2345, 2680, 3015, 3350]);
  const sugarsPts = scoreThresholds(sugars, [3.4, 6.8, 10, 14, 17, 20, 24, 27, 31, 34, 37, 41, 44, 48, 51]);
  const satFatPts = scoreThresholds(satFat, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const saltPts = scoreThresholds(salt, [
    0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0,
    2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8, 4.0
  ]);
  const negativePoints = energyPts + sugarsPts + satFatPts + saltPts;

  const fiberPts = scoreThresholds(fiber, [3.0, 4.1, 5.2, 6.3, 7.4]);
  const rawProteinPts = scoreThresholds(protein, [2.4, 4.8, 7.2, 9.6, 12.0, 14.0, 17.0]);
  const fvlPts = fvl > 80 ? 5 : fvl > 60 ? 2 : fvl > 40 ? 1 : 0;

  const includeProtein = negativePoints < 11;
  const effectiveProteinPts = includeProtein ? rawProteinPts : 0;
  const positivePoints = fiberPts + fvlPts + effectiveProteinPts;
  const totalPoints = negativePoints - positivePoints;

  const grade: NutriScoreGrade =
    totalPoints <= 0 ? 'A' : totalPoints <= 2 ? 'B' : totalPoints <= 10 ? 'C' : totalPoints <= 18 ? 'D' : 'E';

  const components: NutriScoreComponent[] = [
    { key: 'energy', valuePer100: energyKj, unit: 'kJ', points: energyPts, maxPoints: 10, isNegative: true },
    { key: 'sugars', valuePer100: sugars, unit: 'g', points: sugarsPts, maxPoints: 15, isNegative: true },
    { key: 'sat_fat', valuePer100: satFat, unit: 'g', points: satFatPts, maxPoints: 10, isNegative: true },
    { key: 'salt', valuePer100: salt, unit: 'g', points: saltPts, maxPoints: 20, isNegative: true },
    { key: 'fiber', valuePer100: fiber, unit: 'g', points: fiberPts, maxPoints: 5, isNegative: false },
    { key: 'protein', valuePer100: protein, unit: 'g', points: effectiveProteinPts, maxPoints: 7, isNegative: false },
    { key: 'fvl', valuePer100: fvl, unit: '%', points: fvlPts, maxPoints: 5, isNegative: false }
  ];

  return {
    grade,
    source: 'CALCULATED',
    totalPoints,
    negativePoints,
    positivePoints,
    isBeverage: false,
    isWater: false,
    components,
    note:
      !includeProtein && rawProteinPts > 0
        ? {
            pt: 'Algoritmo 2023 (alimentos): com pontos negativos ≥ 11, a proteína não entra na soma positiva.',
            en: '2023 algorithm (foods): when negative points ≥ 11, protein is excluded from positive points.'
          }
        : {
            pt: 'Calculado localmente com o algoritmo Nutri-Score 2023 (alimentos gerais).',
            en: 'Calculated locally using the 2023 Nutri-Score algorithm (general foods).'
          }
  };
}

const NOVA4_MARKERS = [
  'aroma', 'aromas', 'flavour', 'flavor', 'flavoring',
  'emulsionante', 'emulsifier', 'lecitina', 'lecithin',
  'corante', 'colour', 'colorant', 'tartrazina',
  'edulcorante', 'adocante', 'sweetener', 'aspartamo', 'aspartame', 'sucralose', 'acessulfame', 'acesulfame',
  'xarope de glicose', 'glucose syrup', 'xarope de frutose', 'glucose-fructose', 'xarope de glicose-frutose',
  'proteina isolada', 'protein isolate', 'isolado de soja', 'soy isolate',
  'gordura hidrogenada', 'hydrogenated', 'interesterificada',
  'maltodextrina', 'maltodextrin', 'dextrose',
  'amido modificado', 'modified starch',
  'glutamato', 'msg', 'intensificador de sabor', 'flavour enhancer',
  'espessante', 'thickener', 'goma xantana', 'xanthan', 'carragenina', 'carrageenan',
  'estabilizador', 'estabilizante', 'stabilizer', 'humectante', 'humectant',
  'conservante', 'preservative', 'nitrito', 'nitrite', 'benzoato', 'benzoate',
  'mono e digliceridos', 'mono- and diglycerides', 'polidextrose', 'polydextrose'
];

const NOVA3_MARKERS = ['sal', 'salt', 'acucar', 'sugar', 'fumado', 'smoked', 'curado', 'cured', 'salmoura', 'brine', 'fermento', 'yeast'];
const NOVA2_MARKERS = ['azeite', 'olive oil', 'oleo', 'oil', 'manteiga', 'butter', 'vinagre', 'vinegar', 'mel', 'honey', 'farinha', 'flour'];

export function estimateNova(ingredientsText: string, matchedCatalog: CatalogEntry[]): NovaResult {
  const norm = normalizeText(ingredientsText);
  if (!norm.trim() && matchedCatalog.length === 0) {
    return {
      group: null,
      source: 'UNAVAILABLE',
      triggerIngredients: [],
      note: {
        pt: 'Lista de ingredientes ausente para estimar a classificação NOVA.',
        en: 'Ingredients list missing to estimate NOVA classification.'
      }
    };
  }

  const triggers = new Set<string>();
  for (const entry of matchedCatalog) {
    if (entry.isUltraProcessingMarker) {
      triggers.add(`${entry.code} (${entry.name.pt})`);
    }
  }
  for (const marker of NOVA4_MARKERS) {
    if (containsWord(norm, normalizeText(marker))) {
      triggers.add(marker);
    }
  }

  if (triggers.size > 0) {
    return {
      group: 4,
      source: 'ESTIMATED',
      triggerIngredients: Array.from(triggers).slice(0, 8),
      note: {
        pt: 'Estimativa pela lista de ingredientes: presença de marcadores típicos de ultraprocessamento (NOVA 4 — FAO).',
        en: 'Estimated from ingredients: typical ultra-processing markers detected (FAO NOVA 4).'
      }
    };
  }

  const tokenCount = tokenizeIngredients(ingredientsText).length;
  if (tokenCount <= 2 && NOVA2_MARKERS.some((m) => containsWord(norm, normalizeText(m)))) {
    return {
      group: 2,
      source: 'ESTIMATED',
      triggerIngredients: [],
      note: {
        pt: 'Estimativa: ingrediente culinário processado (NOVA 2).',
        en: 'Estimated: processed culinary ingredient (NOVA 2).'
      }
    };
  }

  const nova3Hits = NOVA3_MARKERS.filter((m) => containsWord(norm, normalizeText(m)));
  if (tokenCount >= 2 && nova3Hits.length > 0) {
    return {
      group: 3,
      source: 'ESTIMATED',
      triggerIngredients: nova3Hits.slice(0, 4),
      note: {
        pt: 'Estimativa: alimento processado simples com sal, açúcar ou conservação tradicional (NOVA 3).',
        en: 'Estimated: simple processed food with salt, sugar, or traditional preservation (NOVA 3).'
      }
    };
  }

  return {
    group: 1,
    source: 'ESTIMATED',
    triggerIngredients: [],
    note: {
      pt: 'Estimativa: sem marcadores de ultraprocessamento detetados (NOVA 1 — minimamente processado).',
      en: 'Estimated: no ultra-processing markers detected (NOVA 1 — minimally processed).'
    }
  };
}

export interface ProfileOption {
  id: string;
  label: { pt: string; en: string };
  keywords: string[];
}

// All 14 mandatory EU allergens (Regulation (EU) No 1169/2011 Annex II)
export const EU_ALLERGEN_OPTIONS: ProfileOption[] = [
  { id: 'gluten', label: { pt: 'Glúten', en: 'Gluten' }, keywords: ['gluten', 'trigo', 'wheat', 'cevada', 'barley', 'centeio', 'rye', 'aveia', 'oats', 'espelta'] },
  { id: 'crustaceans', label: { pt: 'Crustáceos', en: 'Crustaceans' }, keywords: ['crustaceo', 'crustaceans', 'camarao', 'shrimp', 'lagosta', 'caranguejo'] },
  { id: 'eggs', label: { pt: 'Ovos', en: 'Eggs' }, keywords: ['ovo', 'ovos', 'egg', 'eggs', 'albumina'] },
  { id: 'fish', label: { pt: 'Peixe', en: 'Fish' }, keywords: ['peixe', 'fish', 'atum', 'tuna', 'salmao', 'salmon', 'bacalhau', 'sardinha'] },
  { id: 'peanuts', label: { pt: 'Amendoins', en: 'Peanuts' }, keywords: ['amendoim', 'amendoins', 'peanut', 'peanuts'] },
  { id: 'soy', label: { pt: 'Soja', en: 'Soy' }, keywords: ['soja', 'soy', 'soya'] },
  { id: 'milk', label: { pt: 'Leite', en: 'Milk' }, keywords: ['leite', 'milk', 'lactose', 'caseina', 'soro de leite', 'whey', 'manteiga', 'nata', 'queijo', 'iogurte'] },
  { id: 'nuts', label: { pt: 'Frutos de casca rija', en: 'Tree nuts' }, keywords: ['amendoa', 'almond', 'avela', 'hazelnut', 'noz', 'nozes', 'walnut', 'caju', 'cashew', 'pistacio', 'pistachio', 'nuts'] },
  { id: 'celery', label: { pt: 'Aipo', en: 'Celery' }, keywords: ['aipo', 'celery'] },
  { id: 'mustard', label: { pt: 'Mostarda', en: 'Mustard' }, keywords: ['mostarda', 'mustard'] },
  { id: 'sesame', label: { pt: 'Sésamo', en: 'Sesame' }, keywords: ['sesamo', 'sesame'] },
  { id: 'sulphites', label: { pt: 'Sulfitos (E220–E228)', en: 'Sulphites (E220–E228)' }, keywords: ['sulfito', 'sulfitos', 'sulphites', 'sulfites', 'e220', 'e221', 'e222', 'e223', 'e224', 'e228', 'dioxido de enxofre'] },
  { id: 'lupin', label: { pt: 'Tremoço', en: 'Lupin' }, keywords: ['tremoco', 'lupin'] },
  { id: 'molluscs', label: { pt: 'Moluscos', en: 'Molluscs' }, keywords: ['molusco', 'molluscs', 'polvo', 'lula', 'mexilhao', 'ameijoa'] }
];

export const INTOLERANCE_OPTIONS: ProfileOption[] = [
  { id: 'lactose', label: { pt: 'Lactose', en: 'Lactose' }, keywords: ['lactose', 'leite', 'milk', 'soro de leite', 'whey', 'nata'] },
  { id: 'fructose', label: { pt: 'Frutose / Xaropes', en: 'Fructose / Syrups' }, keywords: ['frutose', 'fructose', 'xarope de frutose', 'hfcs', 'sorbitol', 'e420'] },
  { id: 'caffeine', label: { pt: 'Cafeína', en: 'Caffeine' }, keywords: ['cafeina', 'caffeine', 'cafe', 'coffee', 'guarana', 'taurina'] }
];

export const DIET_OPTIONS: ProfileOption[] = [
  { id: 'vegetarian', label: { pt: 'Vegetariana', en: 'Vegetarian' }, keywords: ['carne', 'meat', 'frango', 'chicken', 'porco', 'pork', 'vaca', 'beef', 'peixe', 'fish', 'gelatina', 'gelatin', 'e120', 'carmin'] },
  { id: 'vegan', label: { pt: 'Vegana', en: 'Vegan' }, keywords: ['leite', 'milk', 'ovo', 'egg', 'mel', 'honey', 'carne', 'meat', 'peixe', 'fish', 'gelatina', 'gelatin', 'e120', 'carmin', 'soro de leite', 'manteiga', 'queijo'] },
  { id: 'no_palm_oil', label: { pt: 'Evitar óleo de palma', en: 'Avoid palm oil' }, keywords: ['oleo de palma', 'palm oil', 'gordura de palma', 'palm fat'] },
  { id: 'no_sweeteners', label: { pt: 'Evitar edulcorantes', en: 'Avoid sweeteners' }, keywords: ['edulcorante', 'sweetener', 'aspartamo', 'aspartame', 'e951', 'e950', 'e955', 'sucralose', 'acessulfame', 'e960'] }
];

export function buildPersonalizedAlerts(
  product: FoodProduct,
  prefs: UserPreferences
): PersonalizedAlert[] {
  const alerts: PersonalizedAlert[] = [];
  const corpus = normalizeText(
    [
      product.ingredientsText,
      product.allergensTags.map((t) => t.replace(/^[a-z]{2}:/i, '')).join(' '),
      product.tracesTags.map((t) => t.replace(/^[a-z]{2}:/i, '')).join(' '),
      product.matchedCatalog.map((c) => `${c.code} ${c.name.pt} ${c.name.en}`).join(' ')
    ].join(' ')
  );

  // 1. Allergies
  for (const opt of EU_ALLERGEN_OPTIONS) {
    if (!prefs.allergies.includes(opt.id)) continue;
    const hit = opt.keywords.find((kw) => containsWord(corpus, normalizeText(kw)));
    if (hit) {
      alerts.push({
        id: `allergy_${opt.id}`,
        kind: 'ALLERGEN',
        title: {
          pt: `Possível alergénio: ${opt.label.pt}`,
          en: `Possible allergen: ${opt.label.en}`
        },
        message: {
          pt: `Encontrada referência a "${hit}" nos dados disponíveis. Confirma obrigatoriamente o rótulo físico da embalagem.`,
          en: `Reference to "${hit}" found in available data. Always verify the physical package label.`
        },
        source: 'Regulamento (UE) n.º 1169/2011'
      });
    }
  }

  // 2. Intolerances
  for (const opt of INTOLERANCE_OPTIONS) {
    if (!prefs.intolerances.includes(opt.id)) continue;
    const hit = opt.keywords.find((kw) => containsWord(corpus, normalizeText(kw)));
    if (hit) {
      alerts.push({
        id: `intol_${opt.id}`,
        kind: 'INTOLERANCE',
        title: {
          pt: `Intolerância configurada: ${opt.label.pt}`,
          en: `Configured intolerance: ${opt.label.en}`
        },
        message: {
          pt: `Detetada possível referência a "${hit}". Confirma sempre a lista completa na embalagem.`,
          en: `Possible reference to "${hit}" detected. Always verify the full list on the package.`
        },
        source: 'Preferências locais'
      });
    }
  }

  // 3. Diets
  for (const opt of DIET_OPTIONS) {
    if (!prefs.diets.includes(opt.id)) continue;
    const hit = opt.keywords.find((kw) => containsWord(corpus, normalizeText(kw)));
    if (hit) {
      alerts.push({
        id: `diet_${opt.id}`,
        kind: 'DIET',
        title: {
          pt: `Preferência alimentar: ${opt.label.pt}`,
          en: `Dietary preference: ${opt.label.en}`
        },
        message: {
          pt: `Referência detetada a "${hit}". Verifica a origem e certificação na embalagem física.`,
          en: `Reference to "${hit}" detected. Verify origin and certification on the physical package.`
        },
        source: 'Preferências locais'
      });
    }
  }

  // 4. Custom avoided ingredients / E-codes
  for (const rawCustom of prefs.customAvoidList) {
    const clean = rawCustom.trim();
    if (clean.length < 2) continue;
    if (containsWord(corpus, normalizeText(clean))) {
      alerts.push({
        id: `custom_${normalizeText(clean)}`,
        kind: 'CUSTOM_INGREDIENT',
        title: {
          pt: `Alerta personalizado: ${clean}`,
          en: `Custom alert: ${clean}`
        },
        message: {
          pt: `O termo "${clean}" da tua lista pessoal foi identificado nos ingredientes ou aditivos deste produto.`,
          en: `The term "${clean}" from your personal alert list was matched in this product's ingredients or additives.`
        },
        source: 'Lista personalizada local'
      });
    }
  }

  // 5. Kids mode
  if (prefs.kidsMode) {
    for (const entry of product.matchedCatalog) {
      if (entry.populationGroups.children) {
        alerts.push({
          id: `kids_${entry.code}`,
          kind: 'KIDS',
          title: {
            pt: `Modo Crianças — ${entry.code} (${entry.name.pt})`,
            en: `Kids Mode — ${entry.code} (${entry.name.en})`
          },
          message: entry.populationGroups.children,
          source: entry.references[0]?.authority ?? 'EFSA / DGS'
        });
      }
    }
    if (product.nutriments.sugarsG !== null && product.nutriments.sugarsG >= 15) {
      alerts.push({
        id: 'kids_sugar',
        kind: 'KIDS',
        title: {
          pt: 'Teor elevado de açúcares (crianças)',
          en: 'High sugar content (children)'
        },
        message: {
          pt: `${product.nutriments.sugarsG.toFixed(1)} g de açúcares por 100 g/ml. A OMS recomenda limitar açúcares livres em crianças.`,
          en: `${product.nutriments.sugarsG.toFixed(1)} g sugars per 100 g/ml. WHO recommends limiting free sugars in children.`
        },
        source: 'OMS / DGS'
      });
    }
    if (product.nutriments.saltG !== null && product.nutriments.saltG >= 1.5) {
      alerts.push({
        id: 'kids_salt',
        kind: 'KIDS',
        title: {
          pt: 'Teor elevado de sal (crianças)',
          en: 'High salt content (children)'
        },
        message: {
          pt: `${product.nutriments.saltG.toFixed(2)} g de sal por 100 g/ml. A DGS recomenda moderar o consumo de sal na infância.`,
          en: `${product.nutriments.saltG.toFixed(2)} g salt per 100 g/ml. DGS recommends moderating sodium intake in childhood.`
        },
        source: 'DGS'
      });
    }
  }

  // 6. Pregnancy mode
  if (prefs.pregnancyMode) {
    for (const entry of product.matchedCatalog) {
      if (entry.populationGroups.pregnancy) {
        alerts.push({
          id: `preg_${entry.code}`,
          kind: 'PREGNANCY',
          title: {
            pt: `Gravidez / Amamentação — ${entry.code} (${entry.name.pt})`,
            en: `Pregnancy / Breastfeeding — ${entry.code} (${entry.name.en})`
          },
          message: entry.populationGroups.pregnancy,
          source: entry.references[0]?.authority ?? 'EFSA / DGS'
        });
      }
    }
    if (containsWord(corpus, 'cafeina') || containsWord(corpus, 'caffeine') || containsWord(corpus, 'guarana')) {
      alerts.push({
        id: 'preg_caffeine',
        kind: 'PREGNANCY',
        title: {
          pt: 'Possível presença de cafeína',
          en: 'Possible caffeine content'
        },
        message: {
          pt: 'Na gravidez e amamentação, a EFSA (2015) estabelece um limite de segurança de até 200 mg/dia de cafeína de todas as fontes.',
          en: 'During pregnancy and breastfeeding, EFSA (2015) advises keeping total caffeine intake up to 200 mg/day.'
        },
        source: 'EFSA (2015) / DGS'
      });
    }
    if (
      containsWord(corpus, 'leite cru') ||
      containsWord(corpus, 'raw milk') ||
      containsWord(corpus, 'nao pasteurizado') ||
      containsWord(corpus, 'unpasteurized')
    ) {
      alerts.push({
        id: 'preg_unpasteurized',
        kind: 'PREGNANCY',
        title: {
          pt: 'Possível ingrediente não pasteurizado',
          en: 'Possible unpasteurized ingredient'
        },
        message: {
          pt: 'A DGS recomenda evitar leite e queijos não pasteurizados durante a gravidez pelo risco de listeriose.',
          en: 'DGS advises avoiding unpasteurized milk and cheeses during pregnancy due to Listeria risk.'
        },
        source: 'DGS'
      });
    }
  }

  return alerts;
}

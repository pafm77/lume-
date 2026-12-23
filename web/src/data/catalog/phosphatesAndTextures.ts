import type { CatalogEntry } from '../../types/lume';

const REV_DATE = '2026-12-23';
const CHANGELOG_V21 = [
  '2026-12-23: Ficha adicionada na expansão LUME Science v2.1.0 com referências primárias verificadas (EFSA/OMS/JECFA/EUR-Lex).'
];

const PHOSPHATES_REF = {
  title: 'Re-evaluation of phosphoric acid–phosphates – di-, tri- and polyphosphates (E 338–341, E 343, E 450–452) as food additives and the safety of proposed extension of use',
  year: 2019,
  authority: 'EFSA Journal 2019;17(6):5674',
  studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
  url: 'https://doi.org/10.2903/j.efsa.2019.5674',
  evidenceLevel: 'HIGH' as const
};

const PHOSPHATE_ADI = {
  mgPerKgBwDay: 40,
  text: {
    pt: '40 mg/kg de peso corporal/dia (DDA de grupo para E338–E341, E343, E450–E452, expresso em fósforo).',
    en: '40 mg/kg body weight/day (group ADI for E338–E341, E343, E450–E452, expressed as phosphorus).'
  },
  thresholdNote: {
    pt: 'A EFSA (2019) alertou que a exposição total a fosfatos excede a DDA em lactentes, crianças e adolescentes com dieta rica em ultraprocessados, e que a DDA NÃO protege pessoas com doença renal crónica moderada a grave.',
    en: 'EFSA (2019) noted total phosphate exposure exceeds the ADI in infants, children, and high-consuming adolescents, and the ADI does NOT protect people with moderate-to-severe chronic kidney disease.'
  },
  authority: 'EFSA',
  reviewYear: 2019
};

const PHOSPHATE_POP = {
  children: {
    pt: 'Crianças e adolescentes podem facilmente ultrapassar a DDA de grupo de fosfatos se consumirem vários refrigerantes de cola, queijos fundidos, fiambres e bolos embalados.',
    en: 'Children and teenagers can exceed the phosphate group ADI with frequent intake of cola drinks, processed cheeses, deli meats, and packaged baked goods.'
  },
  pregnancy: null,
  specificSensitivities: {
    pt: 'Pessoas com doença renal crónica (moderada a grave) devem limitar fosfatos adicionados (absorção intestinal quase total) conforme orientação médica.',
    en: 'People with moderate-to-severe chronic kidney disease should limit added phosphates (near-complete intestinal absorption) under medical guidance.'
  }
};

export const PHOSPHATES_AND_TEXTURES_CATALOG: CatalogEntry[] = [
  {
    id: 'add-e338',
    code: 'E338',
    kind: 'additive',
    name: { pt: 'Ácido fosfórico', en: 'Phosphoric acid' },
    synonyms: ['acido fosforico', 'phosphoric acid', 'e338', 'e 338'],
    origin: { pt: 'Ácido mineral inorgânico derivado de rocha fosfatada purificada.', en: 'Inorganic mineral acid derived from purified phosphate rock.' },
    technologicalFunction: { pt: 'Acidificante (fosfato)', en: 'Acidulant (phosphate)' },
    whyUsed: {
      pt: 'Confere o sabor ácido característico aos refrigerantes tipo cola e impede o crescimento de bolores em bebidas açucaradas.',
      en: 'Gives cola-style soft drinks their sharp tangy taste and prevents mold growth in sugary drinks.'
    },
    simpleExplanation: {
      pt: 'Acidificante típico das bebidas de cola. Contribui para a ingestão de fósforo inorgânico e aumenta a acidez sobre o esmalte dentário.',
      en: 'Classic acidulant in cola beverages. Contributes inorganic phosphorus and increases acidity on tooth enamel.'
    },
    kidsExplanation: {
      pt: 'É o ácido que dá o sabor picante às colas; beber muitas vezes não faz bem aos dentes nem dá excesso de fósforo saudável.',
      en: 'It gives colas their sharp taste; drinking it often is hard on teeth and adds extra phosphate.'
    },
    benefits: { pt: 'Estabiliza a acidez e o perfil sensorial específico das colas.', en: 'Stabilizes acidity and the signature sensory profile of colas.' },
    risks: {
      pt: 'Erosão do esmalte dentário em consumo frequente e contributo para a exposição acumulada a fosfatos inorgânicos (EFSA, 2019).',
      en: 'Dental enamel erosion with frequent intake and contribution to cumulative inorganic phosphate load (EFSA, 2019).'
    },
    relevantQuantities: {
      pt: 'Limite máximo em bebidas aromatizadas na UE: 700 mg/L (expresso em P2O5). O rótulo não indica o valor exato.',
      en: 'EU maximum limit in flavored drinks: 700 mg/L (as P2O5). Labels do not state the exact amount.'
    },
    adi: PHOSPHATE_ADI,
    hazardVsExposureVsRisk: {
      pt: 'O consumo ocasional numa pessoa com rins saudáveis tem baixo risco; o consumo diário elevado em crianças ou doentes renais aumenta o risco de exceder a DDA de fosfatos.',
      en: 'Occasional intake in healthy kidneys carries low risk; high daily intake in children or kidney patients increases the risk of exceeding the phosphate ADI.'
    },
    populationGroups: PHOSPHATE_POP,
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Grupo dos fosfatos (limites máximos)',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [PHOSPHATES_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e339',
    code: 'E339',
    kind: 'additive',
    name: { pt: 'Fosfatos de sódio', en: 'Sodium phosphates' },
    synonyms: ['fosfato de sodio', 'fosfatos de sodio', 'sodium phosphate', 'sodium phosphates', 'e339', 'e 339'],
    origin: { pt: 'Sais inorgânicos de sódio do ácido fosfórico.', en: 'Inorganic sodium salts of phosphoric acid.' },
    technologicalFunction: { pt: 'Estabilizador, regulador de acidez e sal emulsionante', en: 'Stabilizer, acidity regulator, and emulsifying salt' },
    whyUsed: {
      pt: 'Muito usado em leite condensado/evaporado, queijo fundido, fiambre, salsichas, natas vegetais e sobremesas para reter água e evitar separação.',
      en: 'Widely used in evaporated milk, processed cheese, ham, sausages, plant creams, and desserts to retain water and prevent separation.'
    },
    simpleExplanation: {
      pt: 'Aditivo de fosfato que mantém queijos fundidos cremosos e carnes cozinhadas suculentas. Soma-se a todos os outros fosfatos da dieta.',
      en: 'Phosphate additive that keeps melted cheeses creamy and cooked meats juicy. Counts toward total daily phosphate intake.'
    },
    kidsExplanation: {
      pt: 'Deixa queijos fatiados e fiambres mais macios, mas convém não comer muitos alimentos com fosfatos todos os dias.',
      en: 'Makes sliced cheese and ham softer, but it is best not to eat lots of phosphate-rich foods every day.'
    },
    benefits: { pt: 'Estabiliza proteínas lácteas e evita perda de humidade em preparados cárneos.', en: 'Stabilizes dairy proteins and prevents moisture loss in meat preparations.' },
    risks: {
      pt: 'O fósforo inorgânico dos aditivos é absorvido em mais de 90% no intestino. Exposição excessiva preocupa sobretudo crianças com dieta ultraprocessada e doentes renais.',
      en: 'Inorganic phosphate from additives is over 90% absorbed in the gut. Excess intake is a concern especially for children on ultra-processed diets and kidney patients.'
    },
    relevantQuantities: { pt: 'Sujeito a limites máximos na UE; quantidade exata não declarada no rótulo.', en: 'Subject to EU maximum limits; exact amount not declared on labels.' },
    adi: PHOSPHATE_ADI,
    hazardVsExposureVsRisk: {
      pt: 'O fósforo é um mineral essencial, mas o excesso crónico de fosfatos adicionados de rápida absorção pode sobrecarregar rins vulneráveis e a regulação do cálcio.',
      en: 'Phosphorus is an essential mineral, yet chronic excess of rapidly absorbed added phosphates can burden vulnerable kidneys and calcium balance.'
    },
    populationGroups: PHOSPHATE_POP,
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Grupo dos fosfatos',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [PHOSPHATES_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e340',
    code: 'E340',
    kind: 'additive',
    name: { pt: 'Fosfatos de potássio', en: 'Potassium phosphates' },
    synonyms: ['fosfato de potassio', 'fosfatos de potassio', 'potassium phosphate', 'potassium phosphates', 'e340', 'e 340'],
    origin: { pt: 'Sais inorgânicos de potássio do ácido fosfórico.', en: 'Inorganic potassium salts of phosphoric acid.' },
    technologicalFunction: { pt: 'Estabilizador e regulador de acidez (fosfato)', en: 'Stabilizer and acidity regulator (phosphate)' },
    whyUsed: {
      pt: 'Frequente em bebidas vegetais (barista), pós para café, bebidas desportivas e sobremesas para evitar que talhem em líquidos quentes.',
      en: 'Common in barista plant milks, coffee creamers, sports drinks, and desserts to prevent curdling in hot liquids.'
    },
    simpleExplanation: {
      pt: 'Estabilizador frequente em bebidas vegetais de aveia ou soja para não talharem no café. Conta para o limite diário de fosfatos.',
      en: 'Stabilizer often used in oat or soy barista drinks so they do not curdle in coffee. Counts toward daily phosphate intake.'
    },
    kidsExplanation: {
      pt: 'Ajuda bebidas vegetais a misturarem-se bem sem separar.',
      en: 'Helps plant-based drinks mix smoothly without separating.'
    },
    benefits: { pt: 'Estabiliza proteínas vegetais em bebidas quentes sem adicionar sódio.', en: 'Stabilizes plant proteins in hot beverages without adding sodium.' },
    risks: {
      pt: 'Contribui para a ingestão total de fósforo inorgânico e potássio (relevante sobretudo em doença renal crónica).',
      en: 'Contributes to total inorganic phosphorus and potassium intake (relevant mainly in chronic kidney disease).'
    },
    relevantQuantities: { pt: 'Sujeito aos limites de fosfatos da UE (Reg. CE 1333/2008).', en: 'Subject to EU phosphate limits (Reg. EC 1333/2008).' },
    adi: PHOSPHATE_ADI,
    hazardVsExposureVsRisk: {
      pt: 'Em consumo moderado por adultos saudáveis o risco é baixo; o risco sobe com exposição cumulativa de múltiplos produtos com fosfatos.',
      en: 'Low risk in moderate amounts for healthy adults; risk increases with cumulative exposure across multiple phosphate-containing foods.'
    },
    populationGroups: PHOSPHATE_POP,
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Grupo dos fosfatos',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [PHOSPHATES_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e341',
    code: 'E341',
    kind: 'additive',
    name: { pt: 'Fosfatos de cálcio', en: 'Calcium phosphates' },
    synonyms: ['fosfato de calcio', 'fosfatos de calcio', 'fosfato tricalcico', 'calcium phosphate', 'calcium phosphates', 'e341', 'e 341'],
    origin: { pt: 'Sais minerais de cálcio do ácido fosfórico.', en: 'Mineral calcium salts of phosphoric acid.' },
    technologicalFunction: { pt: 'Antiaglomerante, levedante e fortificante de cálcio', en: 'Anti-caking agent, raising agent, and calcium fortifier' },
    whyUsed: {
      pt: 'Usado em fermentos em pó, bolos, cereais, bebidas vegetais fortificadas e temperos em pó para evitar grumos e fornecer cálcio.',
      en: 'Used in baking powders, cakes, cereals, fortified plant drinks, and powdered seasonings to prevent clumping and add calcium.'
    },
    simpleExplanation: {
      pt: 'Sal mineral usado em fermentos de pastelaria e para enriquecer bebidas vegetais com cálcio. Integra o grupo dos fosfatos avaliados pela EFSA.',
      en: 'Mineral salt used in baking powders and to fortify plant drinks with calcium. Part of the EFSA-evaluated phosphate group.'
    },
    kidsExplanation: {
      pt: 'Ajuda farinhas e pós a não formarem grumos e acrescenta cálcio a algumas bebidas vegetais.',
      en: 'Keeps powders from clumping and adds calcium to some plant-based drinks.'
    },
    benefits: { pt: 'Fornece cálcio em alternativas vegetais ao leite e melhora o crescimento de massas.', en: 'Provides calcium in dairy alternatives and helps doughs rise.' },
    risks: {
      pt: 'Conta para a DDA de grupo de fosfatos (40 mg P/kg/dia), embora forneça também cálcio. Requer atenção em doença renal crónica.',
      en: 'Counts toward the phosphate group ADI (40 mg P/kg/day), while also providing calcium. Requires caution in chronic kidney disease.'
    },
    relevantQuantities: { pt: 'Sujeito aos limites de fosfatos do Reg. (CE) 1333/2008.', en: 'Subject to EU phosphate limits under Reg. (EC) 1333/2008.' },
    adi: PHOSPHATE_ADI,
    hazardVsExposureVsRisk: {
      pt: 'Em consumo equilibrado é seguro; o excesso acumulado de aditivos fosfatados deve ser evitado em crianças e doentes renais.',
      en: 'Safe in balanced diets; cumulative excess of added phosphates should be avoided in children and kidney patients.'
    },
    populationGroups: PHOSPHATE_POP,
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Grupo dos fosfatos',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [PHOSPHATES_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e450',
    code: 'E450',
    kind: 'additive',
    name: { pt: 'Difosfatos', en: 'Diphosphates' },
    synonyms: ['difosfatos', 'difosfato', 'pirofosfatos', 'diphosphates', 'diphosphate', 'e450', 'e 450', 'e450i'],
    origin: { pt: 'Sais condensados de fosfato produzidos industrialmente.', en: 'Industrially produced condensed phosphate salts.' },
    technologicalFunction: { pt: 'Levedante, estabilizador e retentor de água', en: 'Raising agent, stabilizer, and water-retention agent' },
    whyUsed: {
      pt: 'Muito comum em fermentos químicos, bolos, bolachas, pão pré-cozido, fiambre, salsichas e batatas pré-fritas congeladas.',
      en: 'Very common in baking powders, cakes, biscuits, par-baked bread, ham, sausages, and frozen fries.'
    },
    simpleExplanation: {
      pt: 'Um dos fosfatos mais frequentes nos supermercados portugueses — aparece tanto em bolos/fermentos como em fiambre e charcutaria.',
      en: 'One of the most common phosphates in Portuguese supermarkets — found in both baked goods/baking powders and deli meats.'
    },
    kidsExplanation: {
      pt: 'Ajuda os bolos de pacote a crescer e o fiambre a ficar húmido, mas convém não exagerar em comidas de pacote.',
      en: 'Helps packaged cakes rise and ham stay moist, though packaged foods are best eaten in moderation.'
    },
    benefits: { pt: 'Permite fermentação química previsível em pastelaria e melhora a textura em preparados cárneos.', en: 'Enables reliable chemical leavening in baking and improves texture in meat preparations.' },
    risks: {
      pt: 'A elevada presença de E450 em produtos do dia a dia (pastelaria + charcutaria) é uma das principais causas de ultrapassagem da DDA de fosfatos em crianças (EFSA, 2019).',
      en: 'High prevalence of E450 in everyday foods (bakery + deli meats) is a key driver of phosphate ADI exceedance in children (EFSA, 2019).'
    },
    relevantQuantities: { pt: 'Limites por categoria no Reg. (CE) 1333/2008; o rótulo não indica a dose exata.', en: 'Category limits under Reg. (EC) 1333/2008; labels do not state exact dose.' },
    adi: PHOSPHATE_ADI,
    hazardVsExposureVsRisk: {
      pt: 'Isoladamente num produto ocasional o risco é baixo; o risco real vem do efeito cumulativo ao longo do dia em vários alimentos processados.',
      en: 'Low risk in an occasional single item; real-world risk comes from cumulative intake across multiple processed foods daily.'
    },
    populationGroups: PHOSPHATE_POP,
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Grupo dos fosfatos',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [PHOSPHATES_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e451',
    code: 'E451',
    kind: 'additive',
    name: { pt: 'Trifosfatos', en: 'Triphosphates' },
    synonyms: ['trifosfatos', 'trifosfato', 'tripolifosfato', 'triphosphates', 'triphosphate', 'e451', 'e 451'],
    origin: { pt: 'Sais condensados de fosfato (sódio ou potássio) de produção industrial.', en: 'Industrially produced condensed sodium or potassium phosphate salts.' },
    technologicalFunction: { pt: 'Estabilizador e agente de retenção de humidade', en: 'Stabilizer and moisture-retention agent' },
    whyUsed: {
      pt: 'Muito usado em fiambre, peito de peru fatiado, filetes de peixe congelado e camarão para reter água e manter a suculência.',
      en: 'Widely used in ham, sliced turkey breast, frozen fish fillets, and shrimp to retain water and keep texture juicy.'
    },
    simpleExplanation: {
      pt: 'Fosfato usado sobretudo em fiambre, charcutaria e peixe/marisco congelado para reter água e manter textura macia.',
      en: 'Phosphate used mainly in ham, deli meats, and frozen fish/seafood to retain water and keep texture tender.'
    },
    kidsExplanation: {
      pt: 'Mantém o fiambre e alguns filetes congelados mais húmidos; prefira peixe fresco ou congelado sem aditivos sempre que possível.',
      en: 'Keeps ham and some frozen fillets moist; plain fresh or additive-free frozen fish is a great everyday choice.'
    },
    benefits: { pt: 'Reduz perda de líquidos durante o descongelamento e a cozedura.', en: 'Reduces drip loss during thawing and cooking.' },
    risks: {
      pt: 'Adiciona fósforo inorgânico altamente absorvível e frequentemente aumenta o teor de água retida no alimento.',
      en: 'Adds highly absorbable inorganic phosphorus and often increases retained water weight in the food.'
    },
    relevantQuantities: { pt: 'Limitado por categoria na UE (ex.: produtos cárneos e pescado congelado).', en: 'Limited by EU category (e.g., meat products and frozen seafood).' },
    adi: PHOSPHATE_ADI,
    hazardVsExposureVsRisk: {
      pt: 'Parte da carga total de fosfatos inorgânicos; atenção especial em crianças e doença renal crónica.',
      en: 'Part of total inorganic phosphate load; special caution for children and chronic kidney disease.'
    },
    populationGroups: PHOSPHATE_POP,
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Grupo dos fosfatos',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [PHOSPHATES_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e452',
    code: 'E452',
    kind: 'additive',
    name: { pt: 'Polifosfatos', en: 'Polyphosphates' },
    synonyms: ['polifosfatos', 'polifosfato', 'polyphosphates', 'polyphosphate', 'e452', 'e 452'],
    origin: { pt: 'Cadeias de fosfatos inorgânicos de sódio, potássio ou cálcio.', en: 'Inorganic phosphate chains of sodium, potassium, or calcium.' },
    technologicalFunction: { pt: 'Estabilizador, emulsionante e sequestrante', en: 'Stabilizer, emulsifier, and sequestrant' },
    whyUsed: {
      pt: 'Empregue em queijos fundidos, salsichas, fiambres, surimi (delícias do mar) e alguns preparados congelados.',
      en: 'Used in processed cheeses, sausages, deli meats, surimi sticks, and certain frozen preparations.'
    },
    simpleExplanation: {
      pt: 'Aditivo de fosfato típico de queijo fundido, salsichas, delícias do mar e fiambre. Integra o limite conjunto de fosfatos.',
      en: 'Phosphate additive typical of processed cheese, sausages, surimi, and ham. Counts toward the joint phosphate limit.'
    },
    kidsExplanation: {
      pt: 'Usado em queijo derretido e salsichas para dar textura cremosa; prefira queijo tradicional no dia a dia.',
      en: 'Used in melted cheese and sausages for creamy texture; traditional cheese is a simpler everyday option.'
    },
    benefits: { pt: 'Permite emulsões estáveis em queijos fundidos e produtos cárneos cozidos.', en: 'Enables stable emulsions in processed cheeses and cooked meats.' },
    risks: {
      pt: 'Mesmo perfil de atenção do grupo de fosfatos EFSA 2019 (fósforo inorgânico altamente absorvível).',
      en: 'Same caution profile as the EFSA 2019 phosphate group (highly absorbable inorganic phosphorus).'
    },
    relevantQuantities: { pt: 'Sujeito a limites máximos do grupo dos fosfatos na UE.', en: 'Subject to EU phosphate group maximum limits.' },
    adi: PHOSPHATE_ADI,
    hazardVsExposureVsRisk: {
      pt: 'O risco provém da acumulação diária de múltiplos produtos processados com E338–E452.',
      en: 'Risk stems from daily accumulation across multiple processed foods containing E338–E452.'
    },
    populationGroups: PHOSPHATE_POP,
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Grupo dos fosfatos',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [PHOSPHATES_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e500',
    code: 'E500',
    kind: 'additive',
    name: { pt: 'Carbonatos de sódio (Bicarbonato de sódio)', en: 'Sodium carbonates (Baking soda)' },
    synonyms: ['carbonato de sodio', 'carbonatos de sodio', 'bicarbonato de sodio', 'sodium bicarbonate', 'sodium carbonates', 'e500', 'e 500', 'e500ii'],
    origin: { pt: 'Sal mineral inorgânico (o conhecido bicarbonato de sódio culinário).', en: 'Inorganic mineral salt (familiar household baking soda).' },
    technologicalFunction: { pt: 'Levedante e regulador de acidez', en: 'Raising agent and acidity regulator' },
    whyUsed: {
      pt: 'Faz crescer bolachas, bolos, panquecas e pão; ajuda também a neutralizar excesso de acidez em molhos e cacau.',
      en: 'Makes biscuits, cakes, pancakes, and bread rise; also neutralizes excess acidity in sauces and cocoa.'
    },
    simpleExplanation: {
      pt: 'É o vulgar bicarbonato de sódio usado na cozinha caseira para fazer bolos e bolachas crescer.',
      en: 'Everyday household baking soda used in home baking to make cakes and biscuits rise.'
    },
    kidsExplanation: {
      pt: 'É o bicarbonato que faz as bolhinhas fofinhas nos bolos e panquecas!',
      en: 'It is baking soda that makes fluffy bubbles in cakes and pancakes!'
    },
    benefits: { pt: 'Ingrediente culinário clássico, muito seguro e amplamente estudado.', en: 'Classic culinary ingredient, very safe and thoroughly studied.' },
    risks: { pt: 'Sem risco toxicológico nos alimentos; apenas contribui para o teor de sódio do produto.', en: 'No toxicological risk in food; simply contributes to the sodium content.' },
    relevantQuantities: { pt: 'Autorizado quantum satis no Grupo I da UE.', en: 'Authorized quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada (quantum satis).', en: 'Not specified (quantum satis).' },
      thresholdNote: { pt: 'Considerado de baixíssima toxicidade pelo JECFA e legislação europeia.', en: 'Considered of very low toxicity by JECFA and EU law.' },
      authority: 'JECFA / UE',
      reviewYear: 1966
    },
    hazardVsExposureVsRisk: { pt: 'Risco praticamente nulo em uso alimentar normal.', en: 'Virtually nil risk in normal food use.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Sodium carbonates',
        year: 1966,
        authority: 'WHO / JECFA',
        studyType: { pt: 'Avaliação toxicológica JECFA', en: 'JECFA toxicological evaluation' },
        url: 'https://apps.who.int/food-additives-contaminants-jecfa-database/',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e503',
    code: 'E503',
    kind: 'additive',
    name: { pt: 'Carbonatos de amónio', en: 'Ammonium carbonates' },
    synonyms: ['carbonato de amonio', 'carbonatos de amonio', 'bicarbonato de amonio', 'ammonium carbonate', 'ammonium carbonates', 'e503', 'e 503', 'e503ii'],
    origin: { pt: 'Sal mineral levedante tradicional da pastelaria europeia.', en: 'Traditional mineral leavening salt used in European baking.' },
    technologicalFunction: { pt: 'Levedante para bolachas e biscoitos', en: 'Raising agent for biscuits and crackers' },
    whyUsed: {
      pt: 'Decompõe-se completamente no forno em gases que deixam bolachas secas e crackers leves e crocantes sem deixar sabor salgado.',
      en: 'Decomposes completely during baking into gases that make dry biscuits and crackers light and crisp without salty aftertaste.'
    },
    simpleExplanation: {
      pt: 'Fermento tradicional de bolachas (como bolacha Maria e água e sal). Evapora quase por completo durante a cozedura no forno.',
      en: 'Traditional biscuit leavening agent. Almost completely evaporates as gas during oven baking.'
    },
    kidsExplanation: {
      pt: 'É um fermento especial que deixa as bolachas estaladiças e desaparece no forno!',
      en: 'A special baking powder that makes biscuits crispy and disappears in the oven!'
    },
    benefits: { pt: 'Não acrescenta sódio às bolachas e garante textura crocante.', en: 'Adds no sodium to biscuits and delivers crisp texture.' },
    risks: { pt: 'Muito seguro em produtos cozidos no forno.', en: 'Very safe in oven-baked foods.' },
    relevantQuantities: { pt: 'Autorizado quantum satis no Grupo I da UE.', en: 'Authorized quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada (quantum satis).', en: 'Not specified (quantum satis).' },
      thresholdNote: { pt: 'O calor do forno volatiliza o aditivo em produtos secos de pastelaria.', en: 'Oven heat volatilizes the additive in dry baked goods.' },
      authority: 'JECFA / UE',
      reviewYear: 1982
    },
    hazardVsExposureVsRisk: { pt: 'Exposição residual no alimento final é mínima; risco negligenciável.', en: 'Residual exposure in the baked food is minimal; negligible risk.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Ammonium carbonates',
        year: 1982,
        authority: 'WHO / JECFA',
        studyType: { pt: 'Avaliação toxicológica JECFA', en: 'JECFA toxicological evaluation' },
        url: 'https://apps.who.int/food-additives-contaminants-jecfa-database/',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e406',
    code: 'E406',
    kind: 'additive',
    name: { pt: 'Ágar-ágar', en: 'Agar' },
    synonyms: ['agar', 'agar-agar', 'agar agar', 'e406', 'e 406'],
    origin: { pt: 'Polissacarídeo natural extraído de algas vermelhas marinhas.', en: 'Natural polysaccharide extracted from marine red algae.' },
    technologicalFunction: { pt: 'Gelificante e espessante vegetal', en: 'Plant-based gelling agent and thickener' },
    whyUsed: {
      pt: 'Alternativa vegetal à gelatina animal em sobremesas, compotas, iogurtes, doces e gelatinas veganas.',
      en: 'Plant-based alternative to animal gelatin in desserts, jams, yogurts, sweets, and vegan jellies.'
    },
    simpleExplanation: {
      pt: 'Gelatina 100% vegetal feita a partir de algas marinhas, rica em fibra solúvel e muito segura.',
      en: '100% plant-based gelling agent made from seaweed, rich in soluble fiber and very safe.'
    },
    kidsExplanation: {
      pt: 'É uma gelatina natural feita de algas do mar!',
      en: 'It is a natural jelly made from seaweeds!'
    },
    benefits: { pt: 'Origem vegetal (adequado a veganos) e atua como fibra alimentar não digerida.', en: 'Plant-derived (vegan-friendly) and acts as non-digestible dietary fiber.' },
    risks: {
      pt: 'A EFSA (2016) concluiu não haver preocupação de segurança. Quantidades muito grandes podem causar ligeiro desconforto abdominal devido ao teor de fibra.',
      en: 'EFSA (2016) concluded no safety concern. Very large intakes may cause mild abdominal discomfort due to fiber content.'
    },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2016).', en: 'No need for a numerical ADI (EFSA, 2016).' },
      thresholdNote: { pt: 'Não é absorvido intacto e apresenta excelente perfil toxicológico.', en: 'Not absorbed intact and displays an excellent toxicological profile.' },
      authority: 'EFSA',
      reviewYear: 2016
    },
    hazardVsExposureVsRisk: { pt: 'Sem toxicidade sistémica identificada; excelente margem de segurança.', en: 'No systemic toxicity identified; wide safety margin.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_BENEFICIAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of agar (E 406) as a food additive',
        year: 2016,
        authority: 'EFSA Journal 2016;14(12):4645',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2016.4645',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e407',
    code: 'E407',
    kind: 'additive',
    name: { pt: 'Carragenina', en: 'Carrageenan' },
    synonyms: ['carragenina', 'carrageninas', 'carragenatos', 'carrageenan', 'e407', 'e 407', 'e407a'],
    origin: { pt: 'Polissacarídeo extraído de algas vermelhas (Chondrus crispus, Eucheuma).', en: 'Polysaccharide extracted from red seaweeds (Chondrus crispus, Eucheuma).' },
    technologicalFunction: { pt: 'Espessante, gelificante e estabilizador', en: 'Thickener, gelling agent, and stabilizer' },
    whyUsed: {
      pt: 'Mantém o cacau em suspensão nos leites achocolatados, dá cremosidade a natas, pudins, gelados, sobremesas vegetais e retém humidade em fiambres.',
      en: 'Keeps cocoa suspended in chocolate milk, adds creaminess to creams, puddings, ice cream, plant desserts, and retains moisture in deli meats.'
    },
    simpleExplanation: {
      pt: 'Espessante extraído de algas muito usado em leites achocolatados, natas, pudins e fiambre. A EFSA mantém uma DDA temporária enquanto aguarda dados adicionais sobre a sua fração de baixo peso molecular.',
      en: 'Seaweed-derived thickener common in chocolate milks, creams, puddings, and ham. EFSA maintains a temporary ADI while awaiting further data on its low-molecular-weight fraction.'
    },
    kidsExplanation: {
      pt: 'Vem de algas e deixa o leite com chocolate e os pudins cremosos; convém variar a alimentação sem excesso de sobremesas embaladas.',
      en: 'Comes from seaweed and makes chocolate milk and puddings creamy; it is best to vary packaged desserts.'
    },
    benefits: { pt: 'Permite textura cremosa com menor teor de gordura.', en: 'Delivers creamy texture with less fat.' },
    risks: {
      pt: 'A carragenina degradada (poligenano, não autorizada em alimentos) é inflamatória em modelos animais; na versão alimentar intacta, a EFSA (2018) pediu mais evidência sobre a estabilidade e tolerância intestinal em pessoas sensíveis.',
      en: 'Degraded carrageenan (poligeenan, banned in food) is inflammatory in animal models; for intact food-grade carrageenan, EFSA (2018) requested further data on stability and gut tolerance in sensitive individuals.'
    },
    relevantQuantities: { pt: 'Limitada na fração de baixo peso molecular (<5% abaixo de 50 kDa) pela especificação UE.', en: 'EU specification restricts low-molecular-weight fraction (<5% below 50 kDa).' },
    adi: {
      mgPerKgBwDay: 75,
      text: { pt: '75 mg/kg de peso corporal/dia (DDA temporária de grupo para E407 + E407a, EFSA 2018).', en: '75 mg/kg body weight/day (temporary group ADI for E407 + E407a, EFSA 2018).' },
      thresholdNote: {
        pt: 'A EFSA manteve o estatuto temporário da DDA em 2018 por incertezas na base de dados científica; crianças com alto consumo podem aproximar-se do limite.',
        en: 'EFSA kept the ADI temporary in 2018 due to database uncertainties; high-consuming children may approach the limit.'
      },
      authority: 'EFSA',
      reviewYear: 2018
    },
    hazardVsExposureVsRisk: {
      pt: 'Importa distinguir carragenina alimentar intacta de poligenano degradado. Ainda assim, estudos preliminares em intestino sensível e a DDA temporária da EFSA justificam consumo moderado.',
      en: 'Intact food-grade carrageenan differs from degraded poligeenan. Still, preliminary gut-sensitivity findings and EFSA’s temporary ADI justify moderation.'
    },
    populationGroups: {
      children: {
        pt: 'Evitar acumulação diária de vários produtos com carragenina em crianças pequenas.',
        en: 'Avoid daily stacking of multiple carrageenan-containing products in young children.'
      },
      pregnancy: null,
      specificSensitivities: {
        pt: 'Algumas pessoas com doença inflamatória intestinal ou cólon irritável relatam melhor tolerância ao reduzir espessantes como E407.',
        en: 'Some people with inflammatory bowel disease or IBS report better comfort when reducing thickeners like E407.'
      }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — DDA temporária EFSA 2018',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'MODERATE',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of carrageenan (E 407) and processed Eucheuma seaweed (E 407a) as food additives',
        year: 2018,
        authority: 'EFSA Journal 2018;16(4):5238',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2018.5238',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e410',
    code: 'E410',
    kind: 'additive',
    name: { pt: 'Goma de alfarroba', en: 'Locust bean gum' },
    synonyms: ['goma de alfarroba', 'farinha de semente de alfarroba', 'locust bean gum', 'carob bean gum', 'e410', 'e 410'],
    origin: { pt: 'Fibra solúvel natural extraída das sementes da alfarrobeira (Ceratonia siliqua), árvore típica do Algarve e Mediterrâneo.', en: 'Natural soluble fiber extracted from seeds of the carob tree (Ceratonia siliqua), native to the Algarve and Mediterranean.' },
    technologicalFunction: { pt: 'Espessante e estabilizador natural', en: 'Natural thickener and stabilizer' },
    whyUsed: {
      pt: 'Dá cremosidade e evita cristais de gelo em gelados, iogurtes, queijos frescos, sobremesas e bebidas vegetais.',
      en: 'Adds creaminess and prevents ice crystals in ice cream, yogurts, cream cheese, desserts, and plant-based drinks.'
    },
    simpleExplanation: {
      pt: 'Fibra natural das sementes de alfarroba usada como espessante muito seguro em gelados, iogurtes e queijos.',
      en: 'Natural fiber from carob seeds used as a very safe thickener in ice cream, yogurts, and cheeses.'
    },
    kidsExplanation: {
      pt: 'Vem das sementes da alfarrobeira e deixa os gelados e iogurtes bem cremosos!',
      en: 'Comes from carob tree seeds and makes ice creams and yogurts extra creamy!'
    },
    benefits: { pt: 'Fibra vegetal natural bem tolerada e sem preocupações toxicológicas para a população geral.', en: 'Well-tolerated natural plant fiber with no toxicological concern for the general population.' },
    risks: {
      pt: 'A EFSA (2017) confirmou ausência de preocupação de segurança na população geral (exceto avaliação específica em lactentes com menos de 12 semanas).',
      en: 'EFSA (2017) confirmed no safety concern for the general population (separate assessment applies to infants under 12 weeks).'
    },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2017).', en: 'No need for a numerical ADI (EFSA, 2017).' },
      thresholdNote: { pt: 'Não é absorvida no intestino; fermentada parcialmente pela microbiota como fibra.', en: 'Not absorbed in the gut; partially fermented by gut microbiota as fiber.' },
      authority: 'EFSA',
      reviewYear: 2017
    },
    hazardVsExposureVsRisk: { pt: 'Risco muito baixo em crianças (>12 semanas) e adultos; doses muito elevadas podem causar gases ligeiros.', en: 'Very low risk in children (>12 weeks) and adults; very high intakes may cause mild bloating.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_BENEFICIAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of locust bean gum (E 410) as a food additive',
        year: 2017,
        authority: 'EFSA Journal 2017;15(1):4646',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2017.4646',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e414',
    code: 'E414',
    kind: 'additive',
    name: { pt: 'Goma arábica (Goma de acácia)', en: 'Acacia gum (Gum arabic)' },
    synonyms: ['goma arabica', 'goma de acacia', 'acacia gum', 'gum arabic', 'e414', 'e 414'],
    origin: { pt: 'Seiva seca natural recolhida de árvores do género Acacia (Senegal, Sudão e Sahel).', en: 'Natural dried sap harvested from Acacia trees.' },
    technologicalFunction: { pt: 'Emulsionante, estabilizador e fibra solúvel', en: 'Emulsifier, stabilizer, and soluble fiber' },
    whyUsed: {
      pt: 'Estabiliza aromas em refrigerantes, dá brilho e textura a gomas, drageias de chocolate, pastilhas e adiciona fibra a barras.',
      en: 'Stabilizes flavors in soft drinks, glazes candies and chocolate dragées, and adds soluble fiber to snack bars.'
    },
    simpleExplanation: {
      pt: 'Resina vegetal natural muito rica em fibra solúvel (prebiótica), usada em bebidas, gomas e revestimentos de chocolate.',
      en: 'Natural plant gum rich in prebiotic soluble fiber, used in drinks, gummies, and chocolate coatings.'
    },
    kidsExplanation: {
      pt: 'Vem da seiva natural de árvores e ajuda a segurar os sabores nas bebidas e a dar brilho aos doces.',
      en: 'Comes from natural tree sap and helps hold flavors in drinks and shine on treats.'
    },
    benefits: { pt: 'Fibra solúvel fermentável bem tolerada e com excelente perfil de segurança.', en: 'Well-tolerated fermentable soluble fiber with an excellent safety profile.' },
    risks: { pt: 'A EFSA (2017) confirmou ausência de preocupação de segurança. Em doses muito elevadas pode causar flatulência ligeira.', en: 'EFSA (2017) confirmed no safety concern. Very high doses may cause mild flatulence.' },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2017).', en: 'No need for a numerical ADI (EFSA, 2017).' },
      thresholdNote: { pt: 'A EFSA concluiu não haver risco toxicológico nos usos e níveis reportados.', en: 'EFSA concluded no toxicological risk at reported uses and levels.' },
      authority: 'EFSA',
      reviewYear: 2017
    },
    hazardVsExposureVsRisk: { pt: 'Risco negligenciável na dieta habitual.', en: 'Negligible risk in everyday diets.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_BENEFICIAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of acacia gum (E 414) as a food additive',
        year: 2017,
        authority: 'EFSA Journal 2017;15(4):4741',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2017.4741',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e418',
    code: 'E418',
    kind: 'additive',
    name: { pt: 'Goma gelana', en: 'Gellan gum' },
    synonyms: ['goma gelana', 'gellan gum', 'e418', 'e 418'],
    origin: { pt: 'Polissacarídeo produzido por fermentação natural com a bactéria Sphingomonas elodea.', en: 'Polysaccharide produced by natural fermentation using Sphingomonas elodea.' },
    technologicalFunction: { pt: 'Estabilizador e gelificante', en: 'Stabilizer and gelling agent' },
    whyUsed: {
      pt: 'Mantém o cálcio e as proteínas em suspensão em bebidas vegetais (amêndoa, aveia, soja) sem espessar demasiado o líquido.',
      en: 'Keeps added calcium and proteins suspended in plant-based milks (almond, oat, soy) without making them overly thick.'
    },
    simpleExplanation: {
      pt: 'Estabilizador muito usado em bebidas vegetais fortificadas com cálcio para evitar que o cálcio se deposite no fundo do pacote.',
      en: 'Stabilizer widely used in calcium-fortified plant milks so calcium does not settle at the bottom of the carton.'
    },
    kidsExplanation: {
      pt: 'Mantém o cálcio bem misturado nas bebidas vegetais de aveia ou amêndoa!',
      en: 'Keeps calcium evenly mixed inside oat or almond drinks!'
    },
    benefits: { pt: 'Eficaz em concentrações muito baixas e adequado a dietas veganas.', en: 'Effective at very low concentrations and suitable for vegan diets.' },
    risks: { pt: 'A EFSA (2018) concluiu não haver preocupação de segurança nos usos autorizados.', en: 'EFSA (2018) concluded there is no safety concern at authorized uses.' },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE; usado normalmente abaixo de 0,05%.', en: 'Permitted quantum satis in EU Group I; typically used below 0.05%.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2018).', en: 'No need for a numerical ADI (EFSA, 2018).' },
      thresholdNote: { pt: 'Não é absorvida no trato gastrointestinal e apresentou segurança consistente nos estudos avaliados pela EFSA.', en: 'Not absorbed in the GI tract and showed consistent safety in EFSA-reviewed studies.' },
      authority: 'EFSA',
      reviewYear: 2018
    },
    hazardVsExposureVsRisk: { pt: 'Exposição muito baixa e perfil toxicológico favorável.', en: 'Very low exposure and favorable toxicological profile.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of gellan gum (E 418) as a food additive',
        year: 2018,
        authority: 'EFSA Journal 2018;16(6):5296',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2018.5296',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e422',
    code: 'E422',
    kind: 'additive',
    name: { pt: 'Glicerol (Glicerina)', en: 'Glycerol' },
    synonyms: ['glicerol', 'glicerina', 'glycerol', 'glycerin', 'e422', 'e 422'],
    origin: { pt: 'Obtido de óleos vegetais (colza, soja, palma) ou de gorduras; também produzido naturalmente pelo metabolismo humano.', en: 'Derived from vegetable oils (rapeseed, soy, palm) or fats; also naturally produced in human metabolism.' },
    technologicalFunction: { pt: 'Humectante e estabilizador', en: 'Humectant and stabilizer' },
    whyUsed: {
      pt: 'Mantém bolos embalados, barras proteicas, pão macio e pastelaria húmidos por mais tempo; também usado em granizados sem açúcar.',
      en: 'Keeps packaged cakes, protein bars, soft bread, and pastries moist for longer; also used in sugar-free slush ice drinks.'
    },
    simpleExplanation: {
      pt: 'Humectante que impede bolos embalados e barras de secarem. Muito seguro em pastelaria; atenção especial apenas a granizados com glicerol em crianças pequenas.',
      en: 'Humectant that keeps packaged cakes and bars moist. Very safe in baked goods; specific caution applies only to glycerol slush drinks in young children.'
    },
    kidsExplanation: {
      pt: 'Mantém bolos fofinhos, mas crianças pequenas devem evitar granizados "sem açúcar" feitos com muito glicerol.',
      en: 'Keeps cakes soft, though young children should avoid sugar-free slush drinks made with high glycerol.'
    },
    benefits: { pt: 'Preserva a maciez sem necessidade de excesso de açúcar ou gorduras saturadas.', en: 'Preserves softness without excess sugar or saturated fat.' },
    risks: {
      pt: 'A EFSA (2017) não encontrou preocupação toxicológica geral. Contudo, a ingestão rápida de doses agudas elevadas (ex.: granizados de gelo) pode causar náuseas, hipoglicemia ou cefaleias em crianças pequenas.',
      en: 'EFSA (2017) found no general toxicological concern. However, rapid high acute intake (e.g., slush ice drinks) can cause nausea, headaches, or hypoglycemia in young children.'
    },
    relevantQuantities: { pt: 'Autorizado quantum satis no Grupo I da UE.', en: 'Authorized quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2017).', en: 'No need for a numerical ADI (EFSA, 2017).' },
      thresholdNote: { pt: 'A EFSA estimou que doses agudas acima de ~125 mg/kg/hora podem induzir sintomas transitórios (tonturas/náuseas).', en: 'EFSA estimated acute doses above ~125 mg/kg/hour may cause transient symptoms (dizziness/nausea).' },
      authority: 'EFSA',
      reviewYear: 2017
    },
    hazardVsExposureVsRisk: {
      pt: 'Em bolos e barras comuns a exposição é baixa e segura; o risco agudo surge em bebidas geladas/granizados sem açúcar consumidos rapidamente por crianças pequenas.',
      en: 'Exposure in regular cakes and bars is low and safe; acute risk occurs in sugar-free slush drinks consumed rapidly by young children.'
    },
    populationGroups: {
      children: {
        pt: 'Evitar granizados com glicerol em crianças pequenas; em pastelaria comum o risco é baixo.',
        en: 'Avoid glycerol slush drinks in young children; risk in regular bakery goods is low.'
      },
      pregnancy: null,
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of glycerol (E 422) as a food additive',
        year: 2017,
        authority: 'EFSA Journal 2017;15(3):4720',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2017.4720',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e460',
    code: 'E460',
    kind: 'additive',
    name: { pt: 'Celulose (Microcristalina / Em pó)', en: 'Cellulose (Microcrystalline / Powdered)' },
    synonyms: ['celulose', 'celulose microcristalina', 'cellulose', 'microcrystalline cellulose', 'e460', 'e 460', 'e460i', 'e460ii'],
    origin: { pt: 'Fibra insolúvel purificada a partir de polpa vegetal (madeira ou algodão).', en: 'Insoluble fiber purified from plant pulp (wood or cotton).' },
    technologicalFunction: { pt: 'Antiaglomerante, agente de volume e estabilizador', en: 'Anti-caking agent, bulking agent, and stabilizer' },
    whyUsed: {
      pt: 'Evita que queijo ralado cole no pacote, estabiliza molhos com menos gordura e dá corpo a pães ricos em fibra.',
      en: 'Prevents shredded cheese from clumping, stabilizes reduced-fat sauces, and adds bulk to high-fiber breads.'
    },
    simpleExplanation: {
      pt: 'Fibra vegetal insolúvel purificada, muito usada em queijo ralado para os fios não colarem uns aos outros. Passa pelo intestino sem ser absorvida.',
      en: 'Purified insoluble plant fiber widely used in shredded cheese to prevent clumping. Passes through the gut unabsorbed.'
    },
    kidsExplanation: {
      pt: 'É uma fibra natural das plantas que evita que o queijo ralado fique todo colado no pacote!',
      en: 'It is a natural plant fiber that keeps grated cheese from sticking together in the bag!'
    },
    benefits: { pt: 'Inerte, sem calorias digeríveis e muito segura.', en: 'Inert, provides no digestible calories, and very safe.' },
    risks: { pt: 'A EFSA (2018) concluiu não haver preocupação de segurança nos usos reportados.', en: 'EFSA (2018) concluded there is no safety concern at reported uses.' },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2018).', en: 'No need for a numerical ADI (EFSA, 2018).' },
      thresholdNote: { pt: 'Avaliada no grupo das celuloses pela EFSA em 2018 com elevado perfil de segurança.', en: 'Evaluated in the cellulose group by EFSA in 2018 with a strong safety profile.' },
      authority: 'EFSA',
      reviewYear: 2018
    },
    hazardVsExposureVsRisk: { pt: 'Não é absorvida nem metabolizada; risco toxicológico negligenciável.', en: 'Neither absorbed nor metabolized; negligible toxicological risk.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of celluloses E 460(i), E 460(ii), E 461, E 462, E 463, E 464, E 465, E 466, E 468 and E 469 as food additives',
        year: 2018,
        authority: 'EFSA Journal 2018;16(1):5047',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2018.5047',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e466',
    code: 'E466',
    kind: 'additive',
    name: { pt: 'Carboximetilcelulose (Goma de celulose)', en: 'Carboxymethyl cellulose (Cellulose gum)' },
    synonyms: ['carboximetilcelulose', 'goma de celulose', 'cmc', 'carboxymethyl cellulose', 'cellulose gum', 'e466', 'e 466'],
    origin: { pt: 'Derivado quimicamente modificado da celulose vegetal.', en: 'Chemically modified derivative of plant cellulose.' },
    technologicalFunction: { pt: 'Espessante e estabilizador', en: 'Thickener and stabilizer' },
    whyUsed: {
      pt: 'Confere cremosidade a gelados, pão sem glúten, molhos, tortilhas, bebidas lácteas e bolos embalados.',
      en: 'Gives creaminess to ice cream, gluten-free bread, sauces, tortillas, dairy drinks, and packaged cakes.'
    },
    simpleExplanation: {
      pt: 'Espessante derivado da celulose muito usado em gelados, molhos e pão sem glúten. A EFSA considerou-o seguro, mas estudos humanos recentes investigam efeitos na microbiota intestinal em doses elevadas.',
      en: 'Cellulose-derived thickener common in ice cream, sauces, and gluten-free bread. Deemed safe by EFSA, though recent human trials investigate gut-microbiota effects at high doses.'
    },
    kidsExplanation: {
      pt: 'Deixa gelados e pão sem glúten mais macios; faz parte de alimentos processados que convém equilibrar com comida fresca.',
      en: 'Makes ice cream and gluten-free bread softer; common in processed foods best balanced with fresh meals.'
    },
    benefits: { pt: 'Essencial na textura de muitos produtos sem glúten e reduz cristais de gelo.', en: 'Key for texture in many gluten-free products and reduces ice crystals.' },
    risks: {
      pt: 'A EFSA (2018) concluiu não haver necessidade de DDA numérica, mas ensaios recentes em humanos com doses altas (15 g/dia) sugeriram alterações transitórias na microbiota e muco intestinal — ainda em investigação.',
      en: 'EFSA (2018) saw no need for a numerical ADI, yet recent high-dose human feeding trials (15 g/day) suggested transient gut microbiota and mucus shifts — still under research.'
    },
    relevantQuantities: { pt: 'Permitido quantum satis na UE; a exposição alimentar real é muito inferior aos 15 g/dia testados em ensaios experimentais.', en: 'Permitted quantum satis in the EU; typical dietary intake is far below the 15 g/day used in experimental trials.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2018).', en: 'No need for a numerical ADI (EFSA, 2018).' },
      thresholdNote: { pt: 'A EFSA monitoriza novas publicações científicas sobre emulsionantes e microbiota intestinal.', en: 'EFSA monitors emerging scientific literature on emulsifiers and gut microbiota.' },
      authority: 'EFSA',
      reviewYear: 2018
    },
    hazardVsExposureVsRisk: {
      pt: 'Importa separar doses experimentais muito elevadas do consumo moderado real; ainda assim, quem tem sensibilidade intestinal pode preferir limitar o excesso de emulsionantes/espessantes.',
      en: 'High experimental doses differ from moderate everyday intake; still, people with gut sensitivity may choose to limit excess thickeners/emulsifiers.'
    },
    populationGroups: {
      children: null,
      pregnancy: null,
      specificSensitivities: {
        pt: 'Pessoas com doença inflamatória intestinal podem discutir com o seu médico a redução de aditivos como E466.',
        en: 'People with inflammatory bowel disease may discuss reducing additives like E466 with their clinician.'
      }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'MODERATE',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of celluloses E 460–E 469 as food additives',
        year: 2018,
        authority: 'EFSA Journal 2018;16(1):5047',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2018.5047',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e472b',
    code: 'E472b',
    kind: 'additive',
    name: { pt: 'Ésteres lácticos de mono e diglicéridos (LACTEM)', en: 'Lactic acid esters of mono- and diglycerides (LACTEM)' },
    synonyms: ['lactem', 'esteres lacticos de mono e digliceridos', 'e472b', 'e 472b'],
    origin: { pt: 'Derivado de gorduras vegetais (ou raramente animais) combinadas com ácido láctico.', en: 'Derived from vegetable (or rarely animal) fats combined with lactic acid.' },
    technologicalFunction: { pt: 'Emulsionante e arejador', en: 'Emulsifier and aerating agent' },
    whyUsed: {
      pt: 'Dá volume e estabilidade a mousses, bolos embalados, chantilly vegetal e gelados.',
      en: 'Adds volume and stability to mousses, packaged cakes, whipped toppings, and ice creams.'
    },
    simpleExplanation: {
      pt: 'Emulsionante industrial comum em sobremesas cremosas e pastelaria embalada. Marcador típico de alimentos ultraprocessados (NOVA 4), embora com boa segurança toxicológica.',
      en: 'Industrial emulsifier common in creamy desserts and packaged cakes. Typical marker of ultra-processed foods (NOVA 4), though toxicologically well tolerated.'
    },
    kidsExplanation: {
      pt: 'Ajuda mousses e bolos de pacote a ficarem fofinhos e cheios de ar.',
      en: 'Helps packaged mousses and cakes stay light and fluffy.'
    },
    benefits: { pt: 'Garante estrutura leve e estável em sobremesas batidas.', en: 'Ensures light, stable structure in whipped desserts.' },
    risks: {
      pt: 'A EFSA (2020) concluiu não haver necessidade de DDA numérica para E472b. É sobretudo um indicador de formulação ultraprocessada.',
      en: 'EFSA (2020) concluded no numerical ADI is needed for E472b. It is mainly a marker of ultra-processed formulation.'
    },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2020).', en: 'No need for a numerical ADI (EFSA, 2020).' },
      thresholdNote: { pt: 'Hidrolisado no intestino em ácidos gordos, glicerol e ácido láctico.', en: 'Hydrolyzed in the gut into fatty acids, glycerol, and lactic acid.' },
      authority: 'EFSA',
      reviewYear: 2020
    },
    hazardVsExposureVsRisk: { pt: 'Risco toxicológico direto muito baixo; avaliar o perfil nutricional global do alimento (açúcar/gordura saturada).', en: 'Very low direct toxicological risk; consider the overall nutritional profile (sugar/saturated fat).' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Reavaliação EFSA 2020',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of acetic acid, lactic acid, citric acid, tartaric acid, mono- and diacetyltartaric acid, mixed acetic and tartaric acid esters of mono- and diglycerides of fatty acids (E 472a–f) as food additives',
        year: 2020,
        authority: 'EFSA Journal 2020;18(3):6032',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2020.6032',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e472c',
    code: 'E472c',
    kind: 'additive',
    name: { pt: 'Ésteres cítricos de mono e diglicéridos (CITREM)', en: 'Citric acid esters of mono- and diglycerides (CITREM)' },
    synonyms: ['citrem', 'esteres citricos de mono e digliceridos', 'e472c', 'e 472c'],
    origin: { pt: 'Gorduras vegetais esterificadas com ácido cítrico.', en: 'Vegetable fats esterified with citric acid.' },
    technologicalFunction: { pt: 'Emulsionante e estabilizador', en: 'Emulsifier and stabilizer' },
    whyUsed: {
      pt: 'Estabiliza emulsões em margarinas, molhos, salsichas, bolos e fórmulas infantis especiais.',
      en: 'Stabilizes emulsions in margarines, sauces, sausages, cakes, and specialized infant formulas.'
    },
    simpleExplanation: {
      pt: 'Emulsionante que liga água e gordura de forma estável; digerido pelo organismo nos seus componentes básicos (ácido cítrico e gorduras).',
      en: 'Emulsifier that binds water and fat smoothly; digested into its basic components (citric acid and fats).'
    },
    kidsExplanation: {
      pt: 'Ajuda a misturar água e gordura em molhos e cremes para não se separarem.',
      en: 'Helps mix water and oil smoothly in sauces and spreads.'
    },
    benefits: { pt: 'Evita separação de fases e salpicos em cremes de barrar.', en: 'Prevents phase separation and spattering in spreads.' },
    risks: { pt: 'A EFSA (2020) concluiu não haver preocupação de segurança na população geral.', en: 'EFSA (2020) concluded no safety concern for the general population.' },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2020).', en: 'No need for a numerical ADI (EFSA, 2020).' },
      thresholdNote: { pt: 'Decomposto na digestão em citrato, glicerol e ácidos gordos.', en: 'Broken down during digestion into citrate, glycerol, and fatty acids.' },
      authority: 'EFSA',
      reviewYear: 2020
    },
    hazardVsExposureVsRisk: { pt: 'Baixo risco toxicológico direto; costuma acompanhar produtos processados.', en: 'Low direct toxicological risk; typically appears in processed foods.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Reavaliação EFSA 2020',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of E 472a–f esters of mono- and diglycerides of fatty acids as food additives',
        year: 2020,
        authority: 'EFSA Journal 2020;18(3):6032',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2020.6032',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e472e',
    code: 'E472e',
    kind: 'additive',
    name: { pt: 'Ésteres mono e diacetiltartáricos (DATEM)', en: 'DATEM (Mono- and diacetyl tartaric acid esters)' },
    synonyms: ['datem', 'esteres mono e diacetiltartaricos', 'e472e', 'e 472e'],
    origin: { pt: 'Obtido de gorduras vegetais combinadas com ácido tartárico e ácido acético.', en: 'Derived from vegetable fats combined with tartaric acid and acetic acid.' },
    technologicalFunction: { pt: 'Emulsionante e melhorante de panificação', en: 'Emulsifier and dough conditioner' },
    whyUsed: {
      pt: 'Extremamente frequente em pão de forma, pão de hambúrguer, pão pré-cozido e pastelaria industrial para reforçar a rede de glúten e aumentar o volume.',
      en: 'Very common in sliced bread, burger buns, par-baked bread, and industrial pastries to strengthen gluten and boost volume.'
    },
    simpleExplanation: {
      pt: 'Melhorante clássico do pão industrial e embalado que o deixa maior e mais fofo. É um marcador típico de pão ultraprocessado (NOVA 4).',
      en: 'Classic industrial bread conditioner that increases loft and softness. A typical marker of ultra-processed bread (NOVA 4).'
    },
    kidsExplanation: {
      pt: 'É um ingrediente usado no pão de fábrica para ficar maior e mais fofinho.',
      en: 'An ingredient used in factory bread to make it taller and softer.'
    },
    benefits: { pt: 'Melhora a elasticidade da massa e reduz desperdício por envelhecimento precoce do pão.', en: 'Improves dough elasticity and slows staling.' },
    risks: {
      pt: 'A EFSA (2020) associou a segurança do E472e à DDA de grupo do ácido L(+)-tartárico (240 mg/kg/dia), concluindo que a exposição europeia não levanta preocupações de segurança.',
      en: 'EFSA (2020) linked E472e safety to the L(+)-tartaric acid group ADI (240 mg/kg/day), concluding EU exposure raises no safety concern.'
    },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: 240,
      text: { pt: 'Integrado na DDA de grupo do ácido L(+)-tartárico: 240 mg/kg/dia (EFSA, 2020).', en: 'Included in L(+)-tartaric acid group ADI: 240 mg/kg/day (EFSA, 2020).' },
      thresholdNote: { pt: 'Exposição estimada na UE fica bem abaixo do limite.', en: 'Estimated EU exposure remains well below the limit.' },
      authority: 'EFSA',
      reviewYear: 2020
    },
    hazardVsExposureVsRisk: { pt: 'Risco toxicológico direto baixo; a sua presença ajuda apenas a distinguir pão artesanal (farinha, água, fermento, sal) de pão industrial.', en: 'Low direct toxicological risk; its presence mainly helps distinguish artisan bread from industrial bread.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Reavaliação EFSA 2020',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of E 472a–f esters of mono- and diglycerides of fatty acids as food additives',
        year: 2020,
        authority: 'EFSA Journal 2020;18(3):6032',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2020.6032',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e476',
    code: 'E476',
    kind: 'additive',
    name: { pt: 'Polirricinoleato de poliglicerol (PGPR)', en: 'Polyglycerol polyricinoleate (PGPR)' },
    synonyms: ['polirricinoleato de poliglicerol', 'pgpr', 'polyglycerol polyricinoleate', 'e476', 'e 476'],
    origin: { pt: 'Emulsionante sintetizado a partir de glicerol e ácidos gordos do óleo de rícino.', en: 'Emulsifier synthesized from glycerol and castor bean oil fatty acids.' },
    technologicalFunction: { pt: 'Emulsionante redutor de viscosidade', en: 'Viscosity-reducing emulsifier' },
    whyUsed: {
      pt: 'Muito comum em tabletes e coberturas de chocolate industrial porque permite reduzir a quantidade de manteiga de cacau (mais cara) mantendo o chocolate fluido nos moldes.',
      en: 'Very common in industrial chocolate bars and coatings because it reduces the need for pricier cocoa butter while keeping chocolate fluid in molds.'
    },
    simpleExplanation: {
      pt: 'Emulsionante usado frequentemente em chocolates e bolachas com cobertura de chocolate para substituir parte da manteiga de cacau. Seguro dentro da DDA.',
      en: 'Emulsifier often used in chocolate and chocolate-coated biscuits to replace part of the cocoa butter. Safe within its ADI.'
    },
    kidsExplanation: {
      pt: 'Ajuda o chocolate de fábrica a derreter facilmente nos moldes sem usar tanta manteiga de cacau.',
      en: 'Helps factory chocolate flow smoothly into molds using less cocoa butter.'
    },
    benefits: { pt: 'Reduz o teor total de gordura em alguns cremes de barrar e coberturas.', en: 'Can reduce total fat content in some spreads and coatings.' },
    risks: {
      pt: 'A EFSA (2017) aumentou a DDA de 7,5 para 25 mg/kg/dia após novos estudos, concluindo não haver preocupação de segurança na exposição europeia.',
      en: 'EFSA (2017) raised the ADI from 7.5 to 25 mg/kg/day after reviewing new studies, concluding no safety concern at EU exposure levels.'
    },
    relevantQuantities: { pt: 'Limite máximo na UE em produtos de cacau e chocolate: 5000 mg/kg.', en: 'EU maximum limit in cocoa and chocolate products: 5000 mg/kg.' },
    adi: {
      mgPerKgBwDay: 25,
      text: { pt: '25 mg/kg de peso corporal/dia (EFSA, 2017).', en: '25 mg/kg body weight/day (EFSA, 2017).' },
      thresholdNote: { pt: 'DDA revista em alta pela EFSA em 2017; exposição real fica claramente abaixo do limite.', en: 'ADI raised by EFSA in 2017; real-world exposure remains clearly below the limit.' },
      authority: 'EFSA',
      reviewYear: 2017
    },
    hazardVsExposureVsRisk: { pt: 'Risco toxicológico baixo; a principal diferença face a chocolates sem E476 é de qualidade gastronómica/receita (menos manteiga de cacau).', en: 'Low toxicological risk; main difference versus E476-free chocolate is recipe quality (less cocoa butter).' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Chocolates e cremes de barrar',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of polyglycerol polyricinoleate (E 476) as a food additive',
        year: 2017,
        authority: 'EFSA Journal 2017;15(3):4743',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2017.4743',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e491',
    code: 'E491',
    kind: 'additive',
    name: { pt: 'Monoestearato de sorbitano', en: 'Sorbitan monostearate' },
    synonyms: ['monoestearato de sorbitano', 'sorbitan monostearate', 'span 60', 'e491', 'e 491'],
    origin: { pt: 'Éster sintético obtido a partir de sorbitol e ácido esteárico (geralmente vegetal).', en: 'Synthetic ester made from sorbitol and stearic acid (usually vegetable).' },
    technologicalFunction: { pt: 'Emulsionante e estabilizador', en: 'Emulsifier and stabilizer' },
    whyUsed: {
      pt: 'Usado em fermento seco de padeiro, pastelaria industrial, coberturas de chocolate (evita manchas esbranquiçadas) e chantilly vegetal.',
      en: 'Used in dry baker’s yeast, industrial pastries, chocolate coatings (prevents fat bloom), and whipped toppings.'
    },
    simpleExplanation: {
      pt: 'Emulsionante sintético usado em bolos embalados, coberturas de chocolate e fermento seco. A EFSA reduziu a sua DDA de grupo em 2017.',
      en: 'Synthetic emulsifier used in packaged cakes, chocolate coatings, and dry yeast. EFSA lowered its group ADI in 2017.'
    },
    kidsExplanation: {
      pt: 'Emulsionante usado em bolos e coberturas industriais para ficarem lisos e brilhantes.',
      en: 'Emulsifier used in factory cakes and coatings to keep them smooth and glossy.'
    },
    benefits: { pt: 'Mantém brilho em coberturas e reidratação estável em fermento seco.', en: 'Maintains gloss on coatings and stable rehydration in dry yeast.' },
    risks: {
      pt: 'A EFSA (2017) reduziu a DDA de grupo de 25 para 10 mg/kg/dia; crianças com alto consumo de pastelaria embalada podem aproximar-se ou ultrapassar o limite em cenários conservadores.',
      en: 'EFSA (2017) lowered the group ADI from 25 to 10 mg/kg/day; children eating large amounts of packaged baked goods may approach or exceed it in conservative scenarios.'
    },
    relevantQuantities: { pt: 'Limites máximos definidos por categoria no Reg. (CE) 1333/2008.', en: 'Maximum limits set by category under Reg. (EC) 1333/2008.' },
    adi: {
      mgPerKgBwDay: 10,
      text: { pt: '10 mg/kg de peso corporal/dia (DDA de grupo para E491–E495, EFSA 2017).', en: '10 mg/kg body weight/day (group ADI for E491–E495, EFSA 2017).' },
      thresholdNote: { pt: 'DDA reduzida em 2017 pela EFSA; recomendada moderação em pastelaria industrial.', en: 'ADI lowered in 2017 by EFSA; moderation advised in industrial baked goods.' },
      authority: 'EFSA',
      reviewYear: 2017
    },
    hazardVsExposureVsRisk: { pt: 'Em fermento de pão a exposição é mínima; a exposição mais relevante ocorre em bolos e sobremesas embaladas consumidos diariamente.', en: 'Exposure from baker’s yeast is minimal; main exposure comes from daily intake of packaged cakes and desserts.' },
    populationGroups: {
      children: {
        pt: 'Moderar o consumo frequente de bolos e coberturas embaladas com E491.',
        en: 'Moderate frequent consumption of packaged cakes and coatings with E491.'
      },
      pregnancy: null,
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — DDA revista EFSA 2017',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of sorbitan monostearate (E 491), sorbitan tristearate (E 492), sorbitan monolaurate (E 493), sorbitan monooleate (E 494) and sorbitan monopalmitate (E 495) when used as food additives',
        year: 2017,
        authority: 'EFSA Journal 2017;15(5):4788',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2017.4788',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  }
];

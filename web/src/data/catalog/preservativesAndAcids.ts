import type { CatalogEntry } from '../../types/lume';

const REV_DATE = '2026-12-23';
const CHANGELOG_V21 = [
  '2026-12-23: Ficha adicionada na expansão LUME Science v2.1.0 com referências primárias verificadas (EFSA/OMS/JECFA/EUR-Lex).'
];

export const PRESERVATIVES_AND_ACIDS_CATALOG: CatalogEntry[] = [
  {
    id: 'add-e200',
    code: 'E200',
    kind: 'additive',
    name: { pt: 'Ácido sórbico', en: 'Sorbic acid' },
    synonyms: ['acido sorbico', 'sorbic acid', 'e200', 'e 200', 'sorbato'],
    origin: {
      pt: 'Isolado originalmente das bagas da tramazeira (Sorbus aucuparia); atualmente obtido sobretudo por síntese química controlada.',
      en: 'Originally isolated from rowan berries (Sorbus aucuparia); currently produced mainly via controlled chemical synthesis.'
    },
    technologicalFunction: { pt: 'Conservante antifúngico', en: 'Antifungal preservative' },
    whyUsed: {
      pt: 'Inibe o crescimento de bolores e leveduras em queijos fatiados, pão embalado, molhos e sobremesas.',
      en: 'Inhibits mold and yeast growth in sliced cheeses, packaged bread, sauces, and desserts.'
    },
    simpleExplanation: {
      pt: 'Conservante muito comum na UE para impedir que o pão, queijos e molhos ganhem bolor rapidamente.',
      en: 'Widely used EU preservative that prevents bread, cheeses, and sauces from developing mold quickly.'
    },
    kidsExplanation: {
      pt: 'Ajuda o queijo e o pão embalado a não ganharem bolor antes do tempo.',
      en: 'Helps packaged cheese and bread stay free from mold for longer.'
    },
    benefits: {
      pt: 'Reduz o desperdício alimentar e previne a formação de micotoxinas produzidas por bolores.',
      en: 'Reduces food waste and helps prevent mold-derived mycotoxins.'
    },
    risks: {
      pt: 'Perfil toxicológico favorável dentro da DDA. Em pessoas sensíveis pode raramente causar irritação cutânea leve por contacto.',
      en: 'Favorable toxicological profile within the ADI. Rarely, sensitive individuals may experience mild contact skin irritation.'
    },
    relevantQuantities: {
      pt: 'Sujeito a limites máximos por categoria no Regulamento (CE) n.º 1333/2008. O rótulo indica a presença, mas não a quantidade exata.',
      en: 'Subject to category maximum limits under Regulation (EC) No 1333/2008. Labels declare presence, not exact amount.'
    },
    adi: {
      mgPerKgBwDay: 11,
      text: { pt: '11 mg/kg de peso corporal/dia (DDA de grupo para E200 + E202).', en: '11 mg/kg body weight/day (group ADI for E200 + E202).' },
      thresholdNote: {
        pt: 'A EFSA (2019) elevou a DDA temporária de 3 para a DDA definitiva de 11 mg/kg/dia após novos dados toxicológicos.',
        en: 'EFSA (2019) raised the temporary ADI from 3 to a full group ADI of 11 mg/kg/day after reviewing new toxicological data.'
      },
      authority: 'EFSA',
      reviewYear: 2019
    },
    hazardVsExposureVsRisk: {
      pt: 'A exposição habitual na população europeia situa-se abaixo da DDA de grupo (11 mg/kg/dia); apenas grandes consumidores de vários produtos conservados se aproximam do limite.',
      en: 'Typical European dietary exposure remains below the 11 mg/kg/day group ADI; only high consumers of multiple preserved foods approach the limit.'
    },
    populationGroups: {
      children: {
        pt: 'Crianças com elevado consumo de bebidas e pastelaria embalada podem ter exposição proporcionalmente maior pelo menor peso corporal.',
        en: 'Children with high intake of packaged pastries and drinks may have proportionally higher exposure due to lower body weight.'
      },
      pregnancy: null,
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Conservante autorizado com limites máximos',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Follow-up of the re-evaluation of sorbic acid (E 200) and potassium sorbate (E 202) as food additives',
        year: 2019,
        authority: 'EFSA Journal 2019;17(3):5625',
        studyType: { pt: 'Parecer científico e reavaliação toxicológica', en: 'Scientific opinion and toxicological re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2019.5625',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e210',
    code: 'E210',
    kind: 'additive',
    name: { pt: 'Ácido benzoico', en: 'Benzoic acid' },
    synonyms: ['acido benzoico', 'benzoic acid', 'e210', 'e 210', 'benzoatos'],
    origin: {
      pt: 'Ocorre naturalmente em pequenas quantidades em frutos como arandos e canela; a versão alimentar é produzida por síntese química.',
      en: 'Occurs naturally in small amounts in cranberries and cinnamon; food-grade E210 is produced via chemical synthesis.'
    },
    technologicalFunction: { pt: 'Conservante antimicrobiano', en: 'Antimicrobial preservative' },
    whyUsed: {
      pt: 'Impede a proliferação de leveduras, bolores e bactérias em alimentos ácidos como refrigerantes, pickles, molhos e compotas com menos açúcar.',
      en: 'Prevents yeast, mold, and bacterial growth in acidic foods such as soft drinks, pickles, sauces, and reduced-sugar jams.'
    },
    simpleExplanation: {
      pt: 'Conservante usado em bebidas e molhos ácidos para impedir fermentação e bolor.',
      en: 'Preservative used in acidic drinks and sauces to prevent fermentation and mold.'
    },
    kidsExplanation: {
      pt: 'Conservante que impede molhos e sumos ácidos de se estragarem depressa.',
      en: 'A preservative that keeps acidic sauces and drinks from spoiling quickly.'
    },
    benefits: {
      pt: 'Eficaz em meios ácidos, prolongando a segurança microbiológica de molhos e bebidas.',
      en: 'Effective in acidic media, extending the microbiological safety of sauces and beverages.'
    },
    risks: {
      pt: 'O consumo frequente de refrigerantes conservados com benzoatos pode aproximar crianças da DDA de grupo. Pode agravar sintomas em pessoas com intolerância a benzoatos ou urticária crónica.',
      en: 'Frequent intake of benzoate-preserved soft drinks may bring children close to the group ADI. May aggravate symptoms in benzoate-sensitive individuals.'
    },
    relevantQuantities: {
      pt: 'Limite típico em refrigerantes na UE até 150 mg/L. Sem quantidade declarada no rótulo não é possível calcular a exposição exata.',
      en: 'Typical EU soft drink limit up to 150 mg/L. Without label quantities, exact individual exposure cannot be calculated.'
    },
    adi: {
      mgPerKgBwDay: 5,
      text: { pt: '5 mg/kg de peso corporal/dia (DDA de grupo E210–E213, expresso em ácido benzoico).', en: '5 mg/kg body weight/day (group ADI E210–E213, expressed as benzoic acid).' },
      thresholdNote: {
        pt: 'A EFSA (2016) observou que crianças com consumo elevado de bebidas aromatizadas podem ultrapassar a DDA.',
        en: 'EFSA (2016) noted that children with high intake of flavored drinks may exceed the group ADI.'
      },
      authority: 'EFSA',
      reviewYear: 2016
    },
    hazardVsExposureVsRisk: {
      pt: 'O risco depende sobretudo do consumo acumulado de bebidas e molhos conservados. Em combinação com vitamina C e calor/luz, pode formar vestígios de benzeno (controlado pela indústria).',
      en: 'Risk depends primarily on cumulative intake of preserved drinks and sauces. Combined with ascorbic acid under heat/light, trace benzene formation is monitored by industry.'
    },
    populationGroups: {
      children: {
        pt: 'Evitar consumo diário elevado de refrigerantes com benzoatos em crianças pequenas devido ao menor peso corporal.',
        en: 'Avoid high daily intake of benzoate-containing soft drinks in young children due to lower body weight.'
      },
      pregnancy: null,
      specificSensitivities: {
        pt: 'Pessoas com urticária crónica ou sensibilidade a benzoatos podem preferir produtos sem E210–E213.',
        en: 'Individuals with chronic urticaria or benzoate sensitivity may prefer E210–E213-free products.'
      }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Limites máximos por categoria',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of benzoic acid (E 210), sodium benzoate (E 211), potassium benzoate (E 212) and calcium benzoate (E 213) as food additives',
        year: 2016,
        authority: 'EFSA Journal 2016;14(3):4433',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2016.4433',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e223',
    code: 'E223',
    kind: 'additive',
    name: { pt: 'Metabissulfito de sódio', en: 'Sodium metabisulphite' },
    synonyms: ['metabissulfito de sodio', 'sodium metabisulphite', 'sodium metabisulfite', 'sulfitos', 'e223', 'e 223'],
    origin: {
      pt: 'Sal inorgânico de enxofre produzido industrialmente; pertence ao grupo dos sulfitos (E220–E228).',
      en: 'Industrially produced inorganic sulfur salt belonging to the sulphites group (E220–E228).'
    },
    technologicalFunction: { pt: 'Conservante e antioxidante (sulfito)', en: 'Preservative and antioxidant (sulphite)' },
    whyUsed: {
      pt: 'Evita o escurecimento enzimático e o crescimento bacteriano em frutos secos, marisco (camarão), batatas processadas, vinho e cidra.',
      en: 'Prevents enzymatic browning and bacterial growth in dried fruit, crustaceans (shrimp), processed potatoes, wine, and cider.'
    },
    simpleExplanation: {
      pt: 'Um sulfito usado para conservar e impedir que camarões, frutos secos e batatas escureçam. É alergénio de declaração obrigatória na UE.',
      en: 'A sulphite used to preserve and prevent browning in shrimp, dried fruit, and potatoes. Mandatory EU allergen above 10 mg/kg or L.'
    },
    kidsExplanation: {
      pt: 'Impede alguns alimentos de escurecerem, mas pode incomodar quem tem asma ou alergia a sulfitos.',
      en: 'Stops certain foods from turning brown, but can trigger symptoms in people with asthma or sulphite sensitivity.'
    },
    benefits: {
      pt: 'Controla eficazmente a oxidação e bactérias indesejáveis em marisco e frutos desidratados.',
      en: 'Effectively controls oxidation and spoilage bacteria in shellfish and dried fruit.'
    },
    risks: {
      pt: 'Pode desencadear crises de asma ou reações de hipersensibilidade em pessoas sensíveis a sulfitos. A EFSA (2022) assinalou preocupações de segurança para grandes consumidores.',
      en: 'Can trigger asthma attacks or hypersensitivity reactions in sulphite-sensitive individuals. EFSA (2022) raised safety concerns for high consumers.'
    },
    relevantQuantities: {
      pt: 'Declaração obrigatória como alergénio na UE acima de 10 mg/kg ou 10 mg/L (expresso em SO2). Confirme sempre o rótulo físico.',
      en: 'Mandatory EU allergen labeling above 10 mg/kg or 10 mg/L (as SO2). Always verify the physical label.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: {
        pt: 'DDA anterior retirada pela EFSA (2022); avaliado por Margem de Exposição (MOE) com referência de 38 mg SO2 eq./kg/dia.',
        en: 'Previous ADI withdrawn by EFSA (2022); assessed via Margin of Exposure (MOE) using 38 mg SO2 eq./kg/day.'
      },
      thresholdNote: {
        pt: 'A EFSA concluiu em 2022 que a exposição estimada em grandes consumidores pode ser motivo de preocupação toxicológica.',
        en: 'EFSA concluded in 2022 that estimated exposure in high consumers could raise safety concerns.'
      },
      authority: 'EFSA',
      reviewYear: 2022
    },
    hazardVsExposureVsRisk: {
      pt: 'Perigo imediato relevante para asmáticos sensíveis a sulfitos; para a população geral, o risco aumenta com consumo frequente e cumulativo de alimentos ricos em sulfitos.',
      en: 'Immediate hazard for sulphite-sensitive asthmatics; for the general population, risk increases with frequent cumulative intake of sulphite-rich foods.'
    },
    populationGroups: {
      children: {
        pt: 'Crianças com elevado consumo de frutos secos ou batatas processadas com sulfitos podem apresentar margens de exposição reduzidas.',
        en: 'Children with high intake of sulphited dried fruit or processed potatoes may have reduced margins of exposure.'
      },
      pregnancy: null,
      specificSensitivities: {
        pt: 'Alergénio obrigatório na UE (Reg. 1169/2011). Pessoas com asma ou sensibilidade a sulfitos devem evitar e confirmar sempre o rótulo.',
        en: 'Mandatory EU allergen (Reg. 1169/2011). People with asthma or sulphite sensitivity should avoid and always check the physical label.'
      }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Reg. (CE) 1333/2008 e Reg. (UE) 1169/2011 (Anexo II — Alergénio obrigatório >10 mg/kg ou L)',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Follow-up of the re-evaluation of sulfur dioxide (E 220), sodium sulfite (E 221), sodium bisulfite (E 222), sodium metabisulfite (E 223), potassium metabisulfite (E 224), calcium sulfite (E 226), calcium bisulfite (E 227) and potassium bisulfite (E 228)',
        year: 2022,
        authority: 'EFSA Journal 2022;20(11):7594',
        studyType: { pt: 'Reavaliação toxicológica EFSA', en: 'EFSA toxicological re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2022.7594',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e224',
    code: 'E224',
    kind: 'additive',
    name: { pt: 'Metabissulfito de potássio', en: 'Potassium metabisulphite' },
    synonyms: ['metabissulfito de potassio', 'potassium metabisulphite', 'potassium metabisulfite', 'e224', 'e 224'],
    origin: {
      pt: 'Sal inorgânico de potássio e enxofre do grupo dos sulfitos (E220–E228).',
      en: 'Inorganic potassium-sulfur salt belonging to the sulphites group (E220–E228).'
    },
    technologicalFunction: { pt: 'Conservante e antioxidante (sulfito)', en: 'Preservative and antioxidant (sulphite)' },
    whyUsed: {
      pt: 'Muito usado em vinhos, cidras, vinagres, sumos concentrados e frutos secos para evitar oxidação e deterioração microbiana.',
      en: 'Commonly used in wine, cider, vinegars, concentrated juices, and dried fruits to prevent oxidation and microbial spoilage.'
    },
    simpleExplanation: {
      pt: 'Conservante da família dos sulfitos frequente em vinhos, vinagres e frutos secos. Declaração obrigatória como alergénio na UE.',
      en: 'A sulphite preservative frequently found in wine, vinegars, and dried fruit. Mandatory EU allergen declaration.'
    },
    kidsExplanation: {
      pt: 'Tipo de sulfito que conserva bebidas e frutos secos; pessoas com asma devem ter cuidado.',
      en: 'A type of sulphite used to preserve drinks and dried fruit; people with asthma should be cautious.'
    },
    benefits: {
      pt: 'Preserva a estabilidade microbiológica e a cor em bebidas fermentadas e frutos desidratados.',
      en: 'Preserves microbiological stability and color in fermented beverages and dried fruit.'
    },
    risks: {
      pt: 'Desencadeia broncospasmo ou reações alérgicas em pessoas sensíveis a sulfitos. Exposição elevada recorrente é alvo de atenção pela EFSA (2022).',
      en: 'Can trigger bronchospasm or hypersensitivity in sulphite-sensitive individuals. Recurrent high exposure was flagged by EFSA (2022).'
    },
    relevantQuantities: {
      pt: 'Obrigatório declarar acima de 10 mg/kg ou 10 mg/L (SO2). O rótulo não indica a dose exata presente.',
      en: 'Mandatory declaration above 10 mg/kg or 10 mg/L (SO2). Labels do not state the exact concentration.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: {
        pt: 'Avaliado pela EFSA (2022) via Margem de Exposição (MOE, ponto de referência 38 mg SO2 eq./kg/dia).',
        en: 'Assessed by EFSA (2022) via Margin of Exposure (MOE, reference point 38 mg SO2 eq./kg/day).'
      },
      thresholdNote: {
        pt: 'Grandes consumidores de vinho e frutos secos sulfitados podem atingir níveis que reduzem a margem de segurança.',
        en: 'High consumers of wine and sulphited dried fruit may reach levels that narrow the safety margin.'
      },
      authority: 'EFSA',
      reviewYear: 2022
    },
    hazardVsExposureVsRisk: {
      pt: 'O perigo agudo incide em asmáticos e sensíveis a sulfitos; na população geral o risco depende do consumo cumulativo total de E220–E228.',
      en: 'Acute hazard affects asthmatics and sulphite-sensitive people; in the general population risk depends on cumulative E220–E228 intake.'
    },
    populationGroups: {
      children: null,
      pregnancy: null,
      specificSensitivities: {
        pt: 'Alergénio obrigatório na UE (Reg. 1169/2011). Confirme sempre o rótulo físico em caso de asma ou sensibilidade a sulfitos.',
        en: 'Mandatory EU allergen (Reg. 1169/2011). Always verify the physical label if you have asthma or sulphite sensitivity.'
      }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Reg. (CE) 1333/2008 e Reg. (UE) 1169/2011 (Anexo II — Sulfitos)',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Follow-up of the re-evaluation of sulfur dioxide (E 220)–potassium bisulfite (E 228) as food additives',
        year: 2022,
        authority: 'EFSA Journal 2022;20(11):7594',
        studyType: { pt: 'Reavaliação toxicológica EFSA', en: 'EFSA toxicological re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2022.7594',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e251',
    code: 'E251',
    kind: 'additive',
    name: { pt: 'Nitrato de sódio', en: 'Sodium nitrate' },
    synonyms: ['nitrato de sodio', 'sodium nitrate', 'e251', 'e 251', 'nitratos'],
    origin: {
      pt: 'Sal mineral inorgânico; na dieta total, a maioria dos nitratos provém naturalmente de hortícolas, mas o E251 é adicionado em carnes curadas e alguns queijos.',
      en: 'Inorganic mineral salt; in the overall diet most nitrates come naturally from vegetables, whereas E251 is added to cured meats and certain cheeses.'
    },
    technologicalFunction: { pt: 'Conservante de cura', en: 'Curing preservative' },
    whyUsed: {
      pt: 'Converte-se lentamente em nitrito durante a maturação de enchidos, presuntos curados e certos queijos, protegendo contra Clostridium botulinum.',
      en: 'Slowly converts into nitrite during maturation of cured sausages, hams, and some cheeses, protecting against Clostridium botulinum.'
    },
    simpleExplanation: {
      pt: 'Conservante usado em enchidos, carnes curadas e alguns queijos maturados para travar bactérias perigosas como o botulismo.',
      en: 'Preservative used in cured meats, sausages, and some aged cheeses to block dangerous bacteria such as botulism.'
    },
    kidsExplanation: {
      pt: 'Usado em enchidos e carnes curadas para evitar micróbios perigosos, mas convém comer carnes processadas apenas de vez em quando.',
      en: 'Used in cured meats to prevent harmful germs, though processed meats should only be eaten occasionally.'
    },
    benefits: {
      pt: 'Previne o crescimento de Clostridium botulinum em carnes de cura longa.',
      en: 'Prevents Clostridium botulinum growth in long-cured meats.'
    },
    risks: {
      pt: 'Parte do nitrato ingerido converte-se em nitrito no organismo, podendo formar nitrosaminas (compostos potencialmente cancerígenos) sobretudo em carnes processadas ricas em aminas e ferro heme.',
      en: 'Part of ingested nitrate converts to nitrite in the body, which can form potentially carcinogenic nitrosamines, particularly in processed meats.'
    },
    relevantQuantities: {
      pt: 'A UE reduziu os limites máximos de nitratos/nitritos pelo Regulamento (UE) 2023/2108. O rótulo não revela a quantidade residual exata.',
      en: 'The EU lowered maximum nitrate/nitrite limits under Regulation (EU) 2023/2108. Labels do not disclose exact residual amounts.'
    },
    adi: {
      mgPerKgBwDay: 3.7,
      text: { pt: '3,7 mg/kg de peso corporal/dia (expresso em ião nitrato).', en: '3.7 mg/kg body weight/day (expressed as nitrate ion).' },
      thresholdNote: {
        pt: 'Como aditivo alimentar isolado, a exposição costuma ficar abaixo da DDA, mas a exposição total (incluindo água e vegetais) pode superá-la.',
        en: 'As a food additive alone, exposure is usually below the ADI, though total dietary exposure from all sources may exceed it.'
      },
      authority: 'EFSA',
      reviewYear: 2017
    },
    hazardVsExposureVsRisk: {
      pt: 'O contexto alimentar importa muito: em hortícolas os antioxidantes inibem nitrosaminas, enquanto em carnes processadas o consumo frequente está associado a maior risco colorretal (OMS/IARC).',
      en: 'Food matrix matters: antioxidants in vegetables inhibit nitrosamines, whereas frequent processed meat consumption is linked to higher colorectal risk (WHO/IARC).'
    },
    populationGroups: {
      children: {
        pt: 'Moderar o consumo frequente de enchidos e carnes curadas em crianças.',
        en: 'Moderate frequent consumption of cured meats and sausages in children.'
      },
      pregnancy: {
        pt: 'Evitar excesso de carnes processadas e seguir recomendações clínicas quanto a carnes curadas não cozinhadas.',
        en: 'Avoid excess processed meats and follow clinical guidance on uncooked cured meats.'
      },
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Reg. (CE) 1333/2008 alterado pelo Reg. (UE) 2023/2108 (limites reduzidos na UE)',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of sodium nitrate (E 251) and potassium nitrate (E 252) as food additives',
        year: 2017,
        authority: 'EFSA Journal 2017;15(6):4787',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2017.4787',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e252',
    code: 'E252',
    kind: 'additive',
    name: { pt: 'Nitrato de potássio', en: 'Potassium nitrate' },
    synonyms: ['nitrato de potassio', 'potassium nitrate', 'salitre', 'e252', 'e 252'],
    origin: {
      pt: 'Sal mineral inorgânico (historicamente conhecido como salitre), utilizado em cura tradicional e industrial de carnes.',
      en: 'Inorganic mineral salt (historically known as saltpeter), used in traditional and industrial meat curing.'
    },
    technologicalFunction: { pt: 'Conservante de cura', en: 'Curing preservative' },
    whyUsed: {
      pt: 'Atua como reservatório lento de nitrito na maturação de presuntos, chouriços, salames e alguns queijos duros.',
      en: 'Acts as a slow nitrite reservoir during maturation of cured hams, chorizo, salami, and certain hard cheeses.'
    },
    simpleExplanation: {
      pt: 'Conservante semelhante ao E251 usado em enchidos tradicionais, presuntos e alguns queijos maturados.',
      en: 'A preservative similar to E251 used in traditional sausages, cured hams, and some aged cheeses.'
    },
    kidsExplanation: {
      pt: 'Ajuda carnes curadas a não se estragarem, mas enchidos devem ser um alimento ocasional.',
      en: 'Helps keep cured meats safe during aging, though cured meats should be eaten only occasionally.'
    },
    benefits: {
      pt: 'Proteção antibotulínica essencial em produtos cárneos de maturação prolongada.',
      en: 'Essential anti-botulism protection in long-matured meat products.'
    },
    risks: {
      pt: 'A conversão em nitrito e potencial formação de nitrosaminas em carnes processadas justifica moderação no consumo de charcutaria.',
      en: 'Conversion to nitrite and potential nitrosamine formation in processed meats warrants moderating cured meat intake.'
    },
    relevantQuantities: {
      pt: 'Limites legais recentemente reduzidos na UE (Reg. UE 2023/2108). A quantidade exata não consta normalmente no rótulo.',
      en: 'EU legal limits were recently tightened (Reg. EU 2023/2108). Exact amounts are typically not listed on labels.'
    },
    adi: {
      mgPerKgBwDay: 3.7,
      text: { pt: '3,7 mg/kg de peso corporal/dia (expresso em ião nitrato).', en: '3.7 mg/kg body weight/day (expressed as nitrate ion).' },
      thresholdNote: {
        pt: 'Mesma DDA de grupo que o nitrato de sódio (E251), avaliada pela EFSA em 2017.',
        en: 'Same group ADI as sodium nitrate (E251), evaluated by EFSA in 2017.'
      },
      authority: 'EFSA',
      reviewYear: 2017
    },
    hazardVsExposureVsRisk: {
      pt: 'O consumo ocasional dentro de uma dieta variada apresenta risco baixo; o risco sobe com ingestão frequente de carnes processadas.',
      en: 'Occasional intake within a varied diet carries low risk; risk increases with frequent processed meat consumption.'
    },
    populationGroups: {
      children: {
        pt: 'Limitar o consumo regular de enchidos e charcutaria em crianças.',
        en: 'Limit regular intake of cured sausages and deli meats in children.'
      },
      pregnancy: null,
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Reg. (CE) 1333/2008 alterado pelo Reg. (UE) 2023/2108',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of sodium nitrate (E 251) and potassium nitrate (E 252) as food additives',
        year: 2017,
        authority: 'EFSA Journal 2017;15(6):4787',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2017.4787',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e260',
    code: 'E260',
    kind: 'additive',
    name: { pt: 'Ácido acético', en: 'Acetic acid' },
    synonyms: ['acido acetico', 'acetic acid', 'e260', 'e 260'],
    origin: {
      pt: 'Principal ácido do vinagre, produzido por fermentação natural de álcool ou por síntese industrial.',
      en: 'Main acid in vinegar, produced by natural fermentation of ethanol or industrial synthesis.'
    },
    technologicalFunction: { pt: 'Regulador de acidez e conservante', en: 'Acidity regulator and preservative' },
    whyUsed: {
      pt: 'Confere acidez e ajuda a conservar pickles, maioneses, molhos, mostardas e conservas.',
      en: 'Provides acidity and helps preserve pickles, mayonnaise, sauces, mustards, and preserves.'
    },
    simpleExplanation: {
      pt: 'É o ácido natural que dá o sabor ácido ao vinagre. Muito seguro nas quantidades usadas na alimentação.',
      en: 'The natural acid that gives vinegar its sour taste. Very safe at levels used in food.'
    },
    kidsExplanation: {
      pt: 'É a parte azeda do vinagre que dá sabor aos molhos e conserva os pickles!',
      en: 'It is the sour part of vinegar that flavors sauces and keeps pickles fresh!'
    },
    benefits: {
      pt: 'Conservação simples e eficaz que reduz a necessidade de conservantes sintéticos mais fortes.',
      en: 'Simple, effective preservation that reduces reliance on stronger synthetic preservatives.'
    },
    risks: {
      pt: 'Sem preocupação toxicológica em alimentos. Consumo excessivo de alimentos muito ácidos pode irritar refluxo gástrico ou desgastar o esmalte dentário.',
      en: 'No toxicological concern in food. Excess intake of highly acidic foods may irritate acid reflux or dental enamel.'
    },
    relevantQuantities: {
      pt: 'Autorizado quantum satis (quantidade tecnologicamente necessária) no Grupo I da UE.',
      en: 'Authorized quantum satis (amount needed for technological effect) in EU Group I.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada (quantum satis) — amplamente metabolizado pelo organismo.', en: 'Not specified (quantum satis) — readily metabolized by the body.' },
      thresholdNote: { pt: 'Substância de uso alimentar histórico e perfil de segurança elevado.', en: 'Substance with long food history and high safety profile.' },
      authority: 'JECFA / UE',
      reviewYear: 1997
    },
    hazardVsExposureVsRisk: {
      pt: 'O ácido puro concentrado é corrosivo, mas diluído nos alimentos (como no vinagre) apresenta risco mínimo.',
      en: 'Concentrated pure acid is corrosive, but diluted in foods (as in vinegar) it poses minimal risk.'
    },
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
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Acetic acid',
        year: 1997,
        authority: 'WHO / JECFA',
        studyType: { pt: 'Avaliação toxicológica JECFA', en: 'JECFA toxicological evaluation' },
        url: 'https://apps.who.int/food-additives-contaminants-jecfa-database/',
        evidenceLevel: 'HIGH'
      },
      {
        title: 'Regulamento (CE) n.º 1333/2008 relativo aos aditivos alimentares',
        year: 2008,
        authority: 'EUR-Lex',
        studyType: { pt: 'Legislação europeia', en: 'EU legislation' },
        url: 'https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:32008R1333',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e270',
    code: 'E270',
    kind: 'additive',
    name: { pt: 'Ácido láctico', en: 'Lactic acid' },
    synonyms: ['acido lactico', 'acido latico', 'lactic acid', 'e270', 'e 270'],
    origin: {
      pt: 'Produzido por fermentação bacteriana de hidratos de carbono vegetais (geralmente livre de lactose e proteínas do leite).',
      en: 'Produced via bacterial fermentation of plant carbohydrates (usually free of lactose and milk proteins).'
    },
    technologicalFunction: { pt: 'Regulador de acidez e conservante suave', en: 'Acidity regulator and mild preservative' },
    whyUsed: {
      pt: 'Equilibra a acidez em azeitonas, pickles, pão embalado, molhos, queijo creme e sobremesas.',
      en: 'Balances acidity in olives, pickles, packaged bread, sauces, cream cheese, and desserts.'
    },
    simpleExplanation: {
      pt: 'Ácido orgânico natural da fermentação (como no iogurte e pickles). Apesar do nome, normalmente não vem do leite nem contém lactose.',
      en: 'A natural fermentation acid (as in yogurt and pickles). Despite its name, it is usually plant-fermented and lactose-free.'
    },
    kidsExplanation: {
      pt: 'É o ácido suave que também aparece no iogurte e ajuda a manter a comida fresca!',
      en: 'It is the gentle acid also found in yogurt that helps keep food fresh!'
    },
    benefits: {
      pt: 'Substância naturalmente presente no metabolismo humano e em alimentos fermentados tradicionais.',
      en: 'Naturally occurring in human metabolism and traditional fermented foods.'
    },
    risks: {
      pt: 'Muito seguro para crianças e adultos. Apenas em fórmulas para lactentes existem regras específicas sobre o isómero L(+).',
      en: 'Very safe for children and adults. Specific isomer rules apply only to infant formulas.'
    },
    relevantQuantities: {
      pt: 'Permitido quantum satis no Grupo I da UE (exceto restrições específicas em fórmulas infantis).',
      en: 'Permitted quantum satis in EU Group I (apart from specific infant formula rules).'
    },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada (quantum satis).', en: 'Not specified (quantum satis).' },
      thresholdNote: { pt: 'Amplamente metabolizado pelo organismo humano sem toxicidade acumulada.', en: 'Readily metabolized by the human body without bioaccumulation.' },
      authority: 'JECFA / UE',
      reviewYear: 1974
    },
    hazardVsExposureVsRisk: {
      pt: 'Risco negligenciável na alimentação habitual. Nota: pessoas com alergia ao leite devem ainda assim confirmar o rótulo global do produto.',
      en: 'Negligible risk in normal diets. Note: people with milk allergy should still check the full product label.'
    },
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
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Lactic acid',
        year: 1974,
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
    id: 'add-e282',
    code: 'E282',
    kind: 'additive',
    name: { pt: 'Propionato de cálcio', en: 'Calcium propionate' },
    synonyms: ['propionato de calcio', 'calcium propionate', 'e282', 'e 282', 'propionatos'],
    origin: {
      pt: 'Sal de cálcio do ácido propiónico (ácido gordo de cadeia curta presente naturalmente em queijos tipo suíço e produzido pela flora intestinal).',
      en: 'Calcium salt of propionic acid (a short-chain fatty acid naturally present in Swiss-type cheeses and produced by gut microbiota).'
    },
    technologicalFunction: { pt: 'Conservante antibolor para panificação', en: 'Anti-mold bakery preservative' },
    whyUsed: {
      pt: 'Muito utilizado em pão de forma, tortilhas, brioches e bolos embalados para impedir o aparecimento de bolor.',
      en: 'Widely used in sliced bread, tortillas, brioche, and packaged cakes to prevent mold growth.'
    },
    simpleExplanation: {
      pt: 'Conservante clássico do pão de forma embalado para durar vários dias sem ganhar bolor.',
      en: 'Classic preservative in packaged sliced bread to keep it mold-free for several days.'
    },
    kidsExplanation: {
      pt: 'Mantém o pão de forma fresquinho e sem bolor durante a semana.',
      en: 'Keeps sliced bread fresh and mold-free during the week.'
    },
    benefits: {
      pt: 'Reduz fortemente o desperdício de pão embalado e evita ingestão acidental de bolores.',
      en: 'Strongly reduces packaged bread waste and prevents accidental mold consumption.'
    },
    risks: {
      pt: 'A EFSA (2014) concluiu não haver preocupação de segurança nos usos autorizados. Pequenos estudos exploratórios investigaram efeitos metabólicos em doses elevadas, mas sem evidência conclusiva em humanos para alterar a avaliação regulatória.',
      en: 'EFSA (2014) concluded there is no safety concern at authorized uses. Small exploratory studies looked at high-dose metabolic effects without conclusive human evidence to alter regulatory safety.'
    },
    relevantQuantities: {
      pt: 'Autorizado até 3000 mg/kg em pão embalado fatiado na UE. O rótulo não revela a concentração exata.',
      en: 'Authorized up to 3000 mg/kg in packaged sliced bread in the EU. Exact levels are not stated on labels.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2014).', en: 'No need for a numerical ADI (EFSA, 2014).' },
      thresholdNote: {
        pt: 'A EFSA confirmou em 2014 que o ácido propiónico e os seus sais (E280–E283) não levantam preocupações de segurança nos usos reportados.',
        en: 'EFSA confirmed in 2014 that propionic acid and its salts (E280–E283) raise no safety concern at reported uses.'
      },
      authority: 'EFSA',
      reviewYear: 2014
    },
    hazardVsExposureVsRisk: {
      pt: 'O ácido propiónico é metabolizado naturalmente pelas vias dos ácidos gordos; o risco nos níveis autorizados em panificação é considerado muito baixo.',
      en: 'Propionic acid is naturally metabolized through fatty acid pathways; risk at authorized bakery levels is considered very low.'
    },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Panificação e pastelaria embalada',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of propionic acid (E 280), sodium propionate (E 281), calcium propionate (E 282) and potassium propionate (E 283) as food additives',
        year: 2014,
        authority: 'EFSA Journal 2014;12(7):3779',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2014.3779',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e296',
    code: 'E296',
    kind: 'additive',
    name: { pt: 'Ácido málico', en: 'Malic acid' },
    synonyms: ['acido malico', 'malic acid', 'e296', 'e 296'],
    origin: {
      pt: 'Ácido orgânico natural abundante em maçãs, peras e uvas; produzido também por síntese alimentar.',
      en: 'Natural organic acid abundant in apples, pears, and grapes; also produced via food-grade synthesis.'
    },
    technologicalFunction: { pt: 'Regulador de acidez e intensificador de sabor ácido', en: 'Acidity regulator and sour flavor enhancer' },
    whyUsed: {
      pt: 'Dá um toque ácido suave e prolongado a sumos, bebidas aromatizadas, gomas, rebuçados e compotas.',
      en: 'Provides a smooth, lingering tart taste in juices, flavored drinks, gummies, candies, and jams.'
    },
    simpleExplanation: {
      pt: 'É o ácido natural que dá o sabor ácido característico às maçãs verdes. Muito seguro nos alimentos.',
      en: 'The natural acid responsible for the tartness of green apples. Very safe in food.'
    },
    kidsExplanation: {
      pt: 'É o sabor azedinho natural das maçãs verdes usado em sumos e doces!',
      en: 'It is the natural tart taste from green apples used in juices and treats!'
    },
    benefits: {
      pt: 'Realça o sabor a fruta de forma equilibrada e participa naturalmente no ciclo energético celular.',
      en: 'Enhances fruit flavors smoothly and naturally participates in cellular energy metabolism.'
    },
    risks: {
      pt: 'Sem toxicidade relevante na alimentação. Tal como outros ácidos em bebidas ou gomas ácidas, pode contribuir para erosão dentária se consumido com muita frequência.',
      en: 'No relevant food toxicity. Like other food acids in sour drinks or candies, frequent intake may contribute to tooth enamel wear.'
    },
    relevantQuantities: {
      pt: 'Permitido quantum satis no Grupo I da UE.',
      en: 'Permitted quantum satis in EU Group I.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada (quantum satis).', en: 'Not specified (quantum satis).' },
      thresholdNote: { pt: 'Metabolizado normalmente no ciclo de Krebs.', en: 'Metabolized normally via the Krebs cycle.' },
      authority: 'JECFA / UE',
      reviewYear: 1969
    },
    hazardVsExposureVsRisk: {
      pt: 'Perigo limitado à acidez local (dentes); risco sistémico praticamente nulo nos alimentos comuns.',
      en: 'Hazard limited to local acidity (teeth); systemic risk is virtually nil in normal foods.'
    },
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
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Malic acid',
        year: 1969,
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
    id: 'add-e301',
    code: 'E301',
    kind: 'additive',
    name: { pt: 'Ascorbato de sódio', en: 'Sodium ascorbate' },
    synonyms: ['ascorbato de sodio', 'sodium ascorbate', 'e301', 'e 301'],
    origin: {
      pt: 'Sal de sódio do ácido ascórbico (Vitamina C).',
      en: 'Sodium salt of ascorbic acid (Vitamin C).'
    },
    technologicalFunction: { pt: 'Antioxidante', en: 'Antioxidant' },
    whyUsed: {
      pt: 'Protege carnes curadas, fiambre, fruta cortada, sumos e pão contra a oxidação; em carnes curadas ajuda também a reduzir a formação de nitrosaminas.',
      en: 'Protects cured meats, ham, cut fruit, juices, and bread from oxidation; in cured meats it also helps reduce nitrosamine formation.'
    },
    simpleExplanation: {
      pt: 'Uma forma não ácida da Vitamina C usada como antioxidante para manter a frescura e a cor dos alimentos.',
      en: 'A non-acidic form of Vitamin C used as an antioxidant to maintain food freshness and color.'
    },
    kidsExplanation: {
      pt: 'É um primo da Vitamina C que protege os alimentos para não ficarem oxidados.',
      en: 'It is a cousin of Vitamin C that protects food from turning stale or brown.'
    },
    benefits: {
      pt: 'Atua como antioxidante seguro e inibe a formação de nitrosaminas em produtos com nitritos.',
      en: 'Acts as a safe antioxidant and inhibits nitrosamine formation in nitrite-cured products.'
    },
    risks: {
      pt: 'Muito seguro (EFSA, 2015). Contribui com uma pequena fração de sódio na formulação total.',
      en: 'Very safe (EFSA, 2015). Contributes a small fraction of sodium to the overall recipe.'
    },
    relevantQuantities: {
      pt: 'Autorizado quantum satis na maioria das categorias alimentares da UE.',
      en: 'Authorized quantum satis across most EU food categories.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2015).', en: 'No need for a numerical ADI (EFSA, 2015).' },
      thresholdNote: { pt: 'A EFSA confirmou não existir preocupação de segurança para E300, E301 e E302.', en: 'EFSA confirmed no safety concern for E300, E301, and E302.' },
      authority: 'EFSA',
      reviewYear: 2015
    },
    hazardVsExposureVsRisk: {
      pt: 'Toxicidade extremamente baixa; o excesso de vitamina C é excretado na urina.',
      en: 'Extremely low toxicity; excess vitamin C is excreted in urine.'
    },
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
        title: 'Scientific Opinion on the re-evaluation of ascorbic acid (E 300), sodium ascorbate (E 301) and calcium ascorbate (E 302) as food additives',
        year: 2015,
        authority: 'EFSA Journal 2015;13(5):4087',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2015.4087',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e302',
    code: 'E302',
    kind: 'additive',
    name: { pt: 'Ascorbato de cálcio', en: 'Calcium ascorbate' },
    synonyms: ['ascorbato de calcio', 'calcium ascorbate', 'e302', 'e 302'],
    origin: {
      pt: 'Sal de cálcio do ácido ascórbico (Vitamina C).',
      en: 'Calcium salt of ascorbic acid (Vitamin C).'
    },
    technologicalFunction: { pt: 'Antioxidante', en: 'Antioxidant' },
    whyUsed: {
      pt: 'Impede o escurecimento de maçãs embaladas, saladas, sumos e preparados de fruta sem acrescentar sódio.',
      en: 'Prevents browning in packaged sliced apples, salads, juices, and fruit preparations without adding sodium.'
    },
    simpleExplanation: {
      pt: 'Forma suave de Vitamina C ligada ao cálcio, usada para evitar que fruta embalada e sumos oxidem.',
      en: 'A gentle calcium-bound form of Vitamin C used to keep packaged fruit and juices from browning.'
    },
    kidsExplanation: {
      pt: 'Vitamina C com cálcio que evita que as maçãs cortadas fiquem castanhas!',
      en: 'Vitamin C with calcium that keeps sliced apples from turning brown!'
    },
    benefits: {
      pt: 'Antioxidante muito seguro, sem acrescentar sódio ao alimento.',
      en: 'Very safe antioxidant that adds no sodium to the food.'
    },
    risks: {
      pt: 'Sem preocupações de segurança nos níveis usados em alimentos (EFSA, 2015).',
      en: 'No safety concerns at food use levels (EFSA, 2015).'
    },
    relevantQuantities: {
      pt: 'Permitido quantum satis no Grupo I da UE.',
      en: 'Permitted quantum satis in EU Group I.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem necessidade de DDA numérica (EFSA, 2015).', en: 'No need for a numerical ADI (EFSA, 2015).' },
      thresholdNote: { pt: 'Mesma avaliação de segurança favorável que o ácido ascórbico (E300).', en: 'Same favorable safety assessment as ascorbic acid (E300).' },
      authority: 'EFSA',
      reviewYear: 2015
    },
    hazardVsExposureVsRisk: {
      pt: 'Perfil de segurança muito elevado; não apresenta riscos relevantes no consumo alimentar.',
      en: 'Very high safety profile; poses no relevant risks in food consumption.'
    },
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
        title: 'Scientific Opinion on the re-evaluation of ascorbic acid (E 300), sodium ascorbate (E 301) and calcium ascorbate (E 302) as food additives',
        year: 2015,
        authority: 'EFSA Journal 2015;13(5):4087',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2015.4087',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e306',
    code: 'E306',
    kind: 'additive',
    name: { pt: 'Extrato rico em tocoferóis (Vitamina E)', en: 'Tocopherol-rich extract (Vitamin E)' },
    synonyms: ['extrato rico em tocoferois', 'tocoferois', 'tocopherol', 'tocopherols', 'vitamina e', 'e306', 'e 306'],
    origin: {
      pt: 'Extraído naturalmente de óleos vegetais (como girassol, soja ou gérmen de trigo).',
      en: 'Naturally extracted from vegetable oils (such as sunflower, soy, or wheat germ).'
    },
    technologicalFunction: { pt: 'Antioxidante lipossolúvel', en: 'Fat-soluble antioxidant' },
    whyUsed: {
      pt: 'Evita que óleos, cereais de pequeno-almoço, bolachas, cremes vegetais e frutos secos fiquem rançosos.',
      en: 'Prevents oils, breakfast cereals, biscuits, spreads, and nuts from going rancid.'
    },
    simpleExplanation: {
      pt: 'É um extrato natural de Vitamina E usado para impedir que as gorduras dos alimentos fiquem rançosas.',
      en: 'A natural Vitamin E extract used to stop fats in foods from becoming rancid.'
    },
    kidsExplanation: {
      pt: 'É Vitamina E natural que mantém bolachas e cereais frescos e saborosos!',
      en: 'It is natural Vitamin E that keeps cereals and biscuits tasting fresh!'
    },
    benefits: {
      pt: 'Protege ácidos gordos insaturados da oxidação e substitui antioxidantes sintéticos como BHA/BHT.',
      en: 'Protects unsaturated fatty acids from oxidation and replaces synthetic antioxidants like BHA/BHT.'
    },
    risks: {
      pt: 'A EFSA (2015) concluiu que os tocoferóis (E306–E309) não apresentam preocupação de segurança nos níveis utilizados nos alimentos.',
      en: 'EFSA (2015) concluded that tocopherols (E306–E309) pose no safety concern at food use levels.'
    },
    relevantQuantities: {
      pt: 'Permitido quantum satis na maioria das categorias da UE.',
      en: 'Permitted quantum satis in most EU food categories.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem preocupação de segurança nos usos reportados (EFSA, 2015).', en: 'No safety concern at reported uses (EFSA, 2015).' },
      thresholdNote: { pt: 'Limite superior tolerável de vitamina E adulta é 300 mg/dia; a exposição como aditivo é muito inferior.', en: 'Adult upper tolerable intake for vitamin E is 300 mg/day; food additive exposure is far lower.' },
      authority: 'EFSA',
      reviewYear: 2015
    },
    hazardVsExposureVsRisk: {
      pt: 'Nutriente essencial com margem de segurança ampla; a fração proveniente de aditivos é pequena.',
      en: 'Essential nutrient with a wide safety margin; the fraction from food additives is small.'
    },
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
        title: 'Scientific Opinion on the re-evaluation of tocopherol-rich extract (E 306), alpha-tocopherol (E 307), gamma-tocopherol (E 308) and delta-tocopherol (E 309) as food additives',
        year: 2015,
        authority: 'EFSA Journal 2015;13(9):4247',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2015.4247',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e320',
    code: 'E320',
    kind: 'additive',
    name: { pt: 'Butil-hidroxianisol (BHA)', en: 'Butylated hydroxyanisole (BHA)' },
    synonyms: ['butil-hidroxianisol', 'butilhidroxianisol', 'bha', 'butylated hydroxyanisole', 'e320', 'e 320'],
    origin: {
      pt: 'Antioxidante fenólico de síntese química.',
      en: 'Synthetic phenolic antioxidant.'
    },
    technologicalFunction: { pt: 'Antioxidante sintético para gorduras', en: 'Synthetic fat antioxidant' },
    whyUsed: {
      pt: 'Impede o ranço em gorduras de fritura, pastilhas elásticas, snacks, sopas desidratadas e misturas para bolos.',
      en: 'Prevents rancidity in frying fats, chewing gum, snacks, dried soups, and cake mixes.'
    },
    simpleExplanation: {
      pt: 'Antioxidante sintético usado para conservar gorduras e pastilhas. A indústria tem-no substituído progressivamente por alternativas como vitamina E (E306) ou extrato de alecrim (E392).',
      en: 'Synthetic antioxidant used to preserve fats and chewing gum. Industry has progressively replaced it with vitamin E (E306) or rosemary extract (E392).'
    },
    kidsExplanation: {
      pt: 'Antioxidante artificial usado em alguns snacks e pastilhas; é melhor preferir produtos que usem Vitamina E.',
      en: 'An artificial antioxidant used in some snacks and gum; products using Vitamin E are generally preferred.'
    },
    benefits: {
      pt: 'Elevada estabilidade térmica na prevenção da oxidação lipídica.',
      en: 'High thermal stability in preventing lipid oxidation.'
    },
    risks: {
      pt: 'Estudos em roedores em doses muito elevadas mostraram lesões no estômago anterior (órgão inexistente em humanos), levando o IARC a classificá-lo como Grupo 2B (possivelmente cancerígeno). A EFSA (2011) concluiu que a relevância para humanos é improvável dentro da DDA.',
      en: 'High-dose rodent studies showed forestomach lesions (an organ absent in humans), leading IARC to classify it as Group 2B (possibly carcinogenic). EFSA (2011) concluded human relevance is unlikely within the ADI.'
    },
    relevantQuantities: {
      pt: 'Sujeito a limites restritos na UE (ex.: 200 mg/kg em gorduras específicas). A quantidade real no produto não consta do rótulo.',
      en: 'Subject to strict EU limits (e.g., 200 mg/kg in specific fats). Exact product levels are not shown on labels.'
    },
    adi: {
      mgPerKgBwDay: 1.0,
      text: { pt: '1,0 mg/kg de peso corporal/dia (EFSA, 2011).', en: '1.0 mg/kg body weight/day (EFSA, 2011).' },
      thresholdNote: {
        pt: 'A EFSA duplicou a DDA anterior para 1,0 mg/kg/dia em 2011, mas mantém vigilância sobre a exposição em crianças.',
        en: 'EFSA increased the previous ADI to 1.0 mg/kg/day in 2011 while monitoring exposure in children.'
      },
      authority: 'EFSA',
      reviewYear: 2011
    },
    hazardVsExposureVsRisk: {
      pt: 'Distingue-se o perigo observado em doses elevadas em roedores do risco real em humanos: nas doses autorizadas na UE a exposição média fica abaixo da DDA, mas existem alternativas naturais eficazes.',
      en: 'High-dose rodent hazards differ from real human risk: at EU authorized levels average exposure is below the ADI, though effective natural alternatives exist.'
    },
    populationGroups: {
      children: {
        pt: 'Evitar consumo frequente de snacks ou pastilhas com BHA em crianças; preferir produtos com E306 ou E392.',
        en: 'Avoid frequent intake of BHA-containing snacks or gum in children; prefer products with E306 or E392.'
      },
      pregnancy: null,
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Limites máximos restritos',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'MODERATE',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of butylated hydroxyanisole – BHA (E 320) as a food additive',
        year: 2011,
        authority: 'EFSA Journal 2011;9(10):2392',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2011.2392',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e321',
    code: 'E321',
    kind: 'additive',
    name: { pt: 'Butil-hidroxitolueno (BHT)', en: 'Butylated hydroxytoluene (BHT)' },
    synonyms: ['butil-hidroxitolueno', 'butilhidroxitolueno', 'bht', 'butylated hydroxytoluene', 'e321', 'e 321'],
    origin: {
      pt: 'Antioxidante fenólico sintético, frequentemente associado ao BHA (E320).',
      en: 'Synthetic phenolic antioxidant, often paired with BHA (E320).'
    },
    technologicalFunction: { pt: 'Antioxidante sintético', en: 'Synthetic antioxidant' },
    whyUsed: {
      pt: 'Retarda a oxidação de gorduras em pastilhas elásticas, alguns óleos e suplementos.',
      en: 'Slows fat oxidation in chewing gum, certain oils, and supplements.'
    },
    simpleExplanation: {
      pt: 'Antioxidante sintético com margem diária mais apertada que o BHA. Muito menos usado hoje na UE devido a alternativas como tocoferóis.',
      en: 'Synthetic antioxidant with a tighter daily allowance than BHA. Much less common in the EU today due to tocopherol alternatives.'
    },
    kidsExplanation: {
      pt: 'Antioxidante artificial encontrado sobretudo em algumas pastilhas elásticas; convém não consumir em excesso.',
      en: 'An artificial antioxidant found mainly in some chewing gums; best not consumed in excess.'
    },
    benefits: {
      pt: 'Protege gorduras da oxidação durante armazenamentos prolongados.',
      en: 'Protects fats from oxidation during extended storage.'
    },
    risks: {
      pt: 'A EFSA (2012) estabeleceu uma DDA relativamente baixa (0,25 mg/kg/dia) com base em efeitos hepáticos e tiroideus em estudos animais de longa duração; grandes consumidores infantis podem aproximar-se do limite.',
      en: 'EFSA (2012) set a relatively low ADI (0.25 mg/kg/day) based on liver and thyroid findings in long-term animal studies; high-consuming children may approach the limit.'
    },
    relevantQuantities: {
      pt: 'Uso muito restrito na UE (sobretudo pastilhas até 400 mg/kg e gorduras específicas até 100 mg/kg).',
      en: 'Strictly restricted in the EU (mainly chewing gum up to 400 mg/kg and specific fats up to 100 mg/kg).'
    },
    adi: {
      mgPerKgBwDay: 0.25,
      text: { pt: '0,25 mg/kg de peso corporal/dia (EFSA, 2012).', en: '0.25 mg/kg body weight/day (EFSA, 2012).' },
      thresholdNote: {
        pt: 'Crianças com consumo elevado de produtos que contenham BHT podem ultrapassar a DDA.',
        en: 'Children with high consumption of BHT-containing foods may exceed the ADI.'
      },
      authority: 'EFSA',
      reviewYear: 2012
    },
    hazardVsExposureVsRisk: {
      pt: 'A DDA estreita exige moderação; na prática, a exposição na UE é geralmente baixa porque poucos produtos alimentares utilizam E321 atualmente.',
      en: 'The tight ADI warrants moderation; in practice EU exposure is usually low because relatively few foods currently use E321.'
    },
    populationGroups: {
      children: {
        pt: 'Reduzir o consumo de pastilhas elásticas ou snacks que contenham E321 em crianças.',
        en: 'Limit E321-containing chewing gum or snacks in children.'
      },
      pregnancy: null,
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Categorias limitadas',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of Butylated hydroxytoluene BHT (E 321) as a food additive',
        year: 2012,
        authority: 'EFSA Journal 2012;10(3):2588',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2012.2588',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e331',
    code: 'E331',
    kind: 'additive',
    name: { pt: 'Citratos de sódio', en: 'Sodium citrates' },
    synonyms: ['citrato de sodio', 'citratos de sodio', 'sodium citrate', 'sodium citrates', 'e331', 'e 331', 'e331i', 'e331iii'],
    origin: {
      pt: 'Sais de sódio do ácido cítrico (E330).',
      en: 'Sodium salts of citric acid (E330).'
    },
    technologicalFunction: { pt: 'Regulador de acidez, estabilizador e sal emulsionante', en: 'Acidity regulator, stabilizer, and emulsifying salt' },
    whyUsed: {
      pt: 'Mantém o pH estável em refrigerantes, bebidas energéticas, iogurtes, compotas e ajuda o queijo fundido a derreter de forma homogénea.',
      en: 'Stabilizes pH in soft drinks, sports drinks, yogurts, jams, and helps processed cheese melt smoothly.'
    },
    simpleExplanation: {
      pt: 'Sal derivado do ácido cítrico, muito usado em bebidas, compotas e queijo fundido para regular a acidez e a textura.',
      en: 'A salt derived from citric acid, widely used in drinks, jams, and melted cheese to balance acidity and texture.'
    },
    kidsExplanation: {
      pt: 'Ajuda as bebidas a terem o sabor certo e o queijo das tostas a derreter bem!',
      en: 'Helps drinks taste balanced and toasted cheese melt smoothly!'
    },
    benefits: {
      pt: 'Perfil toxicológico excelente; evita separação de gorduras em queijos e estabiliza a acidez.',
      en: 'Excellent toxicological profile; prevents fat separation in cheese and stabilizes acidity.'
    },
    risks: {
      pt: 'Muito seguro. Acrescenta uma pequena quantidade de sódio, relevante apenas para quem restringe estritamente o sódio.',
      en: 'Very safe. Adds a small amount of sodium, relevant only for strict low-sodium diets.'
    },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada (quantum satis).', en: 'Not specified (quantum satis).' },
      thresholdNote: { pt: 'Metabolizado como citrato normal do organismo.', en: 'Metabolized like normal endogenous citrate.' },
      authority: 'JECFA / UE',
      reviewYear: 1974
    },
    hazardVsExposureVsRisk: {
      pt: 'Risco toxicológico negligenciável na alimentação corrente.',
      en: 'Negligible toxicological risk in everyday food consumption.'
    },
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
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Sodium citrates',
        year: 1974,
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
    id: 'add-e332',
    code: 'E332',
    kind: 'additive',
    name: { pt: 'Citratos de potássio', en: 'Potassium citrates' },
    synonyms: ['citrato de potassio', 'citratos de potassio', 'potassium citrate', 'potassium citrates', 'e332', 'e 332'],
    origin: { pt: 'Sais de potássio do ácido cítrico (E330).', en: 'Potassium salts of citric acid (E330).' },
    technologicalFunction: { pt: 'Regulador de acidez e estabilizador', en: 'Acidity regulator and stabilizer' },
    whyUsed: {
      pt: 'Regula a acidez em bebidas, sobremesas lácteas, gelatinas e fórmulas reduzidas em sódio.',
      en: 'Regulates acidity in beverages, dairy desserts, jellies, and reduced-sodium foods.'
    },
    simpleExplanation: {
      pt: 'Sal de potássio do ácido cítrico que substitui o sódio na regulação de acidez de bebidas e sobremesas.',
      en: 'Potassium salt of citric acid used instead of sodium to regulate acidity in drinks and desserts.'
    },
    kidsExplanation: {
      pt: 'Equilibra o sabor de bebidas e gelatinas usando potássio em vez de sal.',
      en: 'Balances flavor in drinks and jellies using potassium instead of sodium.'
    },
    benefits: {
      pt: 'Permite regular o pH sem adicionar sódio.',
      en: 'Allows pH control without adding sodium.'
    },
    risks: {
      pt: 'Muito seguro para a população geral. Pessoas com doença renal crónica avançada e restrição de potássio devem estar atentas a aditivos de potássio.',
      en: 'Very safe for the general public. People with advanced chronic kidney disease on potassium restriction should monitor potassium additives.'
    },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada (quantum satis).', en: 'Not specified (quantum satis).' },
      thresholdNote: { pt: 'Perfil de segurança elevado em rins saudáveis.', en: 'High safety profile in people with normal kidney function.' },
      authority: 'JECFA / UE',
      reviewYear: 1974
    },
    hazardVsExposureVsRisk: {
      pt: 'Sem preocupação para indivíduos saudáveis; atenção apenas em hipercaliemia ou doença renal avançada.',
      en: 'No concern for healthy individuals; caution applies only to hyperkalemia or advanced kidney disease.'
    },
    populationGroups: {
      children: null,
      pregnancy: null,
      specificSensitivities: {
        pt: 'Doentes renais com restrição clínica de potássio devem considerar aditivos de potássio.',
        en: 'Kidney patients on clinical potassium restriction should account for potassium additives.'
      }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo II (Grupo I)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Potassium citrates',
        year: 1974,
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
    id: 'add-e333',
    code: 'E333',
    kind: 'additive',
    name: { pt: 'Citratos de cálcio', en: 'Calcium citrates' },
    synonyms: ['citrato de calcio', 'citratos de calcio', 'calcium citrate', 'calcium citrates', 'e333', 'e 333'],
    origin: { pt: 'Sais de cálcio do ácido cítrico (E330).', en: 'Calcium salts of citric acid (E330).' },
    technologicalFunction: { pt: 'Regulador de acidez, endurecedor e fonte de cálcio', en: 'Acidity regulator, firming agent, and calcium source' },
    whyUsed: {
      pt: 'Mantém a firmeza de fruta enlatada e vegetais, regula acidez em compotas e fortifica bebidas vegetais com cálcio.',
      en: 'Keeps canned fruit and vegetables firm, regulates jam acidity, and fortifies plant-based drinks with calcium.'
    },
    simpleExplanation: {
      pt: 'Sal de cálcio do ácido cítrico usado para dar firmeza a frutas/compotas e enriquecer bebidas vegetais com cálcio.',
      en: 'Calcium salt of citric acid used to firm fruit/jams and fortify plant milks with calcium.'
    },
    kidsExplanation: {
      pt: 'Ajuda a fruta em conserva a ficar firme e dá cálcio a bebidas vegetais!',
      en: 'Keeps canned fruit firm and adds calcium to plant-based drinks!'
    },
    benefits: {
      pt: 'Fonte biodisponível de cálcio e regulador seguro de acidez.',
      en: 'Bioavailable source of calcium and safe acidity regulator.'
    },
    risks: { pt: 'Muito seguro nas quantidades alimentares.', en: 'Very safe at dietary levels.' },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada (quantum satis).', en: 'Not specified (quantum satis).' },
      thresholdNote: { pt: 'Amplamente utilizado inclusive em fortificação nutricional.', en: 'Widely used including for nutritional fortification.' },
      authority: 'JECFA / UE',
      reviewYear: 1974
    },
    hazardVsExposureVsRisk: {
      pt: 'Risco praticamente inexistente na alimentação normal.',
      en: 'Virtually no risk in normal diets.'
    },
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
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Calcium citrates',
        year: 1974,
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
    id: 'add-e334',
    code: 'E334',
    kind: 'additive',
    name: { pt: 'Ácido L(+)-tartárico', en: 'L(+)-Tartaric acid' },
    synonyms: ['acido tartarico', 'acido l-tartarico', 'tartaric acid', 'e334', 'e 334'],
    origin: {
      pt: 'Ácido natural abundante nas uvas e no vinho (subproduto da vinificação).',
      en: 'Natural acid abundant in grapes and wine (by-product of winemaking).'
    },
    technologicalFunction: { pt: 'Regulador de acidez e antioxidante', en: 'Acidity regulator and antioxidant' },
    whyUsed: {
      pt: 'Utilizado em fermentos químicos, compotas, confeitaria, gelados e vinhos para regular o sabor ácido e estabilizar.',
      en: 'Used in baking powders, jams, confectionery, ice cream, and wines to balance tartness and stabilize.'
    },
    simpleExplanation: {
      pt: 'Ácido natural das uvas usado em fermentos de pastelaria, compotas e doces.',
      en: 'Natural grape acid used in baking powders, jams, and sweets.'
    },
    kidsExplanation: {
      pt: 'É um ácido natural das uvas que ajuda os bolos a crescer e dá sabor às compotas.',
      en: 'A natural acid from grapes that helps cakes rise and flavors jams.'
    },
    benefits: {
      pt: 'Origem natural ligada à viticultura e excelente estabilidade tecnológica.',
      en: 'Natural origin linked to winemaking and high technological stability.'
    },
    risks: {
      pt: 'A EFSA (2020) confirmou a segurança dentro de uma DDA de grupo ampla (240 mg/kg/dia), alertando apenas que doses excessivas muito acima do normal podem ter efeito laxante ou sobrecarga renal.',
      en: 'EFSA (2020) confirmed safety within a wide group ADI (240 mg/kg/day), noting only that extreme doses can cause laxative or renal effects.'
    },
    relevantQuantities: {
      pt: 'Autorizado com limites ou quantum satis consoante a categoria no Reg. (CE) 1333/2008.',
      en: 'Authorized with limits or quantum satis depending on food category under Reg. (EC) 1333/2008.'
    },
    adi: {
      mgPerKgBwDay: 240,
      text: { pt: '240 mg/kg de peso corporal/dia (DDA de grupo para E334–E337 e E354, EFSA 2020).', en: '240 mg/kg body weight/day (group ADI for E334–E337 and E354, EFSA 2020).' },
      thresholdNote: {
        pt: 'A EFSA aumentou a DDA anterior de 30 para 240 mg/kg/dia em 2020 após reavaliação científica completa.',
        en: 'EFSA raised the previous ADI from 30 to 240 mg/kg/day in 2020 following full scientific re-evaluation.'
      },
      authority: 'EFSA',
      reviewYear: 2020
    },
    hazardVsExposureVsRisk: {
      pt: 'A exposição alimentar europeia está confortavelmente abaixo da DDA de 240 mg/kg/dia.',
      en: 'European dietary exposure sits comfortably below the 240 mg/kg/day ADI.'
    },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Reavaliação EFSA 2020',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of L(+)-tartaric acid (E 334), sodium tartrates (E 335), potassium tartrates (E 336), potassium sodium tartrate (E 337) and calcium tartrate (E 354) as food additives',
        year: 2020,
        authority: 'EFSA Journal 2020;18(3):6030 (PubMed)',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://pubmed.ncbi.nlm.nih.gov/32874248/',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e392',
    code: 'E392',
    kind: 'additive',
    name: { pt: 'Extratos de alecrim', en: 'Extracts of rosemary' },
    synonyms: ['extrato de alecrim', 'extratos de alecrim', 'rosemary extract', 'extracts of rosemary', 'e392', 'e 392'],
    origin: {
      pt: 'Extrato purificado das folhas de alecrim (Rosmarinus officinalis), rico em ácido carnósico e carnosol.',
      en: 'Purified extract from rosemary leaves (Rosmarinus officinalis), rich in carnosic acid and carnosol.'
    },
    technologicalFunction: { pt: 'Antioxidante natural', en: 'Natural antioxidant' },
    whyUsed: {
      pt: 'Protege carnes preparadas, batatas fritas, snacks, bolachas, molhos e óleos contra o ranço, substituindo antioxidantes sintéticos.',
      en: 'Protects prepared meats, crisps, snacks, biscuits, sauces, and oils from rancidity, replacing synthetic antioxidants.'
    },
    simpleExplanation: {
      pt: 'Antioxidante natural extraído da planta alecrim para conservar gorduras e evitar sabor a ranço.',
      en: 'Natural antioxidant extracted from rosemary leaves to preserve fats and prevent rancid taste.'
    },
    kidsExplanation: {
      pt: 'Vem da erva aromática alecrim e ajuda a comida a manter-se fresca sem precisar de conservantes artificiais.',
      en: 'Comes from the herb rosemary and keeps food fresh without needing artificial preservatives.'
    },
    benefits: {
      pt: 'Alternativa natural eficaz a antioxidantes sintéticos (BHA/BHT).',
      en: 'Effective natural alternative to synthetic antioxidants (BHA/BHT).'
    },
    risks: {
      pt: 'A EFSA (2018) confirmou margens de segurança adequadas nos níveis refinados de exposição na UE.',
      en: 'EFSA (2018) confirmed adequate safety margins at refined EU exposure levels.'
    },
    relevantQuantities: {
      pt: 'Limites máximos expressos em soma de ácido carnósico + carnosol no Reg. (CE) 1333/2008.',
      en: 'Maximum limits expressed as sum of carnosic acid + carnosol under Reg. (EC) 1333/2008.'
    },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Avaliado por Margem de Segurança (EFSA, 2018) — sem preocupação nos usos autorizados.', en: 'Evaluated via Margin of Safety (EFSA, 2018) — no concern at authorized uses.' },
      thresholdNote: { pt: 'A avaliação refinada da EFSA de 2018 afastou preocupações de segurança para todas as faixas etárias.', en: 'EFSA 2018 refined exposure assessment ruled out safety concerns across age groups.' },
      authority: 'EFSA',
      reviewYear: 2018
    },
    hazardVsExposureVsRisk: {
      pt: 'Risco muito baixo nas quantidades alimentares regulamentadas.',
      en: 'Very low risk at regulated food additive levels.'
    },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Antioxidante autorizado',
    classification: 'GENERALLY_BENEFICIAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Refined exposure assessment of extracts of rosemary (E 392) from its use as food additive',
        year: 2018,
        authority: 'EFSA Journal 2018;16(8):5373',
        studyType: { pt: 'Avaliação de exposição EFSA', en: 'EFSA exposure assessment' },
        url: 'https://doi.org/10.2903/j.efsa.2018.5373',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  }
];

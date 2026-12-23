import type { CatalogEntry } from '../../types/lume';

const REV_DATE = '2026-12-23';
const CHANGELOG_V21 = [
  '2026-12-23: Ficha adicionada na expansão LUME Science v2.1.0 com referências primárias verificadas (EFSA/OMS/JECFA/EUR-Lex).'
];

const LANCET_SOUTHAMPTON_REF = {
  title: 'Food additives and hyperactive behaviour in 3-year-old and 8/9-year-old children in the community: a randomised, double-blinded, placebo-controlled trial',
  year: 2007,
  authority: 'The Lancet 2007;370(9598):1560-1567 (PubMed)',
  studyType: { pt: 'Ensaio clínico aleatorizado em crianças', en: 'Randomized controlled trial in children' },
  url: 'https://pubmed.ncbi.nlm.nih.gov/17825405/',
  evidenceLevel: 'MODERATE' as const
};

const WHO_NSS_2023_REF = {
  title: 'Use of non-sugar sweeteners: WHO guideline',
  year: 2023,
  authority: 'WHO / OMS',
  studyType: { pt: 'Diretriz clínica e revisão sistemática', en: 'Clinical guideline and systematic review' },
  url: 'https://www.who.int/publications/i/item/9789240073616',
  evidenceLevel: 'MODERATE' as const
};

const EU_1169_REF = {
  title: 'Regulamento (UE) n.º 1169/2011 relativo à prestação de informação aos consumidores sobre os géneros alimentícios',
  year: 2011,
  authority: 'EUR-Lex',
  studyType: { pt: 'Legislação alimentar europeia', en: 'European food legislation' },
  url: 'https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:32011R1169',
  evidenceLevel: 'HIGH' as const
};

const WHO_FATS_2023_REF = {
  title: 'Saturated fatty acid and trans-fatty acid intake for adults and children: WHO guideline',
  year: 2023,
  authority: 'WHO / OMS',
  studyType: { pt: 'Diretriz nutricional OMS', en: 'WHO nutritional guideline' },
  url: 'https://www.who.int/publications/i/item/9789240073630',
  evidenceLevel: 'HIGH' as const
};

export const COLORS_SWEETENERS_INGREDIENTS_CATALOG: CatalogEntry[] = [
  {
    id: 'add-e100',
    code: 'E100',
    kind: 'additive',
    name: { pt: 'Curcumina', en: 'Curcumin' },
    synonyms: ['curcumina', 'curcumin', 'curcuma', 'açafrão das indias', 'e100', 'e 100'],
    origin: { pt: 'Pigmento amarelo-alaranjado natural extraído do rizoma da curcuma (Curcuma longa).', en: 'Natural yellow-orange pigment extracted from turmeric rhizomes (Curcuma longa).' },
    technologicalFunction: { pt: 'Corante natural amarelo', en: 'Natural yellow color' },
    whyUsed: {
      pt: 'Substitui corantes sintéticos em mostardas, caril, molhos, queijos, margarinas, massa alimentícia, gelados e sobremesas.',
      en: 'Replaces synthetic dyes in mustards, curries, sauces, cheeses, spreads, pasta, ice creams, and desserts.'
    },
    simpleExplanation: {
      pt: 'Corante amarelo natural extraído da especiaria curcuma. É uma das alternativas preferidas aos corantes amarelos artificiais.',
      en: 'Natural yellow color extracted from turmeric spice. One of the preferred alternatives to artificial yellow dyes.'
    },
    kidsExplanation: {
      pt: 'É a cor amarela natural da especiaria curcuma!',
      en: 'It is the natural yellow color from the spice turmeric!'
    },
    benefits: { pt: 'Origem vegetal natural; evita corantes azoicos associados a avisos infantis.', en: 'Natural plant origin; avoids azo dyes carrying child-activity warnings.' },
    risks: {
      pt: 'A EFSA (2010) estabeleceu DDA de 3 mg/kg/dia; crianças com consumo muito elevado de produtos corados podem aproximar-se da DDA em cenários conservadores.',
      en: 'EFSA (2010) set an ADI of 3 mg/kg/day; children with very high intake of colored foods may approach the ADI in conservative scenarios.'
    },
    relevantQuantities: { pt: 'Limites máximos definidos por categoria na UE.', en: 'Category maximum limits set under EU regulation.' },
    adi: {
      mgPerKgBwDay: 3,
      text: { pt: '3 mg/kg de peso corporal/dia (EFSA, 2010).', en: '3 mg/kg body weight/day (EFSA, 2010).' },
      thresholdNote: { pt: 'Absorção intestinal baixa; perfil toxicológico favorável dentro da DDA.', en: 'Low intestinal absorption; favorable toxicological profile within the ADI.' },
      authority: 'EFSA',
      reviewYear: 2010
    },
    hazardVsExposureVsRisk: { pt: 'Risco muito baixo em alimentos comuns; suplementos concentrados de curcumina têm exposição muito superior à dos alimentos.', en: 'Very low risk in normal foods; concentrated curcumin supplements provide far higher doses than food coloring.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Corante natural autorizado',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of curcumin (E 100) as a food additive',
        year: 2010,
        authority: 'EFSA Journal 2010;8(9):1679',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2010.1679',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e122',
    code: 'E122',
    kind: 'additive',
    name: { pt: 'Azorrubina (Carmoisina)', en: 'Azorubine (Carmoisine)' },
    synonyms: ['azorrubina', 'carmoisina', 'azorubine', 'carmoisine', 'e122', 'e 122'],
    origin: { pt: 'Corante azoico sintético derivado do petróleo.', en: 'Synthetic petroleum-derived azo dye.' },
    technologicalFunction: { pt: 'Corante artificial vermelho', en: 'Artificial red color' },
    whyUsed: {
      pt: 'Dá cor vermelha intensa a gomas, rebuçados, gelatinas, bebidas aromatizadas e coberturas de pastelaria.',
      en: 'Gives bright red color to gummies, candies, jellies, flavored drinks, and pastry glazes.'
    },
    simpleExplanation: {
      pt: 'Corante artificial vermelho incluído nos "seis de Southampton". Na UE obriga a aviso no rótulo sobre possíveis efeitos na atividade e atenção das crianças.',
      en: 'Artificial red dye among the "Southampton Six". Requires a mandatory EU label warning on possible effects on children’s activity and attention.'
    },
    kidsExplanation: {
      pt: 'Corante vermelho artificial que pode deixar algumas crianças mais agitadas; há doces com cor natural de beterraba ou fruta.',
      en: 'Artificial red dye that may affect some children’s attention; natural beetroot or fruit colors are gentler options.'
    },
    benefits: { pt: 'Função puramente estética (cor intensa e estável ao calor), sem benefício nutricional.', en: 'Purely cosmetic function (bright heat-stable color), with no nutritional benefit.' },
    risks: {
      pt: 'Integrado na mistura avaliada no estudo de Southampton (Lancet, 2007) associada a aumento ligeiro de hiperatividade em algumas crianças. Obrigatório o aviso do Anexo V na UE.',
      en: 'Part of the dye mix in the Southampton study (Lancet, 2007) linked to mild hyperactivity increases in some children. Mandatory EU Annex V warning.'
    },
    relevantQuantities: { pt: 'Sujeito a limites máximos estritos no Reg. (CE) 1333/2008.', en: 'Subject to strict EU maximum limits under Reg. (EC) 1333/2008.' },
    adi: {
      mgPerKgBwDay: 4,
      text: { pt: '4 mg/kg de peso corporal/dia (EFSA, 2009/2015).', en: '4 mg/kg body weight/day (EFSA, 2009/2015).' },
      thresholdNote: { pt: 'Avaliação refinada da EFSA (2015) indicou exposição abaixo da DDA, mantendo-se o aviso legal infantil.', en: 'EFSA 2015 refined exposure assessment found intake below the ADI, while the EU child warning remains mandatory.' },
      authority: 'EFSA',
      reviewYear: 2015
    },
    hazardVsExposureVsRisk: { pt: 'Não há benefício nutricional que compense a exposição desnecessária em crianças; facilmente evitável escolhendo corantes naturais (ex.: E162).', en: 'No nutritional benefit justifies unnecessary exposure in children; easily avoided by choosing natural colors (e.g., E162).' },
    populationGroups: {
      children: {
        pt: 'Aviso obrigatório na UE: «pode causar efeitos negativos na atividade e na atenção das crianças».',
        en: 'Mandatory EU warning: "may have an adverse effect on activity and attention in children".'
      },
      pregnancy: null,
      specificSensitivities: {
        pt: 'Pode provocar reações de intolerância em pessoas sensíveis a corantes azoicos.',
        en: 'May trigger intolerance reactions in individuals sensitive to azo dyes.'
      }
    },
    isSouthamptonSix: true,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo V (Aviso obrigatório para crianças)',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of Azorubine/Carmoisine (E 122) as a food additive',
        year: 2009,
        authority: 'EFSA Journal 2009;7(11):1332',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2009.1332',
        evidenceLevel: 'HIGH'
      },
      {
        title: 'Refined exposure assessment for azorubine/carmoisine (E 122)',
        year: 2015,
        authority: 'EFSA Journal 2015;13(3):4072',
        studyType: { pt: 'Avaliação de exposição EFSA', en: 'EFSA exposure assessment' },
        url: 'https://doi.org/10.2903/j.efsa.2015.4072',
        evidenceLevel: 'HIGH'
      },
      LANCET_SOUTHAMPTON_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e124',
    code: 'E124',
    kind: 'additive',
    name: { pt: 'Ponceau 4R (Vermelho cochonilha A)', en: 'Ponceau 4R (Cochineal Red A)' },
    synonyms: ['ponceau 4r', 'vermelho cochonilha a', 'cochineal red a', 'e124', 'e 124'],
    origin: { pt: 'Corante azoico sintético (não provém do inseto cochonilha, apesar do sinónimo histórico).', en: 'Synthetic azo dye (despite its historical synonym, it is NOT derived from cochineal insects).' },
    technologicalFunction: { pt: 'Corante artificial vermelho', en: 'Artificial red color' },
    whyUsed: {
      pt: 'Usado para dar tom vermelho vivo a doces, gomas, bebidas, sobremesas e alguns preparados de charcutaria.',
      en: 'Used to give vivid red color to candies, gummies, drinks, desserts, and certain cured meat coatings.'
    },
    simpleExplanation: {
      pt: 'Corante vermelho sintético dos "seis de Southampton". A EFSA reduziu fortemente a sua DDA para 0,7 mg/kg/dia e exige aviso infantil na UE.',
      en: 'Synthetic red dye in the "Southampton Six". EFSA sharply lowered its ADI to 0.7 mg/kg/day and EU law requires a child warning.'
    },
    kidsExplanation: {
      pt: 'Corante artificial vermelho com limite diário muito apertado — melhor evitar em doces e bebidas para crianças.',
      en: 'Artificial red dye with a very tight daily limit — best avoided in children’s treats and drinks.'
    },
    benefits: { pt: 'Apenas efeito visual/cosmético, sem valor nutricional.', en: 'Cosmetic visual effect only, with no nutritional value.' },
    risks: {
      pt: 'A EFSA (2009) reduziu a DDA de 4 para 0,7 mg/kg/dia (quase 6x menos) e inclui aviso obrigatório do Anexo V sobre atividade e atenção infantil.',
      en: 'EFSA (2009) slashed the ADI from 4 to 0.7 mg/kg/day (nearly 6x lower) and EU law mandates the Annex V child activity/attention warning.'
    },
    relevantQuantities: { pt: 'Limites legais reduzidos na UE após parecer da EFSA.', en: 'EU legal limits tightened following the EFSA opinion.' },
    adi: {
      mgPerKgBwDay: 0.7,
      text: { pt: '0,7 mg/kg de peso corporal/dia (EFSA, 2009).', en: '0.7 mg/kg body weight/day (EFSA, 2009).' },
      thresholdNote: { pt: 'DDA reduzida de 4 para 0,7 mg/kg/dia; crianças com alto consumo de doces corados podem ultrapassá-la.', en: 'ADI lowered from 4 to 0.7 mg/kg/day; children eating many dyed treats may exceed it.' },
      authority: 'EFSA',
      reviewYear: 2009
    },
    hazardVsExposureVsRisk: { pt: 'Margem estreita (0,7 mg/kg/dia) e função puramente estética tornam prudente evitá-lo sobretudo em crianças.', en: 'Narrow margin (0.7 mg/kg/day) and purely cosmetic purpose make it sensible to avoid, especially for children.' },
    populationGroups: {
      children: {
        pt: 'Aviso obrigatório na UE: «pode causar efeitos negativos na atividade e na atenção das crianças».',
        en: 'Mandatory EU warning: "may have an adverse effect on activity and attention in children".'
      },
      pregnancy: null,
      specificSensitivities: {
        pt: 'Pode causar reações de intolerância em pessoas sensíveis a corantes azoicos.',
        en: 'May trigger intolerance in individuals sensitive to azo dyes.'
      }
    },
    isSouthamptonSix: true,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Anexo V (Aviso obrigatório para crianças)',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of Ponceau 4R (E 124) as a food additive',
        year: 2009,
        authority: 'EFSA Journal 2009;7(11):1328',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2009.1328',
        evidenceLevel: 'HIGH'
      },
      LANCET_SOUTHAMPTON_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e133',
    code: 'E133',
    kind: 'additive',
    name: { pt: 'Azul brilhante FCF', en: 'Brilliant Blue FCF' },
    synonyms: ['azul brilhante fcf', 'azul brilhante', 'brilliant blue fcf', 'brilliant blue', 'e133', 'e 133'],
    origin: { pt: 'Corante sintético de triarilmetano.', en: 'Synthetic triarylmethane dye.' },
    technologicalFunction: { pt: 'Corante artificial azul', en: 'Artificial blue color' },
    whyUsed: {
      pt: 'Dá cor azul viva (ou verde quando combinado com amarelos) a gomas, gelados, bebidas isotónicas, rebuçados e decorações de bolos.',
      en: 'Gives vivid blue (or green when paired with yellow dyes) to gummies, ice cream, sports drinks, candies, and cake decorations.'
    },
    simpleExplanation: {
      pt: 'Corante artificial azul comum em doces, gelados e bebidas desportivas. Pouco absorvido pelo intestino, mas sem valor nutricional.',
      en: 'Artificial blue dye common in candies, ice cream, and sports drinks. Poorly absorbed in the gut, though purely cosmetic.'
    },
    kidsExplanation: {
      pt: 'É a tinta azul artificial que às vezes pinta a língua nos gelados e gomas — gira de ver, mas melhor só de vez em quando!',
      en: 'The artificial blue color that sometimes turns tongues blue in popsicles and gummies — fun occasionally, not needed daily!'
    },
    benefits: { pt: 'Efeito visual apenas.', en: 'Visual effect only.' },
    risks: {
      pt: 'A EFSA (2010) reviu a DDA para 6 mg/kg/dia e concluiu que a exposição alimentar na UE fica abaixo da DDA. Não pertence aos seis de Southampton.',
      en: 'EFSA (2010) revised the ADI to 6 mg/kg/day and concluded EU food exposure remains below the ADI. Not part of the Southampton Six.'
    },
    relevantQuantities: { pt: 'Limites por categoria no Reg. (CE) 1333/2008.', en: 'Category limits under Reg. (EC) 1333/2008.' },
    adi: {
      mgPerKgBwDay: 6,
      text: { pt: '6 mg/kg de peso corporal/dia (EFSA, 2010).', en: '6 mg/kg body weight/day (EFSA, 2010).' },
      thresholdNote: { pt: 'Mais de 95% do corante ingerido não é absorvido e é excretado intacto.', en: 'Over 95% of ingested dye is unabsorbed and excreted unchanged.' },
      authority: 'EFSA',
      reviewYear: 2010
    },
    hazardVsExposureVsRisk: { pt: 'Toxicidade baixa e absorção muito reduzida; ainda assim, marca habitualmente produtos ricos em açúcar.', en: 'Low toxicity and very low absorption; nevertheless usually appears in sugary ultra-processed treats.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Corante autorizado',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of Brilliant Blue FCF (E 133) as a food additive',
        year: 2010,
        authority: 'EFSA Journal 2010;8(11):1853',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2010.1853',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e141',
    code: 'E141',
    kind: 'additive',
    name: { pt: 'Complexos cúpricos de clorofilas e clorofilinas', en: 'Copper complexes of chlorophylls and chlorophyllins' },
    synonyms: ['complexos cupricos de clorofilas', 'clorofilinas cupricas', 'copper complexes of chlorophylls', 'e141', 'e 141', 'e141i', 'e141ii'],
    origin: { pt: 'Clorofila extraída de plantas (alfafa, urtiga, espinafre) modificada substituindo o magnésio por cobre para maior estabilidade da cor verde.', en: 'Chlorophyll extracted from plants (alfalfa, nettle, spinach) modified by replacing magnesium with copper for a more stable green color.' },
    technologicalFunction: { pt: 'Corante verde semissintético', en: 'Semi-synthetic green color' },
    whyUsed: {
      pt: 'Confere cor verde vibrante e estável a gelados de pistácio/menta, gomas, pastilhas, molhos pesto industriais e vegetais em conserva.',
      en: 'Gives stable bright green color to pistachio/mint ice creams, gummies, chewing gum, industrial pestos, and canned vegetables.'
    },
    simpleExplanation: {
      pt: 'Corante verde derivado da clorofila com cobre adicionado. Embora autorizado na UE, a EFSA concluiu em 2015 que os dados toxicológicos disponíveis eram insuficientes para confirmar uma DDA.',
      en: 'Green color derived from chlorophyll stabilized with copper. Although EU-authorized, EFSA concluded in 2015 that available toxicological data were insufficient to confirm an ADI.'
    },
    kidsExplanation: {
      pt: 'Dá cor verde forte a gelados e doces, mas os cientistas da Europa ainda pediram mais estudos para ter certeza total dos limites.',
      en: 'Gives bright green color to ice cream and treats, though European scientists asked for more studies to confirm safe limits.'
    },
    benefits: { pt: 'Cor verde muito mais estável à luz e ao calor do que a clorofila natural (E140).', en: 'Much more light- and heat-stable green color than natural chlorophyll (E140).' },
    risks: {
      pt: 'Não há prova de dano nas doses usuais, mas a EFSA (2015) retirou a DDA anterior (15 mg/kg/dia) porque os estudos sobre absorção, estabilidade e toxicidade crónica eram insuficientes e pediu novos dados.',
      en: 'No proven harm at typical doses, yet EFSA (2015) withdrew the previous ADI (15 mg/kg/day) due to insufficient toxicological/stability data and requested new studies.'
    },
    relevantQuantities: { pt: 'Autorizado na UE, mas sem DDA confirmada pela EFSA devido a lacunas de evidência.', en: 'EU-authorized, but lacking an EFSA-confirmed ADI due to data gaps.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'DDA anterior retirada pela EFSA (2015) por evidência científica insuficiente.', en: 'Previous ADI withdrawn by EFSA (2015) due to insufficient scientific evidence.' },
      thresholdNote: { pt: 'Exemplo transparente de lacuna científica: ausência de prova de segurança completa não significa prova de toxicidade, mas justifica precaução.', en: 'Transparent example of a scientific gap: insufficient safety data does not prove toxicity, yet justifies precaution.' },
      authority: 'EFSA',
      reviewYear: 2015
    },
    hazardVsExposureVsRisk: { pt: 'Evidência científica insuficiente para definir exposição segura com precisão; como tem papel puramente estético, é fácil optar por produtos sem E141.', en: 'Insufficient scientific evidence to precisely define safe exposure; as its role is purely cosmetic, opting for E141-free products is straightforward.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — EFSA (2015): dados insuficientes para DDA',
    classification: 'INSUFFICIENT_EVIDENCE',
    evidenceLevel: 'INSUFFICIENT',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on re-evaluation of copper complexes of chlorophylls (E 141(i)) and chlorophyllins (E 141(ii)) as food additives',
        year: 2015,
        authority: 'EFSA Journal 2015;13(6):4151',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2015.4151',
        evidenceLevel: 'INSUFFICIENT'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e150a',
    code: 'E150a',
    kind: 'additive',
    name: { pt: 'Caramelo simples', en: 'Plain caramel' },
    synonyms: ['caramelo simples', 'caramelo natural', 'plain caramel', 'caustic caramel', 'e150a', 'e 150a'],
    origin: { pt: 'Obtido pelo aquecimento controlado de açúcares alimentares sem compostos de amónio ou sulfitos.', en: 'Produced by controlled heating of food sugars without ammonium or sulphite compounds.' },
    technologicalFunction: { pt: 'Corante castanho', en: 'Brown color' },
    whyUsed: {
      pt: 'Dá cor dourada a castanha em molhos, sobremesas, pão escuro, bolos, cervejas e bebidas espirituosas.',
      en: 'Gives golden-to-brown color in sauces, desserts, dark breads, cakes, beers, and spirits.'
    },
    simpleExplanation: {
      pt: 'É a classe mais simples e limpa dos corantes de caramelo (E150a–d), produzida sem amónio nem sulfitos, evitando subprodutos como o 4-MEI.',
      en: 'The cleanest class of caramel colors (E150a–d), made without ammonia or sulphites and avoiding by-products like 4-MEI.'
    },
    kidsExplanation: {
      pt: 'É açúcar caramelizado simples usado para dar cor castanha dourada aos alimentos.',
      en: 'Simple caramelized sugar used to give foods a warm brown color.'
    },
    benefits: { pt: 'Preferível face ao E150c e E150d por não formar os subprodutos THI nem 4-MEI.', en: 'Preferred over E150c and E150d as it does not form THI or 4-MEI by-products.' },
    risks: { pt: 'Perfil de segurança favorável dentro da DDA de grupo ampla (300 mg/kg/dia, EFSA 2011).', en: 'Favorable safety profile within the broad group ADI (300 mg/kg/day, EFSA 2011).' },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: 300,
      text: { pt: '300 mg/kg de peso corporal/dia (DDA de grupo E150a–d, EFSA 2011).', en: '300 mg/kg body weight/day (group ADI E150a–d, EFSA 2011).' },
      thresholdNote: { pt: 'Entre os quatro caramelos, o E150a é o que apresenta menor formação de subprodutos processuais.', en: 'Among all four caramel classes, E150a produces the fewest processing by-products.' },
      authority: 'EFSA',
      reviewYear: 2011
    },
    hazardVsExposureVsRisk: { pt: 'Risco muito baixo no consumo alimentar habitual.', en: 'Very low risk in everyday food consumption.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Corante de caramelo Classe I',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of caramel colours (E 150 a,b,c,d) as food additives',
        year: 2011,
        authority: 'EFSA Journal 2011;9(3):2004',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2011.2004',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e150c',
    code: 'E150c',
    kind: 'additive',
    name: { pt: 'Caramelo de amónia', en: 'Ammonia caramel' },
    synonyms: ['caramelo de amonia', 'caramelo amoniacal', 'ammonia caramel', 'e150c', 'e 150c'],
    origin: { pt: 'Açúcares aquecidos na presença de compostos de amónio (sem sulfitos).', en: 'Sugars heated with ammonium compounds (without sulphites).' },
    technologicalFunction: { pt: 'Corante castanho industrial', en: 'Industrial brown color' },
    whyUsed: {
      pt: 'Usado em molhos de soja industriais, caldos, molhos escuros, cervejas escuras, bolos e pães escuros.',
      en: 'Used in industrial soy sauces, stocks, dark gravies, dark beers, cakes, and dark breads.'
    },
    simpleExplanation: {
      pt: 'Corante de caramelo tratado com amónia. Tem um sublimite mais apertado da EFSA (100 mg/kg/dia) devido ao subproduto THI.',
      en: 'Ammonia-treated caramel color. Carries a tighter EFSA sub-limit (100 mg/kg/day) due to the processing by-product THI.'
    },
    kidsExplanation: {
      pt: 'Corante castanho de fábrica usado em molhos e bolos; o caramelo simples (E150a) é uma escolha mais simples.',
      en: 'Factory brown color used in sauces and cakes; plain caramel (E150a) is a simpler alternative.'
    },
    benefits: { pt: 'Cor castanha uniforme e estável em molhos salgados e cervejas.', en: 'Uniform, stable brown color in savory sauces and beers.' },
    risks: {
      pt: 'O processo com amónia pode gerar vestígios de THI (2-acetil-4-tetrahidroxibutilimidazol), associado em estudos animais a efeitos sobre linfócitos, levando a EFSA (2011) a limitar o E150c a 100 mg/kg/dia.',
      en: 'Ammonia processing can generate traces of THI, linked in animal studies to lymphocyte effects, prompting EFSA (2011) to cap E150c at 100 mg/kg/day.'
    },
    relevantQuantities: { pt: 'Pureza e teores máximos de THI regulamentados na UE.', en: 'Purity and maximum THI limits are regulated in the EU.' },
    adi: {
      mgPerKgBwDay: 100,
      text: { pt: '100 mg/kg de peso corporal/dia (sublimite específico dentro da DDA de grupo 300 mg/kg/dia, EFSA 2011).', en: '100 mg/kg body weight/day (specific sub-ADI within 300 mg/kg/day group ADI, EFSA 2011).' },
      thresholdNote: { pt: 'A EFSA indicou que crianças e adultos grandes consumidores podem atingir a DDA em cenários conservadores.', en: 'EFSA noted high-consuming children and adults could reach the ADI under conservative scenarios.' },
      authority: 'EFSA',
      reviewYear: 2011
    },
    hazardVsExposureVsRisk: { pt: 'Risco baixo em consumo ocasional; como é puramente estético, evitar consumo elevado acumulado de molhos/alimentos corados com E150c.', en: 'Low risk with occasional intake; as it is cosmetic, avoid heavy cumulative consumption of E150c-colored foods.' },
    populationGroups: {
      children: {
        pt: 'Moderar produtos com E150c em crianças pequenas.',
        en: 'Moderate E150c-containing products in young children.'
      },
      pregnancy: null,
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Corante de caramelo Classe III',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the re-evaluation of caramel colours (E 150 a,b,c,d) as food additives',
        year: 2011,
        authority: 'EFSA Journal 2011;9(3):2004',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2011.2004',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e160a',
    code: 'E160a',
    kind: 'additive',
    name: { pt: 'Carotenos (Betacaroteno)', en: 'Carotenes (Beta-carotene)' },
    synonyms: ['carotenos', 'betacaroteno', 'beta-caroteno', 'carotenes', 'beta-carotene', 'e160a', 'e 160a'],
    origin: { pt: 'Pigmento natural presente em cenouras, abóbora e algas (também obtido por fermentação ou síntese idêntica à natural).', en: 'Natural pigment found in carrots, pumpkin, and algae (also produced via fermentation or nature-identical synthesis).' },
    technologicalFunction: { pt: 'Corante laranja/amarelo e precursor de Vitamina A', en: 'Orange/yellow color and Vitamin A precursor' },
    whyUsed: {
      pt: 'Dá cor amarela/laranja natural a margarinas, cremes vegetais, iogurtes, queijos, sumos, bolos e sobremesas.',
      en: 'Gives natural yellow/orange color to spreads, yogurts, cheeses, juices, cakes, and desserts.'
    },
    simpleExplanation: {
      pt: 'É o pigmento natural das cenouras que o organismo transforma em Vitamina A. Seguro nas quantidades usadas nos alimentos.',
      en: 'The natural pigment of carrots that the body converts into Vitamin A. Safe at levels used in food.'
    },
    kidsExplanation: {
      pt: 'É a mesma cor laranja natural das cenouras!',
      en: 'It is the exact same natural orange color found in carrots!'
    },
    benefits: { pt: 'Alternativa natural excelente aos corantes amarelos e laranjas sintéticos.', en: 'Excellent natural alternative to synthetic yellow and orange dyes.' },
    risks: {
      pt: 'Nos níveis de corante alimentar (<15 mg/dia), a EFSA (2012) confirmou não haver risco, inclusive para fumadores. Apenas suplementos de betacaroteno em doses elevadas (≥20 mg/dia) estão desaconselhados a fumadores.',
      en: 'At food-color levels (<15 mg/day), EFSA (2012) confirmed no risk, even for smokers. Only high-dose beta-carotene supplements (≥20 mg/day) are discouraged for heavy smokers.'
    },
    relevantQuantities: { pt: 'Autorizado quantum satis no Grupo I da UE; a exposição típica como aditivo é de apenas 1–2 mg/dia.', en: 'Authorized quantum satis in EU Group I; typical additive exposure is only 1–2 mg/day.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Seguro nos níveis alimentares abaixo de 15 mg/dia (EFSA, 2012).', en: 'Safe at food levels below 15 mg/day (EFSA, 2012).' },
      thresholdNote: { pt: 'Atenção apenas a suplementos isolados de alta dose em fumadores, não ao corante alimentar.', en: 'Caution applies to high-dose isolated supplements in smokers, not food coloring levels.' },
      authority: 'EFSA',
      reviewYear: 2012
    },
    hazardVsExposureVsRisk: { pt: 'A dose alimentar de E160a é muito baixa e segura; não confundir com megadoses de suplementos.', en: 'Dietary E160a doses are very low and safe; do not confuse with high-dose supplements.' },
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
        title: 'Scientific Opinion on the re-evaluation of Mixed Carotenes (E 160a (i)) and beta-Carotene (E 160a (ii)) as a food additive',
        year: 2012,
        authority: 'EFSA Journal 2012;10(3):2593',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2012.2593',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e160c',
    code: 'E160c',
    kind: 'additive',
    name: { pt: 'Extrato de pimentão (Capsantina / Capsorrubina)', en: 'Paprika extract' },
    synonyms: ['extrato de pimentao', 'extrato de paprika', 'capsantina', 'paprika extract', 'e160c', 'e 160c'],
    origin: { pt: 'Extrato natural dos frutos de pimentão-doce (Capsicum annuum).', en: 'Natural extract from sweet red pepper pods (Capsicum annuum).' },
    technologicalFunction: { pt: 'Corante natural vermelho-alaranjado', en: 'Natural red-orange color' },
    whyUsed: {
      pt: 'Dá cor avermelhada natural a batatas fritas temperadas, snacks, queijos, molhos, enchidos e preparados de carne.',
      en: 'Gives natural reddish-orange color to seasoned crisps, snacks, cheeses, sauces, sausages, and meat preparations.'
    },
    simpleExplanation: {
      pt: 'Corante natural extraído do pimentão vermelho (colorau). Alternativa muito segura aos corantes vermelhos artificiais.',
      en: 'Natural color extracted from red paprika peppers. A very safe alternative to artificial red dyes.'
    },
    kidsExplanation: {
      pt: 'É a cor vermelha natural dos pimentos doces (colorau)!',
      en: 'It is the natural red color from sweet paprika peppers!'
    },
    benefits: { pt: 'Origem vegetal natural; evita corantes azoicos.', en: 'Natural plant origin; avoids synthetic azo dyes.' },
    risks: { pt: 'A EFSA (2015) estabeleceu DDA de 24 mg de extrato/kg/dia e concluiu não haver preocupação de segurança nos usos alimentares.', en: 'EFSA (2015) set an ADI of 24 mg extract/kg/day and concluded no safety concern at food use levels.' },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: 24,
      text: { pt: '24 mg de extrato/kg/dia (equivalente a 1,7 mg de carotenoides/kg/dia, EFSA 2015).', en: '24 mg extract/kg/day (equivalent to 1.7 mg carotenoids/kg/day, EFSA 2015).' },
      thresholdNote: { pt: 'A exposição na UE situa-se abaixo da DDA.', en: 'EU exposure remains below the ADI.' },
      authority: 'EFSA',
      reviewYear: 2015
    },
    hazardVsExposureVsRisk: { pt: 'Perfil de segurança favorável em todas as faixas etárias.', en: 'Favorable safety profile across age groups.' },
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
        title: 'Scientific Opinion on the re-evaluation of paprika extract (E 160c) as a food additive',
        year: 2015,
        authority: 'EFSA Journal 2015;13(12):4320',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2015.4320',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e162',
    code: 'E162',
    kind: 'additive',
    name: { pt: 'Vermelho de beterraba (Betanina)', en: 'Beetroot red (Betanin)' },
    synonyms: ['vermelho de beterraba', 'betanina', 'sumo de beterraba', 'beetroot red', 'betanin', 'e162', 'e 162'],
    origin: { pt: 'Pigmento natural extraído da raiz da beterraba vermelha (Beta vulgaris).', en: 'Natural pigment extracted from red beetroot (Beta vulgaris).' },
    technologicalFunction: { pt: 'Corante natural rosa/vermelho', en: 'Natural pink/red color' },
    whyUsed: {
      pt: 'Substitui corantes artificiais e cochonilha (E120) em iogurtes de morango/frutos vermelhos, gelados, gomas, bolos e hambúrgueres vegetais.',
      en: 'Replaces artificial dyes and cochineal (E120) in berry yogurts, ice creams, gummies, cakes, and plant-based burgers.'
    },
    simpleExplanation: {
      pt: 'Corante 100% vegetal extraído da beterraba. Excelente alternativa natural aos corantes vermelhos artificiais e de origem animal.',
      en: '100% plant-based color extracted from beetroot. An excellent natural alternative to artificial and insect-derived red dyes.'
    },
    kidsExplanation: {
      pt: 'É a cor rosa e vermelha natural da beterraba!',
      en: 'It is the natural pink and red color from beetroot!'
    },
    benefits: { pt: 'Origem vegetal (vegano), amplamente seguro e sem avisos infantis.', en: 'Plant-derived (vegan), widely safe, and free of child-activity warnings.' },
    risks: { pt: 'A EFSA (2015) concluiu não haver preocupação de segurança nos usos alimentares.', en: 'EFSA (2015) concluded no safety concern at food use levels.' },
    relevantQuantities: { pt: 'Permitido quantum satis no Grupo I da UE.', en: 'Permitted quantum satis in EU Group I.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem preocupação de segurança nos usos reportados (EFSA, 2015).', en: 'No safety concern at reported uses (EFSA, 2015).' },
      thresholdNote: { pt: 'Exposição comparável à ingestão de beterraba na dieta habitual.', en: 'Exposure comparable to eating beetroot in a normal diet.' },
      authority: 'EFSA',
      reviewYear: 2015
    },
    hazardVsExposureVsRisk: { pt: 'Risco negligenciável; pode ocasionalmente tingir a urina de rosa claro (efeito inofensivo).', en: 'Negligible risk; may occasionally tint urine light pink (harmless).' },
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
        title: 'Scientific Opinion on the re-evaluation of beetroot red (E 162) as a food additive',
        year: 2015,
        authority: 'EFSA Journal 2015;13(12):4318',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2015.4318',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e420',
    code: 'E420',
    kind: 'additive',
    name: { pt: 'Sorbitol', en: 'Sorbitol' },
    synonyms: ['sorbitol', 'xarope de sorbitol', 'e420', 'e 420', 'e420i', 'e420ii'],
    origin: { pt: 'Poliol (álcool de açúcar) presente naturalmente em maçãs, peras e ameixas; produzido industrialmente a partir de glicose.', en: 'Polyol (sugar alcohol) naturally present in apples, pears, and plums; industrially produced from glucose.' },
    technologicalFunction: { pt: 'Edulcorante de volume (poliol) e humectante', en: 'Bulk sweetener (polyol) and humectant' },
    whyUsed: {
      pt: 'Adoça pastilhas elásticas e rebuçados sem açúcar e mantém bolos, surimi e barras húmidos com menos calorias que o açúcar.',
      en: 'Sweetens sugar-free chewing gum and candies and keeps cakes, surimi, and snack bars moist with fewer calories than sugar.'
    },
    simpleExplanation: {
      pt: 'Álcool de açúcar (poliol) que não provoca cáries e tem menor impacto glicémico, mas em excesso pode causar gases ou diarreia.',
      en: 'A sugar alcohol (polyol) that does not cause tooth decay and has lower glycemic impact, though excess intake can cause gas or diarrhea.'
    },
    kidsExplanation: {
      pt: 'Adoçante de pastilhas sem açúcar que protege os dentes, mas comer muitos rebuçados de seguida pode dar dor de barriga!',
      en: 'Sweetener in sugar-free gum that is kind to teeth, though eating too many candies at once can upset tummies!'
    },
    benefits: { pt: 'Não cariogénico e menor resposta glicémica face à sacarose.', en: 'Non-cariogenic and lower glycemic response than sucrose.' },
    risks: {
      pt: 'Absorção intestinal incompleta: consumo excessivo provoca flatulência, distensão abdominal e efeito laxante. Obrigatório aviso no rótulo acima de 10% de polióis na UE.',
      en: 'Incomplete gut absorption: excess intake causes bloating, gas, and laxative effects. Mandatory EU label warning when added polyols exceed 10%.'
    },
    relevantQuantities: { pt: 'Aviso obrigatório «o seu consumo excessivo pode ter efeitos laxativos» quando >10% de polióis (Reg. UE 1169/2011).', en: 'Mandatory warning "excessive consumption may produce laxative effects" when >10% polyols (Reg. EU 1169/2011).' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada — limitada na prática pela tolerância gastrointestinal.', en: 'Not specified — practically limited by gastrointestinal tolerance.' },
      thresholdNote: { pt: 'Sintomas gastrointestinais costumam surgir acima de 10–20 g numa toma, variando entre pessoas.', en: 'GI symptoms typically appear above 10–20 g per serving, varying by individual.' },
      authority: 'JECFA / UE',
      reviewYear: 1982
    },
    hazardVsExposureVsRisk: { pt: 'Sem toxicidade sistémica; o desconforto é dose-dependente e reversível. Atenção em dietas FODMAP.', en: 'No systemic toxicity; discomfort is dose-dependent and reversible. Note for low-FODMAP diets.' },
    populationGroups: {
      children: { pt: 'Crianças são mais sensíveis ao efeito laxante dos polióis pelo menor peso corporal.', en: 'Children are more sensitive to polyol laxative effects due to lower body weight.' },
      pregnancy: null,
      specificSensitivities: { pt: 'Pessoas com síndrome do intestino irritável (dieta baixa em FODMAP) costumam reagir ao sorbitol.', en: 'People with IBS (low-FODMAP diet) frequently react to sorbitol.' }
    },
    isSouthamptonSix: false,
    isSweetener: true,
    isUltraProcessingMarker: true,
    regulationNote: 'Reg. (CE) 1333/2008 e Reg. (UE) 1169/2011 (Anexo III — Aviso laxante >10%)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Sorbitol',
        year: 1982,
        authority: 'WHO / JECFA',
        studyType: { pt: 'Avaliação toxicológica JECFA', en: 'JECFA toxicological evaluation' },
        url: 'https://apps.who.int/food-additives-contaminants-jecfa-database/',
        evidenceLevel: 'HIGH'
      },
      EU_1169_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e952',
    code: 'E952',
    kind: 'additive',
    name: { pt: 'Ácido ciclâmico e ciclamatos', en: 'Cyclamic acid and cyclamates' },
    synonyms: ['ciclamato', 'ciclamatos', 'ciclamato de sodio', 'acido ciclamico', 'cyclamate', 'cyclamates', 'e952', 'e 952'],
    origin: { pt: 'Edulcorante intenso de síntese química (~30x mais doce que o açúcar).', en: 'Synthetic intense sweetener (~30x sweeter than sugar).' },
    technologicalFunction: { pt: 'Edulcorante sem calorias', en: 'Zero-calorie sweetener' },
    whyUsed: {
      pt: 'Frequentemente combinado com sacarina (E954) em adoçantes de mesa, refrigerantes sem açúcar e néctares light para mascarar o sabor amargo.',
      en: 'Often paired with saccharin (E954) in tabletop sweeteners, sugar-free soft drinks, and light nectars to mask bitter aftertaste.'
    },
    simpleExplanation: {
      pt: 'Adoçante sintético autorizado na UE com limite diário relativamente baixo (7 mg/kg/dia), em reavaliação científica pela EFSA. A OMS (2023) desaconselha adoçantes sem açúcar para controlo de peso a longo prazo.',
      en: 'EU-authorized synthetic sweetener with a relatively low daily limit (7 mg/kg/day), under EFSA re-evaluation. WHO (2023) advises against non-sugar sweeteners for long-term weight control.'
    },
    kidsExplanation: {
      pt: 'Adoçante artificial usado em algumas bebidas sem açúcar; água e fruta são sempre melhores escolhas no dia a dia.',
      en: 'Artificial sweetener used in some sugar-free drinks; water and whole fruit are always better everyday choices.'
    },
    benefits: { pt: 'Adoça sem fornecer calorias nem elevar a glicemia imediata.', en: 'Sweetens without calories or immediate blood-glucose spikes.' },
    risks: {
      pt: 'Uma pequena fração dos humanos converte ciclamato em ciclo-hexilamina através da flora intestinal, motivo pelo qual a UE fixa uma DDA mais conservadora (7 mg/kg/dia) e não autoriza em certos produtos (e os EUA não o autorizam).',
      en: 'A subset of humans convert cyclamate to cyclohexylamine via gut bacteria, which is why the EU maintains a conservative ADI (7 mg/kg/day) and restricts uses (not authorized in the US).'
    },
    relevantQuantities: { pt: 'Limite máximo em bebidas aromatizadas na UE: 250 mg/L.', en: 'EU maximum limit in flavored beverages: 250 mg/L.' },
    adi: {
      mgPerKgBwDay: 7,
      text: { pt: '7 mg/kg de peso corporal/dia (SCF/UE — reavaliação EFSA em curso).', en: '7 mg/kg body weight/day (EU SCF — EFSA re-evaluation ongoing).' },
      thresholdNote: { pt: 'Crianças com consumo frequente de bebidas com ciclamato podem ultrapassar facilmente a DDA de 7 mg/kg/dia.', en: 'Children regularly drinking cyclamate-sweetened beverages can easily exceed the 7 mg/kg/day ADI.' },
      authority: 'SCF / UE / OMS',
      reviewYear: 2023
    },
    hazardVsExposureVsRisk: { pt: 'Margem estreita em crianças; além disso, a OMS (2023) aponta falta de benefício sustentado na perda de peso a longo prazo.', en: 'Narrow margin in children; additionally, WHO (2023) highlights lack of sustained long-term weight-loss benefit.' },
    populationGroups: {
      children: { pt: 'Evitar bebidas com ciclamato em crianças pequenas devido à DDA baixa (7 mg/kg/dia).', en: 'Avoid cyclamate-sweetened drinks in young children due to the low 7 mg/kg/day ADI.' },
      pregnancy: { pt: 'Moderar o consumo de adoçantes intensos durante a gravidez.', en: 'Moderate intense sweetener consumption during pregnancy.' },
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: true,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Diretriz OMS 2023',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'MODERATE',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      WHO_NSS_2023_REF,
      {
        title: 'Regulamento (CE) n.º 1333/2008 relativo aos aditivos alimentares (Edulcorantes)',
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
    id: 'add-e954',
    code: 'E954',
    kind: 'additive',
    name: { pt: 'Sacarina e seus sais', en: 'Saccharin and its salts' },
    synonyms: ['sacarina', 'sacarina de sodio', 'sacarinato de sodio', 'saccharin', 'sodium saccharin', 'e954', 'e 954'],
    origin: { pt: 'Edulcorante intenso de síntese química (300–500x mais doce que o açúcar).', en: 'Synthetic intense sweetener (300–500x sweeter than sugar).' },
    technologicalFunction: { pt: 'Edulcorante intenso sem calorias', en: 'Zero-calorie intense sweetener' },
    whyUsed: {
      pt: 'Usado em adoçantes de mesa, refrigerantes sem açúcar, conservas agridoce e sobremesas sem açúcar.',
      en: 'Used in tabletop sweeteners, sugar-free soft drinks, sweet-and-sour pickles, and sugar-free desserts.'
    },
    simpleExplanation: {
      pt: 'Um dos adoçantes mais antigos. Em novembro de 2024 a EFSA reavaliou toda a evidência e aumentou a sua DDA de 5 para 9 mg/kg/dia, descartando risco cancerígeno em humanos.',
      en: 'One of the oldest sweeteners. In November 2024 EFSA re-evaluated the full evidence base and raised its ADI from 5 to 9 mg/kg/day, ruling out human cancer risk.'
    },
    kidsExplanation: {
      pt: 'Adoçante muito doce sem açúcar; é seguro nas quantidades legais, mas habituar o paladar a sabores menos doces é sempre ótimo.',
      en: 'Very sweet sugar-free sweetener; safe within legal limits, though getting used to less sweet tastes is always great.'
    },
    benefits: { pt: 'Zero calorias, não cariogénico e sem impacto imediato na glicemia.', en: 'Zero calories, non-cariogenic, and no immediate blood glucose spike.' },
    risks: {
      pt: 'Embora segura toxicologicamente (EFSA, 2024), a OMS (2023) desaconselha o uso rotineiro de adoçantes não açucarados para controlo de peso a longo prazo.',
      en: 'Although toxicologically safe (EFSA, 2024), WHO (2023) advises against routine use of non-sugar sweeteners for long-term weight control.'
    },
    relevantQuantities: { pt: 'Exposição na UE bem abaixo da nova DDA de 9 mg/kg/dia.', en: 'EU dietary exposure sits well below the updated 9 mg/kg/day ADI.' },
    adi: {
      mgPerKgBwDay: 9,
      text: { pt: '9 mg/kg de peso corporal/dia (EFSA, novembro de 2024).', en: '9 mg/kg body weight/day (EFSA, November 2024).' },
      thresholdNote: { pt: 'A EFSA confirmou em 2024 que os tumores da bexiga observados em ratos nos anos 70 são específicos dos roedores e não relevantes para humanos.', en: 'EFSA confirmed in 2024 that 1970s rat bladder tumors are rodent-specific and not relevant to humans.' },
      authority: 'EFSA',
      reviewYear: 2024
    },
    hazardVsExposureVsRisk: { pt: 'Baixo risco toxicológico direto; manter consumo moderado segundo a orientação nutricional da OMS (2023).', en: 'Low direct toxicological risk; keep intake moderate per WHO (2023) dietary guidance.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: true,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Reavaliação EFSA Nov 2024',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of saccharin and its sodium, potassium and calcium salts (E 954) as food additives',
        year: 2024,
        authority: 'EFSA Journal 2024;22(11):e9044',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://doi.org/10.2903/j.efsa.2024.9044',
        evidenceLevel: 'HIGH'
      },
      WHO_NSS_2023_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e965',
    code: 'E965',
    kind: 'additive',
    name: { pt: 'Maltitol', en: 'Maltitol' },
    synonyms: ['maltitol', 'xarope de maltitol', 'maltitol syrup', 'e965', 'e 965', 'e965i', 'e965ii'],
    origin: { pt: 'Poliol (álcool de açúcar) obtido a partir do amido (maltose).', en: 'Polyol (sugar alcohol) produced from starch (maltose).' },
    technologicalFunction: { pt: 'Edulcorante de volume (poliol)', en: 'Bulk sweetener (polyol)' },
    whyUsed: {
      pt: 'Muito comum em barras proteicas, chocolates "sem adição de açúcar", bolachas sem açúcar e pastilhas por imitar a textura do açúcar.',
      en: 'Very common in protein bars, "no added sugar" chocolates, sugar-free biscuits, and gum because it closely mimics sugar texture.'
    },
    simpleExplanation: {
      pt: 'Poliol muito usado em barras proteicas e chocolates sem açúcar. Tem menos calorias que o açúcar, mas eleva moderadamente a glicemia e pode causar desconforto intestinal em excesso.',
      en: 'Polyol widely used in protein bars and sugar-free chocolates. Lower in calories than sugar, yet still moderately raises blood glucose and can upset digestion in excess.'
    },
    kidsExplanation: {
      pt: 'Adoçante comum em barras e chocolates sem açúcar; comer demais de uma vez pode dar gases ou dor de barriga.',
      en: 'Common sweetener in sugar-free bars and chocolates; eating too much at once can cause tummy aches.'
    },
    benefits: { pt: 'Não provoca cáries e fornece cerca de metade das calorias do açúcar (~2,4 kcal/g).', en: 'Does not cause tooth decay and provides about half the calories of sugar (~2.4 kcal/g).' },
    risks: {
      pt: 'Causa facilmente inchaço, gases e efeito laxante se consumido em grandes quantidades. Atenção: ao contrário de outros adoçantes, tem índice glicémico moderado (~35–52), relevante para pessoas com diabetes.',
      en: 'Readily causes bloating, gas, and laxative effects in larger amounts. Note: unlike zero-calorie sweeteners, it has a moderate glycemic index (~35–52), relevant for people with diabetes.'
    },
    relevantQuantities: { pt: 'Obrigatório aviso laxante na UE se polióis >10%.', en: 'Mandatory EU laxative warning when polyols >10%.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada — limitada pela tolerância intestinal.', en: 'Not specified — limited by gastrointestinal tolerance.' },
      thresholdNote: { pt: 'Consumo acima de 20–30 g numa refeição desencadeia frequentemente sintomas intestinais.', en: 'Intakes above 20–30 g in one sitting frequently trigger GI symptoms.' },
      authority: 'JECFA / UE',
      reviewYear: 1993
    },
    hazardVsExposureVsRisk: { pt: 'Sem toxicidade orgânica; risco prático é desconforto digestivo e impacto glicémico inesperado em produtos "sem açúcar".', en: 'No organ toxicity; practical concern is digestive upset and unexpected glycemic impact in "sugar-free" items.' },
    populationGroups: {
      children: { pt: 'Doses moderadas; crianças toleram menor quantidade de polióis.', en: 'Keep portions moderate; children tolerate smaller polyol amounts.' },
      pregnancy: null,
      specificSensitivities: { pt: 'Pessoas com diabetes ou intestino irritável (FODMAP) devem ter atenção à quantidade por porção.', en: 'People with diabetes or IBS (low-FODMAP) should pay attention to serving size.' }
    },
    isSouthamptonSix: false,
    isSweetener: true,
    isUltraProcessingMarker: true,
    regulationNote: 'Reg. (CE) 1333/2008 e Reg. (UE) 1169/2011 (Aviso laxante >10%)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Maltitol',
        year: 1993,
        authority: 'WHO / JECFA',
        studyType: { pt: 'Avaliação toxicológica JECFA', en: 'JECFA toxicological evaluation' },
        url: 'https://apps.who.int/food-additives-contaminants-jecfa-database/',
        evidenceLevel: 'HIGH'
      },
      EU_1169_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e967',
    code: 'E967',
    kind: 'additive',
    name: { pt: 'Xilitol', en: 'Xylitol' },
    synonyms: ['xilitol', 'xylitol', 'e967', 'e 967'],
    origin: { pt: 'Poliol natural encontrado em pequenas quantidades em frutos e vegetais; produzido industrialmente a partir de fibra vegetal (bétula ou milho).', en: 'Natural polyol found in small amounts in fruits and vegetables; produced industrially from plant fiber (birch or corn).' },
    technologicalFunction: { pt: 'Edulcorante de volume (poliol)', en: 'Bulk sweetener (polyol)' },
    whyUsed: {
      pt: 'Muito usado em pastilhas elásticas e rebuçados sem açúcar pela sensação refrescante e proteção contra a cárie dentária.',
      en: 'Widely used in sugar-free chewing gums and mints for its cooling taste and tooth-friendly profile.'
    },
    simpleExplanation: {
      pt: 'Álcool de açúcar muito usado em pastilhas sem açúcar que ajuda a proteger os dentes. Seguro para humanos em doses moderadas (mas extremamente tóxico para cães).',
      en: 'Sugar alcohol widely used in sugar-free gum that helps protect teeth. Safe for humans in moderate doses (but highly toxic to dogs).'
    },
    kidsExplanation: {
      pt: 'Adoçante de pastilhas amigo dos dentes! Só não se pode comer demais para não dar dor de barriga — e nunca dar a cães.',
      en: 'Tooth-friendly sweetener in chewing gum! Just do not eat too much at once — and never share with dogs.'
    },
    benefits: { pt: 'Reduz bactérias cariogénicas na boca (alegação autorizada na UE para pastilhas 100% xilitol) e baixo índice glicémico.', en: 'Reduces cavity-causing oral bacteria (EU-authorized claim for 100% xylitol gum) and low glycemic index.' },
    risks: {
      pt: 'Em quantidades elevadas provoca efeito laxante. Estudos observacionais recentes exploram associações com reatividade plaquetária em níveis plasmáticos elevados, ainda sem prova causal para alterar o uso alimentar normal.',
      en: 'High amounts cause laxative effects. Recent observational studies explore links with platelet reactivity at elevated blood levels, without causal proof to alter normal food use.'
    },
    relevantQuantities: { pt: 'Aviso laxante obrigatório na UE quando polióis >10%.', en: 'Mandatory EU laxative warning when polyols >10%.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Não especificada — limitada pela tolerância intestinal.', en: 'Not specified — limited by gastrointestinal tolerance.' },
      thresholdNote: { pt: 'Em pastilhas elásticas a quantidade ingerida por unidade é muito pequena (~1 g).', en: 'Amount per piece of chewing gum is very small (~1 g).' },
      authority: 'JECFA / UE',
      reviewYear: 1983
    },
    hazardVsExposureVsRisk: { pt: 'Seguro para humanos em uso habitual (pastilhas/rebuçados). Nota doméstica: tóxico para cães mesmo em pequenas doses.', en: 'Safe for humans in typical use (gum/mints). Household note: toxic to dogs even in small amounts.' },
    populationGroups: {
      children: { pt: 'Evitar excesso para prevenir efeito laxante.', en: 'Avoid excess to prevent laxative effects.' },
      pregnancy: null,
      specificSensitivities: { pt: 'FODMAP — pode provocar desconforto em síndrome do intestino irritável.', en: 'FODMAP — may trigger discomfort in IBS.' }
    },
    isSouthamptonSix: false,
    isSweetener: true,
    isUltraProcessingMarker: true,
    regulationNote: 'Reg. (CE) 1333/2008 e Reg. (UE) 1169/2011 (Aviso laxante >10%)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Evaluations of the Joint FAO/WHO Expert Committee on Food Additives — Xylitol',
        year: 1983,
        authority: 'WHO / JECFA',
        studyType: { pt: 'Avaliação toxicológica JECFA', en: 'JECFA toxicological evaluation' },
        url: 'https://apps.who.int/food-additives-contaminants-jecfa-database/',
        evidenceLevel: 'HIGH'
      },
      EU_1169_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'add-e968',
    code: 'E968',
    kind: 'additive',
    name: { pt: 'Eritritol', en: 'Erythritol' },
    synonyms: ['eritritol', 'erythritol', 'e968', 'e 968'],
    origin: { pt: 'Poliol natural obtido por fermentação de glicose com leveduras alimentares.', en: 'Natural polyol produced by fermenting glucose with food-grade yeasts.' },
    technologicalFunction: { pt: 'Edulcorante de volume (poliol)', en: 'Bulk sweetener (polyol)' },
    whyUsed: {
      pt: 'Adoça bebidas, gelados, pastelaria "keto/low-carb" e adoçantes de mesa com quase zero calorias e melhor tolerância intestinal do que outros polióis.',
      en: 'Sweetens drinks, ice creams, keto/low-carb pastries, and tabletop sweeteners with virtually zero calories and better GI tolerance than other polyols.'
    },
    simpleExplanation: {
      pt: 'Poliol quase sem calorias. Em dezembro de 2023 a EFSA definiu uma DDA de 0,5 g/kg/dia para prevenir efeito laxante e concluiu que a evidência atual NÃO prova uma relação causal com risco cardiovascular.',
      en: 'Nearly zero-calorie polyol. In December 2023 EFSA set an ADI of 0.5 g/kg/day to prevent laxative effects and concluded current evidence does NOT prove a causal link with cardiovascular risk.'
    },
    kidsExplanation: {
      pt: 'Adoçante quase sem calorias que costuma dar menos dor de barriga do que outros, mas convém não abusar.',
      en: 'Nearly zero-calorie sweetener that is gentler on tummies than some others, though moderation is still wise.'
    },
    benefits: { pt: 'Quase zero calorias, não eleva a glicemia e não causa cáries.', en: 'Virtually zero calories, does not raise blood sugar, and non-cariogenic.' },
    risks: {
      pt: 'Doses elevadas (acima de 0,5 g/kg/dia) causam diarreia/efeito laxante. Estudos observacionais associaram níveis sanguíneos elevados a eventos cardiovasculares, mas a EFSA (2023) sublinhou falta de prova causal (o corpo também produz eritritol endogenamente em doenças metabólicas).',
      en: 'High doses (>0.5 g/kg/day) cause laxative effects. Observational studies linked high blood levels to cardiovascular events, but EFSA (2023) noted lack of causal proof (the body also produces erythritol endogenously in metabolic disease).'
    },
    relevantQuantities: { pt: 'DDA de 0,5 g/kg/dia equivale a 35 g/dia para um adulto de 70 kg ou 10 g/dia para uma criança de 20 kg.', en: 'The 0.5 g/kg/day ADI equals 35 g/day for a 70 kg adult or 10 g/day for a 20 kg child.' },
    adi: {
      mgPerKgBwDay: 500,
      text: { pt: '500 mg/kg (0,5 g/kg) de peso corporal/dia (EFSA, dezembro de 2023).', en: '500 mg/kg (0.5 g/kg) body weight/day (EFSA, December 2023).' },
      thresholdNote: { pt: 'A EFSA recomendou rever o limite em bebidas porque grandes consumidores podem ultrapassar os 0,5 g/kg/dia.', en: 'EFSA recommended reviewing beverage limits since high consumers may exceed 0.5 g/kg/day.' },
      authority: 'EFSA',
      reviewYear: 2023
    },
    hazardVsExposureVsRisk: { pt: 'Distinção fundamental entre associação observacional e causalidade: a EFSA não encontrou prova causal de risco cardíaco, mas recomenda respeitar a DDA de 0,5 g/kg/dia.', en: 'Crucial distinction between observational association and causation: EFSA found no causal proof of heart risk, yet advises respecting the 0.5 g/kg/day ADI.' },
    populationGroups: {
      children: { pt: 'Crianças atingem rapidamente 0,5 g/kg/dia em bebidas ou gelados adoçados com eritritol.', en: 'Children can quickly reach 0.5 g/kg/day via erythritol-sweetened drinks or ice creams.' },
      pregnancy: null,
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: true,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1333/2008 — Reavaliação EFSA Dez 2023',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Re-evaluation of erythritol (E 968) as a food additive — Plain language summary',
        year: 2023,
        authority: 'EFSA (Dezembro 2023)',
        studyType: { pt: 'Reavaliação científica EFSA', en: 'EFSA scientific re-evaluation' },
        url: 'https://www.efsa.europa.eu/en/plain-language-summary/re-evaluation-erythritol-e-968-food-additive',
        evidenceLevel: 'HIGH'
      },
      WHO_NSS_2023_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-maltodextrin',
    code: 'ING-MALTODEXTRINA',
    kind: 'ingredient',
    name: { pt: 'Maltodextrina', en: 'Maltodextrin' },
    synonyms: ['maltodextrina', 'maltodextrin', 'maltodextrinas'],
    origin: { pt: 'Hidrato de carbono altamente refinado obtido por hidrólise parcial de amido (milho, batata, arroz ou trigo).', en: 'Highly refined carbohydrate produced by partial hydrolysis of starch (corn, potato, rice, or wheat).' },
    technologicalFunction: { pt: 'Agente de volume, espessante e veículo de aromas', en: 'Bulking agent, thickener, and flavor carrier' },
    whyUsed: {
      pt: 'Dá corpo a molhos, sopas instantâneas, temperos, barras energéticas, bebidas desportivas e snacks sem adicionar sabor excessivamente doce.',
      en: 'Adds body to sauces, instant soups, seasonings, energy bars, sports drinks, and snacks without intense sweetness.'
    },
    simpleExplanation: {
      pt: 'Pó de amido muito refinado que, embora não saiba muito doce nem conte sempre como "açúcares" na tabela nutricional, sobe rapidamente a glicemia no sangue.',
      en: 'Highly refined starch powder that does not taste very sweet and may not count under "sugars" on nutrition tables, yet raises blood glucose rapidly.'
    },
    kidsExplanation: {
      pt: 'É um amido muito transformado que dá energia super rápida, parecido com o açúcar no nosso sangue.',
      en: 'A heavily processed starch that releases energy very quickly, acting much like sugar in the body.'
    },
    benefits: { pt: 'Útil em nutrição desportiva de longa duração (energia rápida) e como veículo tecnológico seco.', en: 'Useful in endurance sports nutrition (rapid energy) and as a dry technological carrier.' },
    risks: {
      pt: 'Índice glicémico muito elevado (frequentemente >85–105). Em consumo frequente fora do exercício intenso, contribui para picos glicémicos e dietas ultraprocessadas.',
      en: 'Very high glycemic index (often >85–105). Frequent intake outside intense exercise contributes to glucose spikes and ultra-processed dietary patterns.'
    },
    relevantQuantities: { pt: 'Na rotulagem UE entra nos "Hidratos de carbono", raramente nos "dos quais açúcares".', en: 'Under EU labeling it counts under "Carbohydrates" rather than "of which sugars".' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Ingrediente alimentar (sem DDA) — moderar em contexto de controlo glicémico.', en: 'Food ingredient (no ADI) — moderate when managing blood glucose.' },
      thresholdNote: { pt: 'A EFSA (2022) recomenda limitar hidratos de carbono refinados de rápida absorção na população geral.', en: 'EFSA (2022) advises limiting rapidly absorbed refined carbohydrates in the general population.' },
      authority: 'EFSA',
      reviewYear: 2022
    },
    hazardVsExposureVsRisk: { pt: 'Em pequenas pitadas como suporte de especiarias o impacto é irrelevante; como ingrediente principal de snacks ou bebidas, o impacto glicémico é significativo.', en: 'Tiny amounts carrying spices have negligible impact; as a main ingredient in snacks or drinks, glycemic impact is substantial.' },
    populationGroups: {
      children: null,
      pregnancy: { pt: 'Atenção em caso de diabetes gestacional.', en: 'Pay attention in case of gestational diabetes.' },
      specificSensitivities: { pt: 'Pessoas com diabetes devem verificar maltodextrina nos ingredientes, pois eleva rapidamente a glicemia.', en: 'People with diabetes should watch for maltodextrin as it raises blood glucose rapidly.' }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (UE) n.º 1169/2011 — Ingrediente alimentar',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Tolerable upper intake level for dietary sugars',
        year: 2022,
        authority: 'EFSA Journal 2022;20(2):7074',
        studyType: { pt: 'Parecer científico EFSA', en: 'EFSA scientific opinion' },
        url: 'https://doi.org/10.2903/j.efsa.2022.7074',
        evidenceLevel: 'HIGH'
      },
      EU_1169_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-dextrose',
    code: 'ING-DEXTROSE',
    kind: 'ingredient',
    name: { pt: 'Dextrose (Glicose)', en: 'Dextrose (Glucose)' },
    synonyms: ['dextrose', 'glicose', 'glucose', 'd-glucose'],
    origin: { pt: 'Açúcar simples (D-glicose) obtido a partir de amido de milho ou trigo.', en: 'Simple sugar (D-glucose) derived from corn or wheat starch.' },
    technologicalFunction: { pt: 'Açúcar adicionado, agente de douramento e fermentação', en: 'Added sugar, browning agent, and fermentation substrate' },
    whyUsed: {
      pt: 'Frequente em fiambre, salsichas, pão embalado, bolachas, molhos e cereais para equilibrar o sal, ajudar a dourar no forno ou alimentar fermentos.',
      en: 'Common in ham, sausages, packaged bread, biscuits, sauces, and cereals to balance salt, aid browning, or feed yeast.'
    },
    simpleExplanation: {
      pt: 'É um nome técnico para açúcar simples (glicose pura). Aparece muitas vezes em alimentos salgados como fiambre, pão e batatas temperadas.',
      en: 'A technical name for simple sugar (pure glucose). Often appears in savory foods such as ham, bread, and seasoned crisps.'
    },
    kidsExplanation: {
      pt: 'É outro nome para açúcar escondido — às vezes aparece até no fiambre e no pão!',
      en: 'Another name for sugar — sometimes hidden even in ham and bread!'
    },
    benefits: { pt: 'Fonte imediata de glicose em situações de hipoglicemia ou exercício intenso.', en: 'Immediate glucose source for hypoglycemia rescue or intense exercise.' },
    risks: {
      pt: 'Conta integralmente como açúcar livre/adicionado. Excesso de açúcares livres está associado a cáries, ganho ponderal e risco cardiometabólico (OMS, 2015; EFSA, 2022).',
      en: 'Counts fully as free/added sugar. Excess free sugars are linked to tooth decay, weight gain, and cardiometabolic risk (WHO, 2015; EFSA, 2022).'
    },
    relevantQuantities: { pt: 'A OMS recomenda limitar todos os açúcares livres a menos de 10% da energia diária (idealmente <5%).', en: 'WHO recommends keeping all free sugars below 10% of daily energy (ideally <5%).' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Sem DDA toxicológica — recomendação nutricional OMS: <10% (<5% ideal) da energia diária para açúcares livres.', en: 'No toxicological ADI — WHO dietary guidance: <10% (<5% ideal) of daily energy from free sugars.' },
      thresholdNote: { pt: 'Verifique na tabela nutricional o total de «dos quais açúcares» por 100 g.', en: 'Check "of which sugars" per 100 g on the nutrition table.' },
      authority: 'OMS / EFSA',
      reviewYear: 2022
    },
    hazardVsExposureVsRisk: { pt: 'O impacto depende da dose total diária de açúcares livres; uma fração mínima no fiambre tem menor peso do que doces ou refrigerantes.', en: 'Impact depends on total daily free sugar intake; trace amounts in ham weigh less than sugary drinks or sweets.' },
    populationGroups: {
      children: { pt: 'Reduzir açúcares adicionados ocultos em alimentos do quotidiano infantil.', en: 'Limit hidden added sugars in children’s everyday foods.' },
      pregnancy: null,
      specificSensitivities: { pt: 'Relevante para gestão de glicemia na diabetes.', en: 'Relevant for blood glucose management in diabetes.' }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Diretriz OMS Açúcares Livres (2015) e Parecer EFSA (2022)',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Guideline: Sugars intake for adults and children',
        year: 2015,
        authority: 'WHO / OMS',
        studyType: { pt: 'Diretriz nutricional OMS', en: 'WHO nutritional guideline' },
        url: 'https://www.who.int/publications/i/item/9789241549028',
        evidenceLevel: 'HIGH'
      },
      {
        title: 'Tolerable upper intake level for dietary sugars',
        year: 2022,
        authority: 'EFSA Journal 2022;20(2):7074',
        studyType: { pt: 'Parecer científico EFSA', en: 'EFSA scientific opinion' },
        url: 'https://doi.org/10.2903/j.efsa.2022.7074',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-flavourings',
    code: 'ING-AROMAS',
    kind: 'ingredient',
    name: { pt: 'Aromas / Aromas naturais', en: 'Flavourings / Natural flavourings' },
    synonyms: ['aromas', 'aroma', 'aroma natural', 'aromas naturais', 'aromatizantes', 'flavourings', 'flavorings', 'natural flavouring'],
    origin: { pt: 'Misturas de substâncias aromatizantes avaliadas pela EFSA, de origem sintética ("aromas") ou extraídas de fontes naturais ("aromas naturais").', en: 'EFSA-evaluated flavouring mixtures, either synthesized ("flavourings") or extracted from natural sources ("natural flavourings").' },
    technologicalFunction: { pt: 'Aromatizante alimentar', en: 'Food flavouring' },
    whyUsed: {
      pt: 'Repõe ou intensifica aromas em iogurtes, bolachas, refrigerantes, snacks e refeições prontas, compensando perdas de sabor no processamento industrial.',
      en: 'Restores or intensifies flavors in yogurts, biscuits, soft drinks, snacks, and ready meals to compensate for industrial processing losses.'
    },
    simpleExplanation: {
      pt: 'Na UE as substâncias aromatizantes autorizadas passam por avaliação de segurança da EFSA. Contudo, a presença de "aromas" indica frequentemente processamento industrial (NOVA 4) para imitar sabor de fruta ou ingredientes ausentes.',
      en: 'Authorized EU flavouring substances undergo EFSA safety evaluation. However, "flavourings" often indicate industrial processing (NOVA 4) to mimic fruit or absent ingredients.'
    },
    kidsExplanation: {
      pt: 'Dão cheiro e sabor forte a fruta ou baunilha mesmo quando há pouca fruta verdadeira no produto.',
      en: 'Give a strong fruit or vanilla taste even when very little real fruit is inside the product.'
    },
    benefits: { pt: 'Permitem consistência sensorial com segurança avaliada na lista da União (Reg. CE 1334/2008).', en: 'Provide sensory consistency under the EU Union list safety framework (Reg. EC 1334/2008).' },
    risks: {
      pt: 'Seguros nos níveis utilizados segundo o Reg. (CE) 1334/2008, mas podem mascarar baixa percentagem de ingredientes reais (ex.: iogurte "sabor a morango" sem morango) e aumentar a hiperpalatabilidade de ultraprocessados.',
      en: 'Safe at permitted levels under Reg. (EC) 1334/2008, yet can mask low real ingredient percentages (e.g., strawberry-flavored yogurt with little strawberry) and increase ultra-processed palatability.'
    },
    relevantQuantities: { pt: 'A legislação UE permite declarar genericamente "aromas" sem listar cada molécula individual (exceto alergénios obrigatórios).', en: 'EU law permits generic "flavourings" labeling without naming individual molecules (mandatory allergens excepted).' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Cada substância aromatizante da Lista da União é avaliada individualmente pela EFSA.', en: 'Each flavouring substance on the EU Union List is individually evaluated by EFSA.' },
      thresholdNote: { pt: '«Aroma natural de morango» exige ≥95% da fonte nomeada; «Aroma natural» genérico pode vir de outras fontes naturais.', en: '"Natural strawberry flavouring" requires ≥95% from strawberries; generic "natural flavouring" may derive from other natural sources.' },
      authority: 'EFSA / UE',
      reviewYear: 2008
    },
    hazardVsExposureVsRisk: { pt: 'Risco toxicológico baixo sob regulamentação europeia; o ponto crítico é transparência nutricional (preferir alimentos com o ingrediente real).', en: 'Low toxicological risk under EU regulation; main consideration is nutritional transparency (prefer foods with real ingredients).' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (CE) n.º 1334/2008 — Aromas alimentares na UE',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Regulamento (CE) n.º 1334/2008 relativo aos aromas e a determinados ingredientes alimentares com propriedades aromatizantes',
        year: 2008,
        authority: 'EUR-Lex',
        studyType: { pt: 'Legislação europeia', en: 'EU legislation' },
        url: 'https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:32008R1334',
        evidenceLevel: 'HIGH'
      }
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-hydrogenated-fat',
    code: 'ING-GORDURA-HIDROG',
    kind: 'ingredient',
    name: { pt: 'Gordura vegetal hidrogenada', en: 'Hydrogenated vegetable fat' },
    synonyms: ['gordura vegetal hidrogenada', 'gordura parcialmente hidrogenada', 'oleo vegetal hidrogenado', 'hydrogenated vegetable fat', 'partially hydrogenated', 'gorduras hidrogenadas'],
    origin: { pt: 'Óleos vegetais líquidos transformados industrialmente em gorduras sólidas por adição de hidrogénio (hidrogenação parcial ou total).', en: 'Liquid vegetable oils industrially hardened into solid fats via hydrogen addition (partial or full hydrogenation).' },
    technologicalFunction: { pt: 'Gordura estrutural de longa duração', en: 'Shelf-stable structural fat' },
    whyUsed: {
      pt: 'Usada em pastelaria industrial, bolachas recheadas, coberturas, cremes vegetais e pipocas de micro-ondas para dar firmeza e longa validade.',
      en: 'Used in industrial pastries, filled biscuits, coatings, spreads, and microwave popcorn for firmness and long shelf life.'
    },
    simpleExplanation: {
      pt: 'Óleo endurecido industrialmente. A hidrogenação parcial gera gorduras trans industriais (altamente limitadas na UE desde 2021); a hidrogenação total gera sobretudo gorduras saturadas.',
      en: 'Industrially hardened oil. Partial hydrogenation creates industrial trans fats (strictly capped in the EU since 2021); full hydrogenation produces mainly saturated fat.'
    },
    kidsExplanation: {
      pt: 'Gordura muito transformada usada em bolos e bolachas de fábrica — o azeite e gorduras naturais são muito melhores para o coração.',
      en: 'Heavily processed fat used in factory cakes and cookies — olive oil and natural fats are much healthier for the heart.'
    },
    benefits: { pt: 'Benefício puramente tecnológico (textura sólida barata e longa validade), sem benefício nutricional.', en: 'Purely technological benefit (low-cost solid texture and long shelf life), no nutritional benefit.' },
    risks: {
      pt: 'Gorduras trans industriais aumentam o colesterol LDL, reduzem o HDL e elevam significativamente o risco cardiovascular (OMS, 2023). Gorduras totalmente hidrogenadas aumentam o aporte de gordura saturada.',
      en: 'Industrial trans fats raise LDL cholesterol, lower HDL, and markedly increase cardiovascular risk (WHO, 2023). Fully hydrogenated fats increase saturated fat intake.'
    },
    relevantQuantities: { pt: 'Desde abril de 2021, o Reg. (UE) 2019/649 limita gorduras trans industriais a no máximo 2 g por 100 g de gordura nos alimentos vendidos na UE.', en: 'Since April 2021, Reg. (EU) 2019/649 caps industrial trans fats at a maximum of 2 g per 100 g of fat in EU foods.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'OMS (2023): gorduras trans <1% da energia diária (idealmente 0%); gorduras saturadas <10%.', en: 'WHO (2023): trans fats <1% of daily energy (ideally 0%); saturated fats <10%.' },
      thresholdNote: { pt: 'Na UE é obrigatório indicar no rótulo se a gordura é «totalmente hidrogenada» ou «parcialmente hidrogenada».', en: 'EU labels must specify whether fat is "fully hydrogenated" or "partially hydrogenated".' },
      authority: 'OMS / UE',
      reviewYear: 2023
    },
    hazardVsExposureVsRisk: { pt: 'Evitar sobretudo gorduras «parcialmente hidrogenadas»; mesmo «totalmente hidrogenadas» costumam integrar produtos ultraprocessados ricos em saturadas.', en: 'Avoid "partially hydrogenated" fats in particular; even "fully hydrogenated" ones typically appear in saturated-fat-rich ultra-processed foods.' },
    populationGroups: {
      children: { pt: 'Evitar consumo regular em crianças.', en: 'Avoid regular consumption in children.' },
      pregnancy: { pt: 'Evitar gorduras parcialmente hidrogenadas durante a gravidez e amamentação.', en: 'Avoid partially hydrogenated fats during pregnancy and breastfeeding.' },
      specificSensitivities: null
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: true,
    regulationNote: 'Regulamento (UE) 2019/649 (limite 2 g trans/100 g gordura) e Reg. (UE) 1169/2011',
    classification: 'CONTEXTUAL_CONCERN',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Regulamento (UE) 2019/649 relativo às gorduras trans, com exceção das gorduras trans naturalmente presentes em gorduras de origem animal',
        year: 2019,
        authority: 'EUR-Lex',
        studyType: { pt: 'Legislação europeia', en: 'EU legislation' },
        url: 'https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:32019R0649',
        evidenceLevel: 'HIGH'
      },
      WHO_FATS_2023_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-gluten',
    code: 'ING-GLUTEN',
    kind: 'ingredient',
    name: { pt: 'Glúten (Cereais com glúten)', en: 'Gluten (Cereals containing gluten)' },
    synonyms: ['gluten', 'glúten', 'gluten de trigo', 'wheat gluten', 'farinha de trigo'],
    origin: { pt: 'Conjunto de proteínas naturais presentes no trigo, centeio, cevada, espelta, kamut e aveia contaminada.', en: 'Natural protein complex found in wheat, rye, barley, spelt, kamut, and contaminated oats.' },
    technologicalFunction: { pt: 'Proteína estrutural viscoelástica', en: 'Viscoelastic structural protein' },
    whyUsed: {
      pt: 'Dá elasticidade à massa do pão e massas; também adicionado como «glúten de trigo» em pães de forma, hambúrgueres vegetais (seitan) e molhos.',
      en: 'Gives elasticity to bread dough and pasta; also added as "wheat gluten" in sliced breads, plant-based meats (seitan), and sauces.'
    },
    simpleExplanation: {
      pt: 'Proteína natural do trigo, centeio e cevada. Perfeitamente segura para a grande maioria das pessoas, mas desencadeia reação autoimune grave em quem tem doença celíaca.',
      en: 'Natural protein in wheat, rye, and barley. Perfectly safe for most people, but triggers a serious autoimmune reaction in people with celiac disease.'
    },
    kidsExplanation: {
      pt: 'Proteína natural do trigo que torna o pão fofinho — só faz mal a quem tem doença celíaca ou alergia ao trigo.',
      en: 'Natural wheat protein that makes bread stretchy and soft — only harmful for people with celiac disease or wheat allergy.'
    },
    benefits: { pt: 'Fornece proteína vegetal e estrutura em cereais integrais ricos em fibra.', en: 'Provides plant protein and structure in fiber-rich whole grains.' },
    risks: {
      pt: 'Causa lesão da mucosa intestinal na doença celíaca (~1% da população), reações alérgicas na alergia ao trigo e sintomas na sensibilidade ao glúten não celíaca. Não existe benefício comprovado em eliminar glúten sem diagnóstico clínico.',
      en: 'Causes intestinal lining damage in celiac disease (~1% of population), allergic reactions in wheat allergy, and symptoms in non-celiac gluten sensitivity. No proven benefit to eliminating gluten without clinical need.'
    },
    relevantQuantities: { pt: 'Alergénio de destaque obrigatório na UE (Reg. UE 1169/2011). «Sem glúten» exige <20 mg/kg. Confirme sempre o rótulo físico.', en: 'Mandatory emphasized EU allergen (Reg. EU 1169/2011). "Gluten-free" requires <20 mg/kg. Always confirm the physical label.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Ingrediente seguro na população geral; exclusão rigorosa (<20 ppm) na doença celíaca.', en: 'Safe ingredient for the general population; strict avoidance (<20 ppm) in celiac disease.' },
      thresholdNote: { pt: 'Atenção a contaminação cruzada («pode conter vestígios de glúten»).', en: 'Watch for cross-contamination ("may contain traces of gluten").' },
      authority: 'UE / EFSA',
      reviewYear: 2011
    },
    hazardVsExposureVsRisk: { pt: 'Exemplo clássico de risco específico por suscetibilidade individual: inofensivo para ~98% da população, crítico evitar totalmente na doença celíaca.', en: 'Classic example of individual susceptibility risk: harmless for ~98% of people, critical to avoid strictly in celiac disease.' },
    populationGroups: {
      children: null,
      pregnancy: null,
      specificSensitivities: { pt: 'Doença celíaca, alergia ao trigo ou sensibilidade ao glúten: confirmar sempre o rótulo físico e selo «Sem Glúten».', en: 'Celiac disease, wheat allergy, or gluten sensitivity: always verify the physical label and gluten-free certification.' }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (UE) n.º 1169/2011 — Anexo II (Alergénio obrigatório)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [EU_1169_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-lactose',
    code: 'ING-LACTOSE',
    kind: 'ingredient',
    name: { pt: 'Lactose', en: 'Lactose' },
    synonyms: ['lactose', 'açucar do leite', 'milk sugar'],
    origin: { pt: 'Açúcar natural (dissacarídeo) presente no leite de mamíferos (vaca, cabra, ovelha).', en: 'Natural sugar (disaccharide) present in mammalian milk (cow, goat, sheep).' },
    technologicalFunction: { pt: 'Açúcar natural do leite e agente de textura/douramento', en: 'Natural milk sugar and texture/browning agent' },
    whyUsed: {
      pt: 'Presente naturalmente em laticínios e frequentemente adicionada em fiambre, salsichas, batatas fritas temperadas, bolachas e molhos.',
      en: 'Naturally present in dairy and often added to ham, sausages, seasoned crisps, biscuits, and sauces.'
    },
    simpleExplanation: {
      pt: 'Açúcar natural do leite. Seguro para quem digere bem laticínios, mas causa desconforto digestivo em pessoas com intolerância à lactose (e aparece muitas vezes escondida em fiambre e snacks).',
      en: 'Natural milk sugar. Safe for lactose-tolerant people, but causes digestive upset in lactose intolerance (and often hides in ham and snacks).'
    },
    kidsExplanation: {
      pt: 'É o açúcar natural do leite — algumas pessoas sentem dor de barriga se beberem leite com lactose.',
      en: 'It is the natural sugar in milk — some people get tummy aches if they digest it poorly.'
    },
    benefits: { pt: 'Favorece a absorção de cálcio e tem sabor menos doce do que a sacarose.', en: 'Supports calcium absorption and tastes less sweet than sucrose.' },
    risks: {
      pt: 'Em pessoas com baixa atividade da enzima lactase provoca inchaço, gases, cólicas ou diarreia. A EFSA (2010) refere que a maioria das pessoas intolerantes tolera pequenas doses isoladas (frequentemente até ~12 g numa refeição), embora a sensibilidade varie muito.',
      en: 'In people with low lactase enzyme activity it causes bloating, gas, cramps, or diarrhea. EFSA (2010) noted most intolerant adults tolerate small doses (often up to ~12 g in a single meal), though thresholds vary widely.'
    },
    relevantQuantities: { pt: 'Derivado do leite — destaque obrigatório como alergénio na UE (Reg. UE 1169/2011). Confirme sempre o rótulo físico.', en: 'Milk derivative — mandatory EU allergen highlight (Reg. EU 1169/2011). Always confirm the physical label.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Nutriente natural; limiar de tolerância individual variável na intolerância à lactose (EFSA, 2010).', en: 'Natural nutrient; individual tolerance threshold varies in lactose intolerance (EFSA, 2010).' },
      thresholdNote: { pt: 'Não confundir intolerância à lactose (digestiva) com alergia às proteínas do leite de vaca (imunológica).', en: 'Do not confuse lactose intolerance (digestive) with cow’s milk protein allergy (immune).' },
      authority: 'EFSA',
      reviewYear: 2010
    },
    hazardVsExposureVsRisk: { pt: 'Sem toxicidade; o desconforto na intolerância à lactose é dose-dependente e não causa lesão intestinal.', en: 'Non-toxic; discomfort in lactose intolerance is dose-dependent and does not damage the gut.' },
    populationGroups: {
      children: null,
      pregnancy: null,
      specificSensitivities: { pt: 'Intolerância à lactose e alergia ao leite: verificar sempre a lista de ingredientes (incluindo charcutaria e snacks).', en: 'Lactose intolerance and milk allergy: always check ingredient lists (including deli meats and snacks).' }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (UE) n.º 1169/2011 — Anexo II (Leite e produtos à base de leite, incluindo lactose)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on lactose thresholds in lactose intolerance and galactosaemia',
        year: 2010,
        authority: 'EFSA Journal 2010;8(9):1777',
        studyType: { pt: 'Parecer científico EFSA', en: 'EFSA scientific opinion' },
        url: 'https://doi.org/10.2903/j.efsa.2010.1777',
        evidenceLevel: 'HIGH'
      },
      EU_1169_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-milk-protein',
    code: 'ING-PROT-LEITE',
    kind: 'ingredient',
    name: { pt: 'Proteínas do leite (Caseína / Soro)', en: 'Milk proteins (Casein / Whey)' },
    synonyms: ['proteinas do leite', 'proteina do leite', 'caseina', 'caseinato', 'soro de leite', 'milk protein', 'milk proteins', 'whey', 'casein'],
    origin: { pt: 'Proteínas naturais isoladas do leite de vaca (caseínas ~80% e proteínas do soro ~20%).', en: 'Natural proteins isolated from cow’s milk (caseins ~80% and whey proteins ~20%).' },
    technologicalFunction: { pt: 'Fonte proteica, emulsionante e agente de textura', en: 'Protein source, emulsifier, and texturizing agent' },
    whyUsed: {
      pt: 'Usadas em iogurtes/pudins proteicos, barras, fiambre, salsichas, batidos, bolachas e molhos para aumentar proteína, ligar água e dar cremosidade.',
      en: 'Used in high-protein yogurts/puddings, bars, ham, sausages, shakes, biscuits, and sauces to boost protein, bind water, and add creaminess.'
    },
    simpleExplanation: {
      pt: 'Proteínas de elevado valor biológico extraídas do leite. Muito seguras e nutritivas para quem não é alérgico, mas constituem um alergénio grave para quem tem alergia às proteínas do leite de vaca (APLV).',
      en: 'High-biological-value dairy proteins. Nutritious and safe for non-allergic people, but a serious allergen for those with cow’s milk protein allergy.'
    },
    kidsExplanation: {
      pt: 'Proteínas nutritivas do leite que ajudam os músculos — mas quem tem alergia ao leite não pode comer.',
      en: 'Nutritious milk proteins that help muscles grow — though anyone with milk allergy must avoid them.'
    },
    benefits: { pt: 'Perfil completo de aminoácidos essenciais e elevada digestibilidade.', en: 'Complete essential amino acid profile and high digestibility.' },
    risks: {
      pt: 'Alergénio major na UE (especialmente relevante em bebés e crianças pequenas com APLV). Atenção: produtos "sem lactose" contêm normalmente proteínas do leite!',
      en: 'Major EU allergen (especially relevant in infants and children with milk allergy). Note: "lactose-free" foods still contain milk proteins!'
    },
    relevantQuantities: { pt: 'Declaração destacada obrigatória como alergénio (Reg. UE 1169/2011). Confirme sempre o rótulo físico.', en: 'Mandatory emphasized allergen labeling (Reg. EU 1169/2011). Always confirm the physical label.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Macronutriente alimentar (sem DDA); exclusão total apenas em alergia às proteínas do leite.', en: 'Food macronutrient (no ADI); strict avoidance required only in milk protein allergy.' },
      thresholdNote: { pt: 'Inadequado para dietas veganas e alergia ao leite.', en: 'Unsuitable for vegan diets and milk allergy.' },
      authority: 'UE / EFSA',
      reviewYear: 2011
    },
    hazardVsExposureVsRisk: { pt: 'Altamente benéfico/neutro para a maioria; perigo de reação alérgica grave em pessoas com APLV.', en: 'Nutritious/neutral for most people; risk of severe allergic reaction in people with cow’s milk protein allergy.' },
    populationGroups: {
      children: { pt: 'Em crianças com alergia às proteínas do leite (APLV), confirmar sempre o rótulo físico mesmo em carnes processadas e produtos sem lactose.', en: 'For children with cow’s milk protein allergy, always check physical labels even on deli meats and lactose-free foods.' },
      pregnancy: null,
      specificSensitivities: { pt: 'Alergia às proteínas do leite de vaca (APLV).', en: 'Cow’s milk protein allergy.' }
    },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (UE) n.º 1169/2011 — Anexo II (Leite)',
    classification: 'GENERALLY_BENEFICIAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [EU_1169_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-sunflower-oil',
    code: 'ING-OLEO-GIRASSOL',
    kind: 'ingredient',
    name: { pt: 'Óleo de girassol', en: 'Sunflower oil' },
    synonyms: ['oleo de girassol', 'oleo vegetal de girassol', 'oleo de girassol alto oleico', 'sunflower oil', 'high oleic sunflower oil'],
    origin: { pt: 'Óleo vegetal extraído das sementes de girassol (Helianthus annuus).', en: 'Vegetable oil extracted from sunflower seeds (Helianthus annuus).' },
    technologicalFunction: { pt: 'Gordura vegetal insaturada (substituto frequente do óleo de palma)', en: 'Unsaturated vegetable fat (common palm oil alternative)' },
    whyUsed: {
      pt: 'Muito usado em bolachas, batatas fritas, conservas, molhos, maioneses e bebidas vegetais por ter sabor neutro e baixo teor de gorduras saturadas.',
      en: 'Widely used in biscuits, crisps, canned fish, sauces, mayonnaise, and plant drinks for its neutral flavor and low saturated fat.'
    },
    simpleExplanation: {
      pt: 'Óleo vegetal rico em gorduras insaturadas (e na versão "alto oleico", semelhante ao azeite em ácidos gordos monoinsaturados). Perfil lipídico melhor do que o óleo de palma ou gorduras hidrogenadas.',
      en: 'Vegetable oil rich in unsaturated fats (and in "high-oleic" form, rich in monounsaturated fats). Better fatty acid profile than palm oil or hydrogenated fats.'
    },
    kidsExplanation: {
      pt: 'Óleo feito de sementes de girassol; tem menos gorduras saturadas do que o óleo de palma.',
      en: 'Oil made from sunflower seeds; lower in saturated fat than palm oil.'
    },
    benefits: { pt: 'Baixo em gordura saturada (~10%), fonte de vitamina E e preferível a gorduras saturadas/hidrogenadas segundo a OMS (2023).', en: 'Low in saturated fat (~10%), source of vitamin E, and preferred over saturated/hydrogenated fats per WHO (2023).' },
    risks: {
      pt: 'Caloricamente denso como qualquer óleo (~900 kcal/100 g). A versão comum é rica em ómega-6; idealmente equilibrar na dieta global com azeite e fontes de ómega-3 (peixe gordo, nozes).',
      en: 'Energy-dense like any oil (~900 kcal/100 g). Standard versions are omega-6 rich; balance overall diet with olive oil and omega-3 sources.'
    },
    relevantQuantities: { pt: 'A OMS (2023) recomenda substituir gorduras saturadas por óleos ricos em gorduras insaturadas.', en: 'WHO (2023) recommends replacing saturated fats with oils rich in unsaturated fats.' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Alimento/ingrediente culinário (sem DDA).', en: 'Culinary food ingredient (no ADI).' },
      thresholdNote: { pt: 'A versão «óleo de girassol alto oleico» oferece maior estabilidade térmica.', en: '"High-oleic sunflower oil" offers higher thermal stability.' },
      authority: 'OMS',
      reviewYear: 2023
    },
    hazardVsExposureVsRisk: { pt: 'Boa opção face a gorduras saturadas industriais; o contexto conta (em batatas fritas, a densidade calórica e o sal continuam a pesar).', en: 'Favorable choice compared to industrial saturated fats; overall food context still matters (e.g., calories and salt in crisps).' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Diretriz OMS sobre ácidos gordos saturados e trans (2023)',
    classification: 'GENERALLY_NEUTRAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [WHO_FATS_2023_REF],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  },
  {
    id: 'ing-olive-oil',
    code: 'ING-AZEITE',
    kind: 'ingredient',
    name: { pt: 'Azeite / Azeite virgem extra', en: 'Olive oil / Extra virgin olive oil' },
    synonyms: ['azeite', 'azeite virgem extra', 'azeite virgem', 'olive oil', 'extra virgin olive oil'],
    origin: { pt: 'Gordura vegetal obtida diretamente do fruto da oliveira (Olea europaea), base da dieta mediterrânica em Portugal.', en: 'Vegetable fat obtained directly from olives (Olea europaea), cornerstone of the Mediterranean diet in Portugal.' },
    technologicalFunction: { pt: 'Gordura culinária saudável e antioxidante natural', en: 'Healthy culinary fat and natural antioxidant source' },
    whyUsed: {
      pt: 'Usado em conservas de peixe portuguesas, pão, tostas, molhos, sopas e refeições preparadas como gordura de qualidade superior.',
      en: 'Used in Portuguese canned fish, bread, toasts, sauces, soups, and prepared dishes as a high-quality fat.'
    },
    simpleExplanation: {
      pt: 'Gordura de referência da dieta mediterrânica, rica em ácido oleico (monoinsaturado) e, no virgem extra, em polifenóis antioxidantes com alegação de saúde aprovada pela EFSA.',
      en: 'Benchmark fat of the Mediterranean diet, rich in monounsaturated oleic acid and (in extra virgin form) antioxidant polyphenols with an EFSA-validated health claim.'
    },
    kidsExplanation: {
      pt: 'É o óleo natural das azeitonas — a melhor gordura para cozinhar e temperar todos os dias!',
      en: 'Natural oil pressed from olives — one of the healthiest everyday fats for cooking and dressing!'
    },
    benefits: {
      pt: 'Substituir gorduras saturadas por gorduras insaturadas como o azeite ajuda a manter níveis normais de colesterol; polifenóis do azeite virgem extra contribuem para a proteção dos lípidos sanguíneos contra oxidação (EFSA, 2011).',
      en: 'Replacing saturated fats with unsaturated fats like olive oil helps maintain normal cholesterol; extra virgin olive oil polyphenols help protect blood lipids from oxidative stress (EFSA, 2011).'
    },
    risks: {
      pt: 'Perfil nutricional muito favorável; apenas ter em conta a elevada densidade calórica comum a todas as gorduras (~900 kcal/100 g).',
      en: 'Very favorable nutritional profile; simply be mindful of normal fat energy density (~900 kcal/100 g).'
    },
    relevantQuantities: { pt: 'A alegação EFSA sobre polifenóis aplica-se a azeite com ≥5 mg de hidroxitirosol por 20 g de azeite (≈2 colheres de sopa/dia).', en: 'EFSA polyphenol health claim applies to olive oil containing ≥5 mg hydroxytyrosol per 20 g oil (≈2 tablespoons/day).' },
    adi: {
      mgPerKgBwDay: null,
      text: { pt: 'Alimento base da dieta mediterrânica (sem DDA).', en: 'Staple food of the Mediterranean diet (no ADI).' },
      thresholdNote: { pt: 'Preferir «azeite virgem extra» (extração mecânica a frio) sempre que possível.', en: 'Prefer "extra virgin olive oil" (cold mechanical extraction) whenever possible.' },
      authority: 'EFSA / OMS',
      reviewYear: 2023
    },
    hazardVsExposureVsRisk: { pt: 'Uma das gorduras alimentares com evidência científica mais sólida de benefício cardiovascular em estudos humanos.', en: 'One of the dietary fats with the strongest human scientific evidence for cardiovascular benefit.' },
    populationGroups: { children: null, pregnancy: null, specificSensitivities: null },
    isSouthamptonSix: false,
    isSweetener: false,
    isUltraProcessingMarker: false,
    regulationNote: 'Regulamento (UE) n.º 432/2012 (Alegação de saúde EFSA polifenóis do azeite)',
    classification: 'GENERALLY_BENEFICIAL',
    evidenceLevel: 'HIGH',
    validationStatus: 'CURATED_PRIMARY_SOURCES',
    references: [
      {
        title: 'Scientific Opinion on the substantiation of health claims related to polyphenols in olive and protection of LDL particles from oxidative damage',
        year: 2011,
        authority: 'EFSA Journal 2011;9(4):2033',
        studyType: { pt: 'Parecer científico EFSA', en: 'EFSA scientific opinion' },
        url: 'https://doi.org/10.2903/j.efsa.2011.2033',
        evidenceLevel: 'HIGH'
      },
      WHO_FATS_2023_REF
    ],
    lastReviewed: REV_DATE,
    changelog: CHANGELOG_V21
  }
];

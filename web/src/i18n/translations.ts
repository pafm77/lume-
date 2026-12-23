import type { AppLanguage } from '../types/lume';

export const STRINGS = {
  pt: {
    brandName: 'LUME',
    slogan: 'lê o rótulo. vê a verdade.',
    heroLine1: 'Lê o rótulo.',
    heroLine2: 'Vê a verdade.',
    heroSub: 'Digitaliza códigos de barras, pesquisa produtos em Portugal e na UE ou lê rótulos no dispositivo — grátis, sem conta e com ciência verificável.',
    navHome: 'Início',
    navScan: 'Ler',
    navSearch: 'Pesquisar',
    navOcr: 'Rótulo',
    navSaved: 'Guardados',
    navSettings: 'Definições',
    quickScan: 'Ler código de barras',
    quickSearch: 'Pesquisar produtos',
    quickOcr: 'Ler rótulo (OCR)',
    quickHistory: 'Histórico local',
    quickFavorites: 'Favoritos',
    quickAlerts: 'Alertas pessoais',
    illustrativeTitle: 'Exemplos ilustrativos offline',
    illustrativeSub: 'Embalagens fictícias para experimentar a análise sem ligação à internet.',
    verifiedSamplesTitle: 'Testar produtos reais (Open Food Facts)',
    recentTitle: 'Consultas recentes',
    noRecent: 'Ainda não consultaste produtos. Digitaliza um código de barras, pesquisa um alimento ou experimenta um exemplo acima.',
    viewAll: 'Ver tudo',
    // Scanner
    scannerTitle: 'Leitor de código de barras',
    scannerSub: 'Reconhece EAN-13, EAN-8, UPC-A e GTIN-14 com consulta direta ao Open Food Facts.',
    activateCamera: 'Ativar câmara',
    stopCamera: 'Parar câmara',
    cameraStarting: 'A iniciar câmara...',
    cameraActiveHint: 'Aponta o código de barras para a moldura com boa iluminação.',
    cameraReadyHint: 'Toca em "Ativar câmara" para pedir permissão e iniciar o leitor.',
    cameraDenied: 'Permissão de câmara recusada. Ativa o acesso à câmara nas definições do navegador ou utiliza a introdução manual abaixo.',
    cameraUnavailable: 'Não foi detetada nenhuma câmara disponível neste dispositivo ou contexto. Usa a introdução manual abaixo.',
    cameraInsecure: 'A câmara exige uma ligação segura HTTPS (ou localhost). Usa a introdução manual abaixo.',
    manualBarcodeTitle: 'Introdução manual',
    manualBarcodePlaceholder: 'Ex.: 5411188112709 (EAN-13 / EAN-8)',
    lookupBtn: 'Consultar',
    invalidBarcodeChecksum: 'O código de barras não passou a validação GTIN (dígito de controlo inválido). Confirma os números.',
    invalidBarcodeLength: 'Introduz um código EAN-8 (8 dígitos), UPC-A (12), EAN-13 (13) ou GTIN-14 (14).',
    lookingUp: 'A consultar Open Food Facts...',
    rateLimited: 'Limite temporário da API Open Food Facts atingido. Aguarda alguns segundos antes de tentar novamente.',
    networkError: 'Não foi possível contactar o Open Food Facts. Verifica a tua ligação à internet ou usa o OCR local.',
    notFoundTitle: 'Produto não encontrado no Open Food Facts',
    notFoundHint: 'A base Open Food Facts é colaborativa e não contém todos os produtos da Europa. Podes ler a lista de ingredientes diretamente com o OCR local.',
    tryOcrBtn: 'Ler rótulo com OCR local',
    // Search
    searchTitle: 'Pesquisar',
    searchTabProducts: 'Produtos',
    searchTabIngredients: 'Ingredientes e aditivos',
    searchProductsPlaceholder: 'Nome, marca, categoria ou código de barras...',
    searchIngredientsPlaceholder: 'Nome, código E (ex.: E330), sinónimo ou função...',
    countryLabel: 'Mercado',
    categoryAll: 'Todas as categorias',
    loadMore: 'Carregar mais resultados',
    searching: 'A pesquisar produtos...',
    resultsCount: 'resultados',
    cachedBadge: 'Cache local',
    noProductsFound: 'Nenhum produto encontrado para esta pesquisa. Tenta outro termo, muda o mercado para União Europeia ou lê o rótulo com OCR.',
    searchEmptyHint: 'Pesquisa por nome (ex.: "aveia", "iogurte"), marca (ex.: "Mimosa", "Alpro") ou código de barras. Também podes explorar os produtos mais consultados em Portugal.',
    explorePopular: 'Explorar produtos em Portugal',
    filterAll: 'Todos',
    filterBeneficial: 'Geralmente benéfico',
    filterNeutral: 'Geralmente neutro',
    filterContextual: 'Atenção contextual',
    filterInsufficient: 'Evidência insuficiente',
    // Product Sheet
    back: 'Voltar',
    saveFavorite: 'Guardar favorito',
    removeFavorite: 'Remover favorito',
    barcodeLabel: 'Código de barras',
    quantityLabel: 'Quantidade',
    dataSourceLabel: 'Origem dos dados',
    lastUpdatedLabel: 'Última atualização',
    incompleteBannerTitle: 'Informação incompleta neste registo',
    incompleteBannerBody: 'Faltam dados neste produto no Open Food Facts. A LUME nunca inventa valores em falta — confirma sempre a embalagem física.',
    nutriScoreTitle: 'Nutri-Score (2023)',
    novaTitle: 'Processamento NOVA',
    notDiagnosisNote: 'Nutri-Score e NOVA são indicadores informativos gerais e nunca constituem um diagnóstico individual de saúde.',
    alertsTitle: 'Alertas personalizados',
    allergensTitle: 'Alergénios e vestígios',
    allergensNoneListed: 'Nenhum alergénio assinalado nos dados disponíveis.',
    allergenSafetyWarning: 'A ausência de alerta ou de registo NÃO garante que o produto seja seguro para pessoas alérgicas. Confirma sempre o rótulo físico.',
    tracesLabel: 'Pode conter vestígios de',
    ingredientsTitle: 'Ingredientes (toca num ingrediente para saber mais)',
    ingredientsMissing: 'Lista de ingredientes não disponível neste registo.',
    additivesTitle: 'Aditivos e ingredientes analisados',
    noAdditivesRecognized: 'Nenhum aditivo do catálogo científico identificado nos dados disponíveis.',
    nutritionTitle: 'Informação nutricional (por 100 g / 100 ml)',
    nutritionMissing: 'Tabela nutricional não disponível neste registo.',
    nutriBreakdownTitle: 'Decomposição Nutri-Score 2023',
    processingMarkers: 'Marcadores de processamento detetados',
    ingredientModalNotInCatalog: 'Este ingrediente não possui ainda ficha científica dedicada no catálogo versionado da LUME. Não inventamos alegações nem riscos sem fontes verificáveis.',
    // Scientific detail
    originLabel: 'Origem',
    functionLabel: 'Função tecnológica',
    whyUsedLabel: 'Porque é utilizado',
    explanationLabel: 'Explicação simples',
    benefitsLabel: 'Potenciais benefícios',
    risksLabel: 'Potenciais riscos',
    quantitiesLabel: 'Quantidades relevantes e exposição',
    adiLabel: 'Dose Diária Admissível (IDA / ADI)',
    hazardRiskLabel: 'Perigo vs. Exposição vs. Risco efetivo',
    groupsLabel: 'Grupos populacionais com cuidados específicos',
    childrenLabel: 'Crianças',
    pregnancyLabel: 'Gravidez e amamentação',
    sensitivitiesLabel: 'Sensibilidades específicas',
    evidenceLabel: 'Qualidade da evidência científica',
    referencesLabel: 'Referências verificáveis',
    reviewDateLabel: 'Última revisão',
    regulationLabel: 'Enquadramento regulamentar',
    validationLabel: 'Estado de validação',
    validationCurated: 'Curado a partir de fontes primárias oficiais (EFSA/OMS/EUR-Lex); aguarda revisão humana certificada independente.',
    openReference: 'Abrir fonte oficial',
    // OCR
    ocrTitle: 'Leitura de rótulos (OCR local)',
    ocrSub: 'Fotografa ou carrega uma imagem da lista de ingredientes. O reconhecimento corre 100% no teu dispositivo — nenhuma foto é enviada para servidores externos.',
    ocrTakePhoto: 'Fotografar rótulo',
    ocrUploadPhoto: 'Carregar fotografia',
    ocrProcessing: 'A reconhecer texto localmente no dispositivo...',
    ocrLowConfidenceTitle: 'Confiança de leitura baixa',
    ocrLowConfidenceBody: 'O reconhecimento ótico apresentou baixa confiança ou texto curto. Revê e corrige manualmente o texto abaixo antes de interpretar os resultados.',
    ocrTextareaLabel: 'Texto extraído (editável manualmente)',
    ocrPlaceholder: 'Cola ou edita aqui a lista de ingredientes. Ex.: Água, açúcar, ácido cítrico (E330), corante E102, lecitina de soja (E322)...',
    ocrAnalyzeBtn: 'Analisar ingredientes',
    ocrConfidenceLabel: 'Confiança estimada do OCR',
    // Saved (History, Favorites, Alerts)
    savedTitle: 'Guardados e alertas',
    tabHistory: 'Histórico',
    tabFavorites: 'Favoritos',
    tabAlerts: 'Alertas pessoais',
    clearHistoryBtn: 'Limpar histórico',
    deleteItem: 'Eliminar',
    productsHistoryTitle: 'Produtos consultados e digitalizados',
    ingredientsHistoryTitle: 'Ingredientes pesquisados',
    noFavorites: 'Ainda não guardaste produtos nos favoritos locais.',
    alertsPrivacyBanner: 'Todas as tuas preferências, alergias e alertas ficam guardados apenas neste dispositivo (IndexedDB), sem conta nem envio externo.',
    allergiesSection: 'Alergénios (14 alergénios obrigatórios UE)',
    intolerancesSection: 'Intolerâncias',
    dietsSection: 'Preferências alimentares',
    specialModesSection: 'Modos especiais',
    kidsModeTitle: 'Modo Crianças',
    kidsModeDesc: 'Destaca corantes Southampton (Anexo V), excesso de açúcares/sal e usa explicações adaptadas.',
    pregnancyModeTitle: 'Gravidez e Amamentação',
    pregnancyModeDesc: 'Destaca avisos de cafeína (EFSA ≤ 200 mg/dia), produtos não pasteurizados e aditivos relevantes.',
    customAvoidTitle: 'Ingredientes ou aditivos a vigiar',
    customAvoidPlaceholder: 'Ex.: E250, aspartamo, xarope de glicose...',
    addCustomBtn: 'Adicionar',
    // Settings
    settingsTitle: 'Definições',
    languageTitle: 'Idioma',
    themeTitle: 'Tema',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    fontScaleTitle: 'Tamanho do texto',
    marketTitle: 'País prioritário na pesquisa',
    localDataTitle: 'Gestão de dados locais',
    clearCacheBtn: 'Limpar cache de pesquisas',
    clearAllDataBtn: 'Apagar todos os dados locais',
    confirmClearAll: 'Tens a certeza de que pretendes apagar histórico, favoritos, preferências e cache deste dispositivo?',
    pwaUpdateBanner: 'Está disponível uma nova versão da LUME.',
    pwaUpdateBtn: 'Atualizar agora',
    offlineBanner: 'Estás offline — o catálogo científico, o histórico, os favoritos e os exemplos funcionam normalmente.',
    legalPrivacyTitle: 'Política de privacidade (RGPD)',
    legalTermsTitle: 'Termos de utilização e aviso informativo',
    legalMethodologyTitle: 'Metodologia científica (LUME Science)',
    legalSourcesTitle: 'Fontes de dados, licença ODbL e correções',
    aboutAppTitle: 'Sobre a LUME',
    educationalFooter: 'Informação educativa. Não substitui aconselhamento de um profissional de saúde. A ausência de alerta não garante segurança em caso de alergia — confirma sempre o rótulo físico.',
    odblFooter: 'Dados de produtos: Open Food Facts (ODbL 1.0) · Orçamento 0 € · Sem conta nem rastreadores.'
  },
  en: {
    brandName: 'LUME',
    slogan: 'read the label. see the truth.',
    heroLine1: 'Read the label.',
    heroLine2: 'See the truth.',
    heroSub: 'Scan barcodes, search products across Portugal and the EU, or read labels on-device — free, account-free, and grounded in verifiable science.',
    navHome: 'Home',
    navScan: 'Scan',
    navSearch: 'Search',
    navOcr: 'Label',
    navSaved: 'Saved',
    navSettings: 'Settings',
    quickScan: 'Barcode scanner',
    quickSearch: 'Search products',
    quickOcr: 'Read label (OCR)',
    quickHistory: 'Local history',
    quickFavorites: 'Favorites',
    quickAlerts: 'Custom alerts',
    illustrativeTitle: 'Offline illustrative examples',
    illustrativeSub: 'Fictional packs for testing label analysis without an internet connection.',
    verifiedSamplesTitle: 'Try real products (Open Food Facts)',
    recentTitle: 'Recent lookups',
    noRecent: 'No products viewed yet. Scan a barcode, search for a product, or try an offline example above.',
    viewAll: 'View all',
    scannerTitle: 'Barcode scanner',
    scannerSub: 'Reads EAN-13, EAN-8, UPC-A, and GTIN-14 with direct Open Food Facts lookup.',
    activateCamera: 'Activate camera',
    stopCamera: 'Stop camera',
    cameraStarting: 'Starting camera...',
    cameraActiveHint: 'Point the barcode inside the frame with good lighting.',
    cameraReadyHint: 'Tap "Activate camera" to request permission and start scanning.',
    cameraDenied: 'Camera permission was denied. Enable camera access in browser settings or use manual barcode entry below.',
    cameraUnavailable: 'No usable camera was detected on this device or browser context. Use manual entry below.',
    cameraInsecure: 'Camera access requires a secure HTTPS connection (or localhost). Use manual entry below.',
    manualBarcodeTitle: 'Manual barcode entry',
    manualBarcodePlaceholder: 'e.g. 5411188112709 (EAN-13 / EAN-8)',
    lookupBtn: 'Lookup',
    invalidBarcodeChecksum: 'Invalid GTIN check digit. Please double-check the barcode numbers.',
    invalidBarcodeLength: 'Enter a valid EAN-8 (8 digits), UPC-A (12), EAN-13 (13), or GTIN-14 (14).',
    lookingUp: 'Querying Open Food Facts...',
    rateLimited: 'Temporary Open Food Facts API rate limit reached. Please wait a few seconds and retry.',
    networkError: 'Could not reach Open Food Facts. Check your internet connection or use local OCR.',
    notFoundTitle: 'Product not found on Open Food Facts',
    notFoundHint: 'Open Food Facts is community-built and does not list every European product. You can scan the ingredients list directly with on-device OCR.',
    tryOcrBtn: 'Read label with local OCR',
    searchTitle: 'Search',
    searchTabProducts: 'Products',
    searchTabIngredients: 'Ingredients & additives',
    searchProductsPlaceholder: 'Name, brand, category, or barcode...',
    searchIngredientsPlaceholder: 'Name, E-code (e.g. E330), synonym, or function...',
    countryLabel: 'Market',
    categoryAll: 'All categories',
    loadMore: 'Load more results',
    searching: 'Searching products...',
    resultsCount: 'results',
    cachedBadge: 'Local cache',
    noProductsFound: 'No products matched your query. Try another keyword, switch market to European Union, or read the label with OCR.',
    searchEmptyHint: 'Search by product name (e.g. "oats", "yogurt"), brand (e.g. "Alpro"), or barcode. You can also browse popular products in Portugal.',
    explorePopular: 'Browse products in Portugal',
    filterAll: 'All',
    filterBeneficial: 'Generally beneficial',
    filterNeutral: 'Generally neutral',
    filterContextual: 'Contextual concern',
    filterInsufficient: 'Insufficient evidence',
    back: 'Back',
    saveFavorite: 'Save favorite',
    removeFavorite: 'Remove favorite',
    barcodeLabel: 'Barcode',
    quantityLabel: 'Quantity',
    dataSourceLabel: 'Data source',
    lastUpdatedLabel: 'Last updated',
    incompleteBannerTitle: 'Incomplete data in this record',
    incompleteBannerBody: 'Some fields are missing in Open Food Facts. LUME never invents missing values — always verify the physical package.',
    nutriScoreTitle: 'Nutri-Score (2023)',
    novaTitle: 'NOVA processing',
    notDiagnosisNote: 'Nutri-Score and NOVA are general informational indicators and never constitute an individual medical diagnosis.',
    alertsTitle: 'Personalized alerts',
    allergensTitle: 'Allergens & traces',
    allergensNoneListed: 'No allergens listed in available data.',
    allergenSafetyWarning: 'Absence of an alert or listing does NOT guarantee a product is safe for people with allergies. Always check the physical label.',
    tracesLabel: 'May contain traces of',
    ingredientsTitle: 'Ingredients (tap any ingredient to inspect)',
    ingredientsMissing: 'Ingredients list unavailable in this record.',
    additivesTitle: 'Matched additives & ingredients',
    noAdditivesRecognized: 'No catalog additives identified in the available data.',
    nutritionTitle: 'Nutrition facts (per 100 g / 100 ml)',
    nutritionMissing: 'Nutrition table unavailable in this record.',
    nutriBreakdownTitle: 'Nutri-Score 2023 breakdown',
    processingMarkers: 'Detected processing markers',
    ingredientModalNotInCatalog: 'This ingredient does not yet have a dedicated scientific sheet in LUME’s versioned catalog. We never invent claims or risks without verifiable sources.',
    originLabel: 'Origin',
    functionLabel: 'Technological function',
    whyUsedLabel: 'Why it is used',
    explanationLabel: 'Plain-language explanation',
    benefitsLabel: 'Potential benefits',
    risksLabel: 'Potential risks',
    quantitiesLabel: 'Relevant quantities & exposure',
    adiLabel: 'Acceptable Daily Intake (ADI)',
    hazardRiskLabel: 'Hazard vs. Exposure vs. Actual risk',
    groupsLabel: 'Population groups requiring specific care',
    childrenLabel: 'Children',
    pregnancyLabel: 'Pregnancy & breastfeeding',
    sensitivitiesLabel: 'Specific sensitivities',
    evidenceLabel: 'Quality of scientific evidence',
    referencesLabel: 'Verifiable references',
    reviewDateLabel: 'Last reviewed',
    regulationLabel: 'Regulatory context',
    validationLabel: 'Validation status',
    validationCurated: 'Curated from official primary sources (EFSA/WHO/EUR-Lex); pending independent certified human specialist review.',
    openReference: 'Open official source',
    ocrTitle: 'Label reader (local OCR)',
    ocrSub: 'Take or upload a photo of the ingredients list. Text extraction runs 100% on your device — photos are never sent to external servers.',
    ocrTakePhoto: 'Take label photo',
    ocrUploadPhoto: 'Upload photo',
    ocrProcessing: 'Recognizing text locally on-device...',
    ocrLowConfidenceTitle: 'Low OCR confidence',
    ocrLowConfidenceBody: 'Optical recognition reported low confidence or short text. Review and manually correct the text below before interpreting results.',
    ocrTextareaLabel: 'Extracted text (manually editable)',
    ocrPlaceholder: 'Paste or edit the ingredients list here. e.g. Water, sugar, citric acid (E330), colour E102, soy lecithin (E322)...',
    ocrAnalyzeBtn: 'Analyze ingredients',
    ocrConfidenceLabel: 'Estimated OCR confidence',
    savedTitle: 'Saved & alerts',
    tabHistory: 'History',
    tabFavorites: 'Favorites',
    tabAlerts: 'Personal alerts',
    clearHistoryBtn: 'Clear history',
    deleteItem: 'Delete',
    productsHistoryTitle: 'Consulted & scanned products',
    ingredientsHistoryTitle: 'Searched ingredients',
    noFavorites: 'No local favorites saved yet.',
    alertsPrivacyBanner: 'All your preferences, allergies, and alerts are stored strictly on this device (IndexedDB), with no account and no external upload.',
    allergiesSection: 'Allergens (14 mandatory EU allergens)',
    intolerancesSection: 'Intolerances',
    dietsSection: 'Dietary preferences',
    specialModesSection: 'Special modes',
    kidsModeTitle: 'Kids Mode',
    kidsModeDesc: 'Highlights Southampton Six dyes (Annex V), high sugars/salt, and adapts summaries.',
    pregnancyModeTitle: 'Pregnancy & Breastfeeding',
    pregnancyModeDesc: 'Highlights caffeine guidance (EFSA ≤ 200 mg/day), unpasteurized dairy, and relevant additives.',
    customAvoidTitle: 'Custom ingredients or additives to watch',
    customAvoidPlaceholder: 'e.g. E250, aspartame, glucose syrup...',
    addCustomBtn: 'Add',
    settingsTitle: 'Settings',
    languageTitle: 'Language',
    themeTitle: 'Theme',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    fontScaleTitle: 'Text size',
    marketTitle: 'Default search market',
    localDataTitle: 'Local data management',
    clearCacheBtn: 'Clear search cache',
    clearAllDataBtn: 'Erase all local data',
    confirmClearAll: 'Are you sure you want to erase all history, favorites, preferences, and cache from this device?',
    pwaUpdateBanner: 'A new version of LUME is available.',
    pwaUpdateBtn: 'Update now',
    offlineBanner: 'You are offline — the scientific catalog, history, favorites, and offline examples remain available.',
    legalPrivacyTitle: 'Privacy policy (GDPR)',
    legalTermsTitle: 'Terms of use & informative notice',
    legalMethodologyTitle: 'Scientific methodology (LUME Science)',
    legalSourcesTitle: 'Data sources, ODbL license & corrections',
    aboutAppTitle: 'About LUME',
    educationalFooter: 'Educational information. Does not replace advice from a healthcare professional. Absence of an alert does not guarantee safety for allergies — always check the physical label.',
    odblFooter: 'Product data: Open Food Facts (ODbL 1.0) · €0 budget · No account, no trackers.'
  }
} as const;

export function getLegalDocs(lang: AppLanguage) {
  if (lang === 'en') {
    return {
      privacy: `LUME · Privacy Policy (GDPR — Reg. EU 2016/679)
Controller (individual): Pedro Machado — Contact: machadopafm@gmail.com.
LUME is a free application (€0 budget) with no user accounts, no advertising, and no behavioral trackers.

Local storage on this device
History, favorites, search cache, and your optional alert profile (allergies, intolerances, dietary preferences, kids/pregnancy modes) are stored exclusively in this browser's IndexedDB. Although allergy or pregnancy preferences may reveal health information, LUME never transmits them to Open Food Facts or any external server. Anyone with physical access to this unlocked device may view local data. You can delete individual items or erase everything at any time in Settings.

Camera & On-Device OCR
Barcode scanning and OCR text recognition (Tesseract.js) execute locally in your browser. Label photographs are NOT uploaded to external servers. You can revoke camera permission at any time in your browser settings.

External Requests
Product lookups and searches contact Open Food Facts (world.openfoodfacts.org), transmitting only the barcode/search query and standard technical connection data (such as IP address). Hosting providers may also process standard technical logs; retention periods will be specified according to the final hosting provider before public launch.

Your GDPR Rights
Where applicable, you may contact machadopafm@gmail.com or lodge a complaint with CNPD (https://www.cnpd.pt/). This notice has not yet undergone formal legal certification.`,

      terms: `LUME · Terms of Use & Informative Notice
Free educational web application maintained by Pedro Machado (machadopafm@gmail.com).

Informative Nature
LUME helps consumers understand food labels. It does NOT diagnose, prescribe diets, provide personalized medical advice, or operate as a medical device. AI tools are not certified healthcare professionals.

Allergies & Incomplete Data
Community product records may be incomplete, outdated, or inaccurate. Absence of an alert NEVER guarantees that a product is safe for someone with allergies or intolerances. Always verify the physical packaging before consumption.

Licenses & Intellectual Property
Product data is sourced from Open Food Facts under ODbL 1.0 (photos under CC BY-SA). Trademarks and packaging belong to their respective owners. Mandatory consumer rights under Portuguese and EU law are fully preserved.`,

      methodology: `LUME Science · Scientific Methodology (Catalog v2.0.0)
Priority primary sources: EFSA, European Commission / EUR-Lex, WHO, FAO, JECFA, PubMed systematic reviews, DGS, and ASAE.

Core Rules
• No fabricated studies, authors, DOIs, doses, or missing nutrition figures.
• Clear distinction between Hazard (intrinsic property), Exposure (amount and frequency), and Actual Risk.
• Natural does not automatically mean safe; synthetic does not automatically mean dangerous.
• When an ingredient's exact quantity is absent from a label, LUME never invents individual exposure.
• Classifications (Generally beneficial, Generally neutral, Contextual concern, Insufficient evidence) are contextual, never absolute.
• Nutri-Score 2023 and NOVA are shown transparently with their limitations and never as personal health diagnoses.`,

      sources: `Data Sources, Attribution & Correction Procedure
• Open Food Facts (https://world.openfoodfacts.org) — Open Database License (ODbL 1.0).
• EFSA Journal, WHO/JECFA, EUR-Lex (Regulations EU 1169/2011, EC 1333/2008, EC 1924/2006), PubMed, DGS, ASAE.
• Open-source libraries: React, Vite, Lucide, idb, @zxing/browser (MIT), Tesseract.js & traineddata (Apache 2.0).

Correction Procedure
• Product label errors: update directly on Open Food Facts or email machadopafm@gmail.com with the barcode and label details.
• Scientific catalog updates: send verifiable primary references (EFSA, WHO, EUR-Lex, PubMed) to machadopafm@gmail.com.`,

      about: `LUME — read the label. see the truth.
Version: PWA 1.0.0 · Scientific Catalog v2.0.0 (28 curated entries)
Owner: Pedro Machado (machadopafm@gmail.com)
Official repository: https://github.com/pafm77/lume-
Ecosystem: MACHADO 3.0 · Budget: €0 · Platforms: Android, iOS & Desktop (PWA).`
    };
  }

  return {
    privacy: `LUME · Política de Privacidade (RGPD — Reg. UE 2016/679)
Responsável (enquanto particular): Pedro Machado — Contacto: machadopafm@gmail.com.
A LUME é uma aplicação gratuita (orçamento 0 €), sem criação de conta, sem publicidade e sem rastreadores comportamentais.

Armazenamento local neste dispositivo
O histórico, favoritos, cache de pesquisas e o teu perfil opcional de alertas (alergias, intolerâncias, preferências alimentares, modos crianças/gravidez) ficam guardados exclusivamente na IndexedDB deste navegador. Embora alergias ou gravidez possam revelar informação de saúde, a LUME nunca envia esses dados para o Open Food Facts nem para servidores externos. Outras pessoas com acesso físico ao dispositivo desbloqueado podem vê-los. Podes eliminar itens individuais ou apagar todos os dados a qualquer momento nas Definições.

Câmara e OCR Local no Dispositivo
A leitura de códigos de barras e o reconhecimento ótico de texto (Tesseract.js) decorrem localmente no teu dispositivo. As fotografias de rótulos NÃO são enviadas para servidores externos. Podes revogar a permissão de câmara nas definições do navegador.

Pedidos Externos
A consulta e pesquisa de produtos comunicam com o Open Food Facts (world.openfoodfacts.org), enviando apenas o código de barras/termo pesquisado e dados técnicos normais de ligação (como o endereço IP). O fornecedor de alojamento poderá registar logs técnicos padrão, cujos prazos serão especificados antes do lançamento público.

Os Teus Direitos (RGPD)
Quando aplicável, podes contactar machadopafm@gmail.com ou apresentar reclamação junto da CNPD (https://www.cnpd.pt/). Esta minuta não substitui validação jurídica formal independente.`,

    terms: `LUME · Termos de Utilização e Aviso Informativo
Aplicação educativa gratuita mantida por Pedro Machado (machadopafm@gmail.com).

Natureza Informativa
A LUME ajuda a compreender rótulos alimentares. NÃO diagnostica, não prescreve dietas, não presta aconselhamento médico personalizado nem funciona como dispositivo médico. Os agentes de IA não são profissionais de saúde certificados.

Alergias e Dados Incompletos
Os registos comunitários podem estar incompletos, desatualizados ou conter erros. A ausência de alerta NUNCA garante que um produto seja seguro para pessoas com alergias ou intolerâncias. Confirma sempre o rótulo físico da embalagem antes de consumir.

Licenças e Propriedade Intelectual
Os dados de produtos provêm do Open Food Facts sob licença ODbL 1.0 (fotografias sob CC BY-SA). As marcas e embalagens pertencem aos respetivos titulares. Os direitos legais obrigatórios do consumidor em Portugal e na UE são integralmente preservados.`,

    methodology: `LUME Science · Metodologia Científica (Catálogo v2.0.0)
Fontes primárias prioritárias: EFSA, Comissão Europeia / EUR-Lex, OMS, FAO, JECFA, revisões sistemáticas PubMed, DGS e ASAE.

Regras Fundamentais
• Proibição absoluta de inventar estudos, autores, DOIs, doses ou valores nutricionais em falta.
• Distinção explícita entre Perigo (propriedade intrínseca), Exposição (quantidade e frequência) e Risco efetivo.
• Natural não equivale automaticamente a seguro; artificial não equivale automaticamente a perigoso.
• Quando a quantidade exata de um ingrediente não consta no rótulo, a LUME não inventa a exposição individual.
• As classificações (Geralmente benéfico, Geralmente neutro, Atenção contextual, Evidência insuficiente) são sempre contextualizadas e nunca absolutas.
• Nutri-Score 2023 e NOVA são apresentados de forma transparente com as suas limitações e nunca como diagnóstico individual de saúde.`,

    sources: `Fontes de Dados, Atribuição ODbL e Correção de Informação
• Open Food Facts (https://world.openfoodfacts.org) — Open Database License (ODbL 1.0).
• EFSA Journal, OMS/JECFA, EUR-Lex (Regulamentos UE 1169/2011, CE 1333/2008, CE 1924/2006), PubMed, DGS, ASAE.
• Bibliotecas open-source: React, Vite, Lucide, idb, @zxing/browser (MIT), Tesseract.js e modelos (Apache 2.0).

Procedimento de Correção
• Erros em produtos alimentares: corrige diretamente no Open Food Facts ou envia email para machadopafm@gmail.com indicando o código de barras e dados do rótulo.
• Correções ou atualizações científicas: envia referência primária verificável (EFSA, OMS, EUR-Lex, PubMed) para machadopafm@gmail.com.`,

    about: `LUME — lê o rótulo. vê a verdade.
Versão: PWA 1.0.0 · Catálogo Científico v2.0.0 (28 fichas curadas)
Responsável: Pedro Machado (machadopafm@gmail.com)
Repositório oficial: https://github.com/pafm77/lume-
Ecossistema: MACHADO 3.0 · Orçamento: 0 € · Plataformas: Android, iOS e Desktop (PWA).`
  };
}

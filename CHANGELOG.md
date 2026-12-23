# Changelog — LUME

Todas as alterações relevantes do projeto LUME são registadas neste ficheiro.

## [Não lançado] — Branch `development/antigravity` (2026-12-23)

### Adicionado
- Estrutura completa de governação e coordenação multiagente **MACHADO 3.0** (`AGENTS.md`, `README.md`, `docs/*`).
- 42 skills MACHADO 3.0 + unidade transversal **LUME Science** criadas em `.agents/skills/*/SKILL.md` no formato suportado pelo Google Antigravity.
- Aplicação Web/iOS/Android **PWA** completa em `web/` (React 19, TypeScript, Vite, IndexedDB, OCR local Tesseract.js, Leitor de código de barras EAN-8/EAN-13/UPC com botão explícito "Ativar câmara", Pesquisa prioritária de produtos Open Food Facts Portugal/UE com debounce/cache/paginação, Ficha de produto com ingredientes clicáveis, Histórico/Favoritos com eliminação individual, Alertas personalizados, Definições PT-PT/EN e temas Claro/Escuro cinza/Sistema, Manifest + Service Worker offline).
- **Catálogo Científico LUME Science `v2.1.0` (95 fichas curadas):** expandido de 28 para 95 entradas (80 aditivos + 15 ingredientes comuns de supermercados portugueses) em módulos separados (`web/src/data/catalog/*`), com 100% referências primárias verificadas (EFSA Journal, OMS, JECFA, EUR-Lex, PubMed), todos os 6 corantes de Southampton (`E102`, `E104`, `E110`, `E122`, `E124`, `E129`), representação real das 4 classificações (incluindo `INSUFFICIENT_EVIDENCE` em `E141` — EFSA 2015) e chunk Vite separado `science-catalog`.
- **Ambiente Privado de Testes HTTPS (0 €):** cabeçalhos HTTP de segurança (`web/public/_headers` com CSP completa, `frame-ancestors 'none'`, `Permissions-Policy` e HSTS), redirecionamento SPA (`web/public/_redirects`) e guia operacional para Cloudflare Pages + Cloudflare Zero Trust Access Free em `docs/PRIVATE_TEST_ENVIRONMENT.md`.
- Suite de testes automatizados (Vitest + Testing Library, 18/18 testes) para integridade das 95 fichas científicas, Nutri-Score 2023, NOVA, GTIN, alertas, pesquisa Open Food Facts (mockada), OCR e interface.

### Corrigido (App Android nativa `app/`)
- `SearchScreen.kt`: aba **Produtos** definida como vista prioritária por defeito (em vez de Aditivos), sem auto-focus do teclado e com debounce na pesquisa.
- `ScannerScreen.kt`: corrigido bug de closure obsoleta no modo de câmara (`rememberUpdatedState`), reinício seguro do `scanLock`, restrição de formatos de código de barras a retalho alimentar (EAN-13, EAN-8, UPC-A/E), tratamento visível de erro de câmara/permissão negada e substituição de código de exemplo inválido (`5601012011125` retornava HTTP 404).
- `OpenFoodFactsApi.kt`: atualizado `User-Agent` para o contacto oficial (`machadopafm@gmail.com` / `https://github.com/pafm77/lume-`) e adicionada priorização Portugal e paginação na pesquisa.
- `ProductRepository.kt` e `LumeDatabase.kt`: eliminação de metadados EXIF via recodificação JPEG nas contribuições de fotos e suporte a eliminação individual de itens do histórico.
- `LegalTexts.kt`: atualização da identificação do responsável (Pedro Machado, particular, `machadopafm@gmail.com`).
- `AdditiveDetailScreen.kt`: validação de esquema `https://` antes de abrir links externos de estudos.

## [0.1.0] — Branch `main` (2026-12-19 a 2026-12-21)
- `ed61006`: Refatoração visual da navegação flutuante, paleta v0.4 (claro creme + escuro cinza) e política de privacidade (Pedro Machado / AI Studio).
- `659a818`: Inicialização da estrutura Android Jetpack Compose da LUME com 22 aditivos, Nutri-Score 2023, NOVA, Room, DataStore e ML Kit.
- `fe44345`: Commit inicial do repositório.

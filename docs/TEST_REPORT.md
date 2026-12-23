# Relatório de Testes — LUME

> Distinção obrigatória: **Automatizado**, **Manual / Browser**, **Pendente**, **Bloqueado**.
> Atualizado em: 2026-12-23 · Branch: `development/antigravity`

## 1. Testes Automatizados — PWA (`web/`) — **APROVADO (Confirmado)**
Executados em `2026-12-23` após expansão do catálogo científico `v2.1.0` e configuração Cloudflare Pages (`commits 59141e8` e `37ca835`):
- **`npm run typecheck` (`tsc --noEmit`):** PASSOU — 0 erros de tipos (modo `strict: true`).
- **`npm run test` (`vitest run` v5.1.2):** PASSOU — **3 ficheiros de teste, 18/18 testes aprovados** (3.77s):
  - `src/tests/scienceAndScoring.test.ts` (11 testes): integridade das **95 fichas** do catálogo científico `v2.1.0` (IDs/códigos únicos, PT/EN obrigatórios, URLs `https://`, datas ISO), cobertura integral dos **6 corantes de Southampton** (`E102`, `E104`, `E110`, `E122`, `E124`, `E129`) e das **4 classificações científicas** (incluindo `INSUFFICIENT_EVIDENCE` em `E141`), reconhecimento de rótulos típicos portugueses (`E450`, `E472e`, `E282`, `E500`, `E392`, `ING-AZEITE`, `ING-DEXTROSE`, `ING-MALTODEXTRINA`), validação GTIN (EAN-8/EAN-13/checksum), Nutri-Score 2023, NOVA 1/3/4, alertas personalizados e confiança OCR.
  - `src/tests/openFoodFactsAndStorage.test.ts` (3 testes): pesquisa de produtos em Portugal (`tag_0=portugal`) e Europa, paginação, cache local em IndexedDB (`fromCache: true`), tratamento HTTP 404/429, indicador de dados incompletos, persistência IndexedDB de histórico com eliminação individual e favoritos locais.
  - `src/tests/uiFlows.test.tsx` (4 testes): aba Pesquisar abre em **Produtos** por defeito sem focar automaticamente o teclado; botão **"Ativar câmara"** invoca `getUserMedia` no clique e trata permissão negada; troca de tema Escuro (`html.dark`) e idioma Inglês (`html[lang="en"]`); abertura de produto ilustrativo offline com ingredientes clicáveis até à ficha científica EFSA.
- **`npm run build` (`tsc --noEmit && vite build`):** PASSOU em 6.40s — **0 avisos de tamanho de chunk**, com lazy loading de OCR/`@zxing` e chunk independente para o catálogo científico:
  - `dist/index.html`: 2.96 kB (gzip 1.22 kB)
  - `dist/assets/index-*.css`: 15.33 kB (gzip 4.12 kB)
  - `dist/assets/index-*.js`: 332.46 kB (gzip 102.06 kB)
  - `dist/assets/science-catalog-*.js`: 330.28 kB (gzip 83.61 kB)
  - `dist/_headers` (1 162 B) e `dist/_redirects` (19 B) confirmados na saída de build
- **`npm audit`:** PASSOU — **0 vulnerabilidades** (produção e dev).

## 2. Verificação em Browser Real (Headless WebView) — **APROVADO (Confirmado)**
Executada sobre a build de produção (`http://localhost:4173`) em 2026-12-23:
- **Página Inicial (Claro, PT-PT):** Logótipo LUME transparente sem fundo, slogan `lê o rótulo. vê a verdade.`, hero, 6 atalhos, 4 produtos reais verificados e 3 exemplos offline validados.
- **Pesquisar:** Confirmada abertura em `Produtos` (`aria-selected="true"`), sem auto-focus (`:focus` = 0); exploração em Portugal carregou **24 599 produtos reais** do Open Food Facts.
- **Leitor (Câmara + Manual):** Botão `Ativar câmara` funcional e com mensagem clara na ausência de câmara física; consulta manual `5411188112709` carregou `Sem Açúcares Amêndoa` (Alpro, 1 L, Nutri-Score B, NOVA 4) com decomposição 2023 e tabela nutricional.
- **Ingredientes clicáveis → Ficha Científica:** Clique em `lecitinas (E322)` abriu ficha completa com referência verificável `EFSA Journal 2017;15(4):4742` (`https://doi.org/10.2903/j.efsa.2017.4742`).
- **OCR Local:** Análise textual manual (`Água, açúcar, ácido cítrico (E330), corante E102`) gerou estimativa NOVA 4 e fichas `E330`, `E102` e `ING-AÇÚCAR`.
- **Tema Escuro, EN e Viewport Mobile (`390×844`):** Tema escuro em tons de cinza neutro confirmado, logótipo transparente preservado na mesma posição exata, tradução EN funcional, Política de Privacidade com `Pedro Machado (machadopafm@gmail.com)` e barra de navegação inferior flutuante sem overflow horizontal.
- **Correções pós-auditoria browser aplicadas e re-testadas:** Removida diretiva `frame-ancestors` do `<meta>` CSP (eliminando aviso de consola), limpo o cartão de marca em Definições, adicionada cadeia completa de fallback de miniaturas Open Food Facts, removida formatação `_texto_` do OFF, localizados `<title>`, `<nav aria-label>`, aviso OCR e badge `Incomplete data`.

## 3. Testes Android (`app/`) — **BLOQUEADO NA VM**
- **Comando executado:** `./gradlew testDebugUnitTest --no-daemon`
- **Resultado:** Exit code 1 (bloqueado pelo ambiente da VM).
- **Causas confirmadas:** `app/build.gradle.kts` requer `compileSdk = 37` (a VM possui `android-34`, `android-35` e `android-36`) e `settings.gradle.kts` falhou na resolução de `org.gradle.toolchains.foojay-resolver-convention:1.0.0`. As correções em `app/` (`ac10cba`) não foram compiladas nesta VM e devem ser validadas no Android Studio / Google AI Studio.

## 4. Testes Pendentes (Exigem Hardware Real / Alojamento HTTPS)
- **Câmara física (EAN-8/EAN-13) e instalação PWA ("Adicionar ao ecrã principal")** em dispositivos reais **Android Chrome** e **iOS Safari** sobre HTTPS.
- **OCR local a partir de fotografia real** com câmara móvel (iluminação variável e rotulagem portuguesa).
- **Modo offline real** após instalação PWA e desconexão de rede móvel.
- **Auditoria formal externa** de acessibilidade WCAG 2.2 AA e revisão jurídica/científica qualificada.

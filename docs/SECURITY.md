# Auditoria e Arquitetura de Segurança — LUME

> Classificação utilizada: **P0** (Crítica), **P1** (Elevada), **P2** (Moderada), **P3** (Baixa).
> Atualizado em: 2026-12-23.

## 1. Princípios Aplicados
- **Privacy by Design & Minimização de Dados:** Sem criação de conta, sem backend próprio, sem rastreadores/analytics, sem envio de alergias, histórico, favoritos ou fotografias OCR para servidores externos.
- **Processamento Local de Imagens (OCR):** Na PWA o Tesseract.js executa localmente em Web Worker/WASM; no Android o ML Kit executa on-device. As fotografias de leitura de rótulos **nunca** são transmitidas para APIs externas.
- **Proteção contra XSS e Injeção:** Renderização declarativa em React (escaping automático, proibição de `dangerouslySetInnerHTML`), validação rigorosa de URLs externas (apenas `https://`) e sanitização/validação de códigos de barras GTIN e inputs de pesquisa.
- **Content Security Policy (CSP):** Definida em `web/index.html` restringindo `default-src`, `connect-src` (apenas origem local e `https://world.openfoodfacts.org` + CDNs estritamente necessários para modelos linguísticos OCR se não cacheados localmente), `img-src` (`self`, `data:`, `blob:`, `https://images.openfoodfacts.org`, `https://static.openfoodfacts.org`), `object-src 'none'`, `base-uri 'self'`.
- **Zero Segredos no GitHub:** Confirmado que `.env` não existe no repositório (apenas `.env.example` comentado). Nenhuma chave privada, token ou keystore está commitada.

## 2. Vulnerabilidades e Achados da Auditoria

| ID | Severidade | Componente | Descrição | Estado | Mitigação |
|---|---|---|---|---|---|
| `LUME-SEC-001` | **P1 (Elevada)** | Android `ProductRepository.kt` (`uploadOptionalImage`) | Ao contribuir fotos para o Open Food Facts, os bytes originais da galeria eram enviados diretamente sem remover metadados EXIF (localização GPS, modelo de dispositivo, data). | **Corrigido na branch** | Recodificação obrigatória para JPEG via `BitmapFactory` + `Bitmap.compress`, descartando metadados EXIF antes do upload. |
| `LUME-SEC-002` | **P1 (Elevada)** | Repositório GitHub `pafm77/lume-` | Repositório configurado como **PUBLIC**; expõe estrutura interna, histórico e email pessoal do proprietário (`machadopafm@gmail.com`). | **Reportado — aguarda autorização** | Não alterada visibilidade sem autorização expressa de Pedro Machado. |
| `LUME-SEC-003` | **P2 (Moderada)** | Android `AdditiveDetailScreen.kt` | `Intent(Intent.ACTION_VIEW, Uri.parse(study.url))` abria URLs sem validar esquema `https://`. | **Corrigido na branch** | Adicionada validação estrita `url.startsWith("https://")` antes de lançar o `Intent`. |
| `LUME-SEC-004` | **P2 (Moderada)** | Android `OpenFoodFactsApi.kt` | Header `User-Agent` continha contacto fictício (`contact@lume-labels.org`), em desacordo com as boas práticas da API Open Food Facts. | **Corrigido na branch** | Atualizado para `LumeAndroid/1.0 (https://github.com/pafm77/lume-; machadopafm@gmail.com)` e equivalente na PWA (`X-User-Agent` / `User-Agent`). |
| `LUME-SEC-005` | **P2 (Moderada)** | PWA / Android Armazenamento Local | Dados locais em IndexedDB (PWA) e Room/DataStore (Android) não são cifrados ao nível aplicacional; terceiros com acesso físico ao dispositivo desbloqueado podem consultá-los. | **Documentado e transparente** | Explicado explicitamente na Política de Privacidade e no Perfil, com botões de eliminação individual e limpeza integral imediata. |
| `LUME-SEC-006` | **P3 (Baixa)** | Dependências npm (`web/`) | Auditoria automática via `npm audit`. | **Verificado — 0 vulnerabilidades** | `vitest` e `jsdom` atualizados para versões corrigidas; `npm audit` confirmou 0 vulnerabilidades em produção e dev (`docs/TEST_REPORT.md`). |

## 3. Proteção Contra Abuso de APIs Externas
- Debounce de **350 ms** na pesquisa de produtos.
- Validação local de checksum GTIN (EAN-8, EAN-13, UPC-A, UPC-E) antes de consultar `/api/v2/product/{code}.json`.
- Cooldown/deduplicação no leitor de código de barras (evita múltiplos pedidos consecutivos para o mesmo código lido em câmara).
- Cache em IndexedDB com TTL (24h para fichas de produto, 30 min para pesquisas), reduzindo drasticamente chamadas repetidas ao Open Food Facts.
- Tratamento explícito de HTTP `429 Too Many Requests` com mensagem clara ao utilizador e respeito pelo rate limit.

# Fontes de Dados e Licenciamento — LUME

> Atualizado em: 2026-12-23 · Orçamento: 0,00 €

## 1. Fonte Principal de Produtos: Open Food Facts
- **Endpoint base:** `https://world.openfoodfacts.org/`
- **API utilizada:**
  - Ficha por código de barras: `GET /api/v2/product/{barcode}.json` (com `fields` explícito para minimizar payload)
  - Pesquisa de produtos (Portugal prioritário + países europeus): `GET /api/v2/search` e fallback `GET /cgi/search.pl` com `countries_tags_en=portugal` (ou país selecionado), paginação (`page`, `page_size`) e campos selecionados
- **Cobertura confirmada (verificada em 2026-12-23):** 24 599 produtos associados a Portugal (`countries_tags_en=portugal`). A base **não** contém todos os produtos comercializados em Portugal ou na Europa; a LUME comunica sempre quando um produto não existe ou tem dados incompletos.
- **Licenças e Condições Obrigatórias:**
  - Base de dados: **Open Database License (ODbL 1.0)** — https://opendatacommons.org/licenses/odbl/1-0/
  - Conteúdos individuais: **Database Contents License (DbCL 1.0)**
  - Fotografias: **Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA)**
  - Termos: https://world.openfoodfacts.org/terms-of-use
- **Atribuição obrigatória:** Apresentada em cada ficha de produto, no rodapé da PWA e nas Definições ("Dados de produtos: Open Food Facts — licença ODbL").
- **Identificação da aplicação (`User-Agent` / `X-User-Agent`):**
  - PWA: `LumePWA/1.0 (https://github.com/pafm77/lume-; machadopafm@gmail.com)` (via `X-User-Agent` permitido por CORS no OFF)
  - Android: `LumeAndroid/1.0 (https://github.com/pafm77/lume-; machadopafm@gmail.com)`
- **Limites da API e Boas Práticas Implementadas:**
  - Leitura de produto (`GET /api/v2/product`): até ~100 req/min por IP; a LUME valida GTIN localmente, deduplica scans e guarda cache 24h em IndexedDB.
  - Pesquisa (`GET /api/v2/search` / `cgi/search.pl`): limite mais restritivo (~10 req/min); a LUME aplica debounce 350 ms, cache local de 30 min e paginação explícita, sem scraping e sem contornar limites.

## 2. Fontes Científicas Primárias (Catálogo LUME Science)
- **EFSA (European Food Safety Authority):** Pareceres científicos e reavaliações de aditivos publicados no *EFSA Journal* (DOIs verificáveis `doi.org/10.2903/j.efsa.*`).
- **Comissão Europeia / EUR-Lex:** Regulamentos (UE) n.º 1169/2011, (CE) n.º 1333/2008, (CE) n.º 1924/2006, (UE) 2016/679 (RGPD).
- **OMS / FAO / JECFA:** Avaliações toxicológicas, norma OMS 2023 sobre adoçantes sem açúcar, avaliação conjunta IARC/JECFA 2023 do aspartamo, classificação NOVA (FAO).
- **PubMed / Literatura Revista por Pares:** Revisões sistemáticas e estudos clínicos/observacionais verificáveis com PMID oficial (`pubmed.ncbi.nlm.nih.gov`).
- **Autoridades Portuguesas:** DGS (Direção-Geral da Saúde) e ASAE (Autoridade de Segurança Alimentar e Económica).

## 3. Avaliação de Fontes Complementares Gratuitas e Legalmente Reutilizáveis
| Fonte | Licença / Custo | Estado na LUME | Notas |
|---|---|---|---|
| **PortFIR / INSA (Tabela da Composição de Alimentos de Portugal)** | Dados públicos institucionais (consultar condições de reutilização antes de redistribuir) | Avaliada — futura (P3) | Útil para alimentos não embalados/genéricos em Portugal; requer verificação explícita de licença de reutilização antes de integração. |
| **EFSA OpenFoodTox** | Dados abertos UE (CC BY 4.0) | Avaliada — futura (P3) | Excelente para expansão estruturada de valores toxicológicos de referência (ADI/TDI) com curadoria humana. |
| **EU Food Additives Database (Comissão Europeia)** | Dados públicos UE | Referência de validação | Referência oficial de códigos E autorizados e restrições por categoria na UE. |

## 4. Bibliotecas Open-Source e Modelos (Custo 0 €)
- **React, Vite, TypeScript, idb, Lucide Icons:** Licença MIT.
- **Tesseract.js e modelos linguísticos `por`/`eng`:** Licença Apache 2.0 (execução local no dispositivo).
- **@zxing/browser:** Licença MIT (leitura local de códigos de barras quando `BarcodeDetector` nativo não está disponível, ex.: iOS Safari).

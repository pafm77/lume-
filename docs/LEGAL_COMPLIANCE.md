# Conformidade Legal e Regulamentar — LUME (Portugal e União Europeia)

> **Nota de transparência jurídica:** Este documento apresenta uma análise técnica e minutas informativas de apoio ao projeto LUME. **Não constitui parecer jurídico vinculativo nem certifica conformidade legal integral.** Recomenda-se revisão por jurista qualificado antes da disponibilização pública em larga escala.
>
> **Responsável pelo projeto (particular):** Pedro Machado · **Contacto:** `machadopafm@gmail.com` · **Data:** 2026-12-23

## 1. Quadro Legislativo Analisado (Portugal e UE)

| Diploma | Âmbito | Implicações na LUME | Estado Atual |
|---|---|---|---|
| **RGPD — Regulamento (UE) 2016/679** e **Lei n.º 58/2019 (PT)** | Proteção de dados pessoais e dados relativos à saúde (art. 9.º) | Alergias, intolerâncias, dietas e modo gravidez podem revelar informação de saúde. A LUME funciona **sem conta**, **sem rastreadores** e guarda perfil, histórico e favoritos **exclusivamente no dispositivo** (IndexedDB/Room/DataStore), nunca os enviando a servidores externos. Pedidos ao Open Food Facts transmitem apenas o código de barras/pesquisa e dados técnicos inerentes à ligação (IP/User-Agent). | Implementado *privacy by design*; pendente definir prazos de logs do alojamento concreto antes da Fase 8. |
| **Regulamento (UE) n.º 1169/2011** | Informação alimentar aos consumidores e destaque obrigatório dos 14 alergénios | A LUME exibe alergénios e vestígios quando constantes nos dados do Open Food Facts, mas **não substitui o rótulo físico** nem certifica ausência de alergénios ou contaminação cruzada. | Avisos explícitos implementados em todas as fichas, perfil e alertas. |
| **Regulamento (CE) n.º 1924/2006** | Alegações nutricionais e de saúde nos alimentos | A LUME **não** formula alegações de saúde nem atribui propriedades terapêuticas/preventivas aos alimentos ou ingredientes. Os benefícios tecnológicos dos aditivos são claramente distinguidos de benefícios de saúde. | Implementado no copy e no catálogo científico. |
| **Regulamento (CE) n.º 1333/2008** | Aditivos alimentares (Anexo II e Anexo V — corantes Southampton) | O catálogo referencia autorizações UE, IDA/ADI da EFSA e inclui o aviso regulamentar do Anexo V para os corantes E102, E104, E110, E122, E124 e E129 (*"pode causar efeitos negativos na atividade e na atenção das crianças"*). | Implementado nas fichas dos aditivos abrangidos. |
| **Diretiva (UE) 2019/882** (Lei Europeia da Acessibilidade) & **WCAG 2.2 AA** | Acessibilidade digital | Aplicados contraste adequado, nunca comunicar estado apenas por cor (sempre ícone + texto), navegação por teclado, ajuste de escala de texto e redução de movimento. **Sem certificação formal externa.** | Boas práticas aplicadas; auditoria formal pendente pré-lançamento. |
| **Regulamento (UE) 2024/1689 (EU AI Act)** | Transparência de sistemas de IA | A LUME não utiliza LLMs/IA generativa para produzir conselhos médicos ou fichas científicas; o OCR local (Tesseract.js / ML Kit) é claramente identificado como reconhecimento ótico falível que exige revisão manual. | Nota de transparência incluída nas Definições. |
| **Defesa do Consumidor (Lei n.º 24/96 PT e diretivas UE)** | Transparência e ausência de práticas enganosas | Dados incompletos são assinalados explicitamente; distinção entre dados oficiais, calculados e estimados; exemplos ilustrativos marcados como fictícios; direitos legais do consumidor preservados. | Implementado na UI e Termos de Utilização. |

## 2. Documentos Integrados na Aplicação (PT-PT e EN)
1. **Política de Privacidade:** Identifica Pedro Machado (`machadopafm@gmail.com`) enquanto responsável particular, detalha armazenamento local (IndexedDB/Room), funcionamento offline do OCR, comunicação estritamente necessária com Open Food Facts, ausência de trackers, direitos RGPD e reclamação junto da **CNPD** (https://www.cnpd.pt/).
2. **Termos de Utilização:** Define natureza gratuita e educativa, exclusão de aconselhamento médico/dispositivo médico, aviso de confirmação obrigatória do rótulo físico para alergias, regras de licenciamento ODbL / CC BY-SA para dados e fotos comunitárias.
3. **Aviso de Natureza Informativa:** Exibido no rodapé, fichas de produto, resultados OCR e ecrã de perfil.
4. **Metodologia Científica e Atribuição de Fontes:** Resumo acessível nas Definições com ligação às fontes primárias (EFSA, OMS, FAO, JECFA, EUR-Lex, DGS, ASAE, Open Food Facts ODbL).
5. **Procedimento de Correção de Informação:**
   - **Erros em dados de produtos alimentares:** Corrigir diretamente na comunidade [Open Food Facts](https://world.openfoodfacts.org/) ou reportar para `machadopafm@gmail.com` indicando o código de barras e fotografia do rótulo.
   - **Erros ou atualizações em fichas científicas / aditivos:** Enviar referência científica verificável (EFSA/OMS/PubMed/EUR-Lex) para `machadopafm@gmail.com` ou abrir um registo no repositório oficial.

## 3. Pendências Obrigatórias Antes do Lançamento Público (Fase 8)
- Confirmar o fornecedor de alojamento estático escolhido (ex.: Cloudflare Pages) e documentar a sua política e prazo de retenção de registos técnicos (IP/logs HTTP) na Política de Privacidade.
- Confirmar requisitos de registo/utilização de marca caso venha a ser utilizado o logótipo gráfico oficial do Nutri-Score (atualmente a LUME utiliza uma escala informativa própria).
- Revisão jurídica independente recomendada antes da abertura ao público geral.

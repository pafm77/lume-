# Metodologia Científica — LUME Science

> Unidade Transversal **LUME Science** · Versão do Catálogo: `2.1.0` (95 fichas curadas: 80 aditivos + 15 ingredientes comuns) · Última revisão: `2026-12-23`

## 1. Princípios Fundamentais
A LUME tem como objetivo ajudar qualquer pessoa a compreender rótulos alimentares com linguagem simples, rigor científico e ausência de alarmismo.

1. **Fontes primárias prioritárias:** EFSA (Autoridade Europeia para a Segurança dos Alimentos), Comissão Europeia, EUR-Lex, OMS (Organização Mundial da Saúde), FAO, JECFA, PubMed (revisões sistemáticas e meta-análises), DGS e ASAE.
2. **Proibição absoluta de fabricação:** Nunca inventar estudos, autores, DOIs, doses, valores nutricionais ou estimativas de exposição individual quando a quantidade do ingrediente não consta do rótulo.
3. **Sem viés naturalista nem quimiofobia:** Natural não significa automaticamente seguro; sintético/artificial não significa automaticamente perigoso.
4. **Distinção rigorosa de conceitos toxicológicos:**
   - **Perigo (*Hazard*):** Propriedade intrínseca de uma substância causar um efeito adverso em determinadas condições.
   - **Exposição (*Exposure*):** Quantidade efetivamente consumida, frequência e duração.
   - **Risco efetivo (*Risk*):** Probabilidade de dano real considerando o perigo **e** o nível de exposição.
5. **Tipo de estudo e causalidade:** Distinguir explicitamente estudos observacionais (associação) de ensaios clínicos aleatorizados, revisões toxicológicas regulamentares, estudos em animais ou *in vitro*.
6. **Transparência sobre IA e natureza educativa:** Nenhuma ficha científica é gerada livremente por IA generativa. Os agentes de IA **não** são profissionais de saúde certificados e a LUME **não** presta aconselhamento médico ou nutricional personalizado.

## 2. Esquema do Catálogo Científico Versionado
Cada entrada em `web/src/data/ingredientsCatalog.ts` e respetivos módulos `web/src/data/catalog/*.ts` contém obrigatoriamente:
- `id`: identificador único imutável (ex.: `add-e330`, `ing-sugar`).
- `code`: código E oficial ou código canónico (ex.: `E330`, `ING-AÇÚCAR`).
- `name` (`pt`, `en`) e `synonyms` (para pesquisa e correspondência no rótulo).
- `origin` (`pt`, `en`): origem habitual da substância.
- `technologicalFunction` (`pt`, `en`): função tecnológica/culinária.
- `whyUsed` (`pt`, `en`): motivo da utilização nos alimentos.
- `simpleExplanation` (`pt`, `en`): explicação clara em linguagem acessível.
- `benefits` (`pt`, `en`): potenciais benefícios tecnológicos ou nutricionais (nunca apresentados como alegação de saúde não autorizada).
- `risks` (`pt`, `en`): potenciais riscos contextualizados.
- `relevantQuantities` (`pt`, `en`): contexto de doses/quantidades relevantes; inclui nota clara de que a presença no rótulo não revela a dose ingerida.
- `adi`: Dose Diária Admissível (IDA/ADI em mg/kg de peso corporal/dia ou *quantum satis*), autoridade e ano de revisão.
- `hazardVsExposureVsRisk` (`pt`, `en`): distinção explícita entre perigo, exposição e risco.
- `populationGroups`: avisos para crianças, gravidez/amamentação e grupos com sensibilidades específicas (ex.: fenilcetonúria para E951, asma sensível a sulfitos para E220).
- `classification`: uma de 4 categorias **sempre contextualizadas e nunca absolutas**:
  - `GENERALLY_BENEFICIAL` — Geralmente benéfico
  - `GENERALLY_NEUTRAL` — Geralmente neutro
  - `CONTEXTUAL_CONCERN` — Potencialmente preocupante em determinados contextos
  - `INSUFFICIENT_EVIDENCE` — Evidência insuficiente
- `evidenceLevel`: `HIGH` (Alta — consenso regulamentar EFSA/OMS/JECFA ou revisões sistemáticas robustas), `MODERATE` (Moderada), `LOW` (Baixa — estudos observacionais/preliminares) ou `INSUFFICIENT` (Insuficiente).
- `validationStatus`: estado transparente (`CURATED_PRIMARY_SOURCES` — compilado de fontes primárias oficiais, pendente revisão humana independente por especialista certificado).
- `references`: lista de referências reais verificáveis (`title`, `year`, `authority`, `studyType`, `url` em `https://`).
- `lastReviewed`: data ISO da última revisão.
- `changelog`: histórico de alterações da entrada.

## 3. Nutri-Score 2023 e Classificação NOVA
- **Nutri-Score (algoritmo atualizado de 2023):** Calculado de forma determinística a partir dos nutrientes por 100 g/ml (energia kJ, açúcares, gorduras saturadas, sal, edulcorantes em bebidas, fibra, proteína e % fruta/legumes/leguminosas) segundo as regras publicadas pelo Comité Científico Nutri-Score (Santé publique France, 2023). Quando disponível na API Open Food Facts, é exibida a nota oficial e a decomposição transparente. **Não é um diagnóstico individual de saúde** nem captura por si só o grau de processamento ou o contexto da dieta global.
- **Classificação NOVA (grupos 1 a 4 — FAO):** Quando fornecida pelo Open Food Facts, é indicada essa origem; quando ausente (ou em leitura OCR), é estimada por marcadores textuais transparentes de ultraprocessamento, listando exatamente os ingredientes que ativaram a estimativa e marcando explicitamente o resultado como **Estimativa**.
- **Dados incompletos:** Sempre que faltam nutrientes ou ingredientes, a pontuação correspondente é marcada como **Indisponível** — nunca estimada com zeros fictícios.

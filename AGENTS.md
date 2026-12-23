# AGENTS.md — Coordenação Multiagente LUME (MACHADO 3.0)

Este ficheiro define as regras obrigatórias de coordenação para todos os agentes que operam neste repositório: **Google Antigravity**, **ChatGPT**, **OpenAI Codex** e o ecossistema **MACHADO 3.0**.

## 1. Identificação do Projeto
- **Projeto:** LUME (`lê o rótulo. vê a verdade.`)
- **Proprietário e decisor final:** Pedro Machado (`machadopafm@gmail.com`)
- **Repositório oficial:** https://github.com/pafm77/lume-
- **Mercado inicial:** Portugal e União Europeia (PT-PT e EN)
- **Modelo de negócio:** Aplicação gratuita — **orçamento rigorosamente 0 €**
- **Plataformas:** Web/iOS/Android via PWA (`web/`) e aplicação nativa Android Jetpack Compose (`app/`)

## 2. Protocolo Obrigatório Antes de Qualquer Intervenção
1. Consultar `git log -n 10` e `git branch -a`.
2. Ler [docs/HANDOFF.md](docs/HANDOFF.md), [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) e [docs/TASKS.md](docs/TASKS.md).
3. Evitar duplicação de trabalho e conflitos de ficheiros com outros agentes.
4. Trabalhar **sempre** numa branch isolada (`development/antigravity`, `development/codex`, etc.).

## 3. Regras GitHub (Invioláveis)
- **NUNCA** alterar diretamente `main` nem fazer merge para produção sem autorização expressa de Pedro Machado.
- **NUNCA** executar `git push --force`, eliminar branches ou sobrescrever trabalho de outros agentes.
- **NUNCA** alterar a visibilidade do repositório sem autorização expressa do proprietário.
- **NUNCA** guardar segredos, chaves API ou credenciais no repositório.
- Criar commits pequenos, claros, testados e verificáveis.

## 4. Arquitetura e Preservação de Código
- `app/` — Aplicação Android nativa (Kotlin, Jetpack Compose, Room, DataStore, CameraX, ML Kit). Preservar intacta a compatibilidade Gradle/AI Studio (`signingConfigs`, estrutura de recursos).
- `web/` — Aplicação PWA multiplataforma (React, TypeScript, Vite, IndexedDB, OCR local com Tesseract.js, leitor de código de barras local com BarcodeDetector/@zxing, Service Worker).
- `public/assets/aistudio/` — Assets oficiais e protótipo de referência LUME v0.4. Preservar sem eliminação.
- `.agents/skills/` — 42 skills MACHADO 3.0 + unidade transversal LUME Science no formato oficial Antigravity (`SKILL.md`).
- `docs/` — Documentação central, estado, roadmap, decisões, segurança, metodologia científica, conformidade legal, testes e handoff.

## 5. Regras de Identidade Visual (Intocáveis sem Autorização)
- Preservar o logótipo original LUME **sem fundo** e em posição consistente nos temas claro e escuro.
- Slogan oficial: `lê o rótulo. vê a verdade.`
- Tema claro: fundo creme `#FAF4F0`, superfície `#FFFFFF`, texto `#3D1127`, marca `#64173C`, botão primário `#42102B`, acentos chama `#FFAE1E`, `#FF7627`, `#FE5454`.
- Tema escuro: predominantemente em tons de cinza neutro (`#161719`, `#212225`, `#2E3034`, `#404146`), texto `#F7F6F4`, acento `#FFBF59`.
- Barra de navegação inferior flutuante em dispositivos móveis.

## 6. Regras de Rigor Científico e Legal
- Fontes prioritárias: EFSA, Comissão Europeia, EUR-Lex, OMS, FAO, JECFA, PubMed, DGS, ASAE.
- **PROIBIDO** inventar estudos, autores, DOIs, doses, valores nutricionais ou exposição individual.
- Distinguir sempre perigo, exposição e risco efetivo; distinguir estudos humanos, animais e laboratoriais; evitar alarmismo.
- Nunca apresentar Nutri-Score ou NOVA como diagnóstico médico individual.
- Nunca garantir que um produto é seguro para uma pessoa alérgica — avisar sempre para confirmar o rótulo físico.
- Respeitar integralmente a licença ODbL e atribuição do Open Food Facts.
- Manter orçamento **0 €** (proibido contratar serviços pagos, ativar faturação ou usar APIs pagas).

## 7. Testes e Atualização Obrigatória Pós-Intervenção
- Executar sempre testes automatizados e verificação de build antes de concluir alterações.
- Nunca declarar testes como aprovados sem os executar.
- Atualizar [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md), [docs/HANDOFF.md](docs/HANDOFF.md), [docs/TASKS.md](docs/TASKS.md) e [CHANGELOG.md](CHANGELOG.md) após cada intervenção relevante.

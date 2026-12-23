# MACHADO 3.0 — Estrutura Operacional LUME

## 1. Visão Geral
O sistema **MACHADO 3.0** organiza a execução da **LUME** em **7 departamentos** (42 skills especializadas) complementados pela unidade transversal **LUME Science**.

- **Proprietário e decisor final:** Pedro Machado (`machadopafm@gmail.com`)
- **Agente executivo nesta sessão:** Google Antigravity
- **Coordenação assíncrona:** GitHub (`https://github.com/pafm77/lume-`), `AGENTS.md`, `docs/HANDOFF.md` e `docs/PROJECT_STATUS.md` para interoperabilidade com ChatGPT e OpenAI Codex.

## 2. Auditoria Real das Capacidades do Ambiente (Confirmado)
Em conformidade com a secção 16 do Master Prompt, distingue-se explicitamente o que está **nativamente disponível** no ambiente Google Antigravity do que está **documentado como instrução de workspace**:

### Capacidades Nativas Confirmadas no Ambiente
- **Execução local em VM Linux (Ubuntu 24.04):** Node.js v22.23.5, npm 12.2.2, OpenJDK 21, Python 3.12, git, curl, jq, Android SDK (`android-34`, `android-35`, `android-36`).
- **Plugins conectados:** `github` (conta `pafm77`, `gh` CLI operacional) e `firebase` (não utilizado por regra de orçamento/arquitetura — secção 10).
- **Subagentes nativos disponíveis:** `self`, `research`, `browser` (webview headless para validação visual/funcional de páginas), `firestore-rules-author`.
- **Skills nativas do sistema:** `agy-customizations`, `github`, `web-app-development`, `generative_ui`, `env-setup`, entre outras de plataforma.
- **Formato nativo de skills de workspace suportado:** `.agents/skills/<nome>/SKILL.md` (verificado via `agy-customizations`).

### Estado das 42 Skills MACHADO 3.0 + LUME Science
- As **42 skills MACHADO 3.0** e a unidade **LUME Science** foram criadas como ficheiros `SKILL.md` padronizados em `.agents/skills/machado-skill-01-*` até `.agents/skills/machado-skill-42-*` e `.agents/skills/machado-lume-science/SKILL.md`.
- **Nota de transparência:** Estas 43 definições são instruções reutilizáveis versionadas no repositório descobertas automaticamente em sessões futuras no workspace; **não** constituem 42 processos autónomos permanentes nem substituem auditoria humana especializada (médica, toxicológica ou jurídica). Nesta sessão, as competências são assumidas de forma modular pelo agente principal e subagentes nativos quando aplicável.

## 3. Mapa dos 7 Departamentos e 42 Skills

| Departamento | Responsável | Skills (`.agents/skills/`) |
|---|---|---|
| **01 — Programming & Technology** | CTO | `01-software-architecture`, `02-frontend-engineering`, `03-backend-data-engineering`, `04-cybersecurity-engineering`, `05-qa-automated-testing`, `06-devops-release-engineering` |
| **02 — Design & Product Experience** | CDO | `07-brand-identity`, `08-ui-design`, `09-ux-research`, `10-design-systems`, `11-accessibility`, `12-interaction-prototyping` |
| **03 — Marketing & Growth** | CMO | `13-market-research`, `14-product-positioning`, `15-growth-strategy`, `16-seo-aso`, `17-conversion-optimization`, `18-marketing-analytics` |
| **04 — Social Media & Content** | Head of Content | `19-content-strategy`, `20-copywriting`, `21-social-media-design`, `22-video-production`, `23-community-management`, `24-content-distribution` |
| **05 — Finance & Business Intelligence** | CFO | `25-financial-planning`, `26-cost-optimization`, `27-business-modeling`, `28-financial-forecasting`, `29-performance-intelligence`, `30-financial-risk-management` |
| **06 — Operations & Management** | COO | `31-project-management`, `32-workflow-automation`, `33-process-optimization`, `34-knowledge-management`, `35-quality-management`, `36-executive-reporting` |
| **07 — Legal & Compliance** | CLO | `37-gdpr-privacy`, `38-european-regulatory-compliance`, `39-intellectual-property`, `40-data-licensing`, `41-consumer-protection`, `42-legal-risk-management` |
| **Transversal — LUME Science** | Validação Científica | `machado-lume-science` |

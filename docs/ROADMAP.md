# Roadmap Executivo — LUME (MACHADO 3.0)

> **Orçamento obrigatório:** 0,00 € · **Estado:** Atualizado em 2026-12-23 · **Branch ativa:** `development/antigravity`

| Fase | Nome | Estado | Entregáveis Principais |
|---|---|---|---|
| **Fase 0** | Integração MACHADO 3.0 | **Concluída (Confirmado)** | 7 departamentos, 42 skills + LUME Science em `.agents/skills/`, `AGENTS.md`, `README.md`, `CHANGELOG.md`, 13 documentos em `docs/`, branch isolada `development/antigravity`. |
| **Fase 1** | Auditoria | **Concluída (Confirmado)** | Auditoria completa ao repositório `pafm77/lume-` (visibilidade `PUBLIC`, 3 commits em `main`, app Android Compose + assets v0.4, falhas Gradle/câmara/pesquisa/barcode 404/EXIF/identificação legal). |
| **Fase 2** | Estabilização | **Concluída na branch (Confirmado)** | Correção de bugs P1 na app Android (câmara `rememberUpdatedState`/`scanLock`, aba Pesquisar prioritária para produtos, `User-Agent`, EXIF stripping, eliminação individual de histórico, validação HTTPS, barcode PT verificado) + arquitetura PWA limpa em `web/`. |
| **Fase 3** | MVP Funcional (PWA + Android) | **Concluída na branch (Confirmado)** | PWA React + TypeScript + Vite completa com Página Inicial, Leitor de Código de Barras ("Ativar câmara" + manual), Pesquisa de Produtos prioritária (Portugal/UE, debounce, cache, paginação, sem auto-focus), Ficha de Produto com ingredientes clicáveis e tabela nutricional completa. |
| **Fase 4** | Ciência e Dados | **Concluída na branch (Confirmado)** | Catálogo científico estruturado e versionado (`v2.0.0`) com 28 entradas (22 aditivos E-code + 6 ingredientes frequentes), referências verificáveis EFSA/OMS/JECFA/EUR-Lex/PubMed, distinção perigo/exposição/risco, IDA, grupos populacionais e `docs/SCIENTIFIC_METHODOLOGY.md`. |
| **Fase 5** | Funcionalidades Complementares | **Concluída na branch (Confirmado)** | OCR local no dispositivo (Tesseract.js lazy-loaded, aviso de baixa confiança, edição manual), Histórico local (produtos + ingredientes pesquisados + eliminação individual/total), Favoritos locais, Alertas personalizados (14 alergénios UE, intolerâncias, dietas, ingredientes/aditivos personalizados, modos Crianças e Gravidez), Definições PT-PT/EN, temas Claro/Escuro cinza/Sistema, PWA offline (Service Worker + Manifest). |
| **Fase 6** | Qualidade e Conformidade | **Em curso (Confirmado)** | Testes automatizados Vitest + auditoria de segurança + validação real em browser + documentação RGPD/Reg. UE 1169/2011/1924/2006/1333/2008. Pendente: testes em dispositivos físicos Android/iOS (câmara real) e revisão jurídica/científica humana qualificada. |
| **Fase 7** | Release Candidate | **Pendente** | Ambiente privado de testes acessível externamente por Pedro Machado (ver bloqueio/alternativas gratuitas em `docs/RISKS.md`), validação pelo proprietário, aprovação de `docs/RELEASE_CHECKLIST.md`. |
| **Fase 8** | Lançamento | **Bloqueado — aguarda autorização expressa de Pedro Machado** | Merge para `main` e publicação apenas mediante autorização explícita do proprietário. |

## Diferenciação e Posicionamento Orgânico (P3 — Pós-Estabilização)
- **Proposta de valor:** Transparência científica verificável (fontes citadas em cada ficha), zero contas obrigatórias, zero anúncios, zero rastreadores, 100% gratuita, concebida de raiz para Portugal (PT-PT) e União Europeia.
- **Aquisição orgânica (0 €):** Comunidade Open Food Facts Portugal, SEO técnico semântico na PWA, partilha educativa pós-autorização. Nenhuma ação externa será publicada sem autorização de Pedro Machado.

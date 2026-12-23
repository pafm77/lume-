# Registo de Decisões Técnicas e Estratégicas — LUME

> Regra: preservar todas as decisões anteriores.

## `LUME-DECISION-001` — Arquitetura Dual Preservando App Android + Nova PWA em `web/`
- **Data:** 2026-12-23
- **Departamento / Skill:** Dep. 01 (CTO) · Skill 01 Software Architecture
- **Estado:** Confirmado (implementado em `development/antigravity`)
- **Contexto:** O repositório `pafm77/lume-` continha uma aplicação Android nativa (Kotlin/Jetpack Compose em `app/`) e apenas assets estáticos de referência de um protótipo v0.4 (`public/assets/aistudio/`), sem código-fonte PWA funcional. O Master Prompt exige Android, iOS e web através de PWA com React, TypeScript, Vite, IndexedDB, OCR local e Service Worker, preservando todo o trabalho já realizado sem reconstruir de raiz.
- **Decisão:** Preservar 100% da aplicação Android nativa em `app/` (corrigindo os seus bugs P1 sem quebrar `signingConfigs` ou compatibilidade AI Studio) e construir a aplicação PWA multiplataforma (Android, iOS e Desktop) de forma isolada em `web/` reutilizando os assets oficiais aprovados de `public/assets/aistudio/`.
- **Impacto:** Zero risco de regressão para o projeto Android existente; cobertura imediata de Web, iOS e Android via PWA com orçamento 0 €.

## `LUME-DECISION-002` — Processamento 100% Local-First (Zero Backend Próprio, Zero Firebase/Supabase)
- **Data:** 2026-12-23
- **Departamento / Skill:** Dep. 01 (CTO) · Dep. 05 (CFO) · Dep. 07 (CLO)
- **Estado:** Confirmado
- **Decisão:** Armazenar histórico, favoritos, perfil de alertas e cache de pesquisas exclusivamente no dispositivo do utilizador (IndexedDB na PWA; Room/DataStore no Android), executar OCR localmente (`tesseract.js` em Web Worker/WASM) e consultar diretamente a API pública Open Food Facts v2.
- **Impacto:** Custo operacional rigorosamente **0,00 €**, máxima conformidade *privacy by design* (RGPD), funcionamento parcial offline e ausência de dependência de servidores proprietários.

## `LUME-DECISION-003` — Logótipo Sem Fundo com Adaptação Nativa a Tema Claro e Escuro
- **Data:** 2026-12-23
- **Departamento / Skill:** Dep. 02 (CDO) · Skill 07 Brand Identity
- **Estado:** Confirmado
- **Contexto:** O asset oficial `public/assets/aistudio/lume_3fa8c9e6.png` possui canal alfa transparente (RGBA `0,0,0,0` nos cantos), ao passo que `app/src/main/res/drawable/lume_logo_mark.png` tinha fundo creme sólido `#FAF4F0`.
- **Decisão:** Na PWA, utilizar o asset transparente original (`lume_3fa8c9e6.png`) sem caixa de fundo e aplicar o filtro SVG `#lume-contrast` aprovado no CSS v0.4 em modo escuro, mantendo exatamente a mesma posição e proporção em ambos os temas.

## `LUME-DECISION-004` — Catálogo Científico Estático e Versionado (Sem Geração por IA)
- **Data:** 2026-12-23
- **Departamento / Skill:** LUME Science · Dep. 07 (CLO)
- **Estado:** Confirmado
- **Decisão:** Toda a informação científica apresentada na LUME provém de um catálogo JSON/TypeScript versionado (`v2.0.0`), com fontes primárias verificáveis (EFSA, OMS/JECFA, EUR-Lex, PubMed, DGS, ASAE). Nenhum texto científico é gerado dinamicamente por LLMs e nenhuma métrica ou exposição individual em falta é inventada.

## `LUME-DECISION-005` — Não Ativar Ambiente Público Como Se Fosse Privado
- **Data:** 2026-12-23
- **Departamento / Skill:** Dep. 01 (CTO) · Dep. 05 (CFO) · Skill 06/30
- **Estado:** Confirmado (aguarda decisão do proprietário)
- **Contexto:** O repositório `pafm77/lume-` é `PUBLIC`. GitHub Pages em repositório público é publicamente indexável; GitHub Pages privado requer plano pago (proibido pelo orçamento 0 €).
- **Decisão:** Disponibilizar pré-visualização local verificada na VM (Antigravity Preview) e documentar alternativas gratuitas com autenticação real (ex.: Cloudflare Pages + Cloudflare Zero Trust Access Free até 50 utilizadores) para escolha expressa de Pedro Machado.

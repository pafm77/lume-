# LUME — lê o rótulo. vê a verdade.

Aplicação gratuita, de orçamento **0 €** e orientada para a privacidade (*privacy by design*), concebida para ajudar os consumidores em Portugal e na União Europeia a compreender os rótulos dos produtos alimentares com rigor científico e linguagem acessível.

- **Proprietário:** Pedro Machado (`machadopafm@gmail.com`)
- **Idiomas:** Português de Portugal (`pt-PT`) e Inglês (`en`)
- **Plataformas:** Web, Android e iOS via PWA (`web/`), além da aplicação nativa Android em Jetpack Compose (`app/`)
- **Ecossistema:** MACHADO 3.0 (7 departamentos · 42 skills + unidade transversal LUME Science)

---

## Estrutura do Repositório

| Caminho | Descrição |
|---|---|
| `web/` | Aplicação PWA (React 19, TypeScript, Vite, IndexedDB, OCR local Tesseract.js, Leitor EAN-8/EAN-13, Service Worker, testes Vitest) |
| `app/` | Aplicação Android nativa (Kotlin, Jetpack Compose, CameraX, ML Kit Barcode & OCR, Room, DataStore, Retrofit Open Food Facts) |
| `public/assets/aistudio/` | Assets oficiais aprovados da identidade LUME (logótipo transparente, ícones, ilustrações) e referência v0.4 |
| `.agents/skills/` | 42 skills MACHADO 3.0 + LUME Science no formato oficial `SKILL.md` |
| `docs/` | Documentação central MACHADO 3.0, auditoria, roadmap, segurança, metodologia científica, conformidade legal, testes e handoff |
| `AGENTS.md` | Protocolo de coordenação multiagente (Google Antigravity, ChatGPT, OpenAI Codex) |

---

## Executar a PWA Localmente (`web/`)

Requisitos: Node.js 22+ e npm.

```bash
cd web
npm install
npm run dev        # Servidor de desenvolvimento local
npm run test       # Testes unitários e de integração (Vitest)
npm run typecheck  # Verificação TypeScript estrita
npm run build      # Build de produção PWA
npm run preview    # Pré-visualização da build de produção
```

> **Nota sobre câmara e Service Worker:** Nos browsers móveis (Android Chrome e iOS Safari), a câmara (`getUserMedia`) e a instalação PWA exigem contexto seguro **HTTPS** (ou `localhost`).

---

## Funcionalidades Principais

- **Leitor de Código de Barras (EAN-8, EAN-13, UPC-A/E):** Câmara com ativação explícita, validação GTIN, deduplicação de pedidos e introdução manual.
- **Pesquisa de Produtos Alimentares (Prioritária):** Pesquisa no Open Food Facts com prioridade para Portugal e suporte europeu, debounce, cache local em IndexedDB, paginação, filtro por país/categoria e sem abertura automática do teclado ao abrir a aba.
- **Ficha de Produto Transparente:** Fotografia, nome, marca, quantidade, código de barras, lista interativa de ingredientes (cada ingrediente é selecionável), aditivos, alergénios (Reg. UE 1169/2011), tabela nutricional, Nutri-Score 2023 (com detalhe de pontos), NOVA (1–4 com marcadores), origem dos dados, data de atualização e indicador explícito de dados incompletos.
- **Catálogo Científico Versionado (LUME Science):** Explicação simples, função tecnológica, origem, benefícios, riscos, perigo vs. exposição vs. risco, IDA/ADI, grupos populacionais (crianças/gravidez), nível de evidência e ligações verificáveis a fontes oficiais (EFSA, OMS/JECFA, EUR-Lex, PubMed).
- **OCR Local no Dispositivo:** Fotografia ou carregamento de imagem com processamento 100% local via Tesseract.js (sem envio de imagens para servidores externos), aviso de baixa confiança e correção manual.
- **Histórico, Favoritos e Alertas Personalizados:** Guardados exclusivamente no dispositivo (IndexedDB na PWA; Room/DataStore em Android), sem criação de conta, com eliminação individual e limpeza integral.
- **Acessibilidade e Temas:** Português (PT) e Inglês, temas Claro, Escuro (tons de cinza neutro) e Sistema, ajuste de tamanho de letra e princípios WCAG 2.2 AA.

---

## Fontes de Dados e Conformidade

- **Open Food Facts:** Base colaborativa sob licença [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Fotografias sob CC BY-SA.
- **Aviso informativo:** A LUME tem natureza estritamente educativa e informativa. Não diagnostica, não substitui profissionais de saúde e a ausência de alerta não garante segurança para pessoas alérgicas — confirme sempre o rótulo físico da embalagem.

Consultar a documentação completa em [`docs/`](docs/PROJECT_STATUS.md).

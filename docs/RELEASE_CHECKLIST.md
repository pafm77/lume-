# Checklist de Lançamento — LUME (Fase 7 → Fase 8)

> **Regra:** O lançamento (merge para `main` e publicação) exige **autorização expressa de Pedro Machado**.

## 1. Produto e Funcionalidades Obrigatórias
- [x] Página inicial com acesso rápido (leitor código de barras, pesquisa de produtos, OCR, histórico, favoritos)
- [x] Leitor de código de barras (botão "Ativar câmara" no gesto do clique, EAN-8/EAN-13/UPC, entrada manual, tratamento de erros/permissões, deduplicação)
- [ ] Validação em hardware real Android Chrome e iOS Safari sobre HTTPS *(pendente dispositivo físico)*
- [x] Aba Pesquisar prioritária para **Produtos** (Portugal + UE), sem abertura automática do teclado, com debounce, cache e paginação
- [x] Pesquisa complementar de ingredientes/aditivos (nome, código E, sinónimos, função tecnológica)
- [x] Ficha de produto com ingredientes clicáveis individualmente, aditivos, alergénios, nutrição, Nutri-Score 2023, NOVA, origem, data de atualização e indicador de dados incompletos
- [x] Catálogo científico versionado (`v2.0.0`) com fontes verificáveis EFSA/OMS/JECFA/EUR-Lex/PubMed
- [x] OCR local no dispositivo (foto/upload, aviso baixa confiança, edição manual, sem envio externo)
- [x] Histórico local com eliminação individual e limpeza integral + Favoritos locais (IndexedDB)
- [x] Alertas personalizados (alergénios, intolerâncias, dietas, ingredientes/aditivos custom, crianças/gravidez) com aviso de não garantia
- [x] Definições PT-PT / EN, Claro / Escuro (cinza) / Sistema, gestão de dados locais, documentos legais e metodologia
- [x] PWA (manifest válido, ícones 192/512, Service Worker com atualização controlada, modo offline parcial)

## 2. Qualidade, Segurança e Custos
- [x] Suite automatizada Vitest 100% verde (16/16) + TypeScript strict (0 erros) + Build de produção (5.24s)
- [x] `npm audit` sem vulnerabilidades P0/P1 (0 vulnerabilidades confirmadas)
- [x] Validação visual e funcional no browser (Claro/Escuro, PT/EN, mobile 390×844 e desktop)
- [x] Custo acumulado = **0,00 €** (zero serviços pagos ou faturação automática)
- [ ] Decisão de Pedro Machado sobre visibilidade do repositório (`PUBLIC` vs `PRIVATE`)
- [ ] Decisão de Pedro Machado sobre ambiente privado de testes externo gratuito (ex.: Cloudflare Pages + Access Free)

## 3. Conformidade Legal e Científica (Pré-Lançamento Público)
- [x] Identificação de Pedro Machado (`machadopafm@gmail.com`) na Política de Privacidade
- [ ] Indicação do fornecedor de alojamento e prazos de retenção de registos técnicos na Política de Privacidade
- [ ] Revisão jurídica independente recomendada (RGPD, Reg. 1169/2011, 1924/2006, 1333/2008)
- [ ] Revisão científica independente recomendada por especialista em nutrição/toxicologia
- [ ] Autorização expressa de lançamento por Pedro Machado

## 4. Plano de Rollback
1. Nunca fazer force push ou apagar tags/branches.
2. Em caso de regressão pós-merge em `main`, executar `git revert <merge-commit>` numa nova branch de hotfix e re-publicar o último artefacto estático conhecido.
3. Na PWA, incrementar a versão de cache no Service Worker (`CACHE_VERSION`) para forçar substituição limpa nos clientes.

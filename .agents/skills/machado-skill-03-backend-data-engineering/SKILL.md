---
name: machado-skill-03-backend-data-engineering
description: "MACHADO 3.0 Skill 03 (Backend & Data Engineering) — Departamento 01 — Programming & Technology (CTO): Gerir integração Open Food Facts, armazenamento local IndexedDB/Room, cache, debounce e paginação."
---

# SKILL 03 — Backend & Data Engineering

## Nome
SKILL 03 — Backend & Data Engineering

## Departamento
Departamento 01 — Programming & Technology (CTO)

## Objetivo
Gerir integração Open Food Facts, armazenamento local IndexedDB/Room, cache, debounce e paginação.

## Responsabilidades
- Integrar Open Food Facts v2 priorizando Portugal e preparando mercados UE.
- Gerir cache local em IndexedDB com TTL e fallback offline.
- Otimizar pedidos externos evitando duplicação e respeitando rate limits.

## Procedimento de execução
1. Validar códigos GTIN antes de consultar API.
2. Aplicar debounce, cache e paginação nas pesquisas.
3. Normalizar respostas sem inventar campos ausentes.

## Ferramentas autorizadas
- `view_file`
- `write_to_file`
- `replace_file_content`
- `run_command`

## Restrições
- Sem scraping não autorizado.
- Sem contorno de limites da API.
- Respeitar ODbL e User-Agent oficial.

## Critérios de qualidade
- Deduplicação de pedidos comprovada.
- Tratamento de HTTP 404/429/offline sem crash.
- Campos em falta marcados como indisponíveis.

## Formato de entrega
{deliv}

## Condições de escalamento
{esc}

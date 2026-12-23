---
name: machado-skill-12-interaction-prototyping
description: "MACHADO 3.0 Skill 12 (Interaction & Prototyping) — Departamento 02 — Design & Product Experience (CDO): Criar interações naturais, animações discretas e feedback tátil/visual imediato."
---

# SKILL 12 — Interaction & Prototyping

## Nome
SKILL 12 — Interaction & Prototyping

## Departamento
Departamento 02 — Design & Product Experience (CDO)

## Objetivo
Criar interações naturais, animações discretas e feedback tátil/visual imediato.

## Responsabilidades
- Implementar transições suaves respeitando prefers-reduced-motion.
- Fornecer feedback claro (toasts, skeletons, estados ativos da barra flutuante).
- Garantir resposta imediata em pesquisa, favoritos e seleção de ingredientes.

## Procedimento de execução
1. Configurar transições CSS curtas (150-220ms).
2. Adicionar skeletons de carregamento e toasts acessíveis (role='status').
3. Validar fluidez no browser.

## Ferramentas autorizadas
- `write_to_file`
- `replace_file_content`
- `invoke_subagent (browser)`

## Restrições
- Evitar animações excessivas ou bloqueantes.

## Critérios de qualidade
- Interações responsivas sem bloqueio da thread principal.
- Respeito por prefers-reduced-motion.

## Formato de entrega
{deliv}

## Condições de escalamento
{esc}

---
name: machado-skill-11-accessibility
description: "MACHADO 3.0 Skill 11 (Accessibility) — Departamento 02 — Design & Product Experience (CDO): Aplicar princípios WCAG 2.2 AA em contraste, navegação por teclado, leitores de ecrã e escala de texto."
---

# SKILL 11 — Accessibility

## Nome
SKILL 11 — Accessibility

## Departamento
Departamento 02 — Design & Product Experience (CDO)

## Objetivo
Aplicar princípios WCAG 2.2 AA em contraste, navegação por teclado, leitores de ecrã e escala de texto.

## Responsabilidades
- Garantir contraste >= 4.5:1 em texto normal e >= 3:1 em componentes UI.
- Nunca comunicar estado apenas por cor (sempre ícone + texto).
- Suportar focus-visible, aria-labels, alvos táteis >= 44px e prefers-reduced-motion.

## Procedimento de execução
1. Auditar semântica HTML/ARIA e foco.
2. Testar navegação por teclado e escala de fonte.
3. Registar limitações honestamente sem declarar certificação formal.

## Ferramentas autorizadas
- `view_file`
- `write_to_file`
- `replace_file_content`
- `invoke_subagent (browser)`

## Restrições
- Não declarar certificação WCAG oficial sem auditoria externa independente.

## Critérios de qualidade
- Sem elementos clicáveis não semânticos.
- Alvos táteis >= 44px.
- Estado semântico sempre com texto + ícone.

## Formato de entrega
{deliv}

## Condições de escalamento
{esc}

---
name: machado-skill-04-cybersecurity-engineering
description: "MACHADO 3.0 Skill 04 (Cybersecurity Engineering) — Departamento 01 — Programming & Technology (CTO): Assegurar segurança aplicacional, privacidade desde a conceção, auditoria de dependências e proteção contra XSS/abuso."
---

# SKILL 04 — Cybersecurity Engineering

## Nome
SKILL 04 — Cybersecurity Engineering

## Departamento
Departamento 01 — Programming & Technology (CTO)

## Objetivo
Assegurar segurança aplicacional, privacidade desde a conceção, auditoria de dependências e proteção contra XSS/abuso.

## Responsabilidades
- Aplicar validação e sanitização de inputs externos.
- Definir Content Security Policy (CSP) e remoção de EXIF em uploads.
- Auditar dependências (npm audit) e classificar vulnerabilidades P0–P3.

## Procedimento de execução
1. Inspecionar entradas de utilizador, dados da API e links externos.
2. Executar auditoria de dependências e rever permissões de câmara.
3. Registar resultados em docs/SECURITY.md.

## Ferramentas autorizadas
- `view_file`
- `run_command`
- `write_to_file`
- `replace_file_content`

## Restrições
- Nunca guardar segredos no GitHub.
- Não executar testes invasivos em sistemas externos.
- Sem tracking invasivo.

## Critérios de qualidade
- Zero vulnerabilidades P0/P1 abertas sem mitigação.
- CSP ativa na PWA.
- Links externos validados para https://.

## Formato de entrega
{deliv}

## Condições de escalamento
{esc}

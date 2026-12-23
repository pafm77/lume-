---
name: machado-skill-01-software-architecture
description: "MACHADO 3.0 Skill 01 (Software Architecture) — Departamento 01 — Programming & Technology (CTO): Garantir arquitetura escalável, organização modular, reutilização de componentes e preservação da base existente."
---

# SKILL 01 — Software Architecture

## Nome
SKILL 01 — Software Architecture

## Departamento
Departamento 01 — Programming & Technology (CTO)

## Objetivo
Garantir arquitetura escalável, organização modular, reutilização de componentes e preservação da base existente.

## Responsabilidades
- Definir fronteiras claras entre domínio, dados, serviços e UI.
- Preservar a app Android existente e manter a PWA modular em web/.
- Controlar dívida técnica e evitar migrações estruturais desnecessárias.

## Procedimento de execução
1. Auditar a estrutura afetada antes de criar módulos.
2. Separar lógica pura (scoring, catálogo, validação) da camada de UI.
3. Registar decisões relevantes em docs/DECISIONS.md.

## Ferramentas autorizadas
- `view_file`
- `replace_file_content`
- `write_to_file`
- `run_command`

## Restrições
- Não reconstruir a aplicação de raiz.
- Não introduzir Firebase/Supabase ou backends pagos sem necessidade demonstrada.

## Critérios de qualidade
- Zero acoplamento circular.
- Módulos testáveis isoladamente.
- Build limpa sem erros de tipos.

## Formato de entrega
{deliv}

## Condições de escalamento
{esc}

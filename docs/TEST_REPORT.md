# Relatório de Testes — LUME

> Distinção obrigatória: **Automatizado**, **Manual / Browser**, **Pendente**, **Bloqueado**.
> Atualizado em: 2026-12-23 (em curso — será preenchido com os resultados reais após execução da suite).

## 1. Auditoria Inicial — Testes Android (`app/`)
- **Comando executado:** `./gradlew testDebugUnitTest --no-daemon`
- **Resultado:** **FALHOU / BLOQUEADO NA VM** (exit code 1).
- **Causa confirmada:**
  1. `settings.gradle.kts` linha 15: `org.gradle.toolchains.foojay-resolver-convention:1.0.0` não foi resolvido no ambiente Gradle da VM.
  2. `app/build.gradle.kts` exige `compileSdk = 37`, mas `/opt/android-sdk/platforms` nesta VM possui apenas `android-34`, `android-35` e `android-36`.
- **Nota:** A configuração Android AI Studio foi preservada intacta sem alterações destrutivas.

## 2. Suite PWA (`web/`) — A Executar após Implementação
Será preenchida com resultados exatos de:
- `npm run typecheck`
- `npm run test` (Vitest)
- `npm run build`
- `npm audit`
- Verificação funcional e visual real em browser (subagente `browser`)

# Ambiente Privado de Testes HTTPS (Orçamento 0 €) — LUME

> **Objetivo:** Permitir a Pedro Machado testar cada atualização da PWA LUME em **Android Chrome**, **iOS Safari** e **Desktop** sobre **HTTPS real** (obrigatório para câmara e instalação PWA), com **autenticação real** e **orçamento rigorosamente de 0,00 €**.
>
> **Nota de segurança:** Um URL não divulgado **não** é um ambiente privado. A solução abaixo usa **Cloudflare Pages (plano Free)** combinado com **Cloudflare Zero Trust Access (plano Free até 50 utilizadores)**, bloqueando qualquer acesso não autenticado antes mesmo de o HTML ser servido.

---

## 1. Requisitos e Custos Confirmados
- **Cloudflare Pages (Free):** Deploys ilimitados, largura de banda ilimitada, HTTPS automático, suporte nativo a repositórios GitHub **públicos ou privados** — **0,00 €**.
- **Cloudflare Zero Trust Access (Free):** Até 50 utilizadores autenticados por código temporário enviado por email (One-Time PIN) — **0,00 €** *(não requer plano pago; a Cloudflare pode solicitar validação de método de pagamento apenas na ativação do Zero Trust dependendo da região — se exigir cartão e o proprietário preferir não associar cartão, ver Alternativa B abaixo)*.
- **Isolamento de produção:** Apenas a branch `development/antigravity` é usada para testes; `main` mantém-se intacta até autorização de lançamento (Fase 8).

---

## 2. Configuração Passo a Passo — Cloudflare Pages (5 minutos)

1. Aceder a https://dash.cloudflare.com/ e iniciar sessão (ou criar conta gratuita).
2. No menu lateral: **Workers & Pages** → **Create** → separador **Pages** → **Connect to Git**.
3. Autorizar a conta GitHub `pafm77` e selecionar o repositório **`pafm77/lume-`**.
4. Preencher os parâmetros de build exatamente assim:
   - **Project name:** `lume-preview` *(cria o domínio HTTPS `https://lume-preview.pages.dev`)*
   - **Production branch (ou Preview branch):** `development/antigravity` *(enquanto não existir versão pública em `main`)*
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory (path):** `web` *(em Build settings → Root directory)*
   - **Environment variables:** Adicionar `NODE_VERSION` = `22`
5. Clicar em **Save and Deploy**.
   - Os ficheiros [`web/public/_headers`](../web/public/_headers) e [`web/public/_redirects`](../web/public/_redirects) são copiados automaticamente para `web/dist/` pelo Vite, aplicando:
     - `Content-Security-Policy` completo via HTTP header (incluindo `frame-ancestors 'none'`)
     - `Permissions-Policy: camera=(self), microphone=(), geolocation=()` (autoriza a câmara apenas na própria origem HTTPS)
     - `Cache-Control: no-cache` em `/sw.js` e `/index.html` para atualizações controladas da PWA.

---

## 3. Tornar o Ambiente Verdadeiramente Privado (Cloudflare Access)

1. No painel do projeto `lume-preview` em **Settings** → **Access policy** → clicar em **Enable Access Policy** (ou abrir **Zero Trust** → **Access** → **Applications** → **Add an application** → **Self-hosted**).
2. Configurar:
   - **Application domain:** `lume-preview.pages.dev` *(e opcionalmente `*.lume-preview.pages.dev` para todos os preview deploys de branches)*
   - **Policy name:** `Apenas Pedro Machado`
   - **Action:** `Allow`
   - **Include rule:** **Emails** → `machadopafm@gmail.com`
   - **Login method:** `One-time PIN` (gratuito, sem configurar fornecedores externos)
3. Guardar. A partir desse momento:
   - Qualquer visita a `https://lume-preview.pages.dev` exige validação por código enviado para `machadopafm@gmail.com`.
   - Motores de pesquisa e utilizadores externos recebem bloqueio antes de carregar qualquer ficheiro da LUME.
   - Cada `git push` para `development/antigravity` atualiza automaticamente o link em ~40 segundos.

---

## 4. Como Testar no Telemóvel (Android e iOS)

1. Abrir `https://lume-preview.pages.dev` no **Chrome (Android)** ou **Safari (iOS)** e autenticar com o código enviado para `machadopafm@gmail.com`.
2. **Validar Câmara (Secção 6.2):**
   - Ir à aba **Ler** → tocar em **Ativar câmara** → conceder permissão → apontar para um código de barras EAN-13/EAN-8 real de um produto português.
   - Confirmar que abre a ficha sem pedidos duplicados.
3. **Validar Instalação PWA (Secção 6.12):**
   - **Android Chrome:** Menu `⋮` → *Instalar aplicação* / *Adicionar ao ecrã principal*.
   - **iOS Safari:** Botão *Partilhar* → *Adicionar ao ecrã principal*.
4. **Validar Offline:** Ativar Modo de Avião após abrir a app e confirmar que o catálogo científico, o histórico, os favoritos e os 3 exemplos ilustrativos continuam funcionais.

---

## 5. Alternativa B (Zero Cartão, 100% Local na Rede Wi-Fi)
Caso não queira ativar o Cloudflare Zero Trust Access neste momento, pode testar localmente no seu computador e telemóvel na mesma rede Wi-Fi sem expor nada à internet:

```bash
git checkout development/antigravity
git pull
cd web
npm install
npm run build
npm run preview
```

> **Nota sobre câmara em rede local:** Em `http://192.168.x.x:4173`, os browsers móveis bloqueiam `getUserMedia` por não ser HTTPS; para câmara no telemóvel, usar Cloudflare Pages HTTPS (Secção 2–3) ou `adb reverse tcp:4173 tcp:4173` (Android via USB abre `http://localhost:4173`, que é considerado contexto seguro).

---

## 6. Visibilidade do Repositório GitHub
- A Cloudflare Pages liga-se perfeitamente a repositórios GitHub **Private** no plano **0 €**.
- Se Pedro Machado optar por alterar `pafm77/lume-` para **Private** (*GitHub → Settings → Danger Zone → Change visibility*), todo o fluxo acima e o GitHub Actions CI gratuito (2 000 minutos/mês em repositórios privados) continuam operacionais sem custos.

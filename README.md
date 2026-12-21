# Menu Narud · site e painel do Systema Grill

Plataforma de cardápio digital da **DN System** (produto **Menu Narud**). O
Systema Grill é o primeiro cliente.

- **Site público:** `index.html` (lê os dados do restaurante pelo endereço `index.html?r=systema-grill`)
- **Painel administrativo:** `admin.html`
- **Banco de dados:** Supabase (endereço e chave pública em `supabase-config.js`)
- **Scripts do banco:** pasta `supabase/` (rodar no SQL Editor do Supabase, na ordem das etapas)

## Rodar no computador

1. Abra a pasta no terminal e rode: `node server.js`
2. Abra http://localhost:8000/admin.html (painel) ou http://localhost:8000/ (site)
3. Pelo celular, na mesma Wi-Fi: `http://IP-DO-PC:8000/admin.html` (veja o IP com `ipconfig`)

> Abrir o arquivo direto (`file://`) não funciona para o painel: use o endereço do servidor.

## Publicar de graça no GitHub Pages

Pré-requisito: conta no GitHub (a mesma usada no Supabase).

1. No GitHub, crie um repositório novo (ex.: `systema-grill`), **privado** se quiser (Pages em repo privado exige plano pago; para grátis use público).
2. Envie esta pasta para o repositório (`git init`, `git add .`, `git commit -m "primeira versão"`, `git remote add origin ...`, `git push -u origin main`) ou use o botão **Add file → Upload files** do GitHub.
3. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `root` → Save**.
4. Em 1–2 minutos o site fica no ar em:
   - Site: `https://narudpro2-hash.github.io/systema-grill/index.html?r=systema-grill`
   - Painel: `https://narudpro2-hash.github.io/systema-grill/admin.html`
5. O Supabase continua sendo o banco: nada precisa ser reinstalado. Só confira em
   **Authentication → URL Configuration** se o endereço novo precisa entrar em *Site URL*
   (para login por e-mail funciona; para “esqueci a senha” o endereço precisa estar lá).

## Integração com o DN Console

O **DN Console** (http://localhost:3100) é a central de operações do ecossistema DN System.

**Stack e portas**
- Site e painel: HTML/CSS/JS puro (sem build, sem framework).
- Servidor local: `node server.js` na porta **8000** (a porta 3000 é do Narud Show).
- Banco: **Supabase (PostgreSQL)** em `https://wypwyetcmgrffzwgemhc.supabase.co` — não há SQLite; a configuração pública fica em `supabase-config.js`.

**Métricas**
- `GET http://localhost:8000/api/metrics` devolve JSON (ex.: `{"online":true,"restaurantes":2,"itens_cardapio":160,"mesas":1}`).
- `node scripts/report-metrics.js "mensagem"` monta as métricas e envia ao DN Console.
- Função pura: `montarMetricas(dados)` em `metricas.js` (máximo de 50 métricas; valores número, booleano ou texto de até 200 caracteres).

**Envio ao DN Console**
- `src/lib/dn-console.js` → `enviarMetricasParaDnConsole(metricas, mensagem)` faz `POST {DN_CONSOLE_URL}/api/ingest/metrics` com `Authorization: Bearer {DN_CONSOLE_TOKEN}`, timeout de 5 s e falha silenciosa (nunca quebra o app).
- Variáveis de ambiente: `DN_CONSOLE_URL` e `DN_CONSOLE_TOKEN` (modelo em `env.example`; copie para `.env`). Nunca hardcode esses valores.
- O cliente também lê `dn-console.config.local.json` (fora do GitHub): `{"url": "...", "token": "..."}`. Neste PC o Console responde em `http://192.168.0.102:3100`.

**Contrato v1 (DN Console)**
- `POST {DN_CONSOLE_URL}/api/ingest/metrics` · `Bearer token` · corpo `{metrics, message}`
- Sucesso: 200 `{ok, project, metrics, receivedAt}` (qualquer 2xx é aceito); erros 401/400/413
- Nomes `snake_case` (≤60), dinheiro em centavos (`_centavos`), percentual `_pct`, máx. 50 métricas, texto ≤200, corpo ≤8 KB
- Resumo em `CONTRATO-INTEGRACAO-v1.md`; agendamento opcional com `scripts/agendar-metricas.ps1` (cron de 10 min)

**Banco — tabelas e campos úteis para um adaptador de leitura no DN Console**
- `restaurants`: id, slug, nome, ativo, plano, modulos, cores, textos, fontes, layout_cardapio, created_at, updated_at
- `categories`: id, restaurant_id, nome, ordem, ativo
- `products`: id, restaurant_id, categoria_id, nome, descricao, preco, imagem_url, disponivel, destaque, ordem
- `tables`: id, restaurant_id, numero, nome, qr_token, ativo
- `orders`: id, restaurant_id, table_id, status, total, observacao, created_at, updated_at
- `order_items`: id, order_id, product_id, nome, preco_unitario, quantidade, observacao
- `reviews`: id, restaurant_id, table_id, sessao, nota_prato, nota_atendimento, nota_garcom, comentario, created_at
- `reservas`: id, restaurant_id, nome, whatsapp, data, hora, pessoas, observacao, status, created_at
- `clientes`: id, restaurant_id, nome, whatsapp, email, aceita_promocoes, observacao, created_at
- `profiles`: id, email, nome, role, restaurant_id, ativo
- `admin_audit_logs` e `restaurant_config_history`: histórico e auditoria

## Domínio próprio (depois)

Quando comprar um domínio (ex.: `narudmenu.com.br`), dá para apontar
`www.narudmenu.com.br` para o GitHub Pages em **Settings → Pages → Custom domain**.

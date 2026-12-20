# Narud Menu · site e painel do Systema Grill

Plataforma de cardápio digital da **DN System** (produto **Narud Menu**). O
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
   - Site: `https://USUARIO.github.io/systema-grill/index.html?r=systema-grill`
   - Painel: `https://USUARIO.github.io/systema-grill/admin.html`
5. O Supabase continua sendo o banco: nada precisa ser reinstalado. Só confira em
   **Authentication → URL Configuration** se o endereço novo precisa entrar em *Site URL*
   (para login por e-mail funciona; para “esqueci a senha” o endereço precisa estar lá).

## Domínio próprio (depois)

Quando comprar um domínio (ex.: `narudmenu.com.br`), dá para apontar
`www.narudmenu.com.br` para o GitHub Pages em **Settings → Pages → Custom domain**.

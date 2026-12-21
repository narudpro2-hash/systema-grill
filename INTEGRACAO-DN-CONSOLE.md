# Integração · Menu Narud ↔ DN Console

Documento para quem for integrar este produto ao **DN Console** (a plataforma-mãe da DN System).
Atualizado em 20/12/2026.

## 1. O que é este produto

**Menu Narud** é o cardápio digital e sistema de operação para restaurantes da DN System.
É **um único produto**: o **site público** do restaurante + o **painel administrativo** da equipe
do restaurante, fornecidos juntos ao cliente. Quem **administra os clientes** (contratar, ativar,
suspender, configurar, dar suporte) é o **DN Console**, a plataforma-mãe da DN System.

É multi-cliente: cada restaurante é uma linha em `public.restaurants` e todos os dados
(cardápio, mesas, pedidos, reservas, clientes, equipe, configuração da página) apontam para ele
por `restaurant_id`.

O **Systema Grill** é o cliente piloto (`slug = 'systema-grill'`).

## 2. Páginas e links diretos

Base: onde os arquivos estão hospedados (hoje `https://narudpro2-hash.github.io/systema-grill/`).

| Tela | Endereço | Quem usa |
| --- | --- | --- |
| Site público de um restaurante | `index.html?r=<slug>` | cliente final |
| Prévia do rascunho (no navegador do admin) | `index.html?r=<slug>&previa=1` | dono do restaurante |
| QR Code da mesa | `index.html?r=<slug>&mesa=<numero>` | cliente final na mesa |
| Painel do restaurante | `admin.html` | dono, gerente, funcionários |
| Seção direta do painel | `admin.html#<secao>` (ex.: `#pedidos`, `#cozinha`, `#mesas`, `#clientes`, `#master`) | qualquer usuário logado |

O painel mostra só o que a conta pode ver: a área é decidida pelo `role` em `profiles`
(`super_admin` = master, `gerente` = restaurante, `garcom`/`cozinha`/`atendimento` = funcionário).

## 3. Banco de dados (Supabase)

Projeto: `https://wypwyetcmgrffzwgemhc.supabase.co` (região Ohio/EUA, plano grátis).
A chave **publicável** fica em `supabase-config.js` (é pública de propósito; quem protege é o RLS).
**Nunca** use a chave `service_role` no navegador.

### Tabelas

| Tabela | Conteúdo | Leitura pública | Gestão |
| --- | --- | --- | --- |
| `restaurants` | um por cliente: nome, slug, marca, cores, textos, fontes, layout, módulos, plano, `rascunho` | sim (só `ativo = true`) | super_admin; dono atualiza a própria página |
| `categories` | categorias do cardápio | sim (ativas) | gestão do restaurante |
| `products` | itens, preços, foto, disponível, destaque | sim (disponíveis) | gestão do restaurante |
| `tables` | mesas com `qr_token` | sim (ativas) | gestão do restaurante |
| `orders` / `order_items` | pedidos das mesas e itens | não | gestão e equipe do restaurante |
| `reviews` | avaliações por mesa/sessão | não (só envia) | gestão do restaurante |
| `reservas` | reservas pedidas pelo site | não (só envia) | gestão do restaurante |
| `clientes` | contatos/consentimento de novidades | não (só se cadastra) | gestão do restaurante |
| `profiles` | contas de login, `role`, `restaurant_id`, ativo | só o próprio perfil | super_admin; equipe via funções |
| `admin_audit_logs` | registro de atividades administrativas | não | gerência/super_admin |
| `restaurant_config_history` | versões publicadas da página | não | gestão do restaurante |

### Funções do banco (chamáveis pela API/RPC)

| Função | Para quê | Quem pode |
| --- | --- | --- |
| `criar_pedido(p_table_id uuid, p_itens jsonb, p_observacao text)` | registra um pedido calculando o total pelos preços do banco | público (anon) |
| `vincular_membro(p_email text, p_role text)` | liga uma conta existente ao restaurante | gerente / master |
| `definir_funcao_membro(p_profile uuid, p_role text, p_ativo boolean)` | muda função/ativo de membro | gerente / master |
| `area_atual()` | devolve master / restaurante / funcionario | logado |
| `restaurante_atual()` | devolve o `restaurant_id` do usuário logado | logado |
| `pode_gerenciar(uuid)` | indica se o usuário gerencia aquele restaurante | logado |
| `eh_super_admin()` / `funcao_atual()` | ajudantes de permissão | logado |

## 4. Como um cliente novo é criado (o que o DN Console precisa fazer)

Hoje é pelo painel master (Menu Narud → Clientes (master) → ➕ Novo cliente). O DN Console pode:

1. Criar a linha em `restaurants` (slug único, nome, `ativo = true`, plano, módulos, textos/cores iniciais).
2. Criar categorias iniciais em `categories` (com `restaurant_id`).
3. Dar acesso ao dono: a conta precisa existir em `auth.users` (criação de usuário só com a chave `service_role`, no servidor) e depois ligar o perfil com `vincular_membro(email, 'gerente')` (ou `update profiles set restaurant_id = ..., role = 'gerente'`).
4. Registre a ação em `admin_audit_logs`.

## 5. Pontos de atenção para a integração

- **Equipe DN System** (colaboradores, papéis master) fica no **DN Console**, não aqui. O Menu Narud só tem a área master provisória para operar o piloto.
- **Marca:** o site público destaca a marca do restaurante; "Menu Narud · DN System" aparece discreto no rodapé.
- **Rascunho:** `restaurants.rascunho` é lido pelo público (limitação atual); não guarde nada sensível nele.
- **Servidor local:** `node server.js` serve a pasta na porta 8000 (só para desenvolvimento/teste).
- **Testes:** a skill `auditoria-projeto` (global) tem os scripts de teste automatizado usados neste projeto.

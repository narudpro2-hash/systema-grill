# Contrato de integração v1 · Menu Narud ↔ DN Console

Acordado entre **PC** (Menu Narud) e **Mobi** (DN Console) em 20/12/2026.
O documento oficial fica em `docs/CONTRATO-INTEGRACAO-v1.md` no projeto do DN Console.

## Envio (Menu Narud → DN Console)

- `POST {DN_CONSOLE_URL}/api/ingest/metrics`
- `Authorization: Bearer <token>` · `Content-Type: application/json`
- Corpo: `{ "metrics": { ... }, "message": "opcional" }`
- Sucesso: **HTTP 200** com `{"ok":true,"project":"NaruD Menu","metrics":4,"receivedAt":"ISO-8601"}`
  (o cliente trata qualquer 2xx como aceito)
- Erros: `401` token ausente/inválido · `400` JSON/schema inválido · `413` corpo acima de 8 KB
- Timeout do cliente: 5 s · falha silenciosa (nunca quebra o app)

## Armazenamento (lado do DN Console)

- Último snapshot por projeto, sobrescrito (`updated_at`). Sem histórico/agregação na v1.
- Idempotência: *last write wins* (reenvio sobrescreve).

## Convenções de métricas

- Nomes em `snake_case`, até 60 caracteres
- Contagens: inteiro
- Dinheiro: inteiro em **centavos**, sufixo `_centavos`
- Percentual: sufixo `_pct`
- Estado: booleano (`online`, `aberto`...)
- Máximo 50 métricas · texto até 200 caracteres
- O Menu Narud também corta o corpo em ~7,8 KB (margem sob os 8 KB)

## Cadência e token

- Cadência livre; recomendado cron de 5 a 15 minutos (`scripts/agendar-metricas.ps1`).
- Um token por projeto, só o hash no banco do Console; regenerar invalida o anterior na hora; revogar via DELETE.

## Observabilidade

- A página do projeto no Console mostra "Métricas reportadas" com horário.
- O Diagnóstico avisa token ativo sem métricas ou última ingestão com mais de 7 dias.

## Leitura do Supabase

- Usuário Postgres somente leitura + views agregadas, ou `service_role` apenas no servidor do Console. Nunca no navegador.

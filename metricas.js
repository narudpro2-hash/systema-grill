// =====================================================
// Métricas do Narud Menu (para o DN Console)
// -----------------------------------------------------
// montarMetricas() é pura: recebe os dados crus e devolve
// o objeto final, sem tocar em rede ou banco.
// coletarMetricas() busca os números no Supabase usando
// SÓ a chave pública (as regras de segurança do banco
// decidem o que pode ser lido).
// =====================================================

const LIMITE_METRICAS = 50;
const TAMANHO_MAXIMO_TEXTO = 200;
const TAMANHO_MAXIMO_CHAVE = 60;
const LIMITE_BYTES_METRICAS = 7800; // margem de segurança sob os 8 KB do DN Console

const PADRAO_CHAVE = /^[a-z0-9_]{1,60}$/;

function bytesDoJson(valor) {
  const texto = JSON.stringify(valor);
  if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(texto).length;
  return Buffer.byteLength(texto, "utf8");
}

function carregarConfig() {
  if (typeof global.window === "undefined") global.window = {};
  require("./supabase-config.js");
  return global.window.SYSTEMA_GRILL_CONFIG || {};
}

function valorPermitido(valor) {
  if (typeof valor === "number") return Number.isFinite(valor);
  if (typeof valor === "boolean") return true;
  if (typeof valor === "string") return true;
  return false;
}

// Função pura: normaliza, corta textos, valida o nome e limita
// a 50 métricas E a ~7,8 KB (o DN Console recusa acima de 8 KB).
function montarMetricas(dados) {
  const brutas = Object.assign({ online: true }, dados || {});
  const metricas = {};
  let quantidade = 0;

  for (const chave of Object.keys(brutas)) {
    if (quantidade >= LIMITE_METRICAS) break;
    if (!PADRAO_CHAVE.test(chave)) continue;
    const valor = brutas[chave];
    if (!valorPermitido(valor)) continue;

    const proxima = typeof valor === "string" ? valor.slice(0, TAMANHO_MAXIMO_TEXTO) : valor;
    metricas[chave] = proxima;

    if (bytesDoJson(metricas) > LIMITE_BYTES_METRICAS) {
      delete metricas[chave];
      break;
    }
    quantidade++;
  }

  return metricas;
}

async function contarTabela(baseUrl, chave, caminho) {
  const separador = caminho.indexOf("?") >= 0 ? "&" : "?";
  const resposta = await fetch(baseUrl + "/rest/v1/" + caminho + separador + "select=id&limit=1", {
    headers: {
      apikey: chave,
      Authorization: "Bearer " + chave,
      Prefer: "count=exact"
    }
  });
  if (!resposta.ok) return null;
  const faixa = resposta.headers.get("content-range") || "";
  const total = Number(faixa.split("/")[1]);
  return Number.isFinite(total) ? total : null;
}

async function coletarMetricas() {
  const config = carregarConfig();
  const dados = { online: true };

  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    return montarMetricas(Object.assign(dados, { online: false, erro: "supabase nao configurado" }));
  }

  const baseUrl = config.supabaseUrl;
  const chave = config.supabaseAnonKey;

  // Números que o público pode ler (mesmas regras do site)
  const consultas = {
    restaurantes: "restaurants?ativo=eq.true",
    itens_cardapio: "products?disponivel=eq.true",
    categorias: "categories?ativo=eq.true",
    mesas: "tables?ativo=eq.true"
  };

  for (const nome of Object.keys(consultas)) {
    try {
      const total = await contarTabela(baseUrl, chave, consultas[nome]);
      if (total !== null) dados[nome] = total;
    } catch (e) {
      // sem conexão ou tabela ausente: a métrica só não entra
    }
  }

  // Números operacionais (pedidos, reservas...) vêm de uma função do banco,
  // instalada pelo SQL supabase/etapa-m-metricas.sql. Sem ela, seguimos sem.
  try {
    const resposta = await fetch(baseUrl + "/rest/v1/rpc/metricas_operacionais", {
      method: "POST",
      headers: { apikey: chave, Authorization: "Bearer " + chave, "Content-Type": "application/json" },
      body: "{}"
    });
    if (resposta.ok) {
      const operacionais = await resposta.json();
      if (operacionais && typeof operacionais === "object") Object.assign(dados, operacionais);
    }
  } catch (e) {
    // sem a função instalada: ignora
  }

  return montarMetricas(dados);
}

module.exports = { montarMetricas, coletarMetricas, LIMITE_METRICAS, TAMANHO_MAXIMO_TEXTO, TAMANHO_MAXIMO_CHAVE, LIMITE_BYTES_METRICAS };

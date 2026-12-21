/* =========================================================
   Systema Grill — interações da página pública
   ========================================================= */

// ---------- 0) Carrossel automático da capa ----------
let intervaloCarrossel = null;

function iniciarCarrossel() {
  if (intervaloCarrossel) clearInterval(intervaloCarrossel);
  const slides = document.querySelectorAll(".hero-carrossel img");
  if (slides.length < 2) return;
  let slideAtual = 0;
  intervaloCarrossel = setInterval(() => {
    slides[slideAtual].classList.remove("ativa");
    slideAtual = (slideAtual + 1) % slides.length;
    slides[slideAtual].classList.add("ativa");
  }, 5500);
}

iniciarCarrossel();

// ---------- 1) Menu no celular ----------const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  const fecharMenu = () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  };

  menuToggle.addEventListener("click", () => {
    const aberto = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(aberto));
    menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", fecharMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") fecharMenu();
  });
}

// ---------- 2) Cardápio ----------
const menuContainer = document.getElementById("menuContainer");
const filtersContainer = document.getElementById("filters");
let filtroCardapioAtual = "todos";

function formatarPreco(valor) {
  const numero = Number(valor === null || valor === undefined || valor === "" ? 0 : valor);
  if (isNaN(numero)) return String(valor);
  return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function criarCategoria(dados) {
  const secao = document.createElement("div");
  secao.className = "menu-category";
  secao.dataset.grupo = dados.grupo;

  const titulo = document.createElement("h3");
  titulo.textContent = dados.categoria;
  secao.appendChild(titulo);

  const grade = document.createElement("div");
  grade.className = "menu-grid";

  dados.itens.forEach((item) => {
    const artigo = document.createElement("article");
    artigo.className = "menu-item";

    if (item.img) {
      const foto = document.createElement("img");
      foto.src = item.img;
      foto.alt = "";
      foto.className = "menu-item-foto";
      foto.loading = "lazy";
      artigo.appendChild(foto);
    }

    const cabecalho = document.createElement("div");
    cabecalho.className = "menu-item-head";

    const nome = document.createElement("h4");
    nome.textContent = item.nome;
    cabecalho.appendChild(nome);

    const preco = formatarPreco(item.preco);
    if (preco) {
      const selo = document.createElement("span");
      selo.className = "price";
      selo.textContent = preco;
      cabecalho.appendChild(selo);
    }

    artigo.appendChild(cabecalho);

    if (item.desc) {
      const descricao = document.createElement("p");
      descricao.textContent = item.desc;
      artigo.appendChild(descricao);
    }

    if (item.id && mesaDaAvaliacaoId) {
      const adicionar = document.createElement("button");
      adicionar.type = "button";
      adicionar.className = "menu-item-add";
      adicionar.textContent = "+ Adicionar";
      adicionar.setAttribute("aria-label", "Adicionar " + item.nome + " ao pedido");
      adicionar.addEventListener("click", () => adicionarAoCarrinho(item));
      artigo.appendChild(adicionar);
    }

    grade.appendChild(artigo);
  });

  secao.appendChild(grade);
  return secao;
}

function renderizarCardapio(filtro) {
  if (!menuContainer || !window.CARDAPIO) return;
  filtroCardapioAtual = filtro;
  menuContainer.textContent = "";

  let itensMostrados = 0;
  if (filtro === "destaques") {
    const destaques = [];
    window.CARDAPIO.forEach((categoria) => {
      (categoria.itens || []).forEach((item) => {
        if (item.destaque) destaques.push(item);
      });
    });
    if (destaques.length) {
      menuContainer.appendChild(criarCategoria({ grupo: "destaques", categoria: "Destaques da casa", itens: destaques }));
      itensMostrados = destaques.length;
    }
  } else {
    window.CARDAPIO.forEach((categoria) => {
      if (filtro !== "todos" && categoria.categoria !== filtro) return;
      menuContainer.appendChild(criarCategoria(categoria));
      itensMostrados += (categoria.itens || []).length;
    });
  }

  const nota = document.createElement("p");
  nota.className = "menu-note";
  nota.textContent = itensMostrados
    ? "Valores em atualização pelo restaurante. Para outros itens, consulte o garçom."
    : "Cardápio em breve. Enquanto isso, fale com o restaurante pelo WhatsApp ou consulte o garçom.";
  menuContainer.appendChild(nota);
}

// Guias geradas a partir das categorias originais do cardápio
function criarGuias() {
  if (!filtersContainer || !window.CARDAPIO) return;

  const nomes = ["todos"];
  const temDestaques = window.CARDAPIO.some((categoria) => (categoria.itens || []).some((item) => item.destaque));
  if (temDestaques) nomes.push("destaques");
  window.CARDAPIO.forEach((categoria) => {
    if (nomes.indexOf(categoria.categoria) < 0) nomes.push(categoria.categoria);
  });

  filtersContainer.textContent = "";

  nomes.forEach((nome, indice) => {
    const botao = document.createElement("button");
    botao.className = "filter-btn" + (indice === 0 ? " active" : "");
    botao.type = "button";
    botao.setAttribute("role", "tab");
    botao.setAttribute("aria-selected", indice === 0 ? "true" : "false");
    botao.dataset.filter = nome;
    botao.textContent = nome === "todos" ? "Todos" : nome === "destaques" ? "⭐ Destaques" : nome;

    botao.addEventListener("click", () => {
      filtersContainer.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      botao.classList.add("active");
      botao.setAttribute("aria-selected", "true");
      renderizarCardapio(nome);
    });

    filtersContainer.appendChild(botao);
  });
}

criarGuias();
renderizarCardapio("todos");

// ---------- 5) Página pública lida do banco (por cliente) ----------
const clientePublico = (function () {
  const config = window.SYSTEMA_GRILL_CONFIG || {};
  if (!config.supabaseUrl || !config.supabaseAnonKey || !window.supabase) return null;
  return window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
})();
let emPrevia = false;

function esconderElemento(el) { if (el) el.style.display = "none"; }
function mostrarElemento(el) { if (el) { el.style.display = ""; el.classList.remove("hidden"); } }

function aplicarTexto(id, valor) {
  const elemento = document.getElementById(id);
  if (elemento && valor !== undefined && valor !== null && String(valor).trim() !== "") {
    elemento.textContent = valor;
  }
}

function aplicarTextoOuEsconder(id, valor) {
  const elemento = document.getElementById(id);
  if (!elemento) return;
  if (valor === undefined || valor === null || String(valor).trim() === "") {
    esconderElemento(elemento);
    return;
  }
  mostrarElemento(elemento);
  elemento.textContent = valor;
}

function aplicarNomeMarca(elemento, nome) {
  if (!elemento || !nome) return;
  elemento.textContent = "";
  const partes = nome.trim().split(/\s+/);
  elemento.appendChild(document.createTextNode(partes[0]));
  if (partes.length > 1) {
    elemento.appendChild(document.createTextNode(" "));
    const destaque = document.createElement("span");
    destaque.textContent = partes.slice(1).join(" ");
    elemento.appendChild(destaque);
  }
}

function definirMeta(seletor, valor) {
  if (!valor) return;
  const elemento = document.querySelector(seletor);
  if (elemento) elemento.setAttribute("content", valor);
}

function caminhoAbsoluto(caminho) {
  try {
    return new URL(caminho, window.location.href).href;
  } catch (e) {
    return caminho;
  }
}

function aplicarCores(cores) {
  const mapa = {
    fundo: "--bg", superficie: "--surface", texto: "--ink", textoFraco: "--muted",
    dourado: "--gold", douradoEscuro: "--gold-deep", ambar: "--amber",
    vermelho: "--red", escuro: "--dark", whatsapp: "--green"
  };
  Object.keys(mapa).forEach((chave) => {
    if (cores && cores[chave]) document.documentElement.style.setProperty(mapa[chave], cores[chave]);
  });
}

// Lista fixa de fontes que o painel pode oferecer
const FONTES_DISPONIVEIS = {
  "Oswald": "Oswald:wght@400;500;600;700",
  "Inter": "Inter:wght@400;500;600;700",
  "Montserrat": "Montserrat:wght@400;500;600;700",
  "Poppins": "Poppins:wght@400;500;600;700",
  "Roboto": "Roboto:wght@400;500;700",
  "Playfair Display": "Playfair+Display:wght@400;600;700",
  "Lora": "Lora:wght@400;500;600;700",
  "Bebas Neue": "Bebas+Neue"
};

function carregarFonte(nome) {
  if (!nome || !FONTES_DISPONIVEIS[nome]) return;
  const id = "fonte-" + nome.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=" + FONTES_DISPONIVEIS[nome] + "&display=swap";
  document.head.appendChild(link);
}

function aplicarFontes(fontes) {
  if (!fontes) return;
  if (fontes.titulo) {
    carregarFonte(fontes.titulo);
    document.documentElement.style.setProperty("--font-title", '"' + fontes.titulo + '", "Arial Narrow", "Segoe UI", sans-serif');
  }
  if (fontes.corpo) {
    carregarFonte(fontes.corpo);
    document.documentElement.style.setProperty("--font-body", '"' + fontes.corpo + '", "Segoe UI", system-ui, sans-serif');
  }
}

async function resolverRestaurante() {
  if (!clientePublico) return null;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("r");
  let consulta = clientePublico
    .from("restaurants")
    .select("*")
    .eq("ativo", true);

  if (slug) consulta = consulta.eq("slug", slug.toLowerCase());

  const resultado = await consulta.order("created_at", { ascending: true }).limit(1);
  if (resultado.error) return null;
  let restaurante = resultado.data && resultado.data.length ? resultado.data[0] : null;

  // Modo pré-visualização: mostra o rascunho guardado neste navegador pelo painel
  if (restaurante && params.get("previa") === "1") {
    try {
      const bruto = localStorage.getItem("narud_previa_" + restaurante.slug);
      const previa = bruto ? JSON.parse(bruto) : null;
      if (previa && typeof previa === "object") {
        restaurante = Object.assign({}, restaurante, previa);
        emPrevia = true;
      }
    } catch (e) {
      // sem prévia guardada: segue com a versão publicada
    }
  }

  return restaurante;
}

function mostrarMesaNaPagina() {
  const mesa = new URLSearchParams(window.location.search).get("mesa");
  if (!mesa || document.getElementById("mesaBadge")) return;
  const alvo = document.querySelector(".hero-actions") || document.querySelector(".hero-content");
  if (!alvo || !alvo.parentNode) return;
  const chip = document.createElement("p");
  chip.id = "mesaBadge";
  chip.className = "mesa-badge";
  chip.textContent = "🍽️ Você está na mesa " + mesa;
  alvo.parentNode.insertBefore(chip, alvo);
}

// ---------- Avaliação por mesa (QR Code) ----------
let mesaDaAvaliacaoId = null;
let mesaDaAvaliacaoNumero = null;
const notasAvaliacao = { prato: 0, atendimento: 0, garcom: 0 };

function sessaoDaAvaliacao() {
  let sessao = null;
  try { sessao = sessionStorage.getItem("narud_sessao"); } catch (e) { /* sem armazenamento */ }
  if (!sessao) {
    sessao = new Date().toISOString().slice(0, 10) + "-" + Math.random().toString(36).slice(2, 10);
    try { sessionStorage.setItem("narud_sessao", sessao); } catch (e) { /* sem armazenamento */ }
  }
  return sessao;
}

async function prepararAvaliacao(rest) {
  const secao = document.getElementById("avaliacao");
  const mesa = new URLSearchParams(window.location.search).get("mesa");
  if (!secao || !mesa || !clientePublico) return;

  const consulta = await clientePublico
    .from("tables")
    .select("id, numero")
    .eq("restaurant_id", rest.id)
    .eq("numero", Number(mesa))
    .eq("ativo", true)
    .limit(1);

  const table = consulta.data && consulta.data[0];
  if (!table) return;

  mesaDaAvaliacaoId = table.id;
  mesaDaAvaliacaoNumero = table.numero;
  const identificacao = document.getElementById("avaliacaoMesa");
  if (identificacao) identificacao.textContent = "Mesa " + table.numero + " · sua opinião ajuda o restaurante a melhorar.";
  secao.classList.remove("hidden");

  // Redesenha o cardápio para os itens ganharem o botão "+ Adicionar"
  const nomesDoFiltro = ["todos"].concat((window.CARDAPIO || []).map((categoria) => categoria.categoria));
  renderizarCardapio(nomesDoFiltro.indexOf(filtroCardapioAtual) >= 0 ? filtroCardapioAtual : "todos");

  document.querySelectorAll("#avaliacao .estrelas").forEach((grupo) => {
    const tipo = grupo.getAttribute("data-nota");
    grupo.querySelectorAll(".estrela").forEach((botao) => {
      botao.addEventListener("click", () => {
        const valor = Number(botao.getAttribute("data-valor"));
        notasAvaliacao[tipo] = valor;
        grupo.querySelectorAll(".estrela").forEach((estrela) => {
          const valorEstrela = Number(estrela.getAttribute("data-valor"));
          estrela.classList.toggle("ativa", valorEstrela <= valor);
          estrela.setAttribute("aria-checked", String(valorEstrela === valor));
        });
      });
    });
  });

  const form = document.getElementById("avaliacaoForm");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("avaliacaoStatus");
    const enviar = document.getElementById("avaliacaoEnviar");
    if (!status || !enviar) return;

    status.className = "avaliacao-status";
    if (!notasAvaliacao.prato && !notasAvaliacao.atendimento && !notasAvaliacao.garcom) {
      status.textContent = "Toque nas estrelas para dar a sua nota.";
      status.classList.add("erro");
      return;
    }

    enviar.disabled = true;
    status.textContent = "Enviando...";

    const resultado = await clientePublico.from("reviews").insert({
      restaurant_id: rest.id,
      table_id: mesaDaAvaliacaoId,
      sessao: sessaoDaAvaliacao(),
      nota_prato: notasAvaliacao.prato || null,
      nota_atendimento: notasAvaliacao.atendimento || null,
      nota_garcom: notasAvaliacao.garcom || null,
      comentario: (document.getElementById("avaliacaoComentario").value || "").trim() || null
    });

    enviar.disabled = false;

    if (resultado.error) {
      if (resultado.error.code === "23505") {
        status.textContent = "Você já enviou uma avaliação para esta mesa nesta visita. Obrigado!";
        status.classList.add("ok");
        form.querySelectorAll("button, textarea").forEach((elemento) => { elemento.disabled = true; });
      } else {
        status.textContent = "Não foi possível enviar agora. Tente de novo em instantes.";
        status.classList.add("erro");
      }
      return;
    }

    status.textContent = "Obrigado pela sua avaliação! 💛";
    status.classList.add("ok");
    form.querySelectorAll("button, textarea").forEach((elemento) => { elemento.disabled = true; });
  });
}

function mostrarAvisoPrevia() {
  if (document.getElementById("avisoPrevia")) return;
  const barra = document.createElement("div");
  barra.id = "avisoPrevia";
  barra.className = "aviso-previa";
  barra.setAttribute("role", "status");

  const texto = document.createElement("span");
  texto.textContent = "👁️ Pré-visualização · alterações ainda não publicadas";

  const sair = document.createElement("button");
  sair.type = "button";
  sair.textContent = "Sair da prévia";
  sair.addEventListener("click", () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("previa");
    window.location.href = url.toString();
  });

  barra.appendChild(texto);
  barra.appendChild(sair);
  document.body.appendChild(barra);
}

function aplicarIdentidade(rest) {
  const textos = rest.textos || {};
  const marca = rest.nome || "Menu Narud";

  // Título e SEO (aba, busca e compartilhamento) com os dados deste restaurante
  const tituloPagina = marca + " | Cardápio e contato";
  const descricaoPagina = marca + ": cardápio, horários, localização e contato." +
    (textos.boasVindas ? " " + textos.boasVindas : "");
  document.title = tituloPagina;
  definirMeta('meta[name="description"]', descricaoPagina);
  definirMeta('meta[property="og:title"]', tituloPagina);
  definirMeta('meta[property="og:site_name"]', marca);
  definirMeta('meta[property="og:description"]', descricaoPagina);
  definirMeta('meta[property="og:url"]', window.location.origin + window.location.pathname + "?r=" + encodeURIComponent(rest.slug || ""));
  definirMeta('meta[name="twitter:title"]', tituloPagina);
  definirMeta('meta[name="twitter:description"]', descricaoPagina);
  const imagemCompartilhar = caminhoAbsoluto(rest.logo_url || rest.banner_url || "imagens/favicon-narud.svg");
  definirMeta('meta[property="og:image"]', imagemCompartilhar);
  definirMeta('meta[name="twitter:image"]', imagemCompartilhar);
  if (rest.cores && rest.cores.escuro) definirMeta('meta[name="theme-color"]', rest.cores.escuro);

  aplicarNomeMarca(document.getElementById("marcaCabecalho"), marca);
  aplicarNomeMarca(document.getElementById("marcaRodape"), marca);

  const logo = rest.logo_url || "";
  ["logoCabecalho", "logoHero", "logoRodape"].forEach((id) => {
    const img = document.getElementById(id);
    if (!img) return;
    if (logo) {
      img.src = logo;
      mostrarElemento(img);
    } else {
      esconderElemento(img);
    }
  });
  if (rest.favicon_url || logo) {
    let favicon = document.querySelector('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.href = rest.favicon_url || logo;
  }

  // Textos principais
  aplicarTextoOuEsconder("heroEyebrow", textos.eyebrow);
  aplicarTexto("heroTitulo", textos.slogan);
  aplicarTexto("heroSub", textos.boasVindas);
  aplicarTexto("sobreTitulo", textos.sobreTitulo);
  aplicarTexto("sobreTexto1", textos.sobreTexto1);
  aplicarTexto("sobreTexto2", textos.sobreTexto2);

  const blocoCitacao = document.getElementById("sobreCitacao");
  if (blocoCitacao && textos.citacao) {
    blocoCitacao.textContent = "“" + textos.citacao + "”";
    if (textos.citacaoAutor) {
      const autor = document.createElement("cite");
      autor.textContent = textos.citacaoAutor;
      blocoCitacao.appendChild(autor);
    }
  }

  // Selos da capa
  const selos = document.getElementById("heroSelos");
  if (selos) {
    const lista = Array.isArray(textos.selos) ? textos.selos : [];
    selos.textContent = "";
    lista.forEach((texto) => {
      const item = document.createElement("li");
      item.textContent = texto;
      selos.appendChild(item);
    });
    if (lista.length) mostrarElemento(selos); else esconderElemento(selos);
  }

  // Cartões da história
  const destaques = document.getElementById("sobreDestaques");
  if (destaques) {
    const lista = Array.isArray(textos.sobreDestaques) ? textos.sobreDestaques : [];
    destaques.textContent = "";
    lista.forEach((d) => {
      const item = document.createElement("li");
      item.className = "highlight-card";

      const icone = document.createElement("span");
      icone.className = "highlight-icon";
      icone.setAttribute("aria-hidden", "true");
      icone.textContent = d.icone || "★";

      const caixa = document.createElement("div");
      const titulo = document.createElement("h3");
      titulo.textContent = d.titulo || "";
      const texto = document.createElement("p");
      texto.textContent = d.texto || "";
      caixa.appendChild(titulo);
      caixa.appendChild(texto);

      item.appendChild(icone);
      item.appendChild(caixa);
      destaques.appendChild(item);
    });
    if (lista.length) mostrarElemento(destaques); else esconderElemento(destaques);
  }

  // Imagens da capa e do cardápio
  const carrossel = document.getElementById("heroCarrossel");
  if (carrossel) {
    const imagens = Array.isArray(textos.imagensCapa)
      ? textos.imagensCapa
      : (rest.banner_url ? [rest.banner_url] : []);
    carrossel.textContent = "";
    imagens.forEach((caminho, indice) => {
      const img = document.createElement("img");
      img.src = caminho;
      img.alt = "";
      if (indice === 0) img.className = "ativa";
      carrossel.appendChild(img);
    });
    if (imagens.length) mostrarElemento(carrossel); else esconderElemento(carrossel);
    iniciarCarrossel();
  }

  const imagemCardapio = document.getElementById("cardapioImagem");
  if (imagemCardapio) {
    if (textos.imagemCardapio) {
      imagemCardapio.src = textos.imagemCardapio;
      mostrarElemento(imagemCardapio);
    } else {
      esconderElemento(imagemCardapio);
    }
  }

  aplicarTexto("cardapioTitulo", textos.cardapioTitulo);
  aplicarTexto("cardapioSubtitulo", textos.cardapioSubtitulo);

  // Contato
  aplicarTexto("enderecoPublico", rest.endereco);

  const numeroWhats = (rest.whatsapp || "").replace(/\D/g, "");
  const linkWhats = numeroWhats
    ? "https://wa.me/" + numeroWhats + "?text=" + encodeURIComponent("Olá, gostaria de fazer uma reserva ou pedido no " + marca + ".")
    : null;
  ["navWhatsapp", "heroWhatsapp", "contatoWhatsapp", "whatsappFlutuante"].forEach((id) => {
    const link = document.getElementById(id);
    if (link && linkWhats) link.href = linkWhats;
  });
  aplicarTexto("navWhatsapp", textos.botaoWhatsapp);
  aplicarTexto("heroWhatsapp", textos.botaoWhatsapp);
  aplicarTexto("contatoWhatsapp", textos.botaoWhatsapp);

  const mapa = document.getElementById("mapaBtn");
  if (mapa && rest.mapa_url) mapa.href = rest.mapa_url;

  const arroba = (rest.instagram || "").replace(/^@/, "").trim();
  const instagramBtn = document.getElementById("instagramBtn");
  if (instagramBtn) {
    if (arroba) {
      instagramBtn.href = "https://www.instagram.com/" + arroba;
      mostrarElemento(instagramBtn);
    } else {
      esconderElemento(instagramBtn);
    }
  }
  aplicarTextoOuEsconder("instagramNota", arroba ? "Instagram: @" + arroba : "");

  const telefones = textos.telefones || rest.telefone;
  aplicarTextoOuEsconder("telefonesNota", telefones ? "WhatsApp / Telefones: " + telefones : "");

  // Horários
  const listaHorarios = document.getElementById("horariosLista");
  if (listaHorarios) {
    const horarios = Array.isArray(textos.horarios) ? textos.horarios : [];
    if (horarios.length) {
      listaHorarios.textContent = "";
      horarios.forEach((h) => {
        const linha = document.createElement("div");
        linha.className = "schedule-row" + (h.fechado ? " closed" : "");
        const dia = document.createElement("dt");
        dia.textContent = h.dia || "";
        const hora = document.createElement("dd");
        hora.textContent = h.hora || "";
        linha.appendChild(dia);
        linha.appendChild(hora);
        listaHorarios.appendChild(linha);
      });
    } else if (rest.horarios) {
      listaHorarios.textContent = "";
      const linha = document.createElement("div");
      linha.className = "schedule-row";
      const dia = document.createElement("dt");
      dia.textContent = "Funcionamento";
      const hora = document.createElement("dd");
      hora.textContent = rest.horarios;
      linha.appendChild(dia);
      linha.appendChild(hora);
      listaHorarios.appendChild(linha);
    }
  }
  aplicarTextoOuEsconder("avisoHorarios", textos.avisoHorarios);

  // Rodapé
  const rodapeCopyright = document.getElementById("rodapeCopyright");
  if (rodapeCopyright) {
    rodapeCopyright.textContent = "© " + new Date().getFullYear() + " " + marca + ". Todos os direitos reservados.";
  }
  aplicarTextoOuEsconder("rodapeNota", textos.rodape);

  // Aparência
  aplicarCores(rest.cores);
  aplicarFontes(rest.fontes);
  if (document.body) document.body.classList.toggle("tema-escuro", rest.tema === "escuro");
  if (menuContainer) {
    menuContainer.classList.remove("menu-layout-grade", "menu-layout-cartoes");
    if (rest.layout_cardapio === "grade") menuContainer.classList.add("menu-layout-grade");
    if (rest.layout_cardapio === "cartoes") menuContainer.classList.add("menu-layout-cartoes");
  }

  // Módulos desligados
  const modulos = rest.modulos || {};
  if (modulos.cardapio === false) esconderElemento(document.getElementById("cardapio"));
}

// ---------- Pedido pela mesa (carrinho) ----------
let carrinho = {};
let produtosPedido = {};

function precoNumero(valor) {
  const n = Number(String(valor === null || valor === undefined ? "" : valor).replace(/[^\d,.-]/g, "").replace(",", "."));
  return isNaN(n) ? 0 : n;
}

function itensDoCarrinho() {
  return Object.values(carrinho);
}

function totalDoCarrinho() {
  return itensDoCarrinho().reduce((soma, item) => soma + item.preco * item.quantidade, 0);
}

function adicionarAoCarrinho(item) {
  if (!item || !item.id || !mesaDaAvaliacaoId) return;
  if (carrinho[item.id]) {
    carrinho[item.id].quantidade++;
  } else {
    carrinho[item.id] = { id: item.id, nome: item.nome, preco: precoNumero(item.preco), quantidade: 1 };
  }
  atualizarCarrinho();
}

function mudarQuantidade(id, delta) {
  const item = carrinho[id];
  if (!item) return;
  item.quantidade += delta;
  if (item.quantidade <= 0) delete carrinho[id];
  atualizarCarrinho();
}

function desenharItensDoPedido() {
  const caixa = document.getElementById("pedidoItens");
  if (!caixa) return;
  caixa.textContent = "";

  itensDoCarrinho().forEach((item) => {
    const linha = document.createElement("div");
    linha.className = "pedido-item";

    const nome = document.createElement("div");
    nome.className = "pedido-item-nome";
    nome.textContent = item.nome;
    const detalhe = document.createElement("small");
    detalhe.textContent = formatarPreco(item.preco) + " cada";
    nome.appendChild(detalhe);

    const qtd = document.createElement("div");
    qtd.className = "pedido-qtd";
    const menos = document.createElement("button");
    menos.type = "button";
    menos.textContent = "−";
    menos.setAttribute("aria-label", "Tirar um " + item.nome);
    menos.addEventListener("click", () => mudarQuantidade(item.id, -1));
    const valor = document.createElement("span");
    valor.textContent = String(item.quantidade);
    const mais = document.createElement("button");
    mais.type = "button";
    mais.textContent = "+";
    mais.setAttribute("aria-label", "Adicionar um " + item.nome);
    mais.addEventListener("click", () => mudarQuantidade(item.id, 1));
    qtd.appendChild(menos);
    qtd.appendChild(valor);
    qtd.appendChild(mais);

    linha.appendChild(nome);
    linha.appendChild(qtd);
    caixa.appendChild(linha);
  });

  if (!itensDoCarrinho().length) {
    const vazio = document.createElement("p");
    vazio.textContent = "O carrinho está vazio. Toque em “+ Adicionar” nos itens do cardápio.";
    caixa.appendChild(vazio);
  }
}

function atualizarCarrinho() {
  const pilula = document.getElementById("carrinhoPilula");
  const resumo = document.getElementById("carrinhoResumo");
  const totalElemento = document.getElementById("pedidoTotal");
  const itens = itensDoCarrinho();
  const quantidade = itens.reduce((soma, item) => soma + item.quantidade, 0);

  if (resumo) {
    resumo.textContent = quantidade
      ? quantidade + (quantidade === 1 ? " item · " : " itens · ") + formatarPreco(totalDoCarrinho())
      : "0 itens";
  }
  if (pilula) pilula.classList.toggle("hidden", !quantidade || !mesaDaAvaliacaoId);
  if (totalElemento) totalElemento.textContent = formatarPreco(totalDoCarrinho());
  desenharItensDoPedido();
}

function abrirPedido() {
  const fundo = document.getElementById("pedidoFundo");
  if (!fundo) return;
  const mesa = document.getElementById("pedidoMesa");
  if (mesa) mesa.textContent = "Mesa " + (mesaDaAvaliacaoNumero || "");
  const status = document.getElementById("pedidoStatus");
  if (status) {
    status.textContent = "";
    status.className = "avaliacao-status";
  }
  const enviar = document.getElementById("pedidoEnviar");
  if (enviar) enviar.disabled = false;
  atualizarCarrinho();
  fundo.classList.remove("hidden");
}

function fecharPedido() {
  const fundo = document.getElementById("pedidoFundo");
  if (fundo) fundo.classList.add("hidden");
}

async function enviarPedido() {
  const itens = itensDoCarrinho();
  const status = document.getElementById("pedidoStatus");
  const botao = document.getElementById("pedidoEnviar");
  const observacao = document.getElementById("pedidoObservacao");
  if (!itens.length || !mesaDaAvaliacaoId || !clientePublico || !status || !botao) return;

  botao.disabled = true;
  status.className = "avaliacao-status";
  status.textContent = "Enviando pedido...";

  const resposta = await clientePublico.rpc("criar_pedido", {
    p_table_id: mesaDaAvaliacaoId,
    p_itens: itens.map((item) => ({ product_id: item.id, quantidade: item.quantidade })),
    p_observacao: observacao ? (observacao.value || "").trim() || null : null
  });

  if (resposta.error) {
    botao.disabled = false;
    status.textContent = resposta.error.message || "Não foi possível enviar o pedido.";
    status.classList.add("erro");
    return;
  }

  carrinho = {};
  atualizarCarrinho();
  if (observacao) observacao.value = "";
  status.textContent = "Pedido enviado para a cozinha! Anote o número: " + String(resposta.data || "").slice(0, 8).toUpperCase();
  status.classList.add("ok");
}

const carrinhoPilulaEl = document.getElementById("carrinhoPilula");
if (carrinhoPilulaEl) carrinhoPilulaEl.addEventListener("click", abrirPedido);
const pedidoFecharEl = document.getElementById("pedidoFechar");
if (pedidoFecharEl) pedidoFecharEl.addEventListener("click", fecharPedido);
const pedidoFundoEl = document.getElementById("pedidoFundo");
if (pedidoFundoEl) {
  pedidoFundoEl.addEventListener("click", (event) => {
    if (event.target === pedidoFundoEl) fecharPedido();
  });
}
const pedidoEnviarEl = document.getElementById("pedidoEnviar");
if (pedidoEnviarEl) pedidoEnviarEl.addEventListener("click", enviarPedido);

// ---------- Reserva de mesa ----------
function prepararReserva(rest) {
  const form = document.getElementById("reservaForm");
  const campoData = document.getElementById("reservaData");
  if (!form || !campoData) return;

  const hoje = new Date();
  const isoHoje = hoje.getFullYear() + "-" + String(hoje.getMonth() + 1).padStart(2, "0") + "-" + String(hoje.getDate()).padStart(2, "0");
  campoData.min = isoHoje;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("reservaStatus");
    const enviar = document.getElementById("reservaEnviar");
    if (!status || !enviar) return;

    status.className = "avaliacao-status";
    const nome = document.getElementById("reservaNome").value.trim();
    const data = campoData.value;
    const hora = document.getElementById("reservaHora").value;
    const pessoas = parseInt(document.getElementById("reservaPessoas").value, 10) || 2;

    if (nome.length < 2) {
      status.textContent = "Digite seu nome.";
      status.classList.add("erro");
      return;
    }
    if (!data || !hora) {
      status.textContent = "Escolha a data e o horário.";
      status.classList.add("erro");
      return;
    }
    if (pessoas < 1 || pessoas > 30) {
      status.textContent = "Informe de 1 a 30 pessoas.";
      status.classList.add("erro");
      return;
    }

    enviar.disabled = true;
    status.textContent = "Enviando reserva...";

    const resposta = await clientePublico.from("reservas").insert({
      restaurant_id: rest.id,
      nome: nome,
      whatsapp: document.getElementById("reservaWhatsapp").value.replace(/[^\d+]/g, "") || null,
      data: data,
      hora: hora,
      pessoas: pessoas,
      observacao: document.getElementById("reservaObs").value.trim() || null,
      status: "pendente"
    });

    enviar.disabled = false;

    if (resposta.error) {
      status.textContent = "Não foi possível enviar agora. Tente de novo em instantes.";
      status.classList.add("erro");
      return;
    }

    status.textContent = "Reserva enviada! O restaurante vai confirmar com você. 💛";
    status.classList.add("ok");
    form.querySelectorAll("input, button").forEach((elemento) => { elemento.disabled = true; });
  });
}

// ---------- Cadastro de novidades ----------
function prepararNovidades(rest) {
  const form = document.getElementById("novidadesForm");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("novidadesStatus");
    const enviar = document.getElementById("novidadesEnviar");
    if (!status || !enviar) return;

    status.className = "avaliacao-status";
    const nome = document.getElementById("novidadesNome").value.trim();
    const whatsapp = document.getElementById("novidadesWhatsapp").value.replace(/[^\d+]/g, "");
    const aceita = document.getElementById("novidadesAceita").checked;

    if (nome.length < 2) {
      status.textContent = "Digite seu nome.";
      status.classList.add("erro");
      return;
    }
    if (whatsapp.replace(/\D/g, "").length < 10) {
      status.textContent = "Digite seu WhatsApp com DDD.";
      status.classList.add("erro");
      return;
    }
    if (!aceita) {
      status.textContent = "Marque a caixa para receber as novidades.";
      status.classList.add("erro");
      return;
    }

    enviar.disabled = true;
    status.textContent = "Cadastrando...";

    const resposta = await clientePublico.from("clientes").insert({
      restaurant_id: rest.id,
      nome: nome,
      whatsapp: whatsapp,
      aceita_promocoes: true
    });

    enviar.disabled = false;

    if (resposta.error) {
      if (resposta.error.code === "23505") {
        status.textContent = "Esse WhatsApp já está cadastrado aqui. Obrigado!";
        status.classList.add("ok");
        return;
      }
      status.textContent = "Não foi possível cadastrar agora. Tente de novo em instantes.";
      status.classList.add("erro");
      return;
    }

    status.textContent = "Cadastro feito! Você vai receber as novidades. 💛";
    status.classList.add("ok");
    form.querySelectorAll("input, button").forEach((elemento) => { elemento.disabled = true; });
  });
}

async function carregarPaginaDoBanco() {
  if (!clientePublico) return;

  try {
    const restaurante = await resolverRestaurante();
    if (!restaurante) {
      if (menuContainer) {
        menuContainer.textContent = "";
        const aviso = document.createElement("p");
        aviso.className = "menu-note";
        aviso.textContent = "Restaurante não encontrado. Confira o endereço da página.";
        menuContainer.appendChild(aviso);
      }
      if (filtersContainer) filtersContainer.textContent = "";
      return;
    }

    aplicarIdentidade(restaurante);
    if (emPrevia) mostrarAvisoPrevia();
    mostrarMesaNaPagina();
    prepararAvaliacao(restaurante);
    prepararReserva(restaurante);
    prepararNovidades(restaurante);

    const categorias = await clientePublico
      .from("categories")
      .select("id, nome, ordem")
      .eq("restaurant_id", restaurante.id)
      .eq("ativo", true)
      .order("ordem", { ascending: true });

    const produtos = await clientePublico
      .from("products")
      .select("id, nome, descricao, preco, categoria_id, ordem, imagem_url, destaque")
      .eq("restaurant_id", restaurante.id)
      .eq("disponivel", true)
      .order("ordem", { ascending: true });

    if (categorias.error || produtos.error) return;

    const doBanco = (categorias.data || [])
      .map((cat) => ({
        grupo: "banco",
        grupoNome: cat.nome,
        categoria: cat.nome,
        itens: (produtos.data || [])
          .filter((p) => p.categoria_id === cat.id)
          .map((p) => ({ id: p.id, nome: p.nome, desc: p.descricao || "", preco: p.preco, img: p.imagem_url || "", destaque: !!p.destaque }))
      }))
      .filter((cat) => cat.itens.length);

    window.CARDAPIO = doBanco;
    criarGuias();
    renderizarCardapio("todos");
  } catch (erro) {
    // mantém o cardápio do arquivo local
  }
}

carregarPaginaDoBanco();

// ---------- 3) Ano atual no rodapé ----------
const spanAno = document.getElementById("ano");
if (spanAno) spanAno.textContent = String(new Date().getFullYear());

// ---------- 4) Sombra no cabeçalho ao rolar ----------
const header = document.querySelector(".site-header");
if (header) {
  window.addEventListener(
    "scroll",
    () => header.classList.toggle("scrolled", window.scrollY > 10),
    { passive: true }
  );
}

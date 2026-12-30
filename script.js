// Endereço aberto pelo botão "Pedir agora".
// Para cair direto na sua conversa, troque por https://wa.me/55DDDNUMERO
const LINK_PEDIDO = "https://www.whatsapp.com";

const TIPOS = ["Casacos", "Blazers", "Vestidos", "Calças"];

// VALORES DE EXEMPLO: troque pelas condições reais da loja.
const COMPRA = "Entrega em até 7 dias úteis. Primeira troca grátis em até 30 dias. Pix ou cartão em até 3x sem juros.";

// VALORES DE EXEMPLO: medidas do corpo em centímetros. Troque pela sua tabela.
const MEDIDAS = {
  letras: {
    colunas: ["Busto", "Cintura", "Quadril"],
    linhas: {
      "PP": ["80 a 84", "62 a 66", "88 a 92"],
      "P": ["85 a 89", "67 a 71", "93 a 97"],
      "M": ["90 a 94", "72 a 76", "98 a 102"],
      "G": ["95 a 100", "77 a 82", "103 a 108"],
      "GG": ["101 a 106", "83 a 88", "109 a 114"]
    }
  },
  numeros: {
    colunas: ["Cintura", "Quadril"],
    linhas: {
      "36": ["62 a 65", "88 a 91"],
      "38": ["66 a 69", "92 a 95"],
      "40": ["70 a 73", "96 a 99"],
      "42": ["74 a 77", "100 a 103"],
      "44": ["78 a 82", "104 a 108"]
    }
  }
};

const LETRAS = ["PP", "P", "M", "G", "GG"];
const NUMEROS = ["36", "38", "40", "42", "44"];

const CORES = {
  "Branco": "#ffffff",
  "Off-white": "#ece7da",
  "Preto": "#17181a",
  "Cinza": "#9da3a2",
  "Camel": "#ab8763",
  "Rosado": "#d3aaa0",
  "Coral": "#c94f43",
  "Azul": "#5f7f9f",
  "Marinho": "#1d2942",
  "Oliva": "#6d6b50"
};

// Para trocar ou incluir uma peça, edite esta lista.
// - id: também é o nome da foto original em /imagens (id + ".jpg")
// - a primeira cor é a da foto original
// - as outras cores são a mesma foto recolorida: id + "--" + cor + ".jpg"
//   (exemplo: blazer-branco--preto.jpg). Só liste cores que têm foto.
// - foco e zoom ajustam o corte da foto (opcionais)
// - fonte: página original da foto no Unsplash
const PECAS = [
  { id: "blazer-branco", nome: "Blazer leve", tipo: "Blazers", preco: 429, tamanhos: LETRAS, cores: ["Branco", "Preto", "Camel"],
    descricao: "Blazer leve, de caimento solto, com manga franzida no punho e bolsos embutidos. Vai bem com alfaiataria ou jeans.",
    alt: "Modelo com blazer branco sobre blusa preta", foco: "60% 30%", fonte: "https://unsplash.com/photos/XG7kxV95Oqs" },
  { id: "sobretudo-camel", nome: "Sobretudo clássico", tipo: "Casacos", preco: 689, tamanhos: LETRAS, cores: ["Camel", "Preto", "Cinza"],
    descricao: "Sobretudo reto na altura do joelho, com lapela e botões frontais. Uma camada só já resolve o frio.",
    alt: "Modelo com sobretudo camel sobre vestido oliva, encostada em parede branca", foco: "56% 68%", zoom: 1.35, fonte: "https://unsplash.com/photos/DsKcWDk6NEU" },
  { id: "vestido-branco", nome: "Vestido com cinto", tipo: "Vestidos", preco: 319, tamanhos: LETRAS, cores: ["Off-white", "Preto", "Azul"],
    descricao: "Vestido curto de manga curta, com cinto de amarrar que marca a cintura e barra dupla.",
    alt: "Vestido branco curto com cinto de corda", foco: "50% 35%", fonte: "https://unsplash.com/photos/qSA-x_pTHqQ" },
  { id: "calca-branca", nome: "Calça ampla", tipo: "Calças", preco: 289, tamanhos: NUMEROS, cores: ["Branco", "Preto", "Marinho"],
    descricao: "Calça de cintura alta e perna ampla, com comprimento até o tornozelo.",
    alt: "Modelo com calça branca ampla e camisa escura", foco: "50% 60%", fonte: "https://unsplash.com/photos/0nbgOr6XyFY" },
  { id: "blazer-preto", nome: "Blazer alongado", tipo: "Blazers", preco: 459, tamanhos: LETRAS, cores: ["Preto", "Marinho"],
    descricao: "Blazer de ombro marcado e modelagem alongada. Funciona fechado, como peça única, ou aberto sobre uma camiseta.",
    alt: "Modelo sentada com blazer preto", foco: "50% 40%", fonte: "https://unsplash.com/photos/cgt4WTkCycM" },
  { id: "casaco-cinza", nome: "Casaco longo", tipo: "Casacos", preco: 649, tamanhos: LETRAS, cores: ["Cinza", "Preto", "Camel"],
    descricao: "Casaco longo com abotoamento duplo e cinto. Largo o bastante para usar com tricô por baixo.",
    alt: "Modelo com casaco cinza longo sobre os ombros", foco: "56% 60%", fonte: "https://unsplash.com/photos/DHKfrGIvb_w" },
  { id: "vestido-coral", nome: "Vestido chemise", tipo: "Vestidos", preco: 339, tamanhos: LETRAS, cores: ["Coral", "Off-white", "Oliva"],
    descricao: "Chemise de manga curta com botões, bolsos na frente e faixa para amarrar na cintura.",
    alt: "Vestido chemise coral com faixa na cintura", foco: "50% 35%", fonte: "https://unsplash.com/photos/6_LidIGnJqU" },
  { id: "blazer-off-white", nome: "Blazer acinturado", tipo: "Blazers", preco: 439, tamanhos: LETRAS, cores: ["Off-white", "Cinza", "Camel"],
    descricao: "Blazer acinturado de um botão, com bolsos de aba. Fica bem com calça de alfaiataria.",
    alt: "Modelo com blazer off-white sobre blusa azul", foco: "50% 40%", fonte: "https://unsplash.com/photos/RhwM8yiGzeo" },
  { id: "calca-pantalona", nome: "Calça pantalona", tipo: "Calças", preco: 299, tamanhos: NUMEROS, cores: ["Branco", "Camel", "Preto"],
    descricao: "Pantalona de cintura alta e tecido fluido, com barra longa para usar com salto ou tênis.",
    alt: "Modelo com calça pantalona branca em frente a um prédio de vidro", foco: "56% 78%", zoom: 1.3, fonte: "https://unsplash.com/photos/qX4pr5NoswM" },
  { id: "casaco-rosado", nome: "Casaco reto", tipo: "Casacos", preco: 599, tamanhos: LETRAS, cores: ["Rosado", "Camel", "Cinza"],
    descricao: "Casaco reto abaixo do joelho, com bolsos grandes. Fica bem com tricô e botas.",
    alt: "Modelo com casaco rosado longo diante de montanhas", foco: "46% 62%", zoom: 1.5, fonte: "https://unsplash.com/photos/wrNvb91xj4Q" },
  { id: "vestido-azul", nome: "Vestido ombro a ombro", tipo: "Vestidos", preco: 279, tamanhos: LETRAS, cores: ["Azul", "Off-white"],
    descricao: "Vestido curto com babado no decote ombro a ombro e corte reto.",
    alt: "Vestido azul ombro a ombro visto de costas", foco: "50% 25%", fonte: "https://unsplash.com/photos/3IAdFazpbHM" },
  { id: "casaco-camel", nome: "Casaco de lapela", tipo: "Casacos", preco: 669, tamanhos: LETRAS, cores: ["Camel", "Marinho", "Preto"],
    descricao: "Casaco de alfaiataria com bolsos de aba e comprimento médio. Pode ser usado sobre os ombros.",
    alt: "Modelo com casaco camel sobre os ombros e vestido oliva", foco: "52% 70%", zoom: 1.35, fonte: "https://unsplash.com/photos/vj-_S20w04o" }
];

const $ = (id) => document.getElementById(id);
const dinheiro = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function criar(tag, props = {}, ...filhos) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...filhos);
  return el;
}

function arquivoDaCor(peca, cor) {
  const original = cor === peca.cores[0];
  return `imagens/${peca.id}${original ? "" : "--" + cor.toLowerCase()}.jpg`;
}

function ajustarCorte(img, peca) {
  img.style.setProperty("--foco", peca.foco || "50% 30%");
  img.style.setProperty("--zoom", peca.zoom || 1);
}

/* ---------- Catálogo e filtro ---------- */

const itens = PECAS.map((peca) => {
  const img = criar("img", { src: `imagens/${peca.id}.jpg`, alt: peca.alt, loading: "lazy", width: 1200, height: 1800 });
  ajustarCorte(img, peca);

  const botao = criar("button", { type: "button", className: "peca" },
    criar("span", { className: "peca-foto" }, img),
    criar("span", { className: "peca-nome", textContent: peca.nome }),
    criar("span", { className: "peca-preco", textContent: dinheiro.format(peca.preco) })
  );
  botao.setAttribute("aria-haspopup", "dialog");
  botao.addEventListener("click", () => abrirModal(peca));

  const li = criar("li", {}, botao);
  $("grade").append(li);
  return { peca, li };
});

const botoesFiltro = ["Todas", ...TIPOS].map((tipo) => {
  const botao = criar("button", { type: "button", textContent: tipo });
  botao.setAttribute("aria-pressed", String(tipo === "Todas"));
  botao.addEventListener("click", () => filtrar(tipo));
  $("filtros").append(botao);
  return botao;
});

function filtrar(tipo) {
  let total = 0;
  itens.forEach(({ peca, li }) => {
    li.hidden = tipo !== "Todas" && peca.tipo !== tipo;
    if (!li.hidden) total++;
  });
  botoesFiltro.forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === tipo)));
  $("resultado").textContent = `${total} peças em ${tipo}`;

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $("grade").animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 280, easing: "ease-out" });
  }
}

/* ---------- Modal e pedido ---------- */

const modal = $("modal");
const pedido = $("pedido");
let pecaAberta;

function criarOpcao(grupo, valor, cor) {
  const rotulo = criar("span");
  if (cor) {
    const amostra = criar("i");
    amostra.style.background = cor;
    rotulo.append(amostra);
  }
  rotulo.append(valor);
  return criar("label", { className: "opcao" },
    criar("input", { type: "radio", name: grupo, value: valor }), rotulo);
}

function abrirModal(peca) {
  $("modal-nome").textContent = peca.nome;
  $("modal-preco").textContent = dinheiro.format(peca.preco);
  $("modal-descricao").textContent = peca.descricao;
  $("compra").textContent = COMPRA;

  const foto = $("modal-foto");
  pecaAberta = peca;
  foto.src = arquivoDaCor(peca, peca.cores[0]);
  foto.alt = peca.alt;
  ajustarCorte(foto, peca);

  $("cores").replaceChildren(...peca.cores.map((c) => criarOpcao("cor", c, CORES[c])));
  $("tamanhos").replaceChildren(...peca.tamanhos.map((t) => criarOpcao("tamanho", t)));

  montarMedidas(peca);
  atualizarPedido();
  modal.showModal();
  modal.scrollTop = 0;
  pedido.scrollTop = 0;
}

function montarMedidas(peca) {
  const tabela = peca.tamanhos === NUMEROS ? MEDIDAS.numeros : MEDIDAS.letras;
  const titulo = (texto, scope) => criar("th", { scope, textContent: texto });

  $("medidas-topo").replaceChildren(
    criar("tr", {}, ...["Tamanho", ...tabela.colunas].map((c) => titulo(c, "col"))));
  $("medidas-linhas").replaceChildren(...peca.tamanhos.map((t) => {
    const linha = criar("tr", {}, titulo(t, "row"),
      ...tabela.linhas[t].map((valor) => criar("td", { textContent: valor })));
    linha.dataset.tamanho = t;
    return linha;
  }));
  mostrarMedidas(false);
}

function mostrarMedidas(abrir) {
  $("medidas").hidden = !abrir;
  $("ver-medidas").setAttribute("aria-expanded", String(abrir));
  $("ver-medidas").textContent = abrir ? "Fechar medidas" : "Ver medidas";
}

$("ver-medidas").addEventListener("click", () => mostrarMedidas($("medidas").hidden));

function trocarFoto(cor) {
  const foto = $("modal-foto");
  foto.src = arquivoDaCor(pecaAberta, cor);
  foto.alt = cor === pecaAberta.cores[0] ? pecaAberta.alt : `${pecaAberta.nome} na cor ${cor.toLowerCase()}`;
}

function escolhas() {
  const dados = new FormData(pedido);
  return { cor: dados.get("cor"), tamanho: dados.get("tamanho") };
}

function atualizarPedido() {
  const { cor, tamanho } = escolhas();
  $("cor-escolhida").textContent = cor || "";
  $("tamanho-escolhido").textContent = tamanho || "";
  document.querySelectorAll("#medidas-linhas tr").forEach((linha) =>
    linha.classList.toggle("escolhido", linha.dataset.tamanho === tamanho));
  $("campo-cor").classList.remove("falta");
  $("campo-tamanho").classList.remove("falta");

  $("pedir").setAttribute("aria-disabled", String(!(cor && tamanho)));
  $("aviso").textContent =
    !cor && !tamanho ? "Escolha o tamanho e a cor para pedir." :
    !cor ? "Falta escolher a cor." :
    !tamanho ? "Falta escolher o tamanho." :
    `Tamanho ${tamanho}, cor ${cor.toLowerCase()}.`;
}

pedido.addEventListener("change", (evento) => {
  if (evento.target.name === "cor") trocarFoto(evento.target.value);
  atualizarPedido();
});

pedido.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const { cor, tamanho } = escolhas();

  if (cor && tamanho) {
    window.open(LINK_PEDIDO, "_blank", "noopener");
    return;
  }

  // Leva a pessoa até o que ainda falta escolher.
  $("campo-cor").classList.toggle("falta", !cor);
  $("campo-tamanho").classList.toggle("falta", !tamanho);
  const campo = $(tamanho ? "campo-cor" : "campo-tamanho");
  campo.scrollIntoView({ block: "center" });
  campo.querySelector("input").focus({ preventScroll: true });
});

$("fechar").addEventListener("click", () => modal.close());
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) modal.close();
});

document.querySelectorAll("[data-abrir]").forEach((botao) => {
  botao.addEventListener("click", () => abrirModal(PECAS.find((p) => p.id === botao.dataset.abrir)));
});

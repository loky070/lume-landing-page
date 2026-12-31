// Endereço aberto pelo botão "Enviar pelo WhatsApp".
// Para cair direto na sua conversa, troque por https://wa.me/55DDDNUMERO
// Com um endereço wa.me, a lista do pedido já vai escrita na mensagem.
const LINK_PEDIDO = "https://www.whatsapp.com";

const TIPOS = ["Casacos", "Blazers", "Vestidos", "Calças"];

// VALORES DE EXEMPLO: troque pelas condições reais da loja.
const dinheiro = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const FRETE = 19.9;
const FRETE_GRATIS = 500; // a partir deste valor em peças
const ENTREGA = "Entrega em até 7 dias úteis.";
const TROCA = "Primeira troca grátis em até 30 dias.";
const PAGAMENTO = "Pix ou cartão em até 3x sem juros.";

// DADOS FICTÍCIOS: troque pelos da loja de verdade.
const LOJA = {
  // Títulos e linhas do rodapé. A coluna "Roupas" é criada sozinha, a partir de TIPOS.
  colunas: [
    ["Atendimento", ["Segunda a sexta, 9h às 18h", "Sábado, 9h às 13h", "Resposta em até 1 hora"]],
    ["Entrega", [`${dinheiro.format(FRETE)} para todo o Brasil`, `Grátis a partir de ${dinheiro.format(FRETE_GRATIS)}`, "Chega em até 7 dias úteis"]],
    ["Trocas e pagamento", ["Primeira troca grátis", "Até 30 dias para trocar", "Pix ou cartão em até 3x"]],
    ["Onde estamos", ["São Paulo, SP", "Provador com hora marcada", "Embalagem para presente"]]
  ],
  // Os endereços abrem a página inicial de cada rede. Troque pelos perfis da loja.
  redes: [
    ["Instagram", "https://www.instagram.com"],
    ["TikTok", "https://www.tiktok.com"],
    ["Pinterest", "https://www.pinterest.com"],
    ["YouTube", "https://www.youtube.com"]
  ]
};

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
  "Bege": "#d2b993",
  "Camel": "#ab8763",
  "Rosado": "#d3aaa0",
  "Coral": "#c94f43",
  "Azul": "#5f7f9f",
  "Marinho": "#1d2942",
  "Oliva": "#6d6b50"
};

// Para trocar ou incluir uma peça, edite esta lista.
// - id: também é o nome da foto em /imagens/roupas, em 3 larguras (id + "-480.webp", "-800.webp" e "-1200.webp")
// - a primeira cor é a da foto original
// - as outras cores são a mesma foto recolorida: id + "--" + cor
//   (exemplo: blazer-branco--preto-800.webp). Só liste cores que têm foto.
// - foco: parte da foto que aparece na janela da peça e no pedido (opcional)
// - corte: posição e aproximação da foto no catálogo, para as modelos ficarem em escala parecida
// - estudio: descrição da foto de capa, para as peças que têm uma em /imagens/hero
//   (id + "-celular-640.webp" e "-celular-900.webp", "-celular-1200.webp" e "-mini.webp"). Ela aparece no modal junto da foto do catálogo.
// - fonte: página original da foto do catálogo no Unsplash.
//   As fotos de capa (/imagens/hero) e o recorte de /imagens/recortes foram geradas com o Gemini.
const PECAS = [
  { id: "casaco-cinza", nome: "Casaco longo", tipo: "Casacos", preco: 649, tamanhos: LETRAS, cores: ["Cinza", "Preto", "Camel"],
    descricao: "Casaco longo com abotoamento duplo e cinto. Largo o bastante para usar com tricô por baixo.",
    alt: "Modelo com casaco cinza longo sobre os ombros", foco: "56% 60%", corte: ["80% 62%", 1.2], fonte: "https://unsplash.com/photos/DHKfrGIvb_w" },
  { id: "blazer-off-white", nome: "Blazer acinturado", tipo: "Blazers", preco: 439, tamanhos: LETRAS, cores: ["Off-white", "Cinza", "Camel"],
    descricao: "Blazer acinturado de um botão, com bolsos de aba. Fica bem com calça de alfaiataria.",
    alt: "Modelo com blazer off-white sobre blusa azul", foco: "50% 40%", corte: ["50% 72%", 1], fonte: "https://unsplash.com/photos/RhwM8yiGzeo" },
  { id: "calca-alfaiataria", nome: "Calça de alfaiataria", tipo: "Calças", preco: 319, tamanhos: NUMEROS, cores: ["Camel", "Off-white", "Preto"], // foto gerada com o Gemini
    descricao: "Calça de alfaiataria com cintura alta, vinco marcado e perna ampla até o chão. Usada com o blazer do mesmo tom, vira conjunto.",
    alt: "Modelo de óculos escuros com blazer e calça de alfaiataria camel", foco: "50% 60%", corte: ["50% 100%", 1.08] },
  { id: "casaco-rosado", nome: "Casaco reto", tipo: "Casacos", preco: 599, tamanhos: LETRAS, cores: ["Rosado", "Camel", "Cinza"],
    descricao: "Casaco reto abaixo do joelho, com bolsos grandes. Fica bem com tricô e botas.",
    alt: "Modelo com casaco rosado longo diante de montanhas", foco: "46% 62%", estudio: "Modelo com casaco rosado longo e forro coral sobre fundo vinho", corte: ["47% 62%", 1.55], fonte: "https://unsplash.com/photos/wrNvb91xj4Q" },
  { id: "calca-branca", nome: "Calça ampla", tipo: "Calças", preco: 289, tamanhos: NUMEROS, cores: ["Branco", "Preto", "Marinho"],
    descricao: "Calça de cintura alta e perna ampla, com comprimento até o tornozelo.",
    alt: "Modelo com calça branca ampla e camisa escura", foco: "50% 60%", estudio: "Modelo caminhando com calça ampla clara sobre fundo verde", corte: ["50% 78%", 1], fonte: "https://unsplash.com/photos/0nbgOr6XyFY" },
  { id: "blazer-um-botao", nome: "Blazer estruturado", tipo: "Blazers", preco: 469, tamanhos: LETRAS, cores: ["Preto", "Marinho"],
    descricao: "Blazer de ombro estruturado, cintura marcada e um botão dourado. Fica bem fechado, como peça única, ou aberto sobre uma blusa.",
    alt: "Modelo com blazer preto, óculos escuros e brincos dourados", foco: "50% 70%", corte: ["50% 100%", 1], fonte: "https://unsplash.com/photos/oPeubH4IlS0" },
  { id: "trench-bege", nome: "Trench coat", tipo: "Casacos", preco: 629, tamanhos: LETRAS, cores: ["Bege", "Preto", "Oliva"],
    descricao: "Trench coat com abotoamento duplo, lapela larga e punhos com fivela. Vai bem aberto, sobre jeans ou vestido.",
    alt: "Modelo com trench coat bege aberto e bolsa preta na mão", foco: "50% 30%", corte: ["50% 15%", 1], fonte: "https://unsplash.com/photos/NsvkoCYpgog" },
  { id: "vestido-longo", nome: "Vestido longo", tipo: "Vestidos", preco: 379, tamanhos: LETRAS, cores: ["Branco", "Azul", "Coral"],
    descricao: "Vestido longo e leve, com mangas curtas de ombro caído, cintura franzida e saia ampla.",
    alt: "Modelo sorrindo de perfil com vestido branco longo, em uma duna", foco: "50% 80%", corte: ["47% 100%", 1.15], fonte: "https://unsplash.com/photos/mt7BDYW0qLU" },
  { id: "blazer-branco", nome: "Blazer leve", tipo: "Blazers", preco: 429, tamanhos: LETRAS, cores: ["Branco", "Preto", "Camel"],
    descricao: "Blazer leve, de caimento solto, com manga franzida no punho e bolsos embutidos. Vai bem com alfaiataria ou jeans.",
    alt: "Modelo com blazer branco sobre blusa preta", foco: "60% 30%", estudio: "Modelo com blazer branco de mangas franzidas sobre fundo azul", corte: ["50% 36%", 1], fonte: "https://unsplash.com/photos/XG7kxV95Oqs" },
  { id: "sobretudo-camel", nome: "Sobretudo clássico", tipo: "Casacos", preco: 689, tamanhos: LETRAS, cores: ["Camel", "Preto", "Cinza"],
    descricao: "Sobretudo reto na altura do joelho, com lapela e botões frontais. Vai bem sobre vestido ou tricô.",
    alt: "Modelo com sobretudo camel sobre vestido oliva, encostada em parede branca", foco: "56% 68%", corte: ["57% 67%", 1.55], fonte: "https://unsplash.com/photos/DsKcWDk6NEU" },
  { id: "vestido-coral", nome: "Vestido chemise", tipo: "Vestidos", preco: 339, tamanhos: LETRAS, cores: ["Coral", "Off-white", "Oliva"],
    descricao: "Chemise de manga curta com botões, bolsos na frente e faixa para amarrar na cintura.",
    alt: "Vestido chemise coral com faixa na cintura", foco: "50% 35%", corte: ["50% 36%", 1], fonte: "https://unsplash.com/photos/6_LidIGnJqU" },
  { id: "calca-pantalona", nome: "Calça pantalona", tipo: "Calças", preco: 299, tamanhos: NUMEROS, cores: ["Branco", "Camel", "Preto"],
    descricao: "Pantalona de cintura alta e tecido fluido, com barra longa para usar com salto ou tênis.",
    alt: "Modelo com calça pantalona branca em frente a um prédio de vidro", foco: "56% 78%", corte: ["74% 82%", 1.14], fonte: "https://unsplash.com/photos/qX4pr5NoswM" },
  { id: "blazer-preto", nome: "Blazer alongado", tipo: "Blazers", preco: 459, tamanhos: LETRAS, cores: ["Preto", "Marinho"],
    descricao: "Blazer de ombro marcado e modelagem alongada. Funciona fechado, como peça única, ou aberto sobre uma camiseta.",
    alt: "Modelo sentada com blazer preto", foco: "50% 40%", corte: ["50% 50%", 1], fonte: "https://unsplash.com/photos/cgt4WTkCycM" },
  { id: "vestido-branco", nome: "Vestido com cinto", tipo: "Vestidos", preco: 319, tamanhos: LETRAS, cores: ["Off-white", "Preto", "Azul"],
    descricao: "Vestido curto de manga curta, com cinto de amarrar que marca a cintura e barra dupla.",
    alt: "Vestido branco curto com cinto de corda", foco: "50% 35%", corte: ["50% 18%", 1], fonte: "https://unsplash.com/photos/qSA-x_pTHqQ" },
  { id: "casaco-camel", nome: "Casaco de lapela", tipo: "Casacos", preco: 669, tamanhos: LETRAS, cores: ["Camel", "Marinho", "Preto"],
    descricao: "Casaco de alfaiataria com bolsos de aba e comprimento médio. Pode ser usado sobre os ombros.",
    alt: "Modelo com casaco camel sobre os ombros e vestido oliva", foco: "52% 70%", corte: ["55% 67%", 1.55], fonte: "https://unsplash.com/photos/vj-_S20w04o" },
  { id: "calca-cinza", nome: "Calça de pregas", tipo: "Calças", preco: 309, tamanhos: NUMEROS, cores: ["Cinza", "Preto", "Camel"],
    descricao: "Calça de cintura alta com pregas na frente e perna reta e solta. Fica bem com sapato pesado ou salto.",
    alt: "Calça cinza de pregas, com uma perna dobrada para trás", foco: "42% 50%", corte: ["10% 45%", 1.25], fonte: "https://unsplash.com/photos/L3473EOotp4" },
  { id: "vestido-azul", nome: "Vestido ombro a ombro", tipo: "Vestidos", preco: 279, tamanhos: LETRAS, cores: ["Azul", "Off-white"],
    descricao: "Vestido curto com babado no decote ombro a ombro e corte reto.",
    alt: "Vestido azul ombro a ombro visto de costas", foco: "50% 25%", corte: ["55% 5%", 1.4], fonte: "https://unsplash.com/photos/3IAdFazpbHM" }
];

const $ = (id) => document.getElementById(id);
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");

const TEXTO_FRETE = `Frete de ${dinheiro.format(FRETE)}, grátis a partir de ${dinheiro.format(FRETE_GRATIS)}.`;
const COMPRA = `Você envia o pedido pelo WhatsApp. ${TEXTO_FRETE} ${ENTREGA} ${TROCA} ${PAGAMENTO}`;

function criar(tag, props = {}, ...filhos) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...filhos);
  return el;
}

function arquivoDaCor(peca, cor) {
  const original = cor === peca.cores[0];
  return `imagens/roupas/${peca.id}${original ? "" : "--" + cor.toLowerCase()}`;
}

// O navegador escolhe o tamanho da foto pela largura em que ela aparece.
function criarFoto(peca, cor, sizes) {
  const arquivo = arquivoDaCor(peca, cor);
  const img = criar("img", { decoding: "async", width: 1200, height: 1800,
    alt: cor === peca.cores[0] ? peca.alt : `${peca.nome} na cor ${cor.toLowerCase()}` });
  img.sizes = sizes;
  img.srcset = [480, 800, 1200].map((l) => `${arquivo}-${l}.webp ${l}w`).join(", ");
  ajustarCorte(img, peca);
  return img;
}

// A foto da capa, só na cor original.
function criarFotoEstudio(peca, sizes) {
  const img = criar("img", { decoding: "async", width: 900, height: 1600, alt: peca.estudio });
  img.sizes = sizes;
  img.srcset = [640, 900, 1200].map((l) => `imagens/hero/${peca.id}-celular-${l}.webp ${l}w`).join(", ");
  img.style.setProperty("--foco", "50% 100%");
  return img;
}

function ajustarCorte(img, peca) {
  img.style.setProperty("--foco", peca.foco || "50% 30%");
}


/* ---------- Catálogo e filtro ---------- */

// Tamanho e cor escolhidos em cada peça, guardados até a pessoa fechar a aba.
let guardadas = {};
try { guardadas = JSON.parse(sessionStorage.getItem("lume-escolhas")) || {}; } catch {}

function guardarEscolhas(peca, escolha) {
  guardadas[peca.id] = { ...guardadas[peca.id], ...escolha };
  try { sessionStorage.setItem("lume-escolhas", JSON.stringify(guardadas)); } catch {}
}

const COLUNAS = [["(min-width: 1100px)", 24], ["(min-width: 600px)", 32], ["", 48]]; // largura da foto, em % da tela

function criarFotoDoCard(peca, cor) {
  const [posicao, perto] = peca.corte;
  const img = criarFoto(peca, cor, COLUNAS.map(([tela, vw]) => `${tela} ${Math.round(vw * perto)}vw`.trim()).join(", "));
  img.style.setProperty("--corte", posicao);
  img.style.setProperty("--perto", perto);
  return img;
}

const itens = PECAS.map((peca) => {
  const guardada = guardadas[peca.id]?.cor;
  const cor = peca.cores.includes(guardada) ? guardada : peca.cores[0];
  const img = criarFotoDoCard(peca, cor);
  img.loading = "lazy";

  const foto = criar("span", { className: "peca-foto" }, img, criar("span", { className: "dobra" }), criar("span", { className: "ver", textContent: "Ver peça" }));
  foto.lastChild.setAttribute("aria-hidden", "true");
  const botao = criar("button", { type: "button", className: "peca" }, foto,
    criar("span", { className: "peca-legenda" },
      criar("span", { className: "peca-nome", textContent: peca.nome }), " ",
      criar("span", { className: "peca-compra" },
        criar("span", { className: "peca-preco", textContent: dinheiro.format(peca.preco) }), " ",
        criar("span", { className: "peca-pedir", textContent: "Ver e pedir" }))));
  botao.setAttribute("aria-haspopup", "dialog");

  const cores = criar("div", { className: "peca-cores" }, ...peca.cores.map((c) => {
    const amostra = criar("i");
    amostra.style.background = CORES[c];
    const b = criar("button", { type: "button", value: c, title: c }, amostra);
    b.setAttribute("aria-label", c);
    b.setAttribute("aria-pressed", String(c === cor));
    b.addEventListener("click", () => {
      guardarEscolhas(peca, { cor: c }); // a janela da peça abre nesta cor
      mostrarCor(item, c);
    });
    return b;
  }));
  cores.setAttribute("role", "group");
  cores.setAttribute("aria-label", `Cores: ${peca.nome}`);

  const li = criar("li", {}, botao, cores);
  $("pecas").append(li);
  const item = { peca, li, img, cor, cores };
  botao.addEventListener("click", () => abrirModal(peca, item.img));
  return item;
});

// Troca a foto do card. A nova só entra depois de carregada, por cima da anterior.
async function mostrarCor(item, cor) {
  if (item.cor === cor) return;
  item.cor = cor;
  item.cores.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.value === cor)));
  const nova = criarFotoDoCard(item.peca, cor);
  await nova.decode().catch(() => {});
  if (item.cor !== cor) return; // a pessoa já escolheu outra
  const antiga = item.img;
  item.img = nova;
  antiga.after(nova);
  if (!semMovimento.matches) await nova.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" }).finished;
  antiga.remove();
}

// O que sobra na última linha vira uma chamada para as combinações. Sem sobra, ela some.
const chamada = $("chamada");
$("chamada-frete").textContent = `Junte ${dinheiro.format(FRETE_GRATIS)} em peças e o frete sai grátis.`;

function preencherUltimaLinha() {
  const colunas = Number(getComputedStyle($("grade")).getPropertyValue("--colunas"));
  const naLinha = itens.filter(({ li }) => !li.hidden && !li.classList.contains("saindo")).length % colunas;
  chamada.hidden = !naLinha;
  chamada.style.setProperty("--livres", colunas - naLinha);
}
new ResizeObserver(preencherUltimaLinha).observe($("grade")); // roda ao abrir e quando a largura muda

const botoesFiltro = ["Todas", ...TIPOS].map((tipo) => {
  const botao = criar("button", { type: "button", textContent: tipo });
  botao.setAttribute("aria-pressed", String(tipo === "Todas"));
  botao.addEventListener("click", () => filtrar(tipo, mostrarInicioDoCatalogo));
  $("filtros").append(botao);
  return botao;
});

// As peças que ficam deslizam até o novo lugar, as que saem somem e as que entram aparecem.
function filtrar(tipo, depois) {
  const lugar = (el) => el.getBoundingClientRect();
  const antes = new Map(itens.filter(({ li }) => !li.hidden && !li.classList.contains("saindo")).map(({ li }) => [li, lugar(li)]));
  itens.forEach(({ peca, li }) => {
    li.getAnimations().forEach((a) => a.cancel());
    li.classList.remove("saindo");
    li.hidden = tipo !== "Todas" && peca.tipo !== tipo;
  });
  botoesFiltro.forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === tipo)));
  $("resultado").textContent = `${itens.filter(({ li }) => !li.hidden).length} peças em ${tipo}`;
  preencherUltimaLinha();
  depois?.();
  chamada.getAnimations().forEach((a) => a.cancel());
  if (semMovimento.matches) return;

  const aparecer = (el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 120, easing: "ease-out", fill: "backwards" });
  if (!chamada.hidden) aparecer(chamada);

  const grade = lugar($("grade"));
  const naTela = (r) => r && r.bottom > 0 && r.top < innerHeight;
  const agora = new Map(itens.filter(({ li }) => !li.hidden).map(({ li }) => [li, lugar(li)]));
  itens.forEach(({ li }) => {
    const de = antes.get(li);
    const para = agora.get(li);
    if (para && naTela(de)) {
      li.animate([{ transform: `translate(${de.left - para.left}px, ${de.top - para.top}px)` }, { transform: "none" }],
        { duration: 460, easing: "cubic-bezier(.3, .7, .1, 1)" });
    } else if (para) {
      aparecer(li);
    } else if (naTela(de)) {
      li.hidden = false;
      li.classList.add("saindo");
      li.style.cssText = `left:${de.left - grade.left}px;top:${de.top - grade.top}px;width:${de.width}px`;
      li.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease-out", fill: "forwards" }).onfinish = () => {
        li.hidden = true;
        li.classList.remove("saindo");
        li.getAnimations().forEach((a) => a.cancel());
      };
    }
  });
}

/* ---------- Rodapé ---------- */

function criarColuna(titulo, linhas) {
  return criar("div", {}, criar("h3", { textContent: titulo }), criar("ul", {}, ...linhas.map((linha) => criar("li", {}, linha))));
}

$("colunas").append(
  criarColuna("Roupas", TIPOS.map((tipo) => {
    const link = criar("a", { href: "#roupas", textContent: tipo });
    link.addEventListener("click", () => filtrar(tipo));
    return link;
  })),
  ...LOJA.colunas.map(([titulo, linhas]) => criarColuna(titulo, linhas)));

$("redes").append(...LOJA.redes.map(([nome, endereco]) => {
  const link = criar("a", { href: endereco, target: "_blank", rel: "noopener", title: nome });
  link.setAttribute("aria-label", `${nome} da Lume (abre em nova aba)`);
  link.innerHTML = `<svg aria-hidden="true"><use href="#rede-${nome.toLowerCase()}"/></svg>`;
  return criar("li", {}, link);
}));

// No computador, os filtros diminuem quando ficam presos no topo (o tamanho está no style.css).
// Presos, eles encostam na borda da tela e deixam de caber inteiros na área observada, que começa 1px abaixo dela.
new IntersectionObserver(([entrada]) => {
  entrada.target.classList.toggle("presos", entrada.intersectionRatio < 1);
}, { rootMargin: "-1px 0px 100000px 0px", threshold: 1 }).observe($("filtros"));

// Os filtros ficam presos no topo enquanto o catálogo passa.
// Quem troca de filtro no meio da lista volta para o começo do resultado.
function mostrarInicioDoCatalogo() {
  const barra = $("filtros").getBoundingClientRect();
  if (barra.top > 0) return;
  const destino = scrollY + $("grade").getBoundingClientRect().top - barra.height - 12;
  scrollTo({ top: destino, behavior: "instant" });
}

/* ---------- Capas do hero ---------- */

const hero = $("inicio");
const capas = [...document.querySelectorAll(".capa")];
const miniaturas = [...$("miniaturas").children];
let capaAtual = 0;
let virada = null;

const VIRADA = 900; // milissegundos
const QUADROS = 40;

// Começo suave e chegada macia, sem passar do ponto.
function ritmo(t) {
  const s = t * t * (3 - 2 * t);
  return s + (1 - Math.pow(1 - t, 2) - s) * t * 0.4;
}

// Inclinação do papel, de 0 (deitado) a 180 graus (virado), num ponto da folha.
// lugar: 0 na lombada, 1 na borda solta. A borda começa antes e a lombada acompanha.
function inclinacao(lugar, p) {
  const t = Math.min(1, Math.max(0, (p * 0.7 - 0.42 * (1 - lugar)) / 0.58));
  return 180 * t * t * (3 - 2 * t);
}

// Menor medida que dá pixels inteiros na página e na tela: 1 na maioria,
// 4 com o Windows em 125% e 2 em 150%.
function passoInteiro() {
  for (let passo = 1; passo < 20; passo++) {
    const naTela = passo * devicePixelRatio;
    if (Math.abs(naTela - Math.round(naTela)) < 0.01) return passo;
  }
  return 1;
}

// Monta uma cópia da capa em faixas e devolve a folha, a sombra e as animações.
// area: onde a folha vira (o perspective dela no CSS precisa ser 2,6 vezes a largura).
function criarFolha(capa, voltando, area = $("capas")) {
  // O navegador desenha a capa parada encaixada nos pixels da tela. A folha precisa nascer
  // no mesmo encaixe, senão ela parece encolher ou tremer 1px antes de virar.
  const caixa = area.getBoundingClientRect();
  const encaixar = (v) => Math.round(v * devicePixelRatio) / devicePixelRatio;
  const largura = encaixar(caixa.right) - encaixar(caixa.left);
  const altura = encaixar(caixa.bottom) - encaixar(caixa.top);
  const total = largura < 700 ? 8 : 12;
  const folha = criar("div", { className: "folha", inert: true });
  const sombra = criar("div", { className: "folha-sombra" });
  folha.style.left = `${encaixar(caixa.left) - caixa.left}px`;
  folha.style.top = `${encaixar(caixa.top) - caixa.top}px`;
  folha.style.height = `${altura}px`;
  folha.setAttribute("aria-hidden", "true");
  sombra.setAttribute("aria-hidden", "true");

  const modelo = capa.cloneNode(true);
  modelo.classList.remove("atual", "embaixo", "na-folha");
  modelo.style.width = `${caixa.width}px`;
  modelo.style.height = `${caixa.height}px`;
  // usa as fotos que já estão na tela, sem escolher nem baixar de novo
  const fotos = [...capa.querySelectorAll("img")].map((img) => img.currentSrc);
  modelo.querySelectorAll("picture").forEach((p, i) => p.replaceWith(criar("img", { src: fotos[i], alt: "", decoding: "sync" })));

  const passo = passoInteiro();
  const bordas = Array.from({ length: total + 1 }, (_, i) =>
    i === total ? largura : Math.round((i * largura) / total / passo) * passo);
  const faixas = [];
  let presa = folha;
  for (let i = 0; i < total; i++) {
    const w = bordas[i + 1] - bordas[i];
    const sobra = i < total - 1 ? 1 : 0; // 1px por baixo da próxima, para não aparecer emenda
    const faixa = criar("div", { className: `faixa ${[...capa.classList].find((c) => c.startsWith("capa-")) || ""}` });
    faixa.style.left = `${i ? bordas[i] - bordas[i - 1] : 0}px`;
    faixa.style.width = `${w}px`;
    const pedaco = modelo.cloneNode(true);
    pedaco.style.left = `${-bordas[i]}px`;
    const luzes = [criar("div", { className: "faixa-luz" }), criar("div", { className: "faixa-luz" })];
    const frente = criar("div", { className: "faixa-frente" }, pedaco, luzes[0]);
    const verso = criar("div", { className: "faixa-verso" }, luzes[1]);
    frente.style.width = verso.style.width = `${w + sobra}px`;
    luzes.forEach((luz) => { luz.style.width = `${w}px`; });
    faixa.append(frente, verso);
    presa.append(faixa);
    presa = faixa;
    faixas.push({ faixa, luzes, w, giro: [], luzFrente: [], luzVerso: [] });
  }

  // Calcula a curva quadro a quadro.
  const distancia = largura * 2.6; // igual ao perspective do CSS
  const naSombra = [];
  for (let q = 0; q <= QUADROS; q++) {
    const t = q / QUADROS;
    const p = voltando ? 1 - ritmo(t) : ritmo(t);
    let antes = 0;
    let x = 0;
    let z = 0;
    let direita = 0;
    faixas.forEach((f, i) => {
      const angulo = inclinacao((i + 0.5) / total, p);
      f.giro.push({ transform: `rotateY(${antes - angulo}deg)` });
      antes = angulo;

      // a luz varia dentro da faixa, da inclinação de uma borda até a da outra
      const de = inclinacao(i / total, p);
      const ate = Math.max(de + 1.5, inclinacao((i + 1) / total, p));
      const escala = 180 / (ate - de);
      const desvio = (-de * f.w) / (ate - de);
      f.luzFrente.push({ transform: `translateX(${desvio}px) scaleX(${escala})` });
      f.luzVerso.push({ transform: `translateX(${f.w - desvio}px) scaleX(${-escala})` });

      const rad = (angulo * Math.PI) / 180;
      x += Math.cos(rad) * f.w;
      z += Math.sin(rad) * f.w;
      direita = Math.max(direita, largura / 2 + ((x - largura / 2) * distancia) / (distancia - z));
    });
    // a sombra acompanha a dobra e some nas duas pontas do movimento
    naSombra.push({
      transform: `translateX(${Math.min(direita, largura) - 2}px)`,
      opacity: Math.min(1, p * 5) * Math.min(1, (1 - p) * 2.2)
    });
  }

  const tempo = { duration: VIRADA, fill: "both" };
  const animar = () => {
    faixas.forEach((f) => {
      f.faixa.animate(f.giro, tempo);
      f.luzes[0].animate(f.luzFrente, tempo);
      f.luzes[1].animate(f.luzVerso, tempo);
    });
    return sombra.animate(naSombra, tempo);
  };
  return { folha, sombra, animar };
}

// Vira a página: para a frente, a capa atual se curva até a lombada e revela a próxima;
// para trás, a capa anterior volta por cima, no movimento contrário.
function mostrarCapa(nova) {
  if (nova === capaAtual) return;
  virada?.terminar();

  const avancar = nova > capaAtual;
  const sai = capas[capaAtual];
  const entra = capas[nova];

  capaAtual = nova;
  hero.dataset.capa = nova;
  miniaturas.forEach((m, i) => m.setAttribute("aria-pressed", String(i === nova)));
  $("capa-aviso").textContent = entra.dataset.nome;
  sai.classList.remove("atual");
  entra.classList.add("atual");
  if (semMovimento.matches) return;

  const naFolha = avancar ? sai : entra;
  const { folha, sombra, animar } = criarFolha(naFolha, !avancar);
  naFolha.classList.add("na-folha");
  sai.classList.add("embaixo");
  $("capas").append(sombra, folha);

  const terminar = () => {
    if (virada?.terminar !== terminar) return;
    virada = null;
    naFolha.classList.remove("na-folha");
    sai.classList.remove("embaixo");
    folha.remove();
    sombra.remove();
  };
  virada = { terminar };
  animar().onfinish = terminar;
}

addEventListener("resize", () => virada?.terminar());

miniaturas.forEach((m, i) => m.addEventListener("click", () => mostrarCapa(i)));

// No celular, deslizar o dedo para o lado também vira a capa.
let toque = null;
hero.addEventListener("touchstart", (e) => { toque = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
hero.addEventListener("touchend", (e) => {
  if (!toque) return;
  const dx = e.changedTouches[0].clientX - toque.clientX;
  const dy = e.changedTouches[0].clientY - toque.clientY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    mostrarCapa(Math.min(capas.length - 1, Math.max(0, capaAtual + (dx < 0 ? 1 : -1))));
  }
}, { passive: true });

/* ---------- Modal e pedido ---------- */

const modal = $("modal");
const pedido = $("pedido");
const TAMANHO_MODAL = "(min-width: 820px) 500px, 100vw";
let pecaAberta;
let pedidoDeFoto = 0;
let verEstudio = false; // mostra a foto da capa no lugar da foto do catálogo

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

// A foto da capa só existe na cor original; as outras cores usam a do catálogo.
function fotoDoModal(cor) {
  return verEstudio && cor === pecaAberta.cores[0]
    ? criarFotoEstudio(pecaAberta, TAMANHO_MODAL)
    : criarFoto(pecaAberta, cor, TAMANHO_MODAL);
}

// Miniatura que leva à outra foto da mesma peça.
function atualizarOutraFoto(cor) {
  const botao = $("outra-foto");
  botao.hidden = !pecaAberta.estudio || cor !== pecaAberta.cores[0];
  if (botao.hidden) return;
  const img = verEstudio ? criarFoto(pecaAberta, cor, "60px") : criar("img", { src: `imagens/hero/${pecaAberta.id}-mini.webp` });
  img.alt = "";
  botao.replaceChildren(img);
}

$("outra-foto").addEventListener("click", () => {
  verEstudio = !verEstudio;
  trocarFoto(pecaAberta.cores[0]);
});

// miniatura: a foto do catálogo que cresce até virar a foto do modal (opcional)
// daCapa: abre com a mesma foto que a pessoa viu na capa
function abrirModal(peca, miniatura, daCapa = false) {
  $("modal-nome").textContent = peca.nome;
  $("modal-preco").textContent = dinheiro.format(peca.preco);
  $("modal-descricao").textContent = peca.descricao;
  $("compra").textContent = COMPRA;

  pecaAberta = peca;
  pedidoDeFoto++;
  const antes = guardadas[peca.id] || {};
  const corInicial = peca.cores.includes(antes.cor) ? antes.cor : peca.cores[0];
  verEstudio = daCapa && Boolean(peca.estudio);
  const foto = fotoDoModal(corInicial);
  atualizarOutraFoto(corInicial);
  // enquanto a foto grande carrega, a do catálogo fica por baixo
  const base = miniatura?.currentSrc ? criar("img", { src: miniatura.currentSrc, alt: "" }) : null;
  if (base) {
    ajustarCorte(base, peca);
    foto.decode().catch(() => {}).then(() => base.remove());
  }
  $("modal-foto").replaceChildren(...(base ? [base, foto] : [foto]));

  $("cores").replaceChildren(...peca.cores.map((c) => criarOpcao("cor", c, CORES[c])));
  $("atalho-cores").replaceChildren(...peca.cores.map((c) => {
    const amostra = criar("i");
    amostra.style.background = CORES[c];
    const botao = criar("button", { type: "button", value: c, title: c }, amostra);
    botao.setAttribute("aria-label", c);
    return botao;
  }));
  $("tamanhos").replaceChildren(...peca.tamanhos.map((t) => criarOpcao("tamanho", t)));
  pedido.querySelectorAll("input").forEach((opcao) => { opcao.checked = antes[opcao.name] === opcao.value; });

  montarMedidas(peca);
  atualizarPedido();
  const origem = miniatura?.parentElement.getBoundingClientRect();
  modal.showModal();
  marcarNoHistorico({ peca: peca.id, daCapa: verEstudio });
  modal.scrollTop = 0;
  pedido.scrollTop = 0;
  if (!semMovimento.matches) animarAbertura(peca, miniatura, origem);

  // deixa as outras cores prontas para a troca ser imediata
  setTimeout(() => {
    if (pecaAberta === peca && modal.open) peca.cores.filter((c) => c !== corInicial).forEach((c) => criarFoto(peca, c, TAMANHO_MODAL));
  }, 600);
}

// Onde a foto inteira fica quando preenche uma caixa (o mesmo cálculo do object-fit: cover).
function enquadrar(caixa, proporcao, foco, zoom) {
  const [fx, fy] = foco.split(" ").map((v) => parseFloat(v) / 100);
  const w = Math.max(caixa.width, caixa.height * proporcao);
  const h = w / proporcao;
  const px = caixa.width * fx;
  const py = caixa.height * fy;
  return {
    x: px + ((caixa.width - w) * fx - px) * zoom,
    y: py + ((caixa.height - h) * fy - py) * zoom,
    w: w * zoom,
    h: h * zoom
  };
}

function animarAbertura(peca, miniatura, de) {
  const suave = "cubic-bezier(.3, .7, .1, 1)";
  const empilhado = matchMedia("(max-width: 819px)").matches;
  pedido.animate(
    [{ clipPath: empilhado ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
    { duration: 380, delay: miniatura ? 220 : 80, easing: suave, fill: "backwards" });
  if (!miniatura?.naturalWidth) {
    $("modal-foto").animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0)" }], { duration: 380, easing: suave });
    return;
  }

  const para = $("modal-foto").getBoundingClientRect();
  const proporcao = miniatura.naturalWidth / miniatura.naturalHeight;
  const corte = getComputedStyle(miniatura);
  const a = enquadrar(de, proporcao, corte.objectPosition, parseFloat(corte.getPropertyValue("--perto")) || 1);
  const b = enquadrar(para, proporcao, peca.foco || "50% 30%", 1);

  const img = criar("img", { src: miniatura.currentSrc, alt: "" });
  img.style.cssText = `left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`;
  const voo = criar("div", { className: "voo" }, img);
  voo.style.cssText = `left:${para.left}px;top:${para.top}px;width:${para.width}px;height:${para.height}px`;

  // A moldura muda de proporção e a foto compensa, sem deformar.
  // Só transform: o celular não precisa recalcular a página a cada quadro.
  const moldura = [];
  const dentro = [];
  const entre = (x, y, t) => x + (y - x) * t;
  for (let i = 0; i <= 30; i++) {
    const t = 1 - Math.pow(1 - i / 30, 3.2);
    const sx = entre(de.width, para.width, t) / para.width;
    const sy = entre(de.height, para.height, t) / para.height;
    moldura.push({ transform: `translate(${entre(de.left - para.left, 0, t)}px, ${entre(de.top - para.top, 0, t)}px) scale(${sx}, ${sy})` });
    dentro.push({ transform: `translate(${entre(a.x, b.x, t) / sx - b.x}px, ${entre(a.y, b.y, t) / sy - b.y}px) scale(${entre(a.w, b.w, t) / sx / b.w}, ${entre(a.h, b.h, t) / sy / b.h})` });
  }

  // Desfaz tudo mesmo se a pessoa fechar no meio do caminho.
  const terminar = () => {
    voo.remove();
    modal.classList.remove("voando");
    miniatura.style.visibility = "";
  };
  const tempo = { duration: 520, fill: "both" };
  miniatura.style.visibility = "hidden";
  modal.classList.add("voando");
  modal.append(voo);
  img.animate(dentro, tempo);
  voo.animate(moldura, tempo).onfinish = terminar;
  modal.addEventListener("close", terminar, { once: true });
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

const medidas = $("medidas");

function mostrarMedidas(abrir) {
  if (abrir && !medidas.open) {
    if (matchMedia("(max-width: 819px)").matches) {
      medidas.showModal();
      medidas.scrollTop = 0;
      marcarNoHistorico({ ...history.state, medidas: true });
    } else {
      medidas.show();
      $("ver-medidas").focus();
    }
  }
  if (!abrir && medidas.open) medidas.close();
  $("ver-medidas").setAttribute("aria-expanded", String(abrir));
  $("ver-medidas").textContent = abrir ? "Fechar medidas" : "Ver medidas";
}

$("ver-medidas").addEventListener("click", () => mostrarMedidas(!medidas.open));
$("fechar-medidas").addEventListener("click", () => mostrarMedidas(false));

// A foto da nova cor aparece por cima da atual, só depois de carregada.
async function trocarFoto(cor) {
  const vez = ++pedidoDeFoto;
  const quadro = $("modal-foto");
  const nova = fotoDoModal(cor);
  atualizarOutraFoto(cor);
  await nova.decode().catch(() => {});
  if (vez !== pedidoDeFoto) return;

  quadro.append(nova);
  const limpar = () => { while (nova.previousSibling) nova.previousSibling.remove(); };
  if (semMovimento.matches) return limpar();
  nova.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" }).onfinish = limpar;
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
  $("atalho-cores").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.value === cor)));
  $("campo-cor").classList.remove("falta");
  $("campo-tamanho").classList.remove("falta");

  // o botão diz qual é o próximo passo
  $("pedir").textContent =
    !cor && !tamanho ? "Escolher tamanho e cor" :
    !cor ? "Escolher cor" :
    !tamanho ? "Escolher tamanho" : "Adicionar ao pedido";
  $("aviso").textContent =
    cor && tamanho ? `Tamanho ${tamanho}, cor ${cor.toLowerCase()}.` :
    cor ? `Cor ${cor.toLowerCase()}. Agora, o tamanho.` :
    tamanho ? `Tamanho ${tamanho}. Agora, a cor.` : "";
}

// O atalho sobre a foto marca a mesma cor do formulário.
$("atalho-cores").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  const opcao = botao && [...pedido.elements.cor].find((o) => o.value === botao.value);
  if (opcao && !opcao.checked) opcao.click();
});

pedido.addEventListener("change", (evento) => {
  if (evento.target.name === "cor") {
    trocarFoto(evento.target.value);
    mostrarCor(itens.find(({ peca }) => peca === pecaAberta), evento.target.value); // o card acompanha
  }
  atualizarPedido();
  guardarEscolhas(pecaAberta, escolhas());
});

pedido.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const { cor, tamanho } = escolhas();

  if (cor && tamanho) {
    adicionar(pecaAberta, tamanho, cor);
    return;
  }

  // Diz o que falta e leva a pessoa até lá.
  $("aviso").textContent = !cor && !tamanho ? "Escolha o tamanho e a cor." : !cor ? "Escolha a cor." : "Escolha o tamanho.";
  $("campo-cor").classList.toggle("falta", !cor);
  $("campo-tamanho").classList.toggle("falta", !tamanho);
  const campo = $(tamanho ? "campo-cor" : "campo-tamanho");
  campo.scrollIntoView({ block: "center", behavior: semMovimento.matches ? "auto" : "smooth" });
  campo.querySelector("input").focus({ preventScroll: true });
});

$("fechar").addEventListener("click", () => modal.close());
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) modal.close();
});

/* ---------- Lista do pedido ---------- */

const lista = $("lista");

// Fica guardada neste aparelho. Peças, tamanhos ou cores que saíram da loja são descartados.
let itensPedido = [];
try {
  itensPedido = JSON.parse(localStorage.getItem("lume-pedido")).filter((item) => {
    const peca = PECAS.find((p) => p.id === item.id);
    return peca?.tamanhos.includes(item.tamanho) && peca.cores.includes(item.cor) && item.qtd > 0;
  });
} catch {}

function somarPedido() {
  const linhas = itensPedido.map((item) => ({ ...item, peca: PECAS.find((p) => p.id === item.id) }));
  const pecas = linhas.reduce((soma, { peca, qtd }) => soma + peca.preco * qtd, 0);
  const frete = pecas >= FRETE_GRATIS ? 0 : FRETE;
  return { linhas, pecas, frete, total: pecas + frete, quantas: linhas.reduce((soma, { qtd }) => soma + qtd, 0) };
}

function incluir(peca, tamanho, cor) {
  const igual = itensPedido.find((item) => item.id === peca.id && item.tamanho === tamanho && item.cor === cor);
  if (igual) igual.qtd++;
  else itensPedido.push({ id: peca.id, tamanho, cor, qtd: 1 });
}

function adicionar(peca, tamanho, cor) {
  incluir(peca, tamanho, cor);
  salvarPedido();
  // a lista ocupa o lugar da peça: "voltar" leva direto à página
  if (history.state?.peca) history.replaceState({ lista: true }, "");
  modal.close();
  abrirLista();
}

/* ---------- As duas peças de uma combinação ---------- */

// O botão diz as peças e as cores da foto: data-duas="id:Cor,id:Cor". Aqui a pessoa só escolhe os tamanhos.
const duas = $("duas");
const botoesDuas = [...document.querySelectorAll("[data-duas]")];
let pecasDuas = [];

function abrirDuas(indice) {
  pecasDuas = botoesDuas[indice].dataset.duas.split(",").map((parte) => {
    const [id, cor] = parte.split(":");
    return { peca: PECAS.find((p) => p.id === id), cor };
  });
  $("duas-pecas").replaceChildren(...pecasDuas.map(({ peca, cor }, i) => {
    const foto = criarFoto(peca, cor, "84px");
    foto.alt = "";
    const tamanhos = criar("fieldset", {}, criar("legend", { className: "so-leitor", textContent: `Tamanho: ${peca.nome}` }),
      criar("div", { className: "opcoes" }, ...peca.tamanhos.map((t) => criarOpcao(`tamanho-${i}`, t))));
    tamanhos.querySelectorAll("input").forEach((opcao) => { opcao.checked = guardadas[peca.id]?.tamanho === opcao.value; });
    return criar("li", {},
      criar("div", { className: "lista-foto" }, foto),
      criar("div", { className: "lista-texto" },
        criar("strong", { textContent: peca.nome }),
        criar("span", { textContent: `Cor ${cor.toLowerCase()}` }),
        criar("span", { textContent: dinheiro.format(peca.preco) })),
      tamanhos);
  }));
  atualizarDuas();
  duas.showModal();
  duas.scrollTop = 0;
  $("duas-titulo").focus();
  marcarNoHistorico({ duas: indice });
}

const tamanhosDuas = () => pecasDuas.map((_, i) => new FormData($("duas-pedido")).get(`tamanho-${i}`));
const faltaDuas = () => pecasDuas.filter((_, i) => !tamanhosDuas()[i]).map(({ peca }) => peca.nome.toLowerCase());

function atualizarDuas() {
  const falta = faltaDuas();
  $("duas-pecas").querySelectorAll(".falta").forEach((campo) => campo.classList.remove("falta"));
  $("duas-aviso").textContent = falta.length === 1 ? `Falta o tamanho: ${falta[0]}.` : "";
  $("duas-pedir").textContent = falta.length === 2 ? "Escolher os tamanhos" : falta.length ? "Escolher o outro tamanho"
    : `Adicionar as duas: ${dinheiro.format(pecasDuas.reduce((soma, { peca }) => soma + peca.preco, 0))}`;
}

$("duas-pedido").addEventListener("change", () => {
  tamanhosDuas().forEach((tamanho, i) => { if (tamanho) guardarEscolhas(pecasDuas[i].peca, { tamanho }); });
  atualizarDuas();
});

$("duas-pedido").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const tamanhos = tamanhosDuas();
  const falta = faltaDuas();
  if (falta.length) {
    // diz o que falta e leva a pessoa até lá
    $("duas-aviso").textContent = falta.length === 2 ? "Escolha o tamanho de cada peça." : `Falta o tamanho: ${falta[0]}.`;
    const campos = [...$("duas-pecas").querySelectorAll("fieldset")];
    campos.forEach((campo, i) => campo.classList.toggle("falta", !tamanhos[i]));
    const campo = campos.find((_, i) => !tamanhos[i]);
    campo.scrollIntoView({ block: "center", behavior: semMovimento.matches ? "auto" : "smooth" });
    campo.querySelector("input").focus({ preventScroll: true });
    return;
  }
  pecasDuas.forEach(({ peca, cor }, i) => incluir(peca, tamanhos[i], cor));
  salvarPedido();
  if (history.state?.duas !== undefined) history.replaceState({ lista: true }, "");
  duas.close();
  abrirLista();
});

botoesDuas.forEach((botao, i) => botao.addEventListener("click", () => abrirDuas(i)));
$("fechar-duas").addEventListener("click", () => duas.close());
duas.addEventListener("click", (evento) => { if (evento.target === duas) duas.close(); });

/* ---------- Guardar e desenhar o pedido ---------- */

function salvarPedido() {
  try { localStorage.setItem("lume-pedido", JSON.stringify(itensPedido)); } catch {}
  desenharPedido();
}

function mudarQuantidade(indice, soma) {
  itensPedido[indice].qtd += soma;
  if (itensPedido[indice].qtd < 1) itensPedido.splice(indice, 1);
  salvarPedido();
  // a lista foi refeita: devolve o foco ao mesmo botão
  const linha = $("lista-pecas").children[indice];
  (linha?.querySelector(soma > 0 ? ".mais" : ".menos") || $("lista-titulo")).focus();
}

function desenharPedido() {
  const { linhas, pecas, frete, total, quantas } = somarPedido();
  const vazio = !quantas;

  document.querySelectorAll("[data-ver-pedido]").forEach((botao) => { botao.hidden = vazio; });
  document.documentElement.classList.toggle("tem-pedido", !vazio);
  document.querySelector(".topo [data-ver-pedido]").textContent = `Pedido (${quantas})`;
  $("barra-pedido").replaceChildren(
    criar("span", { textContent: `Ver pedido (${quantas})` }), " ", criar("span", { textContent: dinheiro.format(pecas) }));

  $("lista-pecas").replaceChildren(...linhas.map(({ peca, tamanho, cor, qtd }, i) => {
    const foto = criarFoto(peca, cor, "84px");
    foto.alt = "";
    const descricao = `${peca.nome}, tamanho ${tamanho}, cor ${cor.toLowerCase()}`;
    const botao = (classe, texto, rotulo, soma) => {
      const b = criar("button", { type: "button", className: classe, textContent: texto });
      b.setAttribute("aria-label", `${rotulo}: ${descricao}`);
      b.addEventListener("click", () => mudarQuantidade(i, soma));
      return b;
    };
    return criar("li", {},
      criar("div", { className: "lista-foto" }, foto),
      criar("div", { className: "lista-texto" },
        criar("strong", { textContent: peca.nome }),
        criar("span", { textContent: `Tamanho ${tamanho}, cor ${cor.toLowerCase()}` }),
        criar("span", { textContent: dinheiro.format(peca.preco * qtd) }),
        criar("div", { className: "quantidade" },
          botao("menos", "−", "Tirar uma", -1), criar("span", { textContent: qtd }), botao("mais", "+", "Mais uma", 1),
          botao("tirar", "Tirar", "Tirar do pedido", -qtd))));
  }));

  $("contas").replaceChildren(...[
    ["Peças", dinheiro.format(pecas)],
    ["Frete", frete ? dinheiro.format(frete) : "Grátis"],
    ["Total", dinheiro.format(total)]
  ].map(([nome, valor]) => criar("div", {}, criar("dt", { textContent: nome }), criar("dd", { textContent: valor }))));
  desenharFicha(linhas, pecas);
  $("lista-vazia").hidden = !vazio;
  $("contas").hidden = vazio;
  $("enviar").hidden = vazio;
}

// A ficha de "Como pedir": as duas últimas peças do pedido, ou o convite para começar.
function desenharFicha(linhas, pecas) {
  $("ficha-vazia").hidden = linhas.length > 0;
  if (!linhas.length) return $("ficha").replaceChildren(criar("p", { textContent: "Ele começa aqui. Escolha a primeira peça." }));
  const outras = linhas.length - 2;
  $("ficha").replaceChildren(
    criar("ul", {}, ...linhas.slice(-2).map(({ peca, tamanho, cor, qtd }) => {
      const foto = criarFoto(peca, cor, "60px");
      foto.alt = "";
      foto.loading = "lazy";
      return criar("li", {}, foto, criar("div", {},
        criar("strong", { textContent: qtd > 1 ? `${qtd}x ${peca.nome}` : peca.nome }), `Tamanho ${tamanho}, cor ${cor.toLowerCase()}`));
    })),
    ...(outras > 0 ? [criar("p", { textContent: outras === 1 ? "E mais uma peça." : `E mais ${outras} peças.` })] : []),
    criar("p", { className: "ficha-total" }, criar("span", { textContent: "Peças" }), criar("span", { textContent: dinheiro.format(pecas) })));
}

function escreverMensagem() {
  const { linhas, frete, total } = somarPedido();
  return ["Oi! Quero pedir:",
    ...linhas.map(({ peca, tamanho, cor, qtd }) =>
      `${qtd}x ${peca.nome}, tamanho ${tamanho}, cor ${cor.toLowerCase()}: ${dinheiro.format(peca.preco * qtd)}`),
    `Frete: ${frete ? dinheiro.format(frete) : "grátis"}`,
    `Total: ${dinheiro.format(total)}`].join("\n");
}

let listaAbertaEm = 0;

function abrirLista() {
  if (lista.open) return;
  listaAbertaEm = performance.now();
  lista.showModal();
  lista.scrollTop = 0;
  $("lista-titulo").focus();
  marcarNoHistorico({ lista: true });
}

document.querySelectorAll("[data-ver-pedido]").forEach((botao) => botao.addEventListener("click", abrirLista));
$("fechar-lista").addEventListener("click", () => lista.close());
$("continuar").addEventListener("click", () => {
  // nasce onde estava "Adicionar ao pedido": ignora o segundo toque de um toque duplo
  if (performance.now() - listaAbertaEm > 500) lista.close();
});
lista.addEventListener("click", (evento) => { if (evento.target === lista) lista.close(); });
// Se o pedido ficou vazio, o botão que abriu a lista sumiu: o foco vai para o que está na tela.
lista.addEventListener("close", () => setTimeout(() => {
  const atual = document.activeElement;
  if (itensPedido.length || (atual !== document.body && atual.checkVisibility())) return;
  const naTela = [...document.querySelectorAll("main button, main a, .rodape a")].find((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return el.checkVisibility({ visibilityProperty: true }) && top >= 0 && bottom <= innerHeight;
  });
  (naTela || $("filtros").querySelector("[aria-pressed=true]")).focus({ preventScroll: true });
}));
$("enviar").addEventListener("click", () => {
  const comNumero = LINK_PEDIDO.startsWith("https://wa.me/");
  window.open(comNumero ? `${LINK_PEDIDO}?text=${encodeURIComponent(escreverMensagem())}` : LINK_PEDIDO, "_blank", "noopener");
});

// Na capa, o pedido fica no menu do topo; depois dela, em uma barra embaixo.
new IntersectionObserver(([entrada]) => {
  $("barra-pedido").classList.toggle("na-capa", entrada.intersectionRatio > 0.2);
}, { threshold: [0, 0.2, 0.4] }).observe(hero);

// No celular, a barra recua enquanto o botão do pôster passa pelo lugar dela (os 12% de baixo da tela).
new IntersectionObserver(([entrada]) => {
  $("barra-pedido").classList.toggle("recuada", entrada.isIntersecting);
}, { rootMargin: "-88% 0px 0px 0px" }).observe(document.querySelector(".poster .comprar"));

desenharPedido();

/* ---------- Encaixe das telas, só no computador ---------- */

// Capa, editorial, forro, "Como pedir", "Sobre nós" e contracapa ocupam uma tela cada.
// Se a rolagem para perto do começo de uma delas, a página termina o caminho.
// Só ajuda no sentido em que a pessoa já ia: quem está saindo de uma tela não é puxado de volta.
// A exceção é a sobra: se faltou ou passou só um fio da tela, ela se acerta.
const telas = document.querySelectorAll(".hero, .editorial, .forro, .como-pedir, .carta, .monte");
const telaLarga = matchMedia("(min-width: 820px) and (hover: hover)");
let parada = scrollY; // onde a página estava antes deste movimento
let rolando = false; // a pessoa rolou (e não um link ou filtro)

addEventListener("wheel", (evento) => { if (!evento.ctrlKey) rolando = true; }, { passive: true });
addEventListener("keydown", (evento) => {
  if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(evento.key)) rolando = "tecla";
});
addEventListener("pointerdown", (evento) => { rolando = evento.target === document.documentElement; }); // barra de rolagem

function encaixar() {
  const andou = scrollY - parada;
  parada = scrollY;
  if (!rolando || !andou) return;
  const porTecla = rolando === "tecla"; // as setas andam pouco: acertar a sobra não as deixaria sair do lugar
  rolando = false;
  if (!telaLarga.matches || document.querySelector("dialog:modal")) return;

  const sentido = Math.sign(andou);
  for (const tela of telas) {
    const margem = parseFloat(getComputedStyle(tela).scrollMarginTop) || 0; // a carta para um pouco abaixo do topo
    let { top } = tela.getBoundingClientRect();
    // o forro fica parado por um trecho: quem volta de baixo encaixa no fim dele, com a aba ainda aberta
    if (sentido < 0 && top < 0 && tela.matches(".segura")) top += tela.offsetHeight - innerHeight;
    const falta = (top - margem) * sentido; // negativo: passou do começo
    const faltava = falta + Math.abs(andou);
    if (Math.abs(falta) < 2) continue; // já está encaixada
    const sobra = !porTecla && Math.abs(falta) < innerHeight * 0.06;
    if (faltava < 3 && !sobra) continue; // saiu dela agora
    if (falta < innerHeight * 0.25 && falta > innerHeight * -0.12) {
      scrollTo({ top: Math.ceil(scrollY + falta * sentido + 0.5), behavior: semMovimento.matches ? "instant" : "smooth" });
      return;
    }
  }
}

if ("onscrollend" in window) {
  addEventListener("scrollend", encaixar);
} else {
  let espera;
  addEventListener("scroll", () => { clearTimeout(espera); espera = setTimeout(encaixar, 150); }, { passive: true });
}

/* ---------- Voltar do celular e do navegador ---------- */

// O "voltar" fecha só o que está aberto (peça, medidas ou pedido), sem sair da página.
// Abrir cria um passo no histórico; fechar de outro jeito desfaz esse passo.
let desfazendo = false;

function marcarNoHistorico(estado) {
  const atual = history.state;
  if (desfazendo || JSON.stringify(atual) === JSON.stringify(estado)) return;
  // se outra janela acabou de fechar, aproveita o passo dela; as medidas ficam sobre a peça
  if ((atual?.peca || atual?.lista || atual?.duas !== undefined) && !estado.medidas) return history.replaceState(estado, "");
  // ao fechar, a página fica onde está, mesmo se o endereço tiver #roupas ou #sobre
  history.scrollRestoration = "manual";
  history.pushState(estado, "");
  history.scrollRestoration = "auto";
}

function acertarJanelas() {
  const estado = history.state || {};
  const peca = PECAS.find((p) => p.id === estado.peca);
  if (!estado.medidas && medidas.matches(":modal")) mostrarMedidas(false);
  if (!estado.lista && lista.open) lista.close();
  if (!peca && modal.open) modal.close();
  if (estado.duas === undefined && duas.open) duas.close();
  if (botoesDuas[estado.duas] && !duas.open) abrirDuas(estado.duas);
  if (peca && !modal.open) abrirModal(peca, null, estado.daCapa);
  if (peca && estado.medidas) mostrarMedidas(true);
  if (estado.lista) abrirLista();
}

function aoFechar(janela, chave) {
  janela.addEventListener("close", () => {
    if (janela.open || desfazendo || history.state?.[chave] === undefined) return;
    desfazendo = true;
    history.back();
  });
}
aoFechar(modal, "peca");
aoFechar(lista, "lista");
aoFechar(duas, "duas");
aoFechar(medidas, "medidas");
medidas.addEventListener("close", () => { if (!medidas.open) mostrarMedidas(false); }); // fechou com Esc

addEventListener("popstate", () => {
  if (!desfazendo) return acertarJanelas();
  desfazendo = false;
  // abriu outra janela logo depois de fechar
  if (lista.open) marcarNoHistorico({ lista: true });
  else if (modal.open && history.state?.peca !== pecaAberta.id) marcarNoHistorico({ peca: pecaAberta.id, daCapa: verEstudio });
});

acertarJanelas(); // ao recarregar a página com algo aberto, ele volta aberto

// Ao recarregar, o navegador volta para onde a pessoa estava. Com rolagem suave ele animaria essa volta
// e poderia guardar uma posição do meio do caminho; por isso ela só é ligada depois.
function ligarRolagemSuave() { setTimeout(() => document.documentElement.classList.add("pronta"), 100); }
if (document.readyState === "complete") ligarRolagemSuave();
else addEventListener("load", ligarRolagemSuave);

document.querySelectorAll("[data-abrir]").forEach((botao) => {
  botao.addEventListener("click", () => {
    const item = itens.find(({ peca }) => peca.id === botao.dataset.abrir);
    const { cor } = botao.dataset; // o botão pode pedir a cor que aparece na foto
    if (cor) {
      guardarEscolhas(item.peca, { cor });
      mostrarCor(item, cor);
    }
    const foto = $(botao.dataset.foto); // nas combinações, a foto da página cresce até a janela
    abrirModal(item.peca, foto, !foto);
  });
});

/* ---------- Faça a sua capa ---------- */

// Uma capa por peça. A foto e o recorte da modelo ficam em /imagens/capas
// (id + ".webp" e id + "-modelo.webp"). Cada chamada tem título e complemento;
// duas são sorteadas a cada vez.
// "pagina": fundo e letras da seção, tirados da foto. O fundo é sempre claro, para se separar da carta azul e do rodapé vinho.
const CAPAS = [
  { id: "casaco-cinza", pagina: ["--cinza-casaco", "--verde-garrafa"], tintaEdicao: "--giz", tinta: "--verde-garrafa", falas: [
    ["Cinza nada básico", "vai com o armário inteiro"],
    ["Longo e marcante", "com cinto para fechar"],
    ["Cabe um tricô", "e ainda sobra espaço"],
    ["Abotoe duas vezes", "ou jogue nos ombros"]
  ] },
  { id: "blazer-um-botao", pagina: ["--pedra", "--vinho"], fundo: "--vinho", tinta: "--giz", corpo: "13cqw", falas: [
    ["Ombro que se impõe", "e cintura marcada"],
    ["Um botão dourado", "e mais nada"],
    ["Fechado, é o look", "aberto, é o começo dele"],
    ["Preto resolve", "de dia e à noite"]
  ] },
  { id: "calca-branca", pagina: ["--marfim", "--verde-garrafa"], fundo: "--verde-garrafa", tinta: "--marfim", falas: [
    ["Ande como quem chega", "perna ampla, passo leve"],
    ["Cintura lá em cima", "perna ampla até o tornozelo"],
    ["Conforto com pose", "para o dia inteiro"],
    ["Salto ou tênis?", "os dois"]
  ] },
  { id: "blazer-off-white", pagina: ["--marfim", "--azul-cobalto"], tinta: "--azul-cobalto", falas: [
    ["Cintura no lugar", "um botão resolve"],
    ["Sorria, é off-white", "clareia qualquer look"],
    ["Reunião às nove", "festa às nove da noite"],
    ["Alfaiataria leve", "sem cara de escritório"]
  ] },
  { id: "casaco-rosado", pagina: ["--rosa-antigo", "--vinho"], fundo: "--vinho", tinta: "--rosa-antigo", falas: [
    ["Rosa também é neutro", "combina com quase tudo"],
    ["O forro rouba a cena", "coral, a cada passo"],
    ["Frio com charme", "bolsos grandes e gola alta"],
    ["Entre e fique", "ninguém vai querer tirar"]
  ] },
  { id: "sobretudo-camel", pagina: ["--camel", "--vinho"], tinta: "--vinho", falas: [
    ["Camel para sempre", "não sai do armário"],
    ["Uma camada só", "e o frio está resolvido"],
    ["Vista e saia", "ele faz o look sozinho"],
    ["Mãos nos bolsos", "pose pronta"]
  ] },
  { id: "blazer-branco", pagina: ["--giz", "--azul-cobalto"], fundo: "--azul-cobalto", corpo: "12cqw", tinta: "--giz", falas: [
    ["Branco que ilumina", "do café da manhã ao jantar"],
    ["Manga para mostrar", "franzida, com laço no punho"],
    ["Aberto ou fechado", "fica bonito dos dois jeitos"],
    ["Um só, muitos looks", "com jeans ou alfaiataria"]
  ] },
  { id: "calca-alfaiataria", pagina: ["--areia", "--vinho"], tinta: "--vinho", corpo: "8.8cqw", falas: [
    ["Vinco no lugar", "do cós até a barra"],
    ["Conjunto ou solo", "o blazer é do mesmo tom"],
    ["Cintura no alto", "perna ampla até o chão"],
    ["Um tom só", "e está pronta"]
  ] },
  { id: "casaco-camel", pagina: ["--rosa-antigo", "--verde-garrafa"], tinta: "--rosa-antigo", falas: [
    ["Nos ombros, sim", "o jeito mais bonito de usar"],
    ["Lapela de respeito", "com bolsos de aba"],
    ["Do verde ao preto", "combina com tudo"],
    ["Fique mais um pouco", "a noite pede casaco"]
  ] }
];

const sortear = (lista) => lista.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((par) => par[1]);
const mesa = $("mesa");
let fila = [...CAPAS];
let revista = null;
let capaMontada = null;
let montando = false;

function criarRevista(capa) {
  const peca = PECAS.find((p) => p.id === capa.id);
  const [primeira, ...resto] = peca.nome.split(" ");
  const foto = criar("img", { src: `imagens/capas/${capa.id}.webp`, alt: `Capa da Lume com ${peca.nome.toLowerCase()}` });
  const modelo = criar("img", { src: `imagens/capas/${capa.id}-modelo.webp`, alt: "" });
  const logo = document.querySelector(".abertura svg").cloneNode(true);
  logo.setAttribute("class", "revista-logo");
  logo.setAttribute("aria-hidden", "true");

  const folha = criar("article", { className: "revista" }, foto, logo, modelo,
    criar("ul", { className: "revista-chamadas" }, ...sortear(capa.falas).slice(0, 2).map(([titulo, texto]) =>
      criar("li", {}, criar("strong", { textContent: titulo }), " ", criar("span", { textContent: texto })))),
    criar("p", { className: "revista-nome" }, criar("span", { textContent: primeira }), " ", criar("span", { textContent: resto.join(" ") })),
    criar("p", { className: "revista-edicao", textContent: "Edição 01" }));
  folha.style.setProperty("--tinta", `var(${capa.tinta})`);
  folha.style.setProperty("--fundo", `var(${capa.fundo || "--giz"})`); // cor do verso da folha
  if (capa.corpo) folha.style.setProperty("--corpo", capa.corpo);
  if (capa.tintaEdicao) folha.style.setProperty("--tinta-edicao", `var(${capa.tintaEdicao})`);
  return { folha, peca, capa, pronta: Promise.all([foto.decode(), modelo.decode()]).catch(() => {}) };
}

// Todas as capas aparecem antes de alguma repetir.
function proximaCapa() {
  if (!fila.length) {
    fila = sortear(CAPAS);
    if (fila[0] === capaMontada) fila.push(fila.shift());
  }
  return criarRevista(fila.shift());
}

// Encosta a moldura em pixels inteiros da tela, para a folha nascer exatamente sobre a capa.
function assentarMesa() {
  mesa.style.left = mesa.style.top = "0px";
  const { left, top, width } = mesa.getBoundingClientRect();
  mesa.style.perspective = `${width * 2.6}px`; // sempre ligada: ligar só na virada redesenharia a capa
  const passo = passoInteiro();
  const sobra = (v) => Math.round(v / passo) * passo - v;
  mesa.style.left = `${sobra(left + scrollX)}px`;
  mesa.style.top = `${sobra(top + scrollY)}px`;
}
addEventListener("resize", assentarMesa);

let proxima = null;
async function montarCapa(avisar) {
  if (montando) return;
  montando = true;
  const nova = proxima || proximaCapa();
  await nova.pronta;

  const sai = revista;
  revista = nova.folha;
  capaMontada = nova.capa;
  mesa.prepend(nova.folha);
  assentarMesa();

  // a página acompanha a capa; as cores passam de uma para a outra enquanto a folha vira
  const pagina = $("monte");
  pagina.classList.toggle("mudando", Boolean(sai) && !semMovimento.matches);
  pagina.style.setProperty("--fundo", `var(${nova.capa.pagina[0]})`);
  pagina.style.setProperty("--tinta", `var(${nova.capa.pagina[1]})`);
  $("ver-peca").textContent = `Ver ${nova.peca.tipo === "Calças" ? "a" : "o"} ${nova.peca.nome.toLowerCase()}`;
  $("ver-peca").onclick = () => abrirModal(nova.peca, null, true);
  if (avisar) $("monte-aviso").textContent = `Capa com ${nova.peca.nome.toLowerCase()}`;

  // a mesma folha de papel do hero
  if (sai && !semMovimento.matches) {
    const { folha, sombra, animar } = criarFolha(sai, false, mesa);
    folha.style.setProperty("--fundo", sai.style.getPropertyValue("--fundo"));
    sai.remove();
    mesa.append(sombra, folha);
    const animacao = animar();
    const parar = () => animacao.finish();
    addEventListener("resize", parar);
    await animacao.finished.catch(() => {});
    removeEventListener("resize", parar);
    folha.remove();
    sombra.remove();
  } else {
    sai?.remove();
  }
  pagina.classList.remove("mudando");
  assentarMesa();
  proxima = proximaCapa(); // já carrega a seguinte
  montando = false;
}

$("montar").addEventListener("click", () => montarCapa(true));

// As fotos das capas só são baixadas quando a pessoa chega perto desta parte.
new IntersectionObserver((entradas, observador) => {
  if (!entradas.some((e) => e.isIntersecting)) return;
  observador.disconnect();
  montarCapa(false);
}, { rootMargin: "600px" }).observe(mesa);

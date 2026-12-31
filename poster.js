// Pôster desdobrável da calça ampla. No computador ele vira uma página dupla, de uma borda à outra da tela.
// Sem este arquivo, sem o GSAP ou com "reduzir movimento", a página mostra o pôster aberto (o do index.html).
//
// As medidas estão em "k": a foto tem 24k de largura e 32k de altura (--k, no style.css).
// Assim cada dobra cai em um pixel inteiro e acompanha a tela sem recalcular nada aqui.
(() => {
  const poster = document.querySelector(".poster");
  if (!poster || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const tela = poster.querySelector(".poster-tela");
  const folha = poster.querySelector(".poster-folha");
  const pagina = folha.querySelector(".poster-pagina");
  const vincos = folha.querySelector(".poster-vincos");
  const sapato = folha.querySelector(".poster-sapato");
  const lugar = poster.querySelector(".poster-lugar"); // não se mexe: é por ele que a rolagem é medida
  const acao = poster.querySelector(".poster-acao");
  const notas = poster.querySelectorAll(".poster-notas li");

  const FAIXAS = 5; // cada dobra é feita de 5 faixas presas uma na outra, para o papel se curvar
  const ALTO = 33.6; // altura do papel, no celular: a mesma --alto do style.css
  const CINTURA = 18; // altura do vinco de cima, no celular
  const BARRA = 30; // altura do vinco de baixo, no celular
  const FECHADA = 174; // graus. Não chega a 180: papel dobrado sempre fica um pouco levantado
  const DEITADA = 95; // a dobra sai de trás do papel; antes disso ela não aparece
  const CURVA = 26; // graus que a borda solta atrasa em relação ao vinco

  const k = (n) => `calc(var(--k) * ${n})`;
  const naFoto = (n) => `calc(var(--esq) + var(--k) * ${n})`; // de um ponto da foto para um ponto da página

  // lado: para onde a dobra cresce a partir do vinco. sombra: quanto a frente e o verso escurecem no meio do caminho.
  const DOBRAS = {
    // no computador, a primeira de cada lado completa a foto e a segunda vai até a borda da tela
    esquerda: { x: naFoto(0), y: "0px", w: k(7), h: "var(--alto)", lado: "esquerda", de: DEITADA, curva: CURVA, sombra: [0.55, 0.55] },
    esquerda2: { x: "0px", y: "0px", w: "var(--esq)", h: "var(--alto)", lado: "esquerda", de: DEITADA, curva: CURVA, sombra: [0.55, 0.55] },
    direita: { x: naFoto(19), y: "0px", w: k(5), h: "var(--alto)", lado: "direita", de: DEITADA, curva: CURVA, sombra: [0.4, 0.4] },
    direita2: { x: naFoto(24), y: "0px", w: "var(--dir)", h: "var(--alto)", lado: "direita", de: DEITADA, curva: CURVA, sombra: [0.4, 0.4] },
    // no celular
    barra: { x: "0px", y: k(BARRA), w: k(24), h: k(ALTO - BARRA), lado: "baixo", de: FECHADA, curva: 34, sombra: [0.42, 0.2] },
    cima: { x: "0px", y: k(0), w: k(24), h: k(CINTURA), lado: "cima", de: DEITADA, curva: CURVA, sombra: [0.55, 0], comModelo: true }
  };
  const LADOS = {
    esquerda: { eixo: "rotationY", sinal: -1, origem: "100% 50%", volta: true },
    direita: { eixo: "rotationY", sinal: 1, origem: "0% 50%" },
    baixo: { eixo: "rotationX", sinal: 1, origem: "50% 0%" },
    cima: { eixo: "rotationX", sinal: 1, origem: "50% 100%", volta: true }
  };

  const div = (classe, ...filhos) => {
    const el = document.createElement("div");
    el.className = classe;
    el.append(...filhos);
    return el;
  };
  const colocar = (el, left, top, width, height) => Object.assign(el.style, { left, top, width, height });

  // Um pedaço da página, com a foto e o título no lugar. As imagens são as mesmas: nada é baixado de novo.
  function pedaco(x, y, comModelo) {
    const copia = pagina.cloneNode(true);
    copia.querySelector("[id]").removeAttribute("id");
    copia.querySelector(".poster-foto").alt = "";
    if (!comModelo) copia.querySelector(".poster-modelo").remove(); // só faz falta onde passa na frente das letras
    copia.style.left = `calc(var(--sobra, 0px) - (${x}))`;
    copia.style.top = `calc(var(--sobra, 0px) - (${y}))`;
    return copia;
  }

  function criarDobra({ x, y, w, h, lado, de, curva, sombra, comModelo }) {
    const { eixo, sinal, origem, volta } = LADOS[lado];
    const deitada = eixo === "rotationX";
    const fatia = `(${deitada ? h : w}) / ${FAIXAS}`;
    const raiz = div(`poster-dobra ${lado}`);
    colocar(raiz, x, y, w, h);

    const faixas = [];
    let presa = raiz;
    for (let i = 0; i < FAIXAS; i++) {
      // a primeira faixa encosta no vinco; as outras, na borda da anterior
      const passo = `calc(${fatia} * ${i ? (volta ? -1 : 1) : (volta ? FAIXAS - 1 : 0)})`;
      const na = `(${deitada ? y : x}) + ${fatia} * ${volta ? FAIXAS - 1 - i : i}`; // lugar da faixa na página

      const luz = () => [div("poster-luz perto"), div("poster-luz longe")];
      const luzes = [luz(), luz()];
      const frente = div("poster-face frente", deitada ? pedaco(x, na, comModelo) : pedaco(na, y, comModelo), ...luzes[0]);
      const verso = div("poster-face verso", ...luzes[1]);
      const faixa = div("poster-faixa", frente, verso);
      if (deitada) colocar(faixa, "0px", passo, "100%", `calc(${fatia})`);
      else colocar(faixa, passo, "0px", `calc(${fatia})`, "100%");
      faixa.style.transformOrigin = origem;
      presa.append(faixa);
      presa = faixa;
      faixas.push({
        girar: gsap.quickSetter(faixa, eixo, "deg"),
        luzes: luzes.map((par) => par.map((el) => gsap.quickSetter(el, "opacity")))
      });
    }

    // t: 0 dobrada, 1 aberta. A borda solta atrasa um pouco em relação ao vinco.
    // apoio: quanto já girou a dobra em que esta está presa. Devolve o giro da borda solta.
    const posar = (t, apoio = 0) => {
      const giro = de * (1 - t);
      const cede = curva * Math.sin(Math.PI * t);
      const escuro = (borda) => Math.abs(Math.sin(((giro + cede * borda / FAIXAS) * Math.PI) / 180));
      faixas.forEach(({ girar, luzes }, i) => {
        girar(sinal * (i ? cede / FAIXAS : giro - apoio));
        luzes.forEach(([perto, longe], face) => {
          perto(sombra[face] * escuro(i));
          longe(sombra[face] * escuro(i + 1));
        });
      });
      return giro + cede * (FAIXAS - 1) / FAIXAS;
    };
    posar(0);
    return { raiz, posar, ponta: presa };
  }

  // A segunda dobra nasce na borda solta da primeira e anda junto com ela.
  function prender(primeira, segunda, lado) {
    colocar(segunda.raiz, lado === "esquerda" ? "calc(var(--esq) * -1)" : "100%", "0px", `var(--${lado === "esquerda" ? "esq" : "dir"})`, "100%");
    primeira.ponta.append(segunda.raiz);
    return (t1, t2) => segunda.posar(t2, primeira.posar(t1));
  }

  const suave = gsap.parseEase("sine.inOut");
  // Quanto a dobra já aparece de frente (0 a 1): serve para o resto acompanhar a borda do papel.
  const estende = (de) => (t) => Math.max(0, Math.cos((de * (1 - suave(t)) * Math.PI) / 180));

  function montar(emPe) {
    // o pedaço que nunca se dobra: no computador fica entre os lados, com a modelo no centro; no celular, acima da barra
    const base = emPe ? ["0px", k(CINTURA), k(24), k(BARRA - CINTURA)] : [naFoto(7), "0px", k(12), "var(--alto)"];
    const miolo = div("poster-miolo", pedaco(base[0], base[1], true));
    colocar(miolo, ...base);
    const chao = div("poster-chao");
    colocar(chao, ...base);

    // as que saem de trás ficam por baixo do miolo; a barra, por cima
    const atras = (emPe ? ["cima"] : ["esquerda", "direita"]).map((nome) => criarDobra(DOBRAS[nome]));
    const barra = emPe && criarDobra(DOBRAS.barra);
    const sombraBarra = div("poster-projetada");
    if (barra) miolo.append(sombraBarra);
    const pecas = div("poster-pecas", chao, ...atras.map((dobra) => dobra.raiz), miolo, ...(barra ? [barra.raiz] : []));
    pecas.setAttribute("aria-hidden", "true");
    folha.prepend(pecas);
    poster.classList.add("dobravel");

    const fim = 8.2;
    const linha = gsap.timeline({
      defaults: { ease: "none" },
      onUpdate: () => {
        const aberto = linha.time() >= fim;
        if (!aberto && poster.classList.contains("aberto")) poster.classList.add("lido"); // os fios já se desenharam
        poster.classList.toggle("aberto", aberto);
        poster.classList.toggle("botao-claro", linha.time() >= fim * 0.84); // o papel verde já chegou embaixo do botão
      },
      scrollTrigger: {
        trigger: lugar, scrub: 0.3, invalidateOnRefresh: true,
        // no computador, antes disso as pernas ainda não estão na tela
        start: emPe ? "top 60%" : "top 48%",
        end: emPe ? "top 9%" : "top 10%"
      }
    });

    const abrir = (posar, inicio, duracao) => {
      const estado = { t: 0 };
      linha.fromTo(estado, { t: 0 }, { t: 1, duration: duracao, ease: suave, onUpdate: () => posar(estado.t) }, inicio);
    };

    let medir;
    if (emPe) {
      const [cima] = atras;
      const alturaK = () => folha.offsetHeight / ALTO;
      // A folha desce junto com a abertura, então o papel cresce para baixo e a borda de cima fica no lugar.
      abrir(barra.posar, 0.4, 3.6);
      abrir(cima.posar, 4.2, 4);
      linha
        .fromTo(sombraBarra, { opacity: 1 }, { opacity: 0, duration: 2.52, ease: "sine.in" }, 0.94)
        .set(sapato, { visibility: "visible" }, 4)
        .set(cima.raiz, { visibility: "visible" }, 4.2)
        .fromTo(folha, { yPercent: (-CINTURA / ALTO) * 100 }, { yPercent: 0, duration: 4, ease: estende(DEITADA) }, 4.2)
        .fromTo(acao, { y: () => (BARRA - CINTURA - ALTO) * alturaK() }, { y: () => -CINTURA * alturaK(), duration: 3.6, ease: estende(FECHADA) }, 0.4)
        .fromTo(acao, { y: () => -CINTURA * alturaK() }, { y: 0, duration: 4, ease: estende(DEITADA), immediateRender: false }, 4.2);
      notas.forEach((nota, i) => {
        linha.fromTo(nota, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, fim + 0.05 + i * 0.12);
      });
      linha.to({}, { duration: 0.4 }); // uma pausa com tudo pronto
    } else {
      medir = () => tela.style.setProperty("--largura", `${poster.clientWidth}px`);
      medir();
      ScrollTrigger.addEventListener("refreshInit", medir);

      // Os dois lados abrem juntos. A segunda dobra começa antes de a primeira terminar: parece um movimento só.
      const lados = ["esquerda", "direita"].map((lado, i) => prender(atras[i], criarDobra(DOBRAS[`${lado}2`]), lado));
      const trecho = (t, de, ate) => suave(gsap.utils.clamp(0, 1, (t - de) / (ate - de)));
      const titulo = miolo.querySelector(".poster-titulo");
      const estado = { t: 0 };
      const posar = () => {
        const { t } = estado;
        lados.forEach((girar) => girar(trecho(t, 0, 0.72), trecho(t, 0.2, 1)));
        // no miolo, as letras saem de trás da modelo para os dois lados. Até 1,8k do centro não há letra
        const borda = `calc(50% - var(--k) * ${1.8 + 4.4 * trecho(t, 0, 0.42)})`;
        titulo.style.clipPath = `inset(0 ${borda})`;
      };
      posar();
      linha
        .fromTo(estado, { t: 0 }, { t: 1, duration: fim, onUpdate: posar }, 0)
        .set(sapato, { visibility: "visible" }, fim);
    }

    linha
      .set(pagina, { opacity: 1 }, fim) // aberta, a página inteira cobre os pedaços: não sobra emenda
      .fromTo(vincos, { opacity: 0 }, { opacity: 1, duration: 0.5 }, fim)
      .fromTo(chao, { opacity: 1 }, { opacity: 0, duration: fim - 1 }, 0.5);

    return () => {
      if (medir) ScrollTrigger.removeEventListener("refreshInit", medir);
      tela.style.removeProperty("--largura");
      pecas.remove();
      poster.classList.remove("dobravel", "aberto", "lido", "botao-claro");
    };
  }

  const mm = gsap.matchMedia();
  try {
    // as mesmas condições do style.css e do index.html
    const deitado = "(min-width: 820px) and (min-aspect-ratio: 13/10) and (min-height: 520px)";
    mm.add({ deitado, reduzir: "(prefers-reduced-motion: reduce)", sempre: "all" }, ({ conditions }) => {
      if (!conditions.reduzir) return montar(!conditions.deitado);
    });
  } catch (erro) {
    mm.revert();
    folha.querySelector(".poster-pecas")?.remove();
    poster.classList.remove("dobravel", "aberto", "lido", "botao-claro");
    console.error("O pôster ficou aberto, sem animação:", erro);
  }
})();

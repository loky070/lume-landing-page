// Pôster desdobrável da calça ampla.
// Sem este arquivo, sem o GSAP ou com "reduzir movimento", a página mostra o pôster aberto (a foto do index.html).
//
// Todas as medidas estão em "k": a folha tem 24k de largura e 32k de altura (--k, no style.css).
// Assim cada dobra cai em um pixel inteiro e acompanha a tela sem recalcular nada aqui.
(() => {
  const poster = document.querySelector(".poster");
  if (!poster || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const folha = poster.querySelector(".poster-folha");
  const foto = folha.querySelector(".poster-foto");
  const vincos = folha.querySelector(".poster-vincos");
  const lugar = poster.querySelector(".poster-lugar"); // não se mexe: é por ele que a rolagem é medida
  const acao = poster.querySelector(".poster-acao");
  const textos = poster.querySelectorAll(".poster-titulo span, .poster-notas li");

  const FAIXAS = 5; // cada dobra é feita de 5 faixas presas uma na outra, para o papel se curvar
  const CINTURA = 15; // altura do vinco horizontal
  const FECHADA = 174; // graus. Não chega a 180: papel dobrado sempre fica um pouco levantado
  const DEITADA = 95; // a parte de cima sai de trás do papel; antes disso ela não aparece

  // lado: para onde a dobra cresce a partir do vinco. sombra: quanto a frente e o verso escurecem no meio do caminho.
  const DOBRAS = {
    esquerda: { x: 0, y: CINTURA, w: 5, h: 17, lado: "esquerda", de: FECHADA, curva: 34, sombra: [0.5, 0.14] },
    direita: { x: 19, y: CINTURA, w: 5, h: 17, lado: "direita", de: FECHADA, curva: 34, sombra: [0.24, 0.34] },
    barra: { x: 0, y: 27, w: 24, h: 5, lado: "baixo", de: FECHADA, curva: 34, sombra: [0.42, 0.2] },
    cima: { x: 0, y: 0, w: 24, h: CINTURA, lado: "cima", de: DEITADA, curva: 26, sombra: [0.55, 0] }
  };
  const LADOS = {
    esquerda: { eixo: "rotationY", sinal: 1, origem: "100% 50%", passo: [-1, 0] },
    direita: { eixo: "rotationY", sinal: -1, origem: "0% 50%", passo: [1, 0] },
    baixo: { eixo: "rotationX", sinal: 1, origem: "50% 0%", passo: [0, 1] },
    cima: { eixo: "rotationX", sinal: 1, origem: "50% 100%", passo: [0, -1] }
  };

  const k = (n) => `calc(var(--k) * ${n})`;
  const div = (classe, ...filhos) => {
    const el = document.createElement("div");
    el.className = classe;
    el.append(...filhos);
    return el;
  };
  const colocar = (el, x, y, w, h) => Object.assign(el.style, { left: k(x), top: k(y), width: k(w), height: k(h) });

  // Um pedaço da foto. Todos usam o mesmo arquivo, então nada é baixado de novo.
  function pedaco(x, y) {
    const img = new Image();
    img.src = foto.currentSrc || foto.src;
    img.alt = "";
    img.style.left = `calc(var(--k) * ${-x} + var(--sobra, 0px))`;
    img.style.top = `calc(var(--k) * ${-y} + var(--sobra, 0px))`;
    return img;
  }

  function criarDobra({ x, y, w, h, lado, de, curva, sombra }) {
    const { eixo, sinal, origem, passo } = LADOS[lado];
    const deitada = eixo === "rotationX";
    const fw = deitada ? w : w / FAIXAS;
    const fh = deitada ? h / FAIXAS : h;
    const raiz = div(`poster-dobra ${lado}`);
    colocar(raiz, x, y, w, h);

    const faixas = [];
    let presa = raiz;
    for (let i = 0; i < FAIXAS; i++) {
      // a primeira faixa encosta no vinco; as outras, na borda da anterior
      const volta = passo[0] + passo[1] < 0;
      const dx = i ? passo[0] * fw : volta && !deitada ? w - fw : 0;
      const dy = i ? passo[1] * fh : volta && deitada ? h - fh : 0;
      const fx = x + (deitada ? 0 : volta ? w - fw * (i + 1) : fw * i);
      const fy = y + (deitada ? (volta ? h - fh * (i + 1) : fh * i) : 0);

      const luz = () => [div("poster-luz perto"), div("poster-luz longe")];
      const luzes = [luz(), luz()];
      const frente = div("poster-face frente", pedaco(fx, fy), ...luzes[0]);
      const verso = div("poster-face verso", ...luzes[1]);
      const faixa = div("poster-faixa", frente, verso);
      colocar(faixa, dx, dy, fw, fh);
      faixa.style.transformOrigin = origem;
      presa.append(faixa);
      presa = faixa;
      faixas.push({
        girar: gsap.quickSetter(faixa, eixo, "deg"),
        luzes: luzes.map((par) => par.map((el) => gsap.quickSetter(el, "opacity")))
      });
    }

    // t: 0 dobrada, 1 aberta. A borda solta atrasa um pouco em relação ao vinco.
    const posar = (t) => {
      const giro = de * (1 - t);
      const cede = curva * Math.sin(Math.PI * t);
      const escuro = (borda) => Math.abs(Math.sin(((giro + cede * borda / FAIXAS) * Math.PI) / 180));
      faixas.forEach(({ girar, luzes }, i) => {
        girar(sinal * (i ? cede / FAIXAS : giro));
        luzes.forEach(([perto, longe], face) => {
          perto(sombra[face] * escuro(i));
          longe(sombra[face] * escuro(i + 1));
        });
      });
    };
    posar(0);
    return { raiz, posar, de };
  }

  const suave = gsap.parseEase("sine.inOut");
  // Quanto a dobra já aparece de frente (0 a 1): serve para o resto acompanhar a borda do papel.
  const estende = (de) => (t) => Math.max(0, Math.cos((de * (1 - suave(t)) * Math.PI) / 180));

  function montar(emPe) {
    // o pedaço que nunca se dobra: no computador fica entre as abas; no celular, acima da barra
    const base = emPe ? { x: 0, y: CINTURA, w: 24, h: 12 } : { x: 5, y: CINTURA, w: 14, h: 17 };
    const miolo = div("poster-miolo", pedaco(base.x, base.y));
    colocar(miolo, base.x, base.y, base.w, base.h);

    const abas = (emPe ? ["barra"] : ["esquerda", "direita"]).map((nome) => {
      const dobra = criarDobra(DOBRAS[nome]);
      const sombra = div(`poster-projetada ${nome}`);
      miolo.append(sombra);
      return { ...dobra, sombra };
    });
    const cima = criarDobra(DOBRAS.cima);
    const chao = div("poster-chao");
    colocar(chao, base.x, base.y, base.w, base.h);
    const pecas = div("poster-pecas", chao, cima.raiz, miolo, ...abas.map((a) => a.raiz));
    pecas.setAttribute("aria-hidden", "true");
    folha.prepend(pecas);
    poster.classList.add("dobravel");

    const alturaK = () => folha.offsetHeight / 32;
    const linha = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: emPe
        ? { trigger: lugar, start: "top 60%", end: "top 9%", scrub: 0.3, invalidateOnRefresh: true }
        : { trigger: poster, start: "top top", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true }
    });

    const abrir = (dobra, inicio, duracao) => {
      const estado = { t: 0 };
      linha.fromTo(estado, { t: 0 }, { t: 1, duration: duracao, ease: suave, onUpdate: () => dobra.posar(estado.t) }, inicio);
      if (dobra.sombra) linha.fromTo(dobra.sombra, { opacity: 1 }, { opacity: 0, duration: duracao * 0.7, ease: "sine.in" }, inicio + duracao * 0.15);
    };

    let fim;
    if (emPe) {
      // A folha desce junto com a abertura, então o papel cresce para baixo e a borda de cima fica no lugar.
      abrir(abas[0], 0.4, 3.6);
      abrir(cima, 4.2, 4);
      fim = 8.2;
      linha
        .fromTo(folha, { yPercent: -CINTURA / 0.32 }, { yPercent: 0, duration: 4, ease: estende(DEITADA) }, 4.2)
        .fromTo(acao, { y: () => -20 * alturaK() }, { y: () => -15 * alturaK(), duration: 3.6, ease: estende(FECHADA) }, 0.4)
        .fromTo(acao, { y: () => -15 * alturaK() }, { y: 0, duration: 4, ease: estende(DEITADA), immediateRender: false }, 4.2);
    } else {
      // Dobrado, o pôster fica maior e no centro. Ele recua enquanto abre, até caber inteiro.
      abrir(abas[0], 0.5, 2.7);
      abrir(abas[1], 2.9, 2.7);
      abrir(cima, 5.6, 2.6);
      fim = 8.2;
      linha
        .fromTo(folha, { scale: 1.45 }, { scale: 1, duration: fim - 0.5, ease: "sine.inOut" }, 0.5)
        .fromTo(folha, { yPercent: -CINTURA / 0.64 * 1.45 }, { yPercent: 0, duration: 2.6, ease: "sine.inOut" }, 5.6);
    }

    linha
      .set(cima.raiz, { visibility: "visible" }, emPe ? 4.2 : 5.6)
      .set(foto, { opacity: 1 }, fim) // aberta, a foto inteira cobre os pedaços: não sobra emenda
      .fromTo(vincos, { opacity: 0 }, { opacity: 1, duration: 0.5 }, fim)
      .fromTo(chao, { opacity: 1 }, { opacity: 0, duration: fim - 1 }, 0.5);
    textos.forEach((texto, i) => {
      linha.fromTo(texto, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, fim + 0.05 + i * 0.12);
    });
    linha.to({}, { duration: 0.4 }); // uma pausa com tudo pronto

    return () => {
      pecas.remove();
      poster.classList.remove("dobravel");
    };
  }

  const mm = gsap.matchMedia();
  try {
    // as mesmas condições do style.css
    const deitado = "(min-width: 820px) and (min-aspect-ratio: 1/1) and (min-height: 520px)";
    mm.add({ deitado, reduzir: "(prefers-reduced-motion: reduce)", sempre: "all" }, ({ conditions }) => {
      if (!conditions.reduzir) return montar(!conditions.deitado);
    });
  } catch (erro) {
    mm.revert();
    folha.querySelector(".poster-pecas")?.remove();
    poster.classList.remove("dobravel");
    console.error("O pôster ficou aberto, sem animação:", erro);
  }
})();

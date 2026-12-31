// Combinações: três páginas duplas. A de baixo para no lugar e a seguinte passa por cima, como folhas empilhadas.
// Sem este arquivo, sem o GSAP ou com "reduzir movimento", os pares aparecem um depois do outro, parados.
(() => {
  const secao = document.querySelector(".pares");
  if (!secao || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const pares = [...secao.querySelectorAll(".par")];

  // Onde cada par começa na página. Não dá para medir o próprio par: preso, ele acompanha a tela.
  const lugar = (i) => secao.getBoundingClientRect().top + scrollY
    + pares.slice(0, i).reduce((soma, par) => soma + par.offsetHeight + parseFloat(getComputedStyle(par).marginBottom), 0);

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    // Se o par for mais alto que a tela, ele só para depois de mostrar os botões.
    const prender = () => pares.forEach((par) => { par.style.top = `${Math.min(0, innerHeight - par.offsetHeight)}px`; });
    pares.forEach((par) => par.classList.add("empilhado"));
    secao.classList.add("empilhada");
    prender();

    const sombras = pares.slice(1).map((par, i) => {
      const [esquerda, direita] = par.querySelectorAll(".par-foto");
      const sombra = document.createElement("div");
      sombra.className = "par-sombra";
      pares[i].append(sombra);
      return { i: i + 1, esquerda, direita, sombra };
    });
    const [esquerda, direita] = pares[0].querySelectorAll(".par-foto");

    // As duas fotos chegam desencontradas e se alinham quando a página encosta no topo: as peças "se encontram".
    [{ i: 0, esquerda, direita }, ...sombras].forEach(({ i, esquerda, direita, sombra }) => {
      const linha = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: { start: () => lugar(i) - innerHeight, end: () => lugar(i), scrub: true, invalidateOnRefresh: true }
      });
      linha.fromTo(esquerda, { yPercent: 14 }, { yPercent: 0 }, 0).fromTo(direita, { yPercent: 42 }, { yPercent: 0 }, 0);
      if (sombra) linha.fromTo(sombra, { opacity: 0 }, { opacity: 0.5 }, 0);
    });

    // O catálogo muda de altura com os filtros, e a barra do pedido muda a altura dos pares.
    let altura = 0;
    const medir = new ResizeObserver(() => {
      prender();
      const agora = document.body.offsetHeight;
      if (agora !== altura) ScrollTrigger.refresh(true);
      altura = agora;
    });
    [document.getElementById("roupas"), ...pares].forEach((el) => medir.observe(el));

    // Pelo teclado, o foco pode cair em um par que está coberto: a página volta até ele.
    const mostrar = ({ target }) => {
      const i = pares.findIndex((par) => par.contains(target));
      if (i < 0 || !target.matches(":focus-visible") || document.querySelector("dialog:modal")) return;
      const alvo = lugar(i) + Math.max(0, pares[i].offsetHeight - innerHeight);
      if (Math.abs(scrollY - alvo) > 2) scrollTo({ top: alvo });
    };
    secao.addEventListener("focusin", mostrar);

    return () => {
      medir.disconnect();
      secao.removeEventListener("focusin", mostrar);
      sombras.forEach(({ sombra }) => sombra.remove());
      secao.classList.remove("empilhada");
      pares.forEach((par) => { par.classList.remove("empilhado"); par.style.top = ""; });
    };
  });
})();

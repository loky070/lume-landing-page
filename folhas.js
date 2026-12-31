// Troca de seção: a de baixo sobe por cima da anterior, como a próxima folha da revista, com sombra na borda.
// As seções não saem do lugar; só o conteúdo da anterior sobe mais devagar. Sem este arquivo, sem o GSAP
// ou com "reduzir movimento", uma seção vem depois da outra.
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // [seção que chega, { o que fica para trás: quanto, em alturas de tela }]
  // O atraso começa devagar e cresce, para o botão de pedido e o preço não serem cobertos cedo demais. Também evita
  // um vão no alto da seção quando ela é menor que a tela (a carta, em celular alto).
  const TROCAS = [
    [".editorial", { ".capas": 0.22, ".miniaturas": 0.22 }],
    // do editorial para o pôster não há troca: o papel do pôster se abre sobre o mesmo marfim
    [".catalogo", {}], // o pôster não atrasa: a ponta do sapato dele fica por cima do catálogo
    [".pares", {}], // o catálogo não se mexe: é onde a pessoa compara
    [".forro", { ".par:last-child": 0.22 }],
    [".como-pedir", { ".forro-folhas": 0.22, ".forro .comprar": 0.22 }],
    [".carta", { ".como-pedir > h2": 0.22, ".passos": 0.22, ".ficha-lugar": 0.22 }],
    [".monte", { ".ola": 0.3, ".carta-papel": 0.25 }],
    [".rodape", {}] // a página acaba aqui: um atraso deixaria os botões da contracapa cobertos
  ];

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    const trocas = TROCAS.flatMap(([seletor, atrasos]) => {
      const secao = document.querySelector(seletor);
      if (!secao) return [];
      const sombra = document.createElement("div");
      sombra.className = "folha-borda";
      secao.classList.add("por-cima");
      secao.prepend(sombra);

      const partes = Object.entries(atrasos).flatMap(([alvo, quanto]) =>
        [...document.querySelectorAll(alvo)].map((el) => ({ el, quanto, mover: gsap.quickSetter(el, "y", "px") })));
      const escurecer = gsap.quickSetter(sombra, "opacity");
      const soltar = () => partes.forEach(({ el }) => gsap.set(el, { clearProps: "transform" }));
      const posar = (t) => {
        escurecer(Math.min(1, t * 2));
        if (t) partes.forEach(({ mover, quanto }) => mover(t * t * quanto * innerHeight));
        else soltar();
      };
      posar(0);
      return [{ secao, sombra, partes, posar, soltar }];
    });

    trocas.forEach(({ secao, partes, posar }) => ScrollTrigger.create({
      trigger: secao, start: "top bottom", end: "top top",
      onUpdate: ({ progress }) => posar(progress),
      onRefresh: ({ progress }) => posar(progress),
      onToggle: ({ isActive }) => partes.forEach(({ el }) => { el.style.willChange = isActive ? "transform" : ""; })
    }));

    // As outras cenas medem a página nesta hora: tudo volta ao lugar antes, e o onRefresh põe de novo.
    const largar = () => trocas.forEach(({ soltar }) => soltar());
    ScrollTrigger.addEventListener("refreshInit", largar);

    // Voltando pelo teclado, o foco pode cair em um botão já coberto: a página volta até ele aparecer.
    // (as combinações cuidam disso em pares.js)
    const mostrar = ({ target }) => {
      if (!target.matches(":focus-visible") || target.closest(".pares") || document.querySelector("dialog:modal")) return;
      const troca = trocas.find(({ partes }) => partes.some(({ el }) => el.contains(target)));
      if (!troca) return;
      const { el } = troca.partes.find(({ el }) => el.contains(target));
      const descoberta = troca.secao.getBoundingClientRect().top + scrollY - innerHeight;
      const lugar = target.getBoundingClientRect().top + scrollY - gsap.getProperty(el, "y");
      if (scrollY > descoberta) scrollTo({ top: Math.max(0, Math.min(descoberta, lugar - 80)) });
    };
    document.addEventListener("focusin", mostrar);

    return () => {
      document.removeEventListener("focusin", mostrar);
      ScrollTrigger.removeEventListener("refreshInit", largar);
      trocas.forEach(({ secao, sombra, partes, soltar }) => {
        soltar();
        partes.forEach(({ el }) => { el.style.willChange = ""; });
        secao.classList.remove("por-cima");
        sombra.remove();
      });
    };
  });
})();

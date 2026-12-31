// A ficha "Seu pedido" cai como um papel solto e assenta no lugar marcado, uma vez.
// Sem este arquivo, sem o GSAP ou com "reduzir movimento", ela já está na página.
(() => {
  const lugar = document.querySelector(".ficha-lugar");
  if (!lugar || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const ficha = lugar.querySelector(".ficha");
  let pousou = false;

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    if (pousou) return;
    const criar = (classe) => Object.assign(document.createElement("div"), { className: classe });
    const contorno = criar("ficha-contorno");
    const sombra = criar("ficha-sombra");
    lugar.prepend(contorno, sombra);
    const torta = parseFloat(getComputedStyle(lugar).getPropertyValue("--torta"));

    const limpar = () => {
      contorno.remove();
      sombra.remove();
      gsap.set(ficha, { clearProps: "transform,opacity,willChange,pointerEvents" });
    };

    // invisível, ela ainda não pode receber toque
    gsap.set(ficha, { pointerEvents: "none" });

    // desce de um lado, balança para o outro e assenta
    const queda = gsap.timeline({
      scrollTrigger: { trigger: lugar, start: "top 78%", once: true },
      onStart: () => gsap.set(ficha, { clearProps: "pointerEvents" }),
      onComplete: () => { pousou = true; limpar(); }
    });
    queda
      .fromTo(ficha, { opacity: 0, willChange: "transform" }, { opacity: 1, duration: 0.15, ease: "none" }, 0)
      .fromTo(ficha, { y: () => -0.5 * innerHeight, scale: 1.22 }, { y: 0, scale: 1, duration: 1.15, ease: "power2.in" }, 0)
      .fromTo(ficha, { x: 70, rotation: torta + 13 }, { x: -26, rotation: torta - 10, duration: 0.6, ease: "sine.inOut" }, 0)
      .to(ficha, { x: 0, rotation: torta + 1.6, duration: 0.55, ease: "sine.in" }, 0.6)
      .to(ficha, { rotation: torta, duration: 0.45, ease: "power2.out" }, 1.15)
      .fromTo(sombra, { opacity: 0, scale: 1.5, y: 40 }, { opacity: 1, scale: 1.12, y: 10, duration: 1.15, ease: "power2.in" }, 0)
      .to(sombra, { opacity: 0, scale: 1, y: 0, duration: 0.3 }, 1.15);

    // quem chega pelo teclado não espera a queda; no toque ela segue, para não fugir do dedo
    const pular = (evento) => {
      if (pousou || !evento.target.matches(":focus-visible")) return;
      queda.progress(1);
      evento.target.scrollIntoView({ block: "center", behavior: "instant" });
    };
    ficha.addEventListener("focusin", pular);
    return () => {
      ficha.removeEventListener("focusin", pular);
      limpar();
    };
  });
})();

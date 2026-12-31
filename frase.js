// "Roupa boa é a que você veste muitas vezes.": as palavras ganham cor uma a uma, no ritmo da leitura.
// Antes disso elas já estão no lugar, bem claras. A frase fica completa quando a página encosta no topo.
// Sem este arquivo, sem o GSAP ou com "reduzir movimento", ela já aparece inteira.
(() => {
  const frase = document.querySelector(".editorial-frase");
  if (!frase || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    const linhas = [...frase.children];
    const textos = linhas.map((linha) => linha.textContent);
    const palavras = linhas.flatMap((linha, i) => {
      const partes = textos[i].split(" ").map((texto) =>
        Object.assign(document.createElement("span"), { className: "palavra", textContent: texto }));
      linha.replaceChildren(...partes.flatMap((parte, n) => (n ? [" ", parte] : [parte])));
      return partes;
    });

    gsap.fromTo(palavras, { opacity: 0.12 }, {
      opacity: 1, duration: 1, stagger: 0.7, ease: "none",
      scrollTrigger: { trigger: ".editorial", start: "top 72%", end: "top 10%", scrub: 0.3 }
    });

    return () => linhas.forEach((linha, i) => { linha.textContent = textos[i]; });
  });
})();

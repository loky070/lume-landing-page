// O forro do casaco: a aba de papel mostra a lã rosada, levanta uma vez e revela o forro coral.
// O verso da aba é a própria folha de texto da página. Quando ela termina de abrir, a aba sai e fica a página pronta.
// Sem este arquivo, sem o GSAP ou com "reduzir movimento", a página já aparece aberta.
(() => {
  const folhas = document.querySelector(".forro-folhas");
  if (!folhas || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const FAIXAS = 6; // presas uma na outra, para o papel se curvar
  const papel = folhas.querySelector(".forro-papel");
  let abriu = false;

  gsap.matchMedia().add({ deitado: "(min-width: 820px)", reduzir: "(prefers-reduced-motion: reduce)", sempre: "all" }, ({ conditions }) => {
    if (conditions.reduzir || abriu) return;
    const { deitado } = conditions; // no computador abre para a esquerda; no celular, para cima
    const parte = (n, medida) => `calc(var(${medida}) * ${n / FAIXAS})`;

    const antes = document.createElement("p");
    antes.className = "forro-antes";
    antes.textContent = "Por fora, rosado.";
    antes.setAttribute("aria-hidden", "true");

    const aba = document.createElement("div");
    aba.className = "forro-aba";
    aba.setAttribute("aria-hidden", "true");

    const criar = (classe) => Object.assign(document.createElement("div"), { className: classe });
    const faixas = [];
    let presa = aba;
    for (let i = 0; i < FAIXAS; i++) {
      const foto = Object.assign(new Image(), { className: "forro-foto", src: "imagens/recortes/forro-fora.webp", alt: "" });
      const texto = papel.cloneNode(true);
      texto.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      // na frente, a faixa i da foto; no verso, a faixa i do texto contada a partir do vinco
      const frente = criar("forro-face");
      const verso = criar("forro-face");
      const luzes = [criar("forro-luz"), criar("forro-luz")];
      frente.append(foto, luzes[0]);
      verso.append(texto, luzes[1]);
      foto.style[deitado ? "left" : "top"] = `calc(${parte(-i, deitado ? "--l" : "--a")} + .6px)`;
      foto.style[deitado ? "top" : "left"] = ".6px";
      texto.style[deitado ? "left" : "top"] = `calc(${parte(i + 1 - FAIXAS, deitado ? "--l" : "--a")} + .6px)`;
      texto.style[deitado ? "top" : "left"] = ".6px";
      verso.style.transform = deitado ? "rotateY(180deg)" : "rotateX(180deg)";

      const faixa = criar("forro-faixa");
      Object.assign(faixa.style, deitado
        ? { left: i ? parte(1, "--l") : 0, top: 0, width: parte(1, "--l"), height: "100%", transformOrigin: "0 50%" }
        : { top: i ? parte(1, "--a") : 0, left: 0, height: parte(1, "--a"), width: "100%", transformOrigin: "50% 0" });
      faixa.append(frente, verso);
      presa.append(faixa);
      presa = faixa;
      faixas.push({ girar: gsap.quickSetter(faixa, deitado ? "rotationY" : "rotationX", "deg"), luzes: luzes.map((el) => gsap.quickSetter(el, "opacity")) });
    }

    // t: 0 fechada, 1 aberta. A borda solta atrasa em relação ao vinco.
    const sinal = deitado ? -1 : 1;
    const posar = (t) => {
      const atraso = 70 * Math.sin(Math.PI * t);
      faixas.forEach(({ girar, luzes }, i) => {
        girar(sinal * (i ? -atraso / FAIXAS : 180 * t));
        const escuro = Math.abs(Math.sin(((180 * t - (atraso * i) / FAIXAS) * Math.PI) / 180));
        luzes[0](0.4 * escuro);
        luzes[1](0.22 * escuro);
      });
    };
    posar(0);

    papel.style.opacity = "0"; // some só da vista: o leitor de tela continua achando o texto
    folhas.append(antes, aba);
    const limpar = () => {
      antes.remove();
      aba.remove();
      papel.style.opacity = "";
    };

    const estado = { t: 0 };
    gsap.to(estado, {
      t: 1, duration: 1.7, delay: 0.35, ease: "power2.inOut",
      onUpdate: () => posar(estado.t),
      onComplete: () => { abriu = true; limpar(); },
      scrollTrigger: { trigger: folhas, start: "center 72%", once: true }
    });
    return limpar;
  });
})();

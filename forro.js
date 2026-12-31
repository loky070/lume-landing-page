// O forro do casaco: a aba de papel mostra a lã rosada e levanta com a rolagem, com a página parada. Na volta, ela fecha.
// O verso da aba é a própria folha de texto da página. Toda aberta, a aba se esconde e fica a página pronta.
// Sem este arquivo, sem o GSAP ou com "reduzir movimento", a página já aparece aberta.
(() => {
  const secao = document.querySelector(".forro");
  const folhas = secao?.querySelector(".forro-folhas");
  if (!folhas || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const FAIXAS = 8; // presas uma na outra, para o papel se curvar
  const tela = secao.querySelector(".forro-tela");
  const papel = folhas.querySelector(".forro-papel");

  gsap.matchMedia().add({ deitado: "(min-width: 820px)", reduzir: "(prefers-reduced-motion: reduce)", sempre: "all" }, ({ conditions }) => {
    if (conditions.reduzir) return;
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
      const luz = () => [criar("forro-luz perto"), criar("forro-luz longe")]; // a sombra de uma ponta e a da outra
      const luzes = [luz(), luz()];
      frente.append(foto, ...luzes[0]);
      verso.append(texto, ...luzes[1]);
      // para onde fica a borda solta, vista de cada lado do papel
      frente.style.setProperty("--borda", deitado ? "to right" : "to bottom");
      verso.style.setProperty("--borda", deitado ? "to left" : "to top");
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
      faixas.push({ girar: gsap.quickSetter(faixa, deitado ? "rotationY" : "rotationX", "deg"), luzes: luzes.map((par) => par.map((el) => gsap.quickSetter(el, "opacity"))) });
    }

    // t: 0 fechada, 1 aberta. A borda solta atrasa em relação ao vinco.
    const sinal = deitado ? -1 : 1;
    const posar = (t) => {
      const atraso = 64 * Math.sin(Math.PI * t);
      const escuro = (borda) => Math.abs(Math.sin(((180 * t - (atraso * borda) / FAIXAS) * Math.PI) / 180));
      faixas.forEach(({ girar, luzes }, i) => {
        girar(sinal * (i ? -atraso / FAIXAS : 180 * t));
        luzes.forEach(([perto, longe], face) => {
          const forca = face ? 0.22 : 0.4;
          perto(forca * escuro(i));
          longe(forca * escuro(i + 1));
        });
      });
    };

    let montada = true;
    const mostrar = (t) => {
      if (!montada) return; // ao desmontar, o GSAP ainda volta ao começo uma vez
      const aberta = t === 1;
      papel.style.opacity = aberta ? "" : "0"; // some só da vista: o leitor de tela continua achando o texto
      antes.style.visibility = aba.style.visibility = aberta ? "hidden" : "";
      if (!aberta) posar(t);
    };
    mostrar(0);
    folhas.append(antes, aba);
    secao.classList.add("segura");

    // Começa quando a roupa inteira está na tela e a página parou; termina um pouco antes de ela voltar a andar.
    const sobra = () => Math.max(0, tela.offsetHeight - innerHeight);
    const estado = { t: 0 };
    gsap.to(estado, {
      t: 1, ease: "sine.inOut",
      onUpdate: () => mostrar(estado.t),
      scrollTrigger: {
        trigger: secao, scrub: 0.6, invalidateOnRefresh: true,
        start: () => `top+=${sobra()} top`,
        end: () => `+=${(secao.offsetHeight - tela.offsetHeight) * 0.88}`,
        // ao medir a página, o GSAP volta a cena ao começo e a devolve ao lugar sem chamar o onUpdate
        onRefresh: () => mostrar(estado.t)
      }
    });

    return () => {
      montada = false;
      antes.remove();
      aba.remove();
      secao.classList.remove("segura");
      papel.style.opacity = "";
    };
  });
})();

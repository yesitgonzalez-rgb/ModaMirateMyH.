// Rotación de los banners de la portada: flechas, puntos, pausa y avance automático.
(function () {
  const carrusel = document.querySelector(".carrusel");
  if (!carrusel) return;
  const pista = carrusel.querySelector(".carrusel__pista");
  const slides = Array.from(pista.children);
  const controles = carrusel.querySelector(".carrusel__controles");
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ESPERA = 6000;
  let actual = 0;
  let pausado = sinMovimiento.matches;
  let encima = false;
  let reloj;

  const boton = (texto, etiqueta, accion, clase = "") => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = texto;
    b.className = clase;
    b.setAttribute("aria-label", etiqueta);
    b.addEventListener("click", accion);
    controles.append(b);
    return b;
  };

  function marcar(i) {
    actual = i;
    slides.forEach((s, n) => (s.inert = n !== i));
    puntos.forEach((p, n) => p.setAttribute("aria-current", n === i));
  }

  function ir(i) {
    const destino = (i + slides.length) % slides.length;
    pista.scrollTo({ left: destino * pista.clientWidth, behavior: sinMovimiento.matches ? "auto" : "smooth" });
    marcar(destino);
    programar();
  }

  function programar() {
    clearTimeout(reloj);
    if (!pausado && !encima && !document.hidden) reloj = setTimeout(() => ir(actual + 1), ESPERA);
  }

  boton("‹", "Banner anterior", () => ir(actual - 1));
  const puntos = slides.map((_, n) => boton("", `Ver banner ${n + 1} de ${slides.length}`, () => ir(n), "carrusel__punto"));
  boton("›", "Banner siguiente", () => ir(actual + 1));
  const pausa = boton("", "", () => {
    pausado = !pausado;
    rotular();
    programar();
  });
  function rotular() {
    pausa.textContent = pausado ? "▶" : "❚❚";
    pausa.setAttribute("aria-label", pausado ? "Reanudar la rotación" : "Pausar la rotación");
  }

  // Si el visitante desliza con el dedo, los puntos siguen al banner visible.
  let final;
  pista.addEventListener("scroll", () => {
    clearTimeout(final);
    final = setTimeout(() => {
      const i = Math.round(pista.scrollLeft / pista.clientWidth);
      if (i !== actual) {
        marcar(i);
        programar();
      }
    }, 120);
  }, { passive: true });

  const detener = (valor) => () => {
    encima = valor;
    programar();
  };
  pista.addEventListener("pointerenter", detener(true));
  pista.addEventListener("pointerleave", detener(false));
  pista.addEventListener("focusin", detener(true));
  pista.addEventListener("focusout", detener(false));
  document.addEventListener("visibilitychange", programar);
  window.addEventListener("resize", () => pista.scrollTo({ left: actual * pista.clientWidth }));

  controles.hidden = false;
  rotular();
  marcar(0);
  programar();
})();

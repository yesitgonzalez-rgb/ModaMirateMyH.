// Aparición suave de los bloques al bajar. Sin soporte o con movimiento reducido, todo se ve desde el inicio.
(function () {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // El video se reproduce solo mientras se ve; si el visitante lo pausa, se respeta.
  const video = document.querySelector(".video__pieza");
  if (video) {
    let visible = false, detenido = false;
    video.addEventListener("pause", () => { if (visible) detenido = true; });
    video.addEventListener("play", () => { detenido = false; });
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) video.pause();
      else if (!detenido) video.play().catch(() => {});
    }, { threshold: 0.5 }).observe(video);
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visto");
      observador.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".seccion h2, .tarjeta, .galeria__foto, .producto, .pasos li").forEach((n) => {
    n.classList.add("revela");
    observador.observe(n);
  });
})();

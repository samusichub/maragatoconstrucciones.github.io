 const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  document.getElementById("year").textContent = new Date().getFullYear();

  const elementos = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("active");

            // Dejar de observar después de animarse
            observer.unobserve(entrada.target);

        }

    });

}, {
    threshold: 0.2
});

elementos.forEach((elemento) => {
    observer.observe(elemento);
});
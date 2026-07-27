const modal = document.getElementById("modalImagen");
const modalImagen = modal.querySelector("img");
const cerrarModal = modal.querySelector(".cerrar-modal");

function abrirImagen(ruta, descripcion) {
  modalImagen.src = ruta;
  modalImagen.alt = descripcion || "Producto ampliado";
  modal.showModal();
}

document.querySelectorAll(".abrir-modal").forEach((boton) => {
  boton.addEventListener("click", () => {
    const imagen = boton.querySelector("img");
    abrirImagen(boton.dataset.imagen, imagen?.alt);
  });
});

cerrarModal.addEventListener("click", () => modal.close());

modal.addEventListener("click", (evento) => {
  const rect = modal.getBoundingClientRect();
  const clicFuera =
    evento.clientX < rect.left ||
    evento.clientX > rect.right ||
    evento.clientY < rect.top ||
    evento.clientY > rect.bottom;

  if (clicFuera) modal.close();
});

window.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && modal.open) modal.close();
});

const elementosRevelar = document.querySelectorAll(".revelar");

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      });
    },
    { threshold: 0.12 }
  );

  elementosRevelar.forEach((elemento) => observador.observe(elemento));
} else {
  elementosRevelar.forEach((elemento) => elemento.classList.add("visible"));
}

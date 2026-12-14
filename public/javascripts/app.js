// public/javascripts/app.js

// HU3: Filtrado en tiempo real por color en el listado de estilo
const filtroColor = document.querySelector("#filtro-categoria");

filtroColor?.addEventListener("change", () => {
  const color = filtroColor.value;

  document.querySelectorAll(".ranking-lista .ranking-item").forEach(tarjeta => {
    const visible = !color || (tarjeta.dataset.category === color);

    if (!visible) {
      tarjeta.classList.add("oculto");
    } else {
      tarjeta.classList.remove("oculto");
    }
  });
});

// HU6: Cambio de imagen principal al hacer clic en las miniaturas sin recargar
const imagenPrincipal = document.querySelector("#imagen-principal");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach(mini => {
  mini.addEventListener("click", () => {
    if (imagenPrincipal) {
      imagenPrincipal.src = mini.src;
      miniaturas.forEach(m => m.classList.remove("activa"));
      mini.classList.add("activa");
    }
  });
});
// public/javascripts/app.js
// Filtrado en tiempo real por color en el listado de estilo (HU3)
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
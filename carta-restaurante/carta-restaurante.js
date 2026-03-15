// -----------------------------
// FILTRO POR CATEGORÍAS
// -----------------------------
const botonesCategorias = document.querySelectorAll('.tabs button[data-target]');
const listasMenu = document.querySelectorAll('.menu-list');
const botonesTipos = document.querySelectorAll('.tipo');

let categoriaActual = "hamburguesas"; // por defecto
let tipoActual = "todos"; // por defecto

// Función para aplicar el filtro de tipos
function filtrarTipos() {
  const listaVisible = document.getElementById(categoriaActual);

  listaVisible.querySelectorAll('.menu-item').forEach(item => {
    if (tipoActual === "todos" || item.classList.contains(tipoActual)) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });
}

// Evento para cambiar categoría
botonesCategorias.forEach(boton => {
  boton.addEventListener('click', () => {

    // Estilos visuales
    botonesCategorias.forEach(b => b.classList.remove('active', 'red1'));
    boton.classList.add('active', 'red1');

    // Mostrar categoría seleccionada
    categoriaActual = boton.dataset.target;

    listasMenu.forEach(lista => {
      if (lista.id === categoriaActual) {
        lista.classList.remove("hidden");
      } else {
        lista.classList.add("hidden");
      }
    });

    // Reiniciar tipos a "Todos"
    tipoActual = "todos";
    botonesTipos.forEach(b => b.classList.remove('active', 'brown1'));
    document.querySelector('[data-type="todos"]').classList.add('active', 'brown1');

    filtrarTipos();
  });
});

// Evento para cambiar tipo
botonesTipos.forEach(boton => {
  boton.addEventListener('click', () => {

    // Estilos visuales
    botonesTipos.forEach(b => b.classList.remove('active', 'brown1'));
    boton.classList.add('active', 'brown1');

    // Guardar tipo actual
    tipoActual = boton.dataset.type;

    filtrarTipos();
  });
});

// Activar estado inicial
document.getElementById("hamburguesas").classList.remove("hidden");
filtrarTipos();

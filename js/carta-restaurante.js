//Filtro por categorías y tipos 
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
      item.classList.remove("hiddenn");
    } else {
      item.classList.add("hiddenn");
    }
  });
}

// Evento para cambiar categoría
botonesCategorias.forEach(boton => {
  boton.addEventListener('click', () => {

    // Estilos visuales
    botonesCategorias.forEach(b => b.classList.remove('active1', 'red1'));
    boton.classList.add('active1', 'red1');

    // Mostrar categoría seleccionada
    categoriaActual = boton.dataset.target;

    listasMenu.forEach(lista => {
      if (lista.id === categoriaActual) {
        lista.classList.remove("hiddenn");
      } else {
        lista.classList.add("hiddenn");
      }
    });

    // Reiniciar tipos a "Todos"
    tipoActual = "todos";
    botonesTipos.forEach(b => b.classList.remove('active1', 'brown1'));
    document.querySelector('[data-type="todos"]').classList.add('active1', 'brown1');
    
    filtrarTipos();
  });
});

// Evento para cambiar tipo
botonesTipos.forEach(boton => {
  boton.addEventListener('click', () => {

    // Estilos visuales
    botonesTipos.forEach(b => b.classList.remove('active1', 'brown1'));
    boton.classList.add('active1', 'brown1');

    // Guardar tipo actual
    tipoActual = boton.dataset.type;

    filtrarTipos();
  });
});

// Activar estado inicial
document.getElementById("hamburguesas").classList.remove("hiddenn");
filtrarTipos();

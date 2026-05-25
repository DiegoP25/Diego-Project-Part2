const btnMenu = document.querySelector(".btn-menu-toggle");
const nav = document.querySelector(".main-nav");

// al hacer click en el icono menú, mostramos/ocultamos la nav
btnMenu.addEventListener("click", () => {
    // si está oculto, lo mostramos; si está visible, lo ocultamos
    if (nav.style.display === "block") {
        nav.style.display = "none";
    } else {
        nav.style.display = "block";
    }
});

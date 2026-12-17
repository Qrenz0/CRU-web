// Control del menú móvil y desplegables
const menuToggle = document.getElementById("menu-toggle");
const navPrincipal = document.getElementById("nav-principal");
const botonesDesplegables = document.querySelectorAll(".desplegable-btn");

// Abrir / cerrar menú hamburguesa en celular
menuToggle.addEventListener("click", () => {
  navPrincipal.classList.toggle("abierto");
});

// Abrir / cerrar submenús al hacer clic
botonesDesplegables.forEach((boton) => {
  boton.addEventListener("click", (e) => {
    e.stopPropagation();
    const itemActual = boton.parentElement;

    document.querySelectorAll(".desplegable").forEach((item) => {
      if (item !== itemActual) item.classList.remove("activo");
    });

    itemActual.classList.toggle("activo");
  });
});

// Cerrar desplegables al hacer clic fuera de la barra
document.addEventListener("click", () => {
  document.querySelectorAll(".desplegable").forEach((item) => {
    item.classList.remove("activo");
  });
});

// Cerrar menú móvil al tocar cualquier enlace
navPrincipal.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    navPrincipal.classList.remove("abierto");
  });
});
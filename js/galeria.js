//array de las obras 
let obras = [
  { titulo: "Simulacrum (A-P-04)", anio: 2023, imagen: "img/reas-3.jpg" },
  { titulo: "Simulacrum (A-P-04)", anio: 2025, imagen: "img/simulacrum-2.jpg" },
  { titulo: "Simulacrum (E-P-01)", anio: 2026, imagen: "img/simulacrum.jpg" },
  { titulo: "923 habitaciones vacías", anio: 2023, imagen: "img/habitaciones-2.jpg" },
  { titulo: "923 EMPTY ROOMS", anio: 2023, imagen: "img/habitacion.jpg" },
];
let indiceActual = 0;

// Referencias a los elementos del DOM
let imgObra = document.querySelector(".img-obra");
let tituloObra = document.querySelector(".titulo-obra");
let anioObra = document.querySelector(".anio-obra");
let btnAnterior = document.querySelector(".btn-anterior");
let btnSiguiente = document.querySelector(".btn-siguiente");

// Función que muestra la obra según el índice actual
function mostrarObra() {
  imgObra.src = obras[indiceActual].imagen;
  imgObra.alt = obras[indiceActual].titulo;
  tituloObra.innerText = obras[indiceActual].titulo;
  anioObra.innerText = obras[indiceActual].anio;
}

// Evento: botón siguiente
btnSiguiente.addEventListener("click", function() {
  indiceActual = indiceActual + 1;

  // Si llega al final del array, vuelve al principio
  if (indiceActual >= obras.length) {
    indiceActual = 0;
  }
  mostrarObra();
});

// Evento: botón anterior
btnAnterior.addEventListener("click", function() {
  indiceActual = indiceActual - 1;

  // Si llega antes del principio del array, va al final
  if (indiceActual < 0) {
    indiceActual = obras.length - 1;
  }

  mostrarObra();
});

// Mostrar la primera obra al cargar la página
mostrarObra();
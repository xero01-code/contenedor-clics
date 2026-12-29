// Paso 1: buscamos los elementos de la página
const botonGalleta = document.querySelector("#boton-galleta");
const numero = document.querySelector("#numero");

// Paso 2: creamos una variable para contar (usa let porque va a cambiar)
let totalGalletas = 0;

// Paso 3: esta función suma una galleta y muestra el nuevo número
function sumarGalleta() {
  totalGalletas = totalGalletas + 1;
  numero.textContent = totalGalletas;
}

// Paso 4: cada vez que hagan clic en la galleta, llamamos a la función
botonGalleta.addEventListener("click", sumarGalleta);

const seleccionarImagen = document.querySelector('.contenedor-clic')
let acumularClics =document.querySelector('.acomulador-clics')

let contarClick=0;

seleccionarImagen.addEventListener('click',(()=>{
   contarClick++;
   acumularClics.innerHTML=contarClick;
}))


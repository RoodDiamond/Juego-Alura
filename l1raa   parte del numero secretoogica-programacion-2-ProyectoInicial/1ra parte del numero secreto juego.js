let numeroSecreto = generarNumeroSecreto(); // guardamos numero secreto en la variable numero secreto. la variable s de alcance
// global xq esta fuera de la funcion.
console.log (numeroSecreto);

function intentoDeUsuario() {
    alert ('Click en el boton');
    return;
}
function generarNumeroSecreto() {
    return Math.floor(Math.random()*10)+1; // numerosecreto es de alcance de bloque xq esta dentro de la funcion.
    // cuando ejecutemos las funcion nos va a devolver el nu Secreto.
}

function asignarTextoElemento(elemento,texto) { // es una funcion generica que puede llamr a cualquier elemento o etiqueta de HTML.
let elementoHTML = document.querySelector(elemento);
     elementoHTML.innerHTML = texto;
     return;
}
asignarTextoElemento('h1','Juego del numero Secreto'); // le asignamos un valor a las etiquetas. 
asignarTextoElemento('p','Indique un numero del 1 al 100');
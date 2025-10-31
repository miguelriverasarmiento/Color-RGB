const inputRojo = document.getElementById('rojo'); // toma el input
const inputVerde = document.getElementById('verde');
const inputAzul = document.getElementById('azul');

const textoRojo = document.getElementById('texto-rojo'); // toma el parrafo
const textoVerde = document.getElementById('texto-verde');
const textoAzul = document.getElementById('texto-azul');

let rojo = inputRojo.value; // toma el valor del input 
let verde = inputVerde.value;
let azul = inputAzul.value;

textoRojo.innerText = rojo; // muestra el valor en el parrafo
textoVerde.innerText = verde;
textoAzul.innerText = azul;

function actualizarColor(rojo, verde, azul) {
  const colorRGB = `rgb(${rojo}, ${verde}, ${azul})`;
  document.body.style.backgroundColor = colorRGB;
}

// Para actualizar red (rojo)
inputRojo.addEventListener('change', (event) => {
  rojo = event.target.value;
  textoRojo.innerText = rojo;
  actualizarColor(rojo, verde, azul);
});

// Para actualizar green (verde)
inputVerde.addEventListener('change', (event) => {
  verde = event.target.value;
  textoVerde.innerText = verde;
  actualizarColor(rojo, verde, azul);
});

// Para actualizar red (rojo)
inputAzul.addEventListener('change', (event) => {
  azul = event.target.value;
  textoAzul.innerText = azul;
  actualizarColor(rojo, verde, azul);
});
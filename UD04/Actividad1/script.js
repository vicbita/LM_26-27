console.log('¡El archivo de JS esta funcionando!');

const btn1 = document.getElementById('boton1');

const btn2 = document.getElementById('boton2');
const btn3 = document.getElementById('boton3');
const btn4 = document.getElementById('boton4');
const btn5 = document.getElementById('boton5');
const btn6 = document.getElementById('boton6');
const btn7 = document.getElementById('boton7');
const btn8 = document.getElementById('boton8');
const btn9 = document.getElementById('boton9');
const btn10 = document.getElementById('boton10');
const btn11 = document.getElementById('boton11');
const btn12 = document.getElementById('boton12');
const btn13 = document.getElementById('boton13');
const mnsj = document.getElementById('mensaje');

btn1.addEventListener('click', () => {

console.log('el boton1 funciona');
mnsj.textContent = "Buenos dias Victor.";

});


btn2.addEventListener('click', () => {

console.log('el boton2 funciona');
//Paso 1 declarar una variable
let lado = 5;
//Paso 2 calcular el area
let area = lado * lado;
mnsj.textContent = "El area del cuadrado es: " + area;

});

btn3.addEventListener('click', () => {

console.log('el boton3 funciona');
//Paso 1 declarar una variable
let lado1 = Number(prompt("Introduce el lado del cuadrado"));
//Paso 2 calcular el area
let area1 = lado1 * lado1;
mnsj.textContent = "El area del cuadrado es: " + area1;

});

btn4.addEventListener('click', () => {

console.log('el boton4 funciona');
// Capturando el primer numero
let numero1 = Number(prompt("Introduce primer numero"));
//Capturando segundo numero
let numero2 = Number(prompt("Introduce segundo numero"));

let suma = numero1 + numero2;
let resta = numero1 - numero2;
let division = numero1 * numero2;
let multiplicacion = numero1 / numero2;

mnsj.textContent = "Suma:" + suma + " " +  "Resta:" + resta + " "  + "Division:" + division+ " "  + "Multiplicacion:" + multiplicacion;

});

btn5.addEventListener('click', () => {

console.log('el boton5 funciona');
// Capturando el primer numero
let radio = Number(prompt("Introduce radio"));

let long = 2*Math.PI * radio;
let areacirc = Math.PI * radio ** 2;
let volumen = (4/3) * Math.PI * radio** 3;


mnsj.textContent = "Radio es:" + radio.toFixed(2) + " " + "Area es:" + areacirc.toFixed(2) + " " + "Volumen es:" + volumen.toFixed(2);

});
;
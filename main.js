/* Ejercicio 1 – Calculadora de Promedio y Rendimiento
Pide al usuario cuatro notas (del 0 al 100).
Calcula el promedio y muestra un mensaje según el resultado:

“Excelente” si el promedio es mayor o igual a 90

“Bueno” si es mayor o igual a 75

“Regular” si es mayor o igual a 60

“Insuficiente” en caso contrario

Instrucciones:
Usa if-else-if y operadores lógicos para determinar el mensaje.
Muestra el resultado con console.log() o alert() */
let nota1 = parseFloat(prompt("Ingrese la primera nota (0-100):"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota (0-100):"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota (0-100):"));
let nota4 = parseFloat(prompt("Ingrese la cuarta nota (0-100):"));
let promedio = (nota1 + nota2 + nota3 + nota4) / 4;
if (promedio >= 90) {
    console.log("Excelente");
}if (promedio >= 75) {
    console.log("Bueno");
} else if (promedio >= 60) {
    console.log("Regular");
}

/* Ejercicio 2 – Calculadora de Tarifa de Transporte
El programa debe pedir al usuario:

Su edad

Si es estudiante (“sí” o “no”)

La distancia que recorrerá (en kilómetros)

Reglas del costo:

Menores de 18 pagan 50% del precio base

Estudiantes pagan 75% del precio base

Mayores de 60 pagan 40% del precio base

Si el viaje es mayor a 30 km, se agrega un 10% adicional al total

Instrucciones:
Usa condiciones anidadas (if, else if, else) y operadores lógicos para determinar el costo final. */

let edad = parseInt(prompt("(Ejercicio 2) Ingrese su edad:"));
let esEstudiante = prompt("¿Es usted estudiante? (sí/no):").toLowerCase();
let distancia = parseFloat(prompt("Ingrese la distancia a recorrer (en km):"));
let precioBase = 100;
let tarifaFinal = precioBase;
if (distancia > 30) {
    tarifaFinal *= 1.1; }
if (edad < 18) {
    tarifaFinal *= 0.5; } else if (esEstudiante === "sí") {
    tarifaFinal *= 0.75; } else if (edad > 60) {
    tarifaFinal *= 0.6; }

console.log("La tarifa final es: $" + tarifaFinal.toFixed(2));

/* Ejercicio 4 – Sistema de Descuentos en una Tienda
El usuario debe ingresar:

El precio total de su compra

Si tiene tarjeta de cliente frecuente (“sí” o “no”)

Reglas:

Si el total es mayor a 500, aplica un 10% de descuento

Si además tiene tarjeta, aplica un 5% adicional

Si el total es menor o igual a 100, aplica un recargo del 5%

El programa debe mostrar el precio final y un mensaje indicando qué descuento se aplicó.

Instrucciones:
Utiliza operadores de asignación y condiciones anidadas para determinar el total. */


let total = parseFloat(prompt("Ingrese el precio total de su compra:"));
let tarjeta = prompt("¿Tiene tarjeta de cliente frecuente? (sí / no)").toLowerCase();


let descuento = 0;
let mensaje = "";


if (total > 500) {
  descuento = total * 0.10;
  total -= descuento;
  mensaje = "Se aplicó un 10% de descuento";

  if (tarjeta === "sí" || tarjeta === "si") {
    let descuentoTarjeta = total * 0.05;
    total -= descuentoTarjeta;
    mensaje += " y un 5% adicional por tarjeta de cliente frecuente";
  }

} else if (total <= 100) {
  let recargo = total * 0.05;
  total += recargo;
  mensaje = "Se aplicó un recargo del 5% por monto bajo";
} else {
  mensaje = "No se aplicaron descuentos ni recargos";
}

console.log(`Precio final: $${total.toFixed(2)}\n${mensaje}`);

/* Su año de nacimiento

El año actual

Calcula su edad y muestra un mensaje según el rango:

Menor de edad: menos de 18 años

Adulto joven: entre 18 y 30 años

Adulto: entre 31 y 59 años

Adulto mayor: 60 años o más

BONUS:
Pregunta además si ya cumplió años este año (“sí” o “no”) y ajusta la edad si es necesario.

Instrucciones:
Usa operadores de comparación, if-else-if, y parseInt() para convertir los datos numéricos. */
let anioNacimiento = parseInt(prompt("Ingrese su año de nacimiento:"));
let anioActual = parseInt(prompt("Ingrese el año actual:"));
let cumplioAnio = prompt("¿Ya cumplió años este año? (sí/no):").toLowerCase();
let eda = anioActual - anioNacimiento;
if (cumplioAnio === "no" || cumplioAnio === "no") {
    eda -= 1; }
if (eda < 18) {
    console.log("Menor de edad");
} else if (eda <= 30) {
    console.log("Adulto joven");
} else if (eda <= 59) {
    console.log("Adulto");
} else {
    console.log("Adulto mayor");
}

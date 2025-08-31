//Por Jaime Merino
//Crea un programa de sorteos necesita generar un número aleatorio entre 0 y 29 para asignar un premio.

let randomNum  = Math.floor(Math.random() * 30);

console.log("¡Generando sorteo!");
console.log(`Y EL NUMERO PREMIADO ES: ${randomNum}`);
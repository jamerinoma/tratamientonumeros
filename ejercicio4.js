//Por Jaime Merino
//Un edificio tiene 10 habitaciones por piso. El usuario ingresó el número de habitaciones
//en el que se encuentra (ejemplo: habitación 25). El programa debe calcular y mostrar en
//qué piso está. Deberá pedir el número de la habitación, dividir el número de habitaciones
//entre 10 y redondear hacia arriba y mostrar el piso correspondiente.

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese el número de habitación: ", (input) => {
  const habitacion = parseInt(input);
  const piso = Math.ceil(habitacion / 10);

  console.log(`Habitación: ${habitacion}`);
  console.log(`La habitación está en el piso: ${piso}`);

  rl.close();
});
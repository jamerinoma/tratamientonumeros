// Por Jaime Merino
//Solicita un número al usuario y muestra el cuadrado de ese número y su raíz cuadrada.

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Debe ingresar un número: ", (input) => {
  const numero = parseFloat(input);
  const cuadrado = Math.pow(numero, 2);
  const raiz = Math.sqrt(numero);

  console.log(`Número ingresado: ${numero}`);
  console.log(`Cuadrado: ${cuadrado}`);
  console.log(`Raíz cuadrada: ${raiz}`);

  rl.close();
});
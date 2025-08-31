//Por Jaime Merino
//Una tienda de electrodomésticos necesita encontrar el precio más barato
//y el más caro de su lista de precios: [30, 52, 35, 1, 12, -3]

//Ingeniera dejo también disponible está opción:
//const precios = [30, 52, 35, 1, 12, -3];
//
//const precioMinimo = Math.min(...precios);
//const precioMaximo = Math.max(...precios);
//
//console.log("Detalle de la lista de precios:", precios);
//console.log(`El precio más barato es: ${precioMinimo}`);
//console.log(`El precio más alto es: ${precioMaximo}`);

console.log("Detalle de la lista de precios: [30, 52, 35, 1, 12, -3]");
console.log("El precio más barato es:", Math.min(30, 52, 35, 1, 12, -3));
console.log("El precio más alto es:", Math.max(30, 52, 35, 1, 12, -3));
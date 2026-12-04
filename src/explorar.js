
const { generarCatalogo } = require("./generador");

// Generamos un catálogo de prueba con 10.000 libros.
const catalogo = generarCatalogo(10000);

console.log("===== LIBRO ABIERTO =====");
console.log("EXPLORACIÓN DEL CATÁLOGO");
console.log("=========================\n");

// Mostramos una pequeña muestra para inspeccionar los datos.
console.log("PRIMEROS CINCO LIBROS:");
console.table(catalogo.slice(0, 5));

// Extraemos los años para identificar los extremos del catálogo.
const anios = catalogo.map(libro => libro.anio);

const anioMasAntiguo = Math.min(...anios);
const anioMasReciente = Math.max(...anios);

// Sumamos los préstamos registrados en todos los libros.
const totalPrestamos = catalogo.reduce(
    (total, libro) => total + libro.prestamos,
    0
);

console.log("RESUMEN DEL CATÁLOGO");
console.log("Año más antiguo:", anioMasAntiguo);
console.log("Año más reciente:", anioMasReciente);
console.log("Total de préstamos:", totalPrestamos);
console.log("Total de libros:", catalogo.length);

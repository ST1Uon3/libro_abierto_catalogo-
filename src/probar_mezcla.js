const { mezclar } = require("./ordenamiento");
const { porAnio } = require("./ordenamiento");

const izquierda = [1924, 1967, 2004];
const derecha = [1988, 1999, 2007];

const resultado = mezclar(
    izquierda,
    derecha,
    (a, b) => a - b
);

console.log("PRUEBA DE LA FUNCIÓN MEZCLAR");
console.log("=".repeat(45));

console.log("Lista izquierda:", izquierda);
console.log("Lista derecha:", derecha);
console.log("Resultado:", resultado);

// También comprobamos que funcione con el comparador de libros.
const librosIzquierda = [
    { titulo: "Libro A", anio: 1924 },
    { titulo: "Libro B", anio: 2004 }
];

const librosDerecha = [
    { titulo: "Libro C", anio: 1967 },
    { titulo: "Libro D", anio: 2007 }
];

const librosMezclados = mezclar(
    librosIzquierda,
    librosDerecha,
    porAnio
);

console.log("\nMezcla utilizando objetos Libro:");
console.table(librosMezclados);
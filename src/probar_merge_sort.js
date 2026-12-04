const { mergeSort, porAnio } = require("./ordenamiento");
const muestra = require("./muestra");

const resultado = mergeSort(muestra, porAnio);

console.log("PRUEBA DE MERGE SORT");
console.log("=".repeat(50));

console.log("Catálogo original:");
console.table(muestra);

console.log("Catálogo ordenado por año:");
console.table(resultado.arreglo);

console.log("Comparaciones:", resultado.comparaciones);
console.log("¿Se ordenó correctamente?",
    resultado.arreglo.every((libro, i, arreglo) =>
        i === 0 || porAnio(arreglo[i - 1], libro) <= 0
    )
);
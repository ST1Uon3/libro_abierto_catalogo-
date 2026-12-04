
const {
    quickSort,
    quickSortMedianaTres
} = require("./quick_sort");

const { porAnio } = require("./ordenamiento");

function estaOrdenado(arreglo) {
    for (let i = 0; i < arreglo.length - 1; i++) {
        if (porAnio(arreglo[i], arreglo[i + 1]) > 0) {
            return false;
        }
    }

    return true;
}

const aleatorio = [
    2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002
].map(anio => ({ anio }));

const ordenado = [...aleatorio].sort(porAnio);
const invertido = [...ordenado].reverse();

const escenarios = [
    { nombre: "Aleatorio", libros: aleatorio },
    { nombre: "Ordenado", libros: ordenado },
    { nombre: "Invertido", libros: invertido }
];

const algoritmos = [
    { nombre: "Quick Sort", ordenar: quickSort },
    { nombre: "Quick Sort mediana de tres", ordenar: quickSortMedianaTres }
];

for (const escenario of escenarios) {
    console.log(`\nESCENARIO: ${escenario.nombre}`);
    console.log("=".repeat(65));

    for (const algoritmo of algoritmos) {
        const original = [...escenario.libros];
        const resultado = algoritmo.ordenar(escenario.libros, porAnio);

        console.log(`\n${algoritmo.nombre}`);
        console.log("Años:", resultado.arreglo.map(libro => libro.anio));
        console.log("Comparaciones:", resultado.comparaciones);
        console.log("Intercambios:", resultado.intercambios);
        console.log("¿Orden correcto?", estaOrdenado(resultado.arreglo));
        console.log(
            "¿Original sin modificar?",
            escenario.libros.every((libro, i) => libro === original[i])
        );
    }
}

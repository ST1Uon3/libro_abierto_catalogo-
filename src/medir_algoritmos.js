
const { generarCatalogo, casiOrdenado } = require("./generador");

const {
    bubbleSort,
    selectionSort,
    insertionSort,
    porAnio
} = require("./ordenamiento");

const CANTIDAD = 2000;

// Creamos el catálogo aleatorio.
const aleatorio = generarCatalogo(CANTIDAD);

// Preparamos los otros tres estados.
const ordenado = bubbleSort(aleatorio, porAnio).arreglo;
const invertido = [...ordenado].reverse();
const casiOrdenadoCatalogo = casiOrdenado(CANTIDAD, 10);

const escenarios = [
    { nombre: "Aleatorio", libros: aleatorio },
    { nombre: "Ordenado", libros: ordenado },
    { nombre: "Invertido", libros: invertido },
    { nombre: "Casi ordenado", libros: casiOrdenadoCatalogo }
];

const algoritmos = [
    { nombre: "Bubble Sort", ordenar: bubbleSort },
    { nombre: "Selection Sort", ordenar: selectionSort },
    { nombre: "Insertion Sort", ordenar: insertionSort }
];

// Comprueba que los años estén en orden ascendente.
function estaOrdenado(libros) {
    for (let i = 1; i < libros.length; i++) {
        if (porAnio(libros[i - 1], libros[i]) > 0) {
            return false;
        }
    }

    return true;
}

console.log("COMPARACIÓN DE ALGORITMOS DE ORDENAMIENTO");
console.log("Cantidad de libros:", CANTIDAD);
console.log("=".repeat(95));

for (const escenario of escenarios) {
    console.log(`\nESTADO: ${escenario.nombre}`);
    console.log("-".repeat(95));

    for (const algoritmo of algoritmos) {
        const resultado = algoritmo.ordenar(
            escenario.libros,
            porAnio
        );

        console.log(`\n${algoritmo.nombre}`);
        console.log("Comparaciones:", resultado.comparaciones);
        console.log("Intercambios / desplazamientos:", resultado.intercambios);
        console.log("¿Ordenamiento correcto?", estaOrdenado(resultado.arreglo));
    }
}

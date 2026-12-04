
const { generarCatalogo } = require("./generador");

const {
    bubbleSort,
    bubbleSortOriginal,
    porAnio
} = require("./ordenamiento");

// Generamos 1.000 libros con años de publicación aleatorios.
const catalogoAleatorio = generarCatalogo(1000);

// Creamos una versión ordenada y otra invertida.
const catalogoOrdenado = bubbleSort(
    catalogoAleatorio,
    porAnio
).arreglo;

const catalogoInvertido = [...catalogoOrdenado].reverse();

const escenarios = [
    {
        nombre: "Aleatorio",
        libros: catalogoAleatorio
    },
    {
        nombre: "Ordenado",
        libros: catalogoOrdenado
    },
    {
        nombre: "Invertido",
        libros: catalogoInvertido
    }
];

console.log("MEDICIÓN DE BUBBLE SORT CON 1.000 LIBROS");
console.log("=".repeat(85));

for (const escenario of escenarios) {
    const original = bubbleSortOriginal(
        escenario.libros,
        porAnio
    );

    const optimizado = bubbleSort(
        escenario.libros,
        porAnio
    );

    console.log(`\nEstado: ${escenario.nombre}`);
    console.log("-".repeat(85));

    console.log("Versión original:");
    console.log("Comparaciones:", original.comparaciones);
    console.log("Intercambios:", original.intercambios);

    console.log("\nVersión optimizada:");
    console.log("Comparaciones:", optimizado.comparaciones);
    console.log("Intercambios:", optimizado.intercambios);
}

// Comprobamos que la versión optimizada no modifica el original.
const muestraPrueba = generarCatalogo(10);
const copiaAntes = [...muestraPrueba];

bubbleSort(muestraPrueba, porAnio);

const originalIntacto = muestraPrueba.every(
    (libro, indice) => libro === copiaAntes[indice]
);

console.log("\nVERIFICACIÓN");
console.log("=".repeat(85));
console.log("¿El arreglo original permanece intacto?", originalIntacto);

// Verificamos el mejor caso de la versión optimizada.
const mejorCaso = bubbleSort(catalogoOrdenado, porAnio);

console.log(
    "Comparaciones en el mejor caso:",
    mejorCaso.comparaciones
);
console.log(
    "Comparaciones esperadas:",
    catalogoOrdenado.length - 1
);

const { performance } = require("node:perf_hooks");

const {
    generarCatalogo
} = require("./generador");

const {
    mergeSort,
    porAnio
} = require("./ordenamiento");

const TAMANOS = [1000, 10000, 100000];

console.log("MEDICIÓN DE MERGE SORT");
console.log("=".repeat(80));

const mediciones = [];

for (const cantidad of TAMANOS) {
    const catalogo = generarCatalogo(cantidad);

    const inicio = performance.now();

    const resultado = mergeSort(catalogo, porAnio);

    const fin = performance.now();

    const limiteTeorico = cantidad * Math.log2(cantidad);

    const correcto = resultado.arreglo.every(
        (libro, i, arreglo) =>
            i === 0 || porAnio(arreglo[i - 1], libro) <= 0
    );

    mediciones.push({
        Libros: cantidad,
        Comparaciones: resultado.comparaciones,
        "n * log2(n)": Number(limiteTeorico.toFixed(2)),
        "Tiempo (ms)": Number((fin - inicio).toFixed(3)),
        "¿Menor al límite?": resultado.comparaciones < limiteTeorico,
        "¿Orden correcto?": correcto
    });
}

console.table(mediciones);
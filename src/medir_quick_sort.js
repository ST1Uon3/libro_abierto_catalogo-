
const { performance } = require("node:perf_hooks");

const { generarCatalogo } = require("./generador");
const { porAnio } = require("./ordenamiento");

const {
    quickSort,
    quickSortMedianaTres
} = require("./quick_sort");

const CANTIDAD = 10000;

function estaOrdenado(arreglo) {
    for (let i = 0; i < arreglo.length - 1; i++) {
        if (porAnio(arreglo[i], arreglo[i + 1]) > 0) {
            return false;
        }
    }

    return true;
}

function medir(nombre, ordenar, libros, escenario) {
    const inicio = performance.now();
    const resultado = ordenar(libros, porAnio);
    const fin = performance.now();

    return {
        Escenario: escenario,
        Algoritmo: nombre,
        Comparaciones: resultado.comparaciones,
        Intercambios: resultado.intercambios,
        "Tiempo (ms)": Number((fin - inicio).toFixed(3)),
        Verificación: estaOrdenado(resultado.arreglo) ? "OK" : "FALLA"
    };
}

function ejecutarMediciones() {
    const aleatorio = generarCatalogo(CANTIDAD);

    // Se ordena una copia para construir los otros escenarios.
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

    const resultados = [];

    console.log("MEDICIÓN DE QUICK SORT");
    console.log("Cantidad de libros:", CANTIDAD);
    console.log("=".repeat(90));

    for (const escenario of escenarios) {
        for (const algoritmo of algoritmos) {
            resultados.push(
                medir(
                    algoritmo.nombre,
                    algoritmo.ordenar,
                    escenario.libros,
                    escenario.nombre
                )
            );
        }
    }

    console.table(resultados);

    const fallas = resultados.filter(
        resultado => resultado.Verificación !== "OK"
    );

    console.log("\nRESUMEN");
    console.log("Mediciones:", resultados.length);
    console.log("Fallos:", fallas.length);

    if (fallas.length > 0) {
        console.table(fallas);
        process.exitCode = 1;
    } else {
        console.log("Todas las mediciones ordenaron correctamente.");
    }
}

ejecutarMediciones();

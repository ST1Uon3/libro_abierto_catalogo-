
const { performance } = require("node:perf_hooks");

const { generarCatalogo, casiOrdenado } = require("./generador");

const {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    porAnio
} = require("./ordenamiento");

const {
    quickSort,
    quickSortMedianaTres
} = require("./quick_sort");

const TAMANOS = [500, 1000, 2000, 4000];

const algoritmos = [
    { nombre: "Bubble Sort", ordenar: bubbleSort },
    { nombre: "Selection Sort", ordenar: selectionSort },
    { nombre: "Insertion Sort", ordenar: insertionSort },
    { nombre: "Merge Sort", ordenar: mergeSort },
    { nombre: "Quick Sort", ordenar: quickSort },
    { nombre: "Quick Sort mediana de tres", ordenar: quickSortMedianaTres }
];

/*
 * Comprueba que cada libro esté antes o en la misma posición
 * de orden que el siguiente, según el comparador recibido.
 */
function estaOrdenado(arreglo, comparar) {
    for (let i = 0; i < arreglo.length - 1; i++) {
        if (comparar(arreglo[i], arreglo[i + 1]) > 0) {
            return false;
        }
    }

    return true;
}

/*
 * Prepara los cuatro escenarios sin incluir el tiempo
 * de preparación dentro de las mediciones.
 */
function crearEscenarios(cantidad) {
    const aleatorio = generarCatalogo(cantidad);

    const ordenado = [...aleatorio].sort(porAnio);

    const invertido = [...ordenado].reverse();

    // Se generan algunos elementos fuera de lugar al final.
    const casiOrdenadoDatos = casiOrdenado(cantidad, 10);

    return [
        { nombre: "Aleatorio", libros: aleatorio },
        { nombre: "Ordenado", libros: ordenado },
        { nombre: "Invertido", libros: invertido },
        { nombre: "Casi ordenado", libros: casiOrdenadoDatos }
    ];
}

/*
 * Ejecuta un algoritmo, mide el tiempo y verifica
 * que el resultado esté correctamente ordenado.
 */
function medirAlgoritmo(ordenar, libros) {
    const inicio = performance.now();
    const resultado = ordenar(libros, porAnio);
    const fin = performance.now();

    const arregloOrdenado = resultado.arreglo;

    const intercambios =
        resultado.intercambios ??
        resultado.desplazamientos ??
        0;

    return {
        comparaciones: resultado.comparaciones,
        intercambios,
        tiempoMs: Number((fin - inicio).toFixed(3)),
        verificacion: estaOrdenado(arregloOrdenado, porAnio)
            ? "OK"
            : "FALLA"
    };
}

/*
 * Mide sort() como referencia.
 * No cuenta comparaciones ni intercambios internos,
 * porque JavaScript no expone esos contadores.
 */
function medirSortNativo(libros) {
    const inicio = performance.now();

    const resultado = [...libros].sort(porAnio);

    const fin = performance.now();

    return {
        comparaciones: "N/D",
        intercambios: "N/D",
        tiempoMs: Number((fin - inicio).toFixed(3)),
        verificacion: estaOrdenado(resultado, porAnio)
            ? "OK"
            : "FALLA"
    };
}

function ejecutarLaboratorio() {
    const mediciones = [];

    console.log("LABORATORIO DE RENDIMIENTO - LIBRO ABIERTO v0.4");
    console.log("Comparación de algoritmos de ordenamiento");
    console.log("=".repeat(105));

    for (const cantidad of TAMANOS) {
        const escenarios = crearEscenarios(cantidad);

        for (const escenario of escenarios) {
            for (const algoritmo of algoritmos) {
                const medicion = medirAlgoritmo(
                    algoritmo.ordenar,
                    escenario.libros
                );

                mediciones.push({
                    Libros: cantidad,
                    Estado: escenario.nombre,
                    Algoritmo: algoritmo.nombre,
                    Comparaciones: medicion.comparaciones,
                    "Intercambios / desplazamientos": medicion.intercambios,
                    "Tiempo (ms)": medicion.tiempoMs,
                    Verificación: medicion.verificacion
                });
            }

            const nativo = medirSortNativo(escenario.libros);

            mediciones.push({
                Libros: cantidad,
                Estado: escenario.nombre,
                Algoritmo: "JavaScript sort()",
                Comparaciones: nativo.comparaciones,
                "Intercambios / desplazamientos": nativo.intercambios,
                "Tiempo (ms)": nativo.tiempoMs,
                Verificación: nativo.verificacion
            });
        }
    }

    console.table(mediciones);

    const fallas = mediciones.filter(
        medicion => medicion.Verificación === "FALLA"
    );

    console.log("\nRESUMEN DE VERIFICACIÓN");
    console.log("=".repeat(50));
    console.log("Total de mediciones:", mediciones.length);
    console.log("Resultados correctos:", mediciones.length - fallas.length);
    console.log("Resultados incorrectos:", fallas.length);

    if (fallas.length > 0) {
        console.error("Se encontraron errores de ordenamiento:");
        console.table(fallas);
        process.exitCode = 1;
    } else {
        console.log("Todos los algoritmos ordenaron correctamente.");
    }

    return mediciones;
}

ejecutarLaboratorio();

module.exports = {
    estaOrdenado,
    ejecutarLaboratorio
};


const { performance } = require("node:perf_hooks");

const { generarCatalogo } = require("./generador");

const {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort
} = require("./ordenamiento");

const {
    quickSortMedianaTres
} = require("./quick_sort");

// El ISBN resuelve empates de año y genera un orden total.
function compararLibros(a, b) {
    const diferenciaAnio = a.anio - b.anio;

    if (diferenciaAnio !== 0) {
        return diferenciaAnio;
    }

    return a.isbn.localeCompare(b.isbn);
}

function verificarOrden(arreglo, comparar) {
    for (let i = 1; i < arreglo.length; i++) {
        if (comparar(arreglo[i - 1], arreglo[i]) > 0) {
            return false;
        }
    }

    return true;
}

function medirAlgoritmo(nombre, ordenar, datos) {
    const inicio = performance.now();
    const resultado = ordenar(datos, compararLibros);
    const tiempo = performance.now() - inicio;

    const arregloOrdenado = resultado.arreglo;

    return {
        algoritmo: nombre,
        libros: datos.length,
        comparaciones: resultado.comparaciones,
        intercambios: resultado.intercambios ?? resultado.desplazamientos ?? 0,
        tiempo: Number(tiempo.toFixed(3)),
        correcto: verificarOrden(arregloOrdenado, compararLibros)
    };
}

function ejecutarGrupo(tamano, algoritmos) {
    const datos = generarCatalogo(tamano);
    const resultados = [];

    console.log(`\nCATÁLOGO DE ${tamano.toLocaleString("es-CO")} LIBROS`);

    for (const algoritmo of algoritmos) {
        const resultado = medirAlgoritmo(
            algoritmo.nombre,
            algoritmo.ordenar,
            datos
        );

        resultados.push(resultado);
    }

    console.table(resultados);

    const todosCorrectos = resultados.every(
        resultado => resultado.correcto
    );

    console.log(
        "Verificación del grupo:",
        todosCorrectos ? "TODOS CORRECTOS" : "ERROR EN UN ALGORITMO"
    );

    return todosCorrectos;
}

function ejecutarLaboratorio() {
    console.log("==============================================");
    console.log(" LABORATORIO DE RENDIMIENTO — LIBRO ABIERTO");
    console.log("==============================================");

    const algoritmosBasicos = [
        { nombre: "Bubble Sort", ordenar: bubbleSort },
        { nombre: "Selection Sort", ordenar: selectionSort },
        { nombre: "Insertion Sort", ordenar: insertionSort }
    ];

    const algoritmosAvanzados = [
        { nombre: "Merge Sort", ordenar: mergeSort },
        {
            nombre: "Quick Sort (mediana de tres)",
            ordenar: quickSortMedianaTres
        }
    ];

    let laboratorioCorrecto = true;

    // Los algoritmos básicos se limitan a 10.000 libros.
    for (const tamano of [1000, 10000]) {
        const algoritmos = [
            ...algoritmosBasicos,
            ...algoritmosAvanzados
        ];

        const correcto = ejecutarGrupo(tamano, algoritmos);
        laboratorioCorrecto = laboratorioCorrecto && correcto;
    }

    // Los algoritmos avanzados se prueban también con 100.000 libros.
    const correctoCienMil = ejecutarGrupo(
        100000,
        algoritmosAvanzados
    );

    laboratorioCorrecto = laboratorioCorrecto && correctoCienMil;

    console.log("\n==============================================");
    console.log(
        laboratorioCorrecto
            ? "LABORATORIO COMPLETADO: TODAS LAS PRUEBAS CORRECTAS"
            : "LABORATORIO COMPLETADO: REVISAR RESULTADOS"
    );
    console.log("==============================================");
}

ejecutarLaboratorio();


const { performance } = require("perf_hooks");
const { generarCatalogo } = require("./generador");
const {
    topPrestados,
    topPrestadosSeleccion
} = require("./top_k");

const catalogo = generarCatalogo(10000);

function medirTiempo(funcion, libros, k) {
    const inicio = performance.now();
    const resultado = funcion(libros, k);
    const fin = performance.now();

    return {
        resultado,
        tiempo: fin - inicio
    };
}

function verificarOrden(libros) {
    for (let i = 1; i < libros.length; i++) {
        if (libros[i - 1].prestamos < libros[i].prestamos) {
            return false;
        }
    }

    return true;
}

console.log("COMPARACIÓN TOP-K — LIBRO ABIERTO");
console.log("Catálogo: 10.000 libros\n");

for (const k of [10, 5000]) {
    console.log(`\n================================`);
    console.log(`RESULTADOS PARA k = ${k}`);
    console.log(`================================`);

    const merge = medirTiempo(topPrestados, catalogo, k);

    const seleccion = medirTiempo(
        topPrestadosSeleccion,
        catalogo,
        k
    );

    console.log(
        `Merge Sort:       ${merge.tiempo.toFixed(3)} ms`
    );

    console.log(
        `Selección parcial: ${seleccion.tiempo.toFixed(3)} ms`
    );

    console.log(
        "Merge Sort correcto:",
        merge.resultado.length === Math.min(k, catalogo.length) &&
        verificarOrden(merge.resultado)
    );

    console.log(
        "Selección correcta:",
        seleccion.resultado.length === Math.min(k, catalogo.length) &&
        verificarOrden(seleccion.resultado)
    );
}


const muestra = require("./muestra");
const {
    topPrestados,
    topPrestadosSeleccion
} = require("./top_k");

function mostrarResultados(titulo, libros) {
    console.log(`\n${titulo}`);

    libros.forEach((libro, indice) => {
        console.log(
            `${indice + 1}. ${libro.titulo} — ${libro.prestamos} préstamos`
        );
    });
}

function verificarOrden(libros) {
    for (let i = 1; i < libros.length; i++) {
        if (libros[i - 1].prestamos < libros[i].prestamos) {
            return false;
        }
    }

    return true;
}

const resultadoMerge = topPrestados(muestra, 5);
const resultadoSeleccion = topPrestadosSeleccion(muestra, 5);

mostrarResultados("TOP 5 — MERGE SORT", resultadoMerge);
mostrarResultados("TOP 5 — SELECCIÓN PARCIAL", resultadoSeleccion);

console.log("\nVERIFICACIONES");
console.log(
    "Merge Sort ordenado:",
    verificarOrden(resultadoMerge)
);
console.log(
    "Selección parcial ordenada:",
    verificarOrden(resultadoSeleccion)
);
console.log(
    "Misma cantidad de resultados:",
    resultadoMerge.length === resultadoSeleccion.length
);

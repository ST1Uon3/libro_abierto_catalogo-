
const { mergeSort } = require("./ordenamiento");

// Ordena los libros por cantidad de préstamos, de mayor a menor.
function porPrestamosDesc(a, b) {
    return b.prestamos - a.prestamos;
}

function validarK(k) {
    if (!Number.isInteger(k) || k < 0) {
        throw new Error("k debe ser un entero mayor o igual a cero.");
    }
}

// Alternativa 1: ordenamiento completo con Merge Sort.
function topPrestados(libros, k) {
    validarK(k);

    const copia = [...libros];

    const resultado = mergeSort(copia, porPrestamosDesc);

    return resultado.arreglo.slice(0, k);
}

// Alternativa 2: selección parcial del máximo en cada pasada.
function topPrestadosSeleccion(libros, k) {
    validarK(k);

    const copia = [...libros];
    const limite = Math.min(k, copia.length);

    for (let i = 0; i < limite; i++) {
        let posicionMaxima = i;

        // Busca el libro con más préstamos entre los restantes.
        for (let j = i + 1; j < copia.length; j++) {
            if (porPrestamosDesc(copia[j], copia[posicionMaxima]) < 0) {
                posicionMaxima = j;
            }
        }

        // Coloca el máximo encontrado en su posición definitiva.
        if (posicionMaxima !== i) {
            [copia[i], copia[posicionMaxima]] =
                [copia[posicionMaxima], copia[i]];
        }
    }

    return copia.slice(0, limite);
}

module.exports = {
    porPrestamosDesc,
    topPrestados,
    topPrestadosSeleccion
};

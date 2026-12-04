
/*
 * Ordena una copia del arreglo mediante Bubble Sort.
 * La versión optimizada termina cuando una pasada no necesita
 * intercambiar elementos.
 */
function bubbleSort(arreglo, comparar) {
    const resultado = [...arreglo];
    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 0; i < resultado.length - 1; i++) {
        let huboIntercambios = false;

        for (let j = 0; j < resultado.length - i - 1; j++) {
            comparaciones++;

            if (comparar(resultado[j], resultado[j + 1]) > 0) {
                [resultado[j], resultado[j + 1]] =
                    [resultado[j + 1], resultado[j]];

                intercambios++;
                huboIntercambios = true;
            }
        }

        // Si no hubo intercambios, el arreglo ya está ordenado.
        if (!huboIntercambios) {
            break;
        }
    }

    return {
        arreglo: resultado,
        comparaciones,
        intercambios
    };
}

/*
 * Versión original: no utiliza salida temprana.
 * Sirve como referencia para comparar el rendimiento.
 */
function bubbleSortOriginal(arreglo, comparar) {
    const resultado = [...arreglo];
    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 0; i < resultado.length - 1; i++) {
        for (let j = 0; j < resultado.length - i - 1; j++) {
            comparaciones++;

            if (comparar(resultado[j], resultado[j + 1]) > 0) {
                [resultado[j], resultado[j + 1]] =
                    [resultado[j + 1], resultado[j]];

                intercambios++;
            }
        }
    }

    return {
        arreglo: resultado,
        comparaciones,
        intercambios
    };
}

/*
 * Compara dos libros por su año de publicación.
 * Un resultado negativo indica que el primer libro va antes.
 */
function porAnio(a, b) {
    return a.anio - b.anio;
}

module.exports = {
    bubbleSort,
    bubbleSortOriginal,
    porAnio
};

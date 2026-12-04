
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


/*
 * Selection Sort:
 * Busca el elemento menor de la parte no ordenada y lo coloca
 * en la posición que le corresponde.
 */
function selectionSort(arreglo, comparar) {
    const resultado = [...arreglo];
    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 0; i < resultado.length - 1; i++) {
        let indiceMenor = i;

        for (let j = i + 1; j < resultado.length; j++) {
            comparaciones++;

            if (comparar(resultado[j], resultado[indiceMenor]) < 0) {
                indiceMenor = j;
            }
        }

        if (indiceMenor !== i) {
            [resultado[i], resultado[indiceMenor]] =
                [resultado[indiceMenor], resultado[i]];

            intercambios++;
        }
    }

    return {
        arreglo: resultado,
        comparaciones,
        intercambios
    };
}

/*
 * Insertion Sort:
 * Toma cada elemento y lo desplaza hacia la izquierda
 * hasta encontrar su posición correcta.
 */
function insertionSort(arreglo, comparar) {
    const resultado = [...arreglo];
    let comparaciones = 0;
    let intercambios = 0;

    for (let i = 1; i < resultado.length; i++) {
        const actual = resultado[i];
        let j = i - 1;

        while (j >= 0) {
            comparaciones++;

            if (comparar(resultado[j], actual) <= 0) {
                break;
            }

            resultado[j + 1] = resultado[j];

            // En Insertion Sort contamos los desplazamientos
            // de elementos, no intercambios entre parejas.
            intercambios++;
            j--;
        }

        resultado[j + 1] = actual;
    }

    return {
        arreglo: resultado,
        comparaciones,
        intercambios
    };
}


/*
 * Compara textos ignorando mayúsculas, minúsculas y tildes.
 * Se utiliza para construir los criterios de ordenamiento.
 */
function compararTexto(a, b) {
    return a.localeCompare(b, "es", {
        sensitivity: "base"
    });
}

/*
 * Ordena primero por autor y, cuando los autores coinciden,
 * utiliza el título como segundo criterio.
 */
function porAutorYTitulo(a, b) {
    const comparacionAutor = compararTexto(a.autor, b.autor);

    if (comparacionAutor !== 0) {
        return comparacionAutor;
    }

    return compararTexto(a.titulo, b.titulo);
}

/*
 * Ordena los libros desde el mayor número de préstamos
 * hasta el menor.
 */
function porPrestamosDesc(a, b) {
    return b.prestamos - a.prestamos;
}

/*
 * Recibe un comparador y devuelve otro que invierte
 * su criterio de ordenamiento.
 */
function invertir(comparar) {
    return (a, b) => comparar(b, a);
}



module.exports = {
    bubbleSort,
    bubbleSortOriginal,
    selectionSort,
    insertionSort,
    porAnio,
    compararTexto,
    porAutorYTitulo,
    porPrestamosDesc,
    invertir
};

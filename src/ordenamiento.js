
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

/*
 * Combina dos arreglos previamente ordenados.
 * Cuando dos elementos son iguales, conserva primero el de la izquierda;
 * esta decisión es fundamental para mantener la estabilidad del algoritmo.
 */
function mezclar(izquierda, derecha, comparar, estadisticas = null) {
    const resultado = [];

    let i = 0;
    let j = 0;

    while (i < izquierda.length && j < derecha.length) {
        if (estadisticas) {
            estadisticas.comparaciones++;
        }

        if (comparar(izquierda[i], derecha[j]) <= 0) {
            resultado.push(izquierda[i]);
            i++;
        } else {
            resultado.push(derecha[j]);
            j++;
        }
    }

    // Los elementos restantes ya están ordenados y pueden agregarse directamente.
    while (i < izquierda.length) {
        resultado.push(izquierda[i]);
        i++;
    }

    while (j < derecha.length) {
        resultado.push(derecha[j]);
        j++;
    }

    return resultado;
}

/*
 * Ordena recursivamente un arreglo mediante Merge Sort.
 * Cada división reduce el problema a la mitad y después combina
 * los resultados parciales en un arreglo ordenado.
 */
function mergeSort(arreglo, comparar) {
    const estadisticas = {
        comparaciones: 0
    };

    function ordenar(datos) {
        // Un arreglo de cero o un elemento ya está ordenado.
        if (datos.length <= 1) {
            return datos;
        }

        const mitad = Math.floor(datos.length / 2);

        const izquierda = datos.slice(0, mitad);
        const derecha = datos.slice(mitad);

        const izquierdaOrdenada = ordenar(izquierda);
        const derechaOrdenada = ordenar(derecha);

        return mezclar(
            izquierdaOrdenada,
            derechaOrdenada,
            comparar,
            estadisticas
        );
    }

    const resultado = ordenar(arreglo);

    return {
        arreglo: resultado,
        comparaciones: estadisticas.comparaciones,
        intercambios: 0
    };
}

module.exports = {
    bubbleSort,
    bubbleSortOriginal,
    selectionSort,
    insertionSort,
    porAnio,
    porAutorYTitulo,
    porPrestamosDesc,
    invertir,
    mezclar,
    mergeSort
};

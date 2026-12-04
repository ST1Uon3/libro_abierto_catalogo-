
/*
 * Intercambia dos posiciones del arreglo y registra el movimiento
 * cuando se proporciona un objeto de estadísticas.
 */
function intercambiar(arreglo, i, j, estadisticas = null) {
    if (i === j) return;

    [arreglo[i], arreglo[j]] = [arreglo[j], arreglo[i]];

    if (estadisticas) {
        estadisticas.intercambios++;
    }
}

/*
 * Partición de Lomuto:
 * utiliza el último elemento como pivote y coloca a su izquierda
 * los elementos menores o iguales que él.
 */
function particion(arreglo, inicio, fin, comparar, estadisticas = null) {
    const pivote = arreglo[fin];
    let indiceMenor = inicio - 1;

    for (let j = inicio; j < fin; j++) {
        if (estadisticas) estadisticas.comparaciones++;

        if (comparar(arreglo[j], pivote) <= 0) {
            indiceMenor++;
            intercambiar(arreglo, indiceMenor, j, estadisticas);
        }
    }

    intercambiar(arreglo, indiceMenor + 1, fin, estadisticas);

    return indiceMenor + 1;
}

/*
 * Ejecuta Quick Sort sobre una copia del arreglo.
 * Se procesa recursivamente la partición más pequeña y se continúa
 * iterativamente con la mayor para limitar el uso de la pila.
 */
function quickSort(arreglo, comparar) {
    const resultado = [...arreglo];
    const estadisticas = {
        comparaciones: 0,
        intercambios: 0
    };

    function ordenar(inicio, fin) {
        while (inicio < fin) {
            const posicionPivote = particion(
                resultado,
                inicio,
                fin,
                comparar,
                estadisticas
            );

            const tamanoIzquierdo = posicionPivote - inicio;
            const tamanoDerecho = fin - posicionPivote;

            if (tamanoIzquierdo < tamanoDerecho) {
                ordenar(inicio, posicionPivote - 1);
                inicio = posicionPivote + 1;
            } else {
                ordenar(posicionPivote + 1, fin);
                fin = posicionPivote - 1;
            }
        }
    }

    ordenar(0, resultado.length - 1);

    return {
        arreglo: resultado,
        comparaciones: estadisticas.comparaciones,
        intercambios: estadisticas.intercambios
    };
}

/*
 * Selecciona la mediana entre el primer, el central y el último
 * elemento del intervalo. Devuelve el índice del pivote elegido.
 */
function seleccionarMedianaTres(arreglo, inicio, fin, comparar, estadisticas) {
    const medio = Math.floor((inicio + fin) / 2);

    const a = arreglo[inicio];
    const b = arreglo[medio];
    const c = arreglo[fin];

    estadisticas.comparaciones++;
    if (comparar(a, b) < 0) {
        estadisticas.comparaciones++;
        if (comparar(b, c) < 0) return medio;

        estadisticas.comparaciones++;
        return comparar(a, c) < 0 ? fin : inicio;
    }

    estadisticas.comparaciones++;
    if (comparar(a, c) < 0) return inicio;

    estadisticas.comparaciones++;
    return comparar(b, c) < 0 ? fin : medio;
}

/*
 * Variante de Lomuto que coloca la mediana de tres en la última
 * posición antes de ejecutar la partición.
 */
function particionMedianaTres(arreglo, inicio, fin, comparar, estadisticas = null) {
    const datos = estadisticas || {
        comparaciones: 0,
        intercambios: 0
    };

    const indicePivote = seleccionarMedianaTres(
        arreglo,
        inicio,
        fin,
        comparar,
        datos
    );

    intercambiar(arreglo, indicePivote, fin, datos);

    return particion(arreglo, inicio, fin, comparar, datos);
}

/*
 * Quick Sort con mediana de tres.
 * Conserva la misma estrategia de control de recursión que la
 * versión de pivote fijo.
 */
function quickSortMedianaTres(arreglo, comparar) {
    const resultado = [...arreglo];
    const estadisticas = {
        comparaciones: 0,
        intercambios: 0
    };

    function ordenar(inicio, fin) {
        while (inicio < fin) {
            const posicionPivote = particionMedianaTres(
                resultado,
                inicio,
                fin,
                comparar,
                estadisticas
            );

            const tamanoIzquierdo = posicionPivote - inicio;
            const tamanoDerecho = fin - posicionPivote;

            if (tamanoIzquierdo < tamanoDerecho) {
                ordenar(inicio, posicionPivote - 1);
                inicio = posicionPivote + 1;
            } else {
                ordenar(posicionPivote + 1, fin);
                fin = posicionPivote - 1;
            }
        }
    }

    ordenar(0, resultado.length - 1);

    return {
        arreglo: resultado,
        comparaciones: estadisticas.comparaciones,
        intercambios: estadisticas.intercambios
    };
}

module.exports = {
    particion,
    quickSort,
    particionMedianaTres,
    quickSortMedianaTres
};


/*
 * Ordena una copia del catálogo por ISBN.
 * Se conserva el arreglo original para evitar modificar
 * accidentalmente el orden de los datos de origen.
 */
function ordenarPorIsbn(libros) {
    return [...libros].sort((a, b) =>
        a.isbn.localeCompare(b.isbn)
    );
}

/*
 * Búsqueda binaria iterativa.
 * Compara el ISBN buscado con el elemento central y descarta
 * la mitad del catálogo que ya no puede contener el resultado.
 */
function buscarPorIsbn(librosOrdenados, isbn) {
    const isbnBuscado = String(isbn).trim();

    let inicio = 0;
    let fin = librosOrdenados.length - 1;
    let comparaciones = 0;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);
        const comparacion = librosOrdenados[medio].isbn.localeCompare(isbnBuscado);

        comparaciones++;

        if (comparacion === 0) {
            return {
                resultado: librosOrdenados[medio],
                comparaciones: comparaciones
            };
        }

        if (comparacion < 0) {
            inicio = medio + 1;
        } else {
            fin = medio - 1;
        }
    }

    return {
        resultado: null,
        comparaciones: comparaciones
    };
}

/*
 * Búsqueda binaria recursiva.
 * Cada llamada reduce el intervalo a la mitad hasta encontrar
 * el ISBN o agotar las posiciones disponibles.
 */
function buscarPorIsbnRecursivo(
    librosOrdenados,
    isbn,
    inicio = 0,
    fin = librosOrdenados.length - 1
) {
    const isbnBuscado = String(isbn).trim();

    function buscar(desde, hasta, comparaciones) {
        // Si el intervalo se vacía, el ISBN no existe.
        if (desde > hasta) {
            return {
                resultado: null,
                comparaciones: comparaciones
            };
        }

        const medio = Math.floor((desde + hasta) / 2);
        const comparacion = librosOrdenados[medio].isbn.localeCompare(isbnBuscado);

        comparaciones++;

        if (comparacion === 0) {
            return {
                resultado: librosOrdenados[medio],
                comparaciones: comparaciones
            };
        }

        if (comparacion < 0) {
            return buscar(medio + 1, hasta, comparaciones);
        }

        return buscar(desde, medio - 1, comparaciones);
    }

    return buscar(inicio, fin, 0);
}

module.exports = {
    ordenarPorIsbn,
    buscarPorIsbn,
    buscarPorIsbnRecursivo
};

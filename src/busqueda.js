
/*
 * Normaliza los textos antes de compararlos.
 * Elimina espacios sobrantes al inicio y al final e ignora
 * las diferencias entre mayúsculas y minúsculas.
 */
function normalizarTexto(texto) {
    return texto.trim().toLowerCase();
}

/*
 * Busca el primer libro cuyo título coincida exactamente.
 * Se utiliza retorno temprano para detener el recorrido
 * tan pronto como se encuentra una coincidencia.
 */
function buscarPorTitulo(libros, titulo) {
    const tituloBuscado = normalizarTexto(titulo);
    let comparaciones = 0;

    for (let i = 0; i < libros.length; i++) {
        comparaciones++;

        const tituloActual = normalizarTexto(libros[i].titulo);

        if (tituloActual === tituloBuscado) {
            return {
                resultado: libros[i],
                comparaciones: comparaciones
            };
        }
    }

    return {
        resultado: null,
        comparaciones: comparaciones
    };
}

/*
 * Busca todos los libros escritos por un autor.
 * No puede detenerse en la primera coincidencia porque
 * el mismo autor puede tener varios libros en el catálogo.
 */
function buscarPorAutor(libros, autor) {
    const autorBuscado = normalizarTexto(autor);
    const resultados = [];

    for (let i = 0; i < libros.length; i++) {
        const autorActual = normalizarTexto(libros[i].autor);

        if (autorActual === autorBuscado) {
            resultados.push(libros[i]);
        }
    }

    return resultados;
}

/*
 * Busca libros cuyos títulos contengan una palabra.
 * El recorrido es lineal y includes se aplica únicamente
 * a cadenas de texto, nunca al arreglo de libros.
 */
function buscarPorPalabra(libros, palabra) {
    const palabraBuscada = normalizarTexto(palabra);
    const resultados = [];

    for (let i = 0; i < libros.length; i++) {
        const tituloActual = normalizarTexto(libros[i].titulo);

        if (tituloActual.includes(palabraBuscada)) {
            resultados.push(libros[i]);
        }
    }

    return resultados;
}

module.exports = {
    buscarPorTitulo,
    buscarPorAutor,
    buscarPorPalabra
};


const { mergeSort } = require("./ordenamiento");

// Normaliza los textos para ignorar mayúsculas y tildes.
function normalizarTexto(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function obtenerTitulo(elemento) {
    return typeof elemento === "string"
        ? elemento
        : elemento.titulo;
}

// Compara títulos sin distinguir mayúsculas ni tildes.
function compararTitulos(a, b) {
    const tituloA = normalizarTexto(obtenerTitulo(a));
    const tituloB = normalizarTexto(obtenerTitulo(b));

    if (tituloA < tituloB) return -1;
    if (tituloA > tituloB) return 1;

    return 0;
}

// Ordena una copia del catálogo mediante Merge Sort.
function ordenarTitulos(libros) {
    const copia = [...libros];

    return mergeSort(copia, compararTitulos).arreglo;
}

// Encuentra el límite inferior del prefijo mediante búsqueda binaria.
function primeraPosicionPrefijo(titulosOrdenados, prefijo) {
    const prefijoNormalizado = normalizarTexto(prefijo);

    let izquierda = 0;
    let derecha = titulosOrdenados.length;

    while (izquierda < derecha) {
        const medio = Math.floor((izquierda + derecha) / 2);

        const titulo = normalizarTexto(
            obtenerTitulo(titulosOrdenados[medio])
        );

        if (titulo < prefijoNormalizado) {
            izquierda = medio + 1;
        } else {
            derecha = medio;
        }
    }

    return izquierda;
}

// Recupera los títulos que empiezan por el prefijo solicitado.
function autocompletar(librosOrdenadosPorTitulo, prefijo, max = 10) {
    if (!Number.isInteger(max) || max < 0) {
        throw new Error("max debe ser un entero mayor o igual a cero.");
    }

    if (max === 0) {
        return [];
    }

    const prefijoNormalizado = normalizarTexto(prefijo);

    const inicio = primeraPosicionPrefijo(
        librosOrdenadosPorTitulo,
        prefijo
    );

    const resultados = [];

    for (
        let i = inicio;
        i < librosOrdenadosPorTitulo.length && resultados.length < max;
        i++
    ) {
        const tituloOriginal = obtenerTitulo(
            librosOrdenadosPorTitulo[i]
        );

        const tituloNormalizado = normalizarTexto(tituloOriginal);

        if (!tituloNormalizado.startsWith(prefijoNormalizado)) {
            break;
        }

        resultados.push(tituloOriginal);
    }

    return resultados;
}

module.exports = {
    normalizarTexto,
    compararTitulos,
    ordenarTitulos,
    primeraPosicionPrefijo,
    autocompletar
};

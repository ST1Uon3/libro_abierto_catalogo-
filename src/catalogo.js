
const muestra = require("./muestra");
const { generarCatalogo } = require("./generador");

const {
    buscarPorTitulo,
    buscarPorAutor
} = require("./busqueda");

const {
    buscarPorIsbn
} = require("./busqueda_binaria");

const {
    mergeSort,
    porAnio
} = require("./ordenamiento");

const {
    topPrestados
} = require("./top_k");

const {
    ordenarTitulos,
    autocompletar
} = require("./autocompletar");

// Los comparadores permiten preparar copias ordenadas sin usar sort().
function compararPorIsbn(a, b) {
    return a.isbn.localeCompare(b.isbn);
}

function mostrarLibros(titulo, libros) {
    console.log(`\n${titulo}`);

    if (!libros || libros.length === 0) {
        console.log("No se encontraron resultados.");
        return;
    }

    libros.forEach((libro, indice) => {
        if (typeof libro === "string") {
            console.log(`${indice + 1}. ${libro}`);
        } else {
            console.log(
                `${indice + 1}. ${libro.titulo} — ${libro.autor}`
            );
        }
    });
}

function ejecutarDemostracion() {
    console.log("========================================");
    console.log("       LIBRO ABIERTO — VERSIÓN 1.0");
    console.log("========================================");

    // Preparación de índices ordenados mediante Merge Sort.
    const librosPorIsbn = mergeSort(
        muestra,
        compararPorIsbn
    ).arreglo;

    const librosPorTitulo = ordenarTitulos(muestra);

    console.log("\n1. BÚSQUEDAS DEL CATÁLOGO");

    const consultaTitulo = buscarPorTitulo(muestra, "Delirio");
    console.log(
        "\nBúsqueda por título:",
        consultaTitulo.resultado
            ? consultaTitulo.resultado.titulo
            : "Sin resultados"
    );
    console.log(
        "Comparaciones:",
        consultaTitulo.comparaciones
    );

    const consultaAutor = buscarPorAutor(muestra, "Laura Restrepo");
    mostrarLibros("Búsqueda por autor: Laura Restrepo", consultaAutor);

    const isbnConsultado = muestra[0].isbn;
    const consultaIsbn = buscarPorIsbn(
        librosPorIsbn,
        isbnConsultado
    );

    console.log("\nBúsqueda binaria por ISBN:");
    console.log(
        consultaIsbn.resultado
            ? `${consultaIsbn.resultado.titulo} — ${consultaIsbn.resultado.isbn}`
            : "ISBN no encontrado"
    );
    console.log("Comparaciones:", consultaIsbn.comparaciones);

    console.log("\n2. TOP 10 — LIBROS MÁS PRESTADOS");

    const catalogoAmpliado = generarCatalogo(10000);
    const ranking = topPrestados(catalogoAmpliado, 10);

    ranking.forEach((libro, indice) => {
        console.log(
            `${indice + 1}. ${libro.titulo} — ${libro.prestamos} préstamos`
        );
    });

    console.log("\n3. AUTOCOMPLETAR");

    mostrarLibros(
        'Sugerencias para "la":',
        autocompletar(librosPorTitulo, "la", 5)
    );

    mostrarLibros(
        'Sugerencias para "ci":',
        autocompletar(librosPorTitulo, "ci", 5)
    );

    mostrarLibros(
        'Sugerencias para "sa":',
        autocompletar(librosPorTitulo, "sa", 5)
    );

    console.log("\n4. EXHIBICIÓN ORDENADA POR AÑO");

    const exhibicion = mergeSort(muestra, porAnio).arreglo;

    exhibicion.forEach((libro, indice) => {
        console.log(
            `${indice + 1}. ${libro.anio} — ${libro.titulo} (${libro.autor})`
        );
    });

    console.log("\n========================================");
    console.log("     DEMOSTRACIÓN FINAL COMPLETADA");
    console.log("========================================");
}

ejecutarDemostracion();


const {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    porAnio,
    porAutorYTitulo,
    porPrestamosDesc,
    invertir
} = require("./ordenamiento");

// Datos proporcionados en el MiniReto 7.
const libros = [
    {
        autor: "Laura Restrepo",
        titulo: "Delirio",
        anio: 2004,
        prestamos: 120
    },
    {
        autor: "Mario Mendoza",
        titulo: "Cobro de sangre",
        anio: 2004,
        prestamos: 95
    },
    {
        autor: "Laura Restrepo",
        titulo: "Dulce compañía",
        anio: 1995,
        prestamos: 150
    },
    {
        autor: "Mario Mendoza",
        titulo: "Buda Blues",
        anio: 2009,
        prestamos: 180
    },
    {
        autor: "Laura Restrepo",
        titulo: "La novia oscura",
        anio: 1999,
        prestamos: 110
    }
];

// Comparador de textos en español.
function compararTexto(a, b) {
    return a.localeCompare(b, "es", {
        sensitivity: "base"
    });
}

// Comparadores individuales para el experimento de estabilidad.
function porTitulo(a, b) {
    return compararTexto(a.titulo, b.titulo);
}

function porAutor(a, b) {
    return compararTexto(a.autor, b.autor);
}

// Algoritmos que participarán en las pruebas.
const algoritmos = [
    { nombre: "Bubble Sort", ordenar: bubbleSort },
    { nombre: "Selection Sort", ordenar: selectionSort },
    { nombre: "Insertion Sort", ordenar: insertionSort },
    { nombre: "Merge Sort", ordenar: mergeSort }
];

// Presenta los libros de manera organizada.
function mostrarLibros(titulo, arreglo) {
    console.log(`\n${titulo}`);
    console.log("-".repeat(75));

    arreglo.forEach((libro, indice) => {
        console.log(
            `${indice + 1}. ${libro.autor} | ${libro.titulo} | ${libro.anio}`
        );
    });
}

// Experimento 1: ordenar mediante un comparador compuesto.
console.log("\nEXPERIMENTO 1: AUTOR Y TÍTULO");
console.log("=".repeat(75));

for (const algoritmo of algoritmos) {
    const resultado = algoritmo.ordenar(libros, porAutorYTitulo);

    mostrarLibros(algoritmo.nombre, resultado.arreglo);
}

// Experimento 2: ordenar primero por título y después por autor.
// Permite observar si los algoritmos conservan el orden relativo.
console.log("\n\nEXPERIMENTO 2: ESTABILIDAD");
console.log("=".repeat(75));

for (const algoritmo of algoritmos) {
    const primeroTitulo = algoritmo.ordenar(
        libros,
        porTitulo
    ).arreglo;

    const despuesAutor = algoritmo.ordenar(
        primeroTitulo,
        porAutor
    ).arreglo;

    mostrarLibros(
        `${algoritmo.nombre}: título y después autor`,
        despuesAutor
    );
}

// Experimento 3: demostrar la inestabilidad de Selection Sort.
const ejemploInestabilidad = [
    {
        autor: "Mario Mendoza",
        titulo: "Buda Blues",
        anio: 2009
    },
    {
        autor: "Mario Mendoza",
        titulo: "Cobro de sangre",
        anio: 2004
    },
    {
        autor: "Laura Restrepo",
        titulo: "Delirio",
        anio: 2004
    }
];

const ejemploPorTitulo = bubbleSort(
    ejemploInestabilidad,
    porTitulo
).arreglo;

const ejemploSelection = selectionSort(
    ejemploPorTitulo,
    porAutor
).arreglo;

console.log("\n\nEXPERIMENTO 3: DEMOSTRACIÓN DE INESTABILIDAD");
console.log("=".repeat(75));

mostrarLibros("Antes de ordenar por autor", ejemploPorTitulo);
mostrarLibros("Después de Selection Sort por autor", ejemploSelection);

// Experimento 4: ordenar los libros por año descendente.
console.log("\n\nEXPERIMENTO 4: AÑO DESCENDENTE");
console.log("=".repeat(75));

const descendente = bubbleSort(
    libros,
    invertir(porAnio)
);

console.log(
    "Años:",
    descendente.arreglo.map(libro => libro.anio)
);

// Experimento 5: ordenar por cantidad de préstamos descendente.
console.log("\n\nEXPERIMENTO 5: PRÉSTAMOS DESCENDENTES");
console.log("=".repeat(75));

const porPrestamos = insertionSort(
    libros,
    porPrestamosDesc
);

mostrarLibros(
    "Libros ordenados por préstamos",
    porPrestamos.arreglo
);

// Experimento 6: comprobar específicamente la estabilidad de Merge Sort.
console.log("\n\nEXPERIMENTO 6: ESTABILIDAD DE MERGE SORT");
console.log("=".repeat(75));

const mergePorTitulo = mergeSort(
    libros,
    porTitulo
).arreglo;

const mergePorAutor = mergeSort(
    mergePorTitulo,
    porAutor
).arreglo;

mostrarLibros(
    "Merge Sort: primero por título y después por autor",
    mergePorAutor
);

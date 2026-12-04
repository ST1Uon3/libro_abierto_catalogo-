
const {
    ordenarTitulos,
    primeraPosicionPrefijo,
    autocompletar
} = require("./autocompletar");

const libros = [
    { titulo: "Cien años de soledad" },
    { titulo: "La casa de las dos palmas" },
    { titulo: "La carretera" },
    { titulo: "La vorágine" },
    { titulo: "Delirio" },
    { titulo: "Los ejércitos" },
    { titulo: "Árbol de la ciencia" },
    { titulo: "La casa verde" }
];

const ordenados = ordenarTitulos(libros);

function probar(prefijo, max = 10) {
    console.log(`\nPrefijo: "${prefijo}"`);

    const posicion = primeraPosicionPrefijo(
        ordenados,
        prefijo
    );

    const resultados = autocompletar(
        ordenados,
        prefijo,
        max
    );

    console.log("Primera posición:", posicion);
    console.log("Resultados:", resultados);
    console.log("Cantidad:", resultados.length);
}

console.log("CATÁLOGO ORDENADO");
ordenados.forEach(libro => console.log(libro.titulo));

// Caso 1: prefijo frecuente.
probar("la");

// Caso 2: un solo resultado.
probar("del");

// Caso 3: ningún resultado.
probar("xyz");

// Caso 4: cadena vacía.
probar("", 3);

// Verificación de normalización.
console.log("\nPRUEBA DE TILDES Y MAYÚSCULAS");
console.log(
    "Prefijo ARBOL:",
    autocompletar(ordenados, "ARBOL")
);
console.log(
    "Prefijo arbol:",
    autocompletar(ordenados, "arbol")
);

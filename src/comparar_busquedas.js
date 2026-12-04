
const {
    ordenarPorIsbn,
    buscarPorIsbn,
    buscarPorIsbnRecursivo
} = require("./busqueda_binaria");

/*
 * Construye registros de prueba con ISBN-13 únicos.
 * Se calcula el dígito de control para mantener la estructura
 * válida de los identificadores.
 */
function crearCatalogoPrueba(cantidad) {
    const catalogo = [];

    for (let i = 0; i < cantidad; i++) {
        const base = "978" + String(i).padStart(9, "0");

        let suma = 0;

        for (let j = 0; j < base.length; j++) {
            suma += Number(base[j]) * (j % 2 === 0 ? 1 : 3);
        }

        const digitoControl = (10 - (suma % 10)) % 10;

        catalogo.push({
            isbn: base + digitoControl
        });
    }

    return catalogo;
}

/*
 * Implementación lineal de referencia para medir el costo
 * de buscar un ISBN en el mismo catálogo ordenado.
 */
function buscarLineal(libros, isbn) {
    let comparaciones = 0;

    for (let i = 0; i < libros.length; i++) {
        comparaciones++;

        if (libros[i].isbn === isbn) {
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

const tamanos = [1000, 10000, 1000000];
const resultados = [];

for (const cantidad of tamanos) {
    const catalogo = crearCatalogoPrueba(cantidad);

    // La búsqueda binaria requiere ordenar antes el catálogo.
    const ordenados = ordenarPorIsbn(catalogo);

    // Buscamos el último libro para medir el peor caso lineal.
    const isbnBuscado = ordenados[ordenados.length - 1].isbn;

    const lineal = buscarLineal(ordenados, isbnBuscado);
    const binaria = buscarPorIsbn(ordenados, isbnBuscado);
    const recursiva = buscarPorIsbnRecursivo(ordenados, isbnBuscado);

    const maximoTeorico = Math.ceil(Math.log2(cantidad + 1));

    resultados.push({
        libros: cantidad,
        lineal: lineal.comparaciones,
        binariaIterativa: binaria.comparaciones,
        binariaRecursiva: recursiva.comparaciones,
        maximoTeorico: maximoTeorico,
        resultadosIguales:
            lineal.resultado?.isbn === binaria.resultado?.isbn &&
            binaria.resultado?.isbn === recursiva.resultado?.isbn
    });
}

console.log("===== COMPARACIÓN DE BÚSQUEDAS =====");
console.table(resultados);

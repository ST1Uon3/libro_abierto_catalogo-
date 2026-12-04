
const { generarCatalogo } = require("./generador");

const {
    buscarPorTitulo,
    buscarPorAutor,
    buscarPorPalabra
} = require("./busqueda");

const {
    ordenarPorIsbn,
    buscarPorIsbn,
    buscarPorIsbnRecursivo,
    buscarCopiasPorIsbn
} = require("./busqueda_binaria");

/*
 * Generamos 10.000 libros y cinco copias adicionales.
 * Conservamos un ISBN duplicado para utilizarlo en las pruebas.
 */
const catalogoOriginal = generarCatalogo(10000, {
    copiasDuplicadas: 5
});

const isbnConCopias = catalogoOriginal[0].isbn;

/*
 * Preparamos una copia ordenada por ISBN para las búsquedas binarias.
 * El catálogo original conserva su orden de generación.
 */
const catalogoOrdenado = ordenarPorIsbn(catalogoOriginal);

/*
 * Generamos consultas de ejemplo a partir de datos existentes.
 * Esto permite que las pruebas sean reproducibles en cuanto
 * a la existencia de los elementos, aunque los datos sean aleatorios.
 */
const libroEjemplo = catalogoOriginal[100];

const consultas = [
    {
        tipo: "Título",
        algoritmo: "Búsqueda lineal",
        ejecutar: () => {
            const busqueda = buscarPorTitulo(
                catalogoOriginal,
                libroEjemplo.titulo
            );

            return {
                resultado: busqueda.resultado
                    ? busqueda.resultado.titulo
                    : "No encontrado",
                comparaciones: busqueda.comparaciones
            };
        }
    },
    {
        tipo: "Autor",
        algoritmo: "Búsqueda lineal completa",
        ejecutar: () => {
            const resultados = buscarPorAutor(
                catalogoOriginal,
                libroEjemplo.autor
            );

            return {
                resultado: resultados.length + " libro(s) encontrado(s)",
                comparaciones: catalogoOriginal.length
            };
        }
    },
    {
        tipo: "Palabra",
        algoritmo: "Búsqueda lineal completa",
        ejecutar: () => {
            const palabra = libroEjemplo.titulo.split(" ")[0];

            const resultados = buscarPorPalabra(
                catalogoOriginal,
                palabra
            );

            return {
                resultado: resultados.length + " libro(s) encontrado(s)",
                comparaciones: catalogoOriginal.length
            };
        }
    },
    {
        tipo: "ISBN",
        algoritmo: "Búsqueda binaria iterativa",
        ejecutar: () => {
            const busqueda = buscarPorIsbn(
                catalogoOrdenado,
                isbnConCopias
            );

            return {
                resultado: busqueda.resultado
                    ? busqueda.resultado.isbn
                    : "No encontrado",
                comparaciones: busqueda.comparaciones
            };
        }
    },
    {
        tipo: "ISBN con copias",
        algoritmo: "Binaria de primera posición + recorrido",
        ejecutar: () => {
            const busqueda = buscarCopiasPorIsbn(
                catalogoOrdenado,
                isbnConCopias
            );

            return {
                resultado: busqueda.resultados.length +
                    " ejemplar(es) encontrado(s)",
                comparaciones: busqueda.comparaciones
            };
        }
    },
    {
        tipo: "ISBN recursivo",
        algoritmo: "Búsqueda binaria recursiva",
        ejecutar: () => {
            const busqueda = buscarPorIsbnRecursivo(
                catalogoOrdenado,
                isbnConCopias
            );

            return {
                resultado: busqueda.resultado
                    ? busqueda.resultado.isbn
                    : "No encontrado",
                comparaciones: busqueda.comparaciones
            };
        }
    }
];

/*
 * Ejecutamos las consultas y construimos un reporte uniforme
 * para visualizar el algoritmo utilizado y su costo.
 */
const reporte = consultas.map(consulta => {
    const resultado = consulta.ejecutar();

    return {
        consulta: consulta.tipo,
        algoritmo: consulta.algoritmo,
        resultado: resultado.resultado,
        comparaciones: resultado.comparaciones
    };
});

console.log("======================================");
console.log("       LIBRO ABIERTO — v0.1");
console.log("======================================");
console.log("Libros originales:", 10000);
console.log("Copias adicionales:", 5);
console.log("Total de registros:", catalogoOriginal.length);
console.log("ISBN con copias:", isbnConCopias);
console.log("\nREPORTE DE CONSULTAS");
console.table(reporte);

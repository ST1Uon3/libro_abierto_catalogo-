
const { quickSort } = require("./quick_sort");

function compararTexto(a, b) {
    return a.localeCompare(b, "es", { sensitivity: "base" });
}

function porAutor(a, b) {
    return compararTexto(a.autor, b.autor);
}

const libros = [
    {
        autor: "Laura Restrepo",
        titulo: "Delirio",
        anio: 2004,
        ordenOriginal: 1
    },
    {
        autor: "Mario Mendoza",
        titulo: "Cobro de sangre",
        anio: 2004,
        ordenOriginal: 2
    },
    {
        autor: "Laura Restrepo",
        titulo: "Dulce compañía",
        anio: 1995,
        ordenOriginal: 3
    },
    {
        autor: "Mario Mendoza",
        titulo: "Buda Blues",
        anio: 2009,
        ordenOriginal: 4
    },
    {
        autor: "Laura Restrepo",
        titulo: "La novia oscura",
        anio: 1999,
        ordenOriginal: 5
    }
];

const resultado = quickSort(libros, porAutor).arreglo;

console.log("ORDEN ORIGINAL");
console.table(libros);

console.log("ORDENADO POR AUTOR CON QUICK SORT");
console.table(resultado);

const librosMario = resultado.filter(
    libro => libro.autor === "Mario Mendoza"
);

const esEstable = librosMario.every(
    (libro, i, arreglo) =>
        i === 0 ||
        arreglo[i - 1].ordenOriginal < libro.ordenOriginal
);

console.log("¿Quick Sort es estable en esta prueba?", esEstable);

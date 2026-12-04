
const { generarCatalogo } = require("./generador");
const { buscarPorTitulo } = require("./busqueda");

// Probamos tres tamaños diferentes para observar cómo crece el trabajo.
const tamanos = [100, 1000, 10000];

const resultados = [];

for (const cantidad of tamanos) {
    const catalogo = generarCatalogo(cantidad);

    // Asignamos títulos únicos para garantizar que cada búsqueda
    // encuentre exactamente la posición que queremos medir.
    for (let i = 0; i < catalogo.length; i++) {
        catalogo[i].titulo = `Libro de prueba ${i + 1}`;
    }

    const posicionMedia = Math.floor(cantidad / 2);

    const casos = [
        {
            caso: "Primer libro",
            titulo: catalogo[0].titulo
        },
        {
            caso: "Último libro",
            titulo: catalogo[cantidad - 1].titulo
        },
        {
            caso: "Libro del medio",
            titulo: catalogo[posicionMedia].titulo
        },
        {
            caso: "Libro inexistente",
            titulo: "Este libro no existe"
        }
    ];

    for (const caso of casos) {
        const busqueda = buscarPorTitulo(catalogo, caso.titulo);

        resultados.push({
            catalogo: cantidad,
            caso: caso.caso,
            comparaciones: busqueda.comparaciones
        });
    }
}

console.log("===== MEDICIÓN DE BÚSQUEDA LINEAL =====");
console.table(resultados);

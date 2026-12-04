
function numeroAleatorio(maximo) {
    return Math.floor(Math.random() * maximo);
}

/*
 * Genera un ISBN-13 con prefijo 978.
 * El último dígito se calcula mediante el algoritmo de control ISBN-13,
 * para que el identificador tenga una estructura válida.
 */
function generarISBN() {
    const codigo = "978" +
        numeroAleatorio(1_000_000_000)
            .toString()
            .padStart(9, "0");

    let suma = 0;

    // ISBN-13 alterna los pesos 1 y 3 para calcular su dígito de control.
    for (let i = 0; i < codigo.length; i++) {
        const digito = Number(codigo[i]);
        suma += digito * (i % 2 === 0 ? 1 : 3);
    }

    const digitoControl = (10 - (suma % 10)) % 10;

    return codigo + digitoControl;
}

/*
 * Construye un catálogo de n libros.
 * El Set evita insertar identificadores repetidos y permite
 * mantener la unicidad del ISBN durante la generación.
 */
function generarCatalogo(n) {
    if (!Number.isSafeInteger(n) || n < 0) {
        throw new Error("La cantidad debe ser un entero no negativo.");
    }

    const catalogo = [];
    const isbnGenerados = new Set();

    const palabras = [
        "El misterio",
        "La memoria",
        "Los caminos",
        "El secreto",
        "La historia",
        "Los recuerdos",
        "El viaje",
        "La biblioteca"
    ];

    const complementos = [
        "del tiempo",
        "de la montaña",
        "de los sueños",
        "de la ciudad",
        "del silencio",
        "de la noche",
        "de la vida",
        "de los libros"
    ];

    const nombres = [
        "Carlos",
        "María",
        "Andrés",
        "Lucía",
        "Jorge",
        "Isabel",
        "Daniel",
        "Camila"
    ];

    const apellidos = [
        "Gómez",
        "Rodríguez",
        "Martínez",
        "Torres",
        "Ramírez",
        "Castro",
        "Morales",
        "Herrera"
    ];

    while (catalogo.length < n) {
        const isbn = generarISBN();

        // Si el ISBN ya existe, se descarta y se genera otro.
        if (isbnGenerados.has(isbn)) {
            continue;
        }

        isbnGenerados.add(isbn);

        const libro = {
            isbn: isbn,

            titulo:
                palabras[numeroAleatorio(palabras.length)] +
                " " +
                complementos[numeroAleatorio(complementos.length)],

            autor:
                nombres[numeroAleatorio(nombres.length)] +
                " " +
                apellidos[numeroAleatorio(apellidos.length)],

            anio: 1900 + numeroAleatorio(127),

            prestamos: numeroAleatorio(501)
        };

        catalogo.push(libro);
    }

    return catalogo;
}

module.exports = { generarCatalogo };

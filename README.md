# Libro Abierto v1.0

## Descripción del producto

**Libro Abierto** es un catálogo digital desarrollado para una red de bibliotecas. Integra búsquedas, ordenamiento, ranking de préstamos y autocompletado mediante algoritmos implementados en JavaScript.

El proyecto permite consultar libros por título, autor e ISBN, identificar los libros más prestados, sugerir títulos a partir de un prefijo y preparar exhibiciones ordenadas.

La versión 1.0 integra los algoritmos desarrollados durante los doce MiniRetos de la semana y proporciona un laboratorio para comparar su rendimiento.

## Requisitos

- Node.js instalado.
- Git para clonar el repositorio.

El proyecto utiliza módulos nativos de Node.js y no requiere instalar dependencias externas.

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/ST1Uon3/libro_abierto_catalogo-
cd libro_abierto_catalogo
```

## Ejecución del catálogo

Ejecuta la demostración completa con un solo comando:

```bash
node src/catalogo.js
```

La demostración incluye:

1. Búsqueda por título.
2. Búsqueda por autor.
3. Búsqueda binaria por ISBN.
4. Ranking Top 10 de libros más prestados.
5. Tres ejemplos de autocompletado.
6. Exhibición de libros ordenada por año.

Los índices ordenados se preparan mediante Merge Sort. La demostración no depende del método nativo `sort()`.

## Laboratorio de rendimiento

Ejecuta:

```bash
node src/laboratorio.js
```

El laboratorio compara cinco algoritmos:

- Bubble Sort.
- Selection Sort.
- Insertion Sort.
- Merge Sort.
- Quick Sort con mediana de tres.

Los algoritmos básicos se prueban con 1.000 y 10.000 libros. Merge Sort y Quick Sort también se prueban con 100.000 libros.

Se registran comparaciones, intercambios, tiempo de ejecución y verificación del orden.

## Algoritmos implementados

| Algoritmo | Complejidad | Estabilidad | Uso en Libro Abierto |
|---|---|---|---|
| Bubble Sort | Mejor O(n), peor O(n²) | Estable | Línea base y experimentación con catálogos pequeños |
| Selection Sort | O(n²) | No estable | Comparación del costo de selección directa |
| Insertion Sort | Mejor O(n), peor O(n²) | Estable | Ordenamiento de conjuntos pequeños o casi ordenados |
| Merge Sort | O(n log n) | Estable | Preparación de índices por ISBN y título, exhibiciones y ranking Top-K |
| Quick Sort (mediana de tres) | Promedio O(n log n), peor O(n²) | No estable | Alternativa de ordenamiento para catálogos grandes |

### Búsquedas

- **Búsqueda lineal:** permite encontrar libros por título y autor. Su complejidad es O(n).
- **Búsqueda binaria:** localiza libros por ISBN sobre una copia previamente ordenada. Su complejidad es O(log n).
- **Autocompletar:** combina búsqueda binaria de límite inferior y recorrido de coincidencias. Su complejidad es O(log n + k), donde k es la cantidad de títulos devueltos.

### Ranking Top-K

El proyecto incorpora dos estrategias:

- Ordenamiento completo con Merge Sort: O(n log n).
- Selección parcial: O(k · n).

La selección parcial resulta conveniente cuando k es pequeño. Merge Sort es preferible cuando se necesita una proporción considerable del catálogo.

## Decisiones técnicas

### 1. Elegir el algoritmo según el tamaño y el estado de los datos

Insertion Sort es apropiado para colecciones pequeñas o casi ordenadas. Para ordenar catálogos grandes se recomienda Merge Sort por su complejidad O(n log n) garantizada y su estabilidad. Quick Sort con mediana de tres ofrece una alternativa eficiente en promedio, aunque no garantiza ese mismo peor caso.

### 2. Mantener índices ordenados para las consultas frecuentes

Para consultar ISBN se prepara una copia ordenada mediante Merge Sort y se utiliza búsqueda binaria. Así se evita recorrer el catálogo completo en cada consulta. Para las sugerencias, los títulos se normalizan y ordenan antes de aplicar la búsqueda binaria por prefijo.

### 3. Seleccionar la estrategia de ranking según k

Cuando se requieren pocos libros, como un Top 10, la selección parcial evita ordenar todos los registros. Cuando k es grande, el ordenamiento completo mediante Merge Sort resulta más conveniente. La decisión se respalda con las mediciones realizadas sobre 10.000 libros en el MiniReto 11.

## Estructura principal del proyecto

```text
libro_abierto_catalogo/
├── src/
│   ├── muestra.js
│   ├── generador.js
│   ├── explorar.js
│   ├── busqueda.js
│   ├── busqueda_binaria.js
│   ├── catalogo.js
│   ├── ordenamiento.js
│   ├── quick_sort.js
│   ├── top_k.js
│   ├── autocompletar.js
│   └── laboratorio.js
├── bitacora.md
└── README.md
```

El repositorio también contiene los archivos de pruebas y medición desarrollados durante los MiniRetos.

## Versión

**Libro Abierto v1.0**

Versión de integración final de los doce MiniRetos de Algoritmia 2.
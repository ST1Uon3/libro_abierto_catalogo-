
# 📚 Libro Abierto — Buscador de Catálogo v0.1

## Descripción

Libro Abierto es un proyecto de gestión y consulta de catálogos bibliográficos desarrollado como parte de la Semana 3 de Algoritmia 2.

Su objetivo es representar un catálogo de libros y permitir búsquedas eficientes mediante algoritmos lineales y binarios.

La versión 0.1 integra un generador de libros, un sistema de ordenamiento por ISBN y un buscador que selecciona el algoritmo según el tipo de consulta.

También permite representar ejemplares repetidos de un mismo ISBN, registrados en distintas sedes.

## Funcionalidades

- Generación de catálogos de prueba.
- Generación de ISBN-13 con dígito de control.
- Inserción opcional de copias con ISBN repetidos.
- Búsqueda lineal por título.
- Búsqueda lineal por autor.
- Búsqueda por palabra contenida en el título.
- Ordenamiento del catálogo por ISBN.
- Búsqueda binaria iterativa por ISBN.
- Búsqueda binaria recursiva por ISBN.
- Localización de la primera aparición de un ISBN.
- Recuperación de todas las copias consecutivas de un ISBN.
- Reporte de consultas y comparaciones realizadas.

## Tecnologías utilizadas

- JavaScript.
- Node.js.
- Git y GitHub.

## Estructura del proyecto

```text
libro_abierto_catalogo/
│
├── src/
│   ├── muestra.js
│   ├── generador.js
│   ├── explorar.js
│   ├── busqueda.js
│   ├── medir_busqueda.js
│   ├── busqueda_binaria.js
│   ├── comparar_busquedas.js
│   └── catalogo.js
│
├── bitacora.md
└── README.md
```

## Requisitos

Para ejecutar el proyecto necesitas:

- Node.js instalado.
- Git.
- Un editor de código, como Visual Studio Code.

## Instalación y ejecución

Clona el repositorio:

```bash
git clone https://github.com/ST1Uon3/libro_abierto_catalogo-
```

Entra en la carpeta:

```bash
cd libro_abierto_catalogo
```

Ejecuta el buscador integrado:

```bash
node src/catalogo.js
```

## Consultas soportadas

| Consulta | Algoritmo | Complejidad |
|---|---|---|
| Título exacto | Búsqueda lineal | O(n) |
| Autor | Búsqueda lineal completa | O(n) |
| Palabra en título | Búsqueda lineal completa | O(n) |
| ISBN | Búsqueda binaria | O(log n) |
| Copias de un ISBN | Binaria de primera posición y recorrido | O(log n + k) |

La búsqueda binaria utiliza una copia del catálogo ordenada por ISBN.

Las búsquedas por título, autor y palabra utilizan búsqueda lineal porque el catálogo no está ordenado por esos campos.

## Generación de datos

El generador permite crear catálogos de diferentes tamaños:

```javascript
generarCatalogo(10000);
```

También permite insertar copias adicionales de libros:

```javascript
generarCatalogo(10000, {
    copiasDuplicadas: 5
});
```

En este segundo caso se obtienen 10.005 registros: 10.000 originales y cinco copias adicionales.

## Análisis de algoritmos

El proyecto permite estudiar y comparar:

- Búsqueda lineal: O(n).
- Búsqueda binaria: O(log n).
- Búsqueda de todas las copias de un ISBN: O(log n + k).

La búsqueda binaria requiere que los datos estén previamente ordenados por el campo utilizado.

## Bitácora de desarrollo

El archivo `bitacora.md` contiene el registro de los ejercicios, implementaciones, pruebas, trazas, análisis de complejidad y decisiones técnicas realizadas durante el proyecto.

## Estado del proyecto

**Versión actual: v0.1 — Buscador integrado.**

La versión integra las búsquedas lineales y binarias y genera reportes de consultas.

## Próxima etapa

En el MiniReto 5 se implementarán algoritmos de ordenamiento propios, dejando de depender de `sort()` para ordenar el catálogo.


# Libro Abierto v0.2 — Laboratorio de ordenamiento

## Descripción

Libro Abierto es un proyecto académico que implementa y compara algoritmos de ordenamiento utilizando un catálogo de libros.

La versión 0.2 integra un laboratorio de rendimiento que permite estudiar cómo influyen el tamaño y el estado inicial de los datos en el comportamiento de diferentes algoritmos.

## Algoritmos implementados

### Bubble Sort

Compara elementos adyacentes y los intercambia cuando están en el orden incorrecto. Incluye optimización de salida temprana.

### Selection Sort

Busca el elemento mínimo de la parte no ordenada y lo coloca en su posición correspondiente.

### Insertion Sort

Inserta cada elemento en la posición correcta dentro de la sección previamente ordenada.

### Comparadores

El proyecto incluye comparadores para:

- Ordenar por año de publicación.
- Ordenar por autor y título.
- Ordenar por cantidad de préstamos.
- Invertir el criterio de ordenamiento.

## Laboratorio de rendimiento

El archivo `src/laboratorio.js` compara los algoritmos con:

- 500 libros.
- 1.000 libros.
- 2.000 libros.
- 4.000 libros.

Se utilizan cuatro estados:

- Aleatorio.
- Ordenado.
- Invertido.
- Casi ordenado.

Para cada escenario se registran comparaciones, intercambios o desplazamientos y tiempo de ejecución.

También se utiliza `sort()` de JavaScript como referencia de tiempo.

El laboratorio verifica automáticamente que cada resultado esté correctamente ordenado.

## Cómo ejecutar

Desde la raíz del proyecto:

```bash
node src/laboratorio.js
```

## Estructura principal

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
│   ├── medir_ordenamiento.js
│   ├── medir_algoritmos.js
│   ├── estabilidad.js
│   └── laboratorio.js
├── bitacora.md
└── README.md
```

## Versión

**v0.2 — Laboratorio de rendimiento y comparación de algoritmos de ordenamiento.**

## Libro Abierto v0.3 — Merge Sort

### Descripción

La versión 0.3 incorpora Merge Sort, un algoritmo de ordenamiento recursivo que permite procesar catálogos grandes con complejidad temporal O(n log n).

### Características nuevas

- Implementación recursiva de Merge Sort.
- Función `mezclar()` para combinar arreglos ordenados.
- Compatibilidad con comparadores personalizados.
- Estabilidad al ordenar libros con valores iguales.
- Contador de comparaciones.
- Medición con 1.000, 10.000 y 100.000 libros.
- Integración con el laboratorio de rendimiento.

### Complejidad

| Característica | Complejidad |
|---|---|
| Mejor caso | O(n log n) |
| Caso promedio | O(n log n) |
| Peor caso | O(n log n) |
| Memoria adicional | O(n) |
| Estabilidad | Sí |

### Ejecución

Probar la función de mezcla:

```bash
node src/probar_mezcla.js
```

Probar Merge Sort:

```bash
node src/probar_merge_sort.js
```

Medir comparaciones:

```bash
node src/medir_merge_sort.js
```

Ejecutar el laboratorio completo:

```bash
node src/laboratorio.js
```

### Aplicación en Libro Abierto

Merge Sort se incorpora como alternativa para el reordenamiento nocturno del catálogo completo.

Su rendimiento O(n log n) permite trabajar con cantidades grandes de libros sin depender del estado inicial de los datos.

Su estabilidad también permite conservar el orden relativo de los libros que comparten un criterio de ordenamiento.

## Quick Sort — Libro Abierto v0.4

Se implementaron dos variantes de Quick Sort utilizando partición de Lomuto:

### Quick Sort con pivote fijo

- Selecciona el último elemento como pivote.
- Reorganiza el arreglo mediante particiones en el lugar.
- Puede alcanzar O(n²) cuando las particiones son muy desequilibradas.

### Quick Sort con mediana de tres

- Selecciona el pivote entre el primer elemento, el central y el último.
- Reduce el riesgo de particiones desequilibradas con datos ordenados e invertidos.
- Conserva O(n²) como complejidad del peor caso teórico.

### Complejidades

| Algoritmo | Mejor caso | Promedio | Peor caso | Estable |
|---|---|---|---|---|
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | Sí |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | No |
| Quick Sort mediana de tres | O(n log n) | O(n log n) | O(n²) | No |

### Ejecución de pruebas

```bash
node src/probar_quick_sort.js
node src/medir_quick_sort.js
node src/estabilidad_quick_sort.js
node src/laboratorio.js
```

### Aplicación

Quick Sort permite estudiar el rendimiento de los algoritmos de ordenamiento que trabajan mediante particiones. La variante de mediana de tres reduce el riesgo de un comportamiento desfavorable con datos ordenados o invertidos.

## MiniReto 11 — Top-K y autocompletar

Libro Abierto incorpora dos funcionalidades para mejorar las consultas del catálogo.

### Top-K: libros más prestados

Permite recuperar los libros con mayor cantidad de préstamos mediante dos estrategias:

- **Merge Sort:** ordena una copia completa del catálogo y devuelve los primeros k libros. Complejidad O(n log n).
- **Selección parcial:** localiza el máximo restante en cada pasada hasta completar k resultados. Complejidad O(k · n).

La selección parcial puede convenir cuando k es pequeño. Merge Sort suele ser más conveniente cuando k representa una parte considerable del catálogo.

### Autocompletar títulos

Permite sugerir títulos mientras el usuario escribe un prefijo.

La implementación utiliza:

1. Normalización de textos para ignorar mayúsculas y tildes.
2. Merge Sort para ordenar una copia del catálogo por título.
3. Búsqueda binaria para encontrar el límite inferior del prefijo.
4. `startsWith` para recuperar las coincidencias.

**Complejidad:** O(log n + k), donde n es la cantidad de libros y k la cantidad de resultados recuperados.

### Archivos

| Archivo | Funcionalidad |
|---|---|
| `src/top_k.js` | Algoritmos Top-K |
| `src/probar_top_k.js` | Pruebas Top-K |
| `src/medir_top_k.js` | Comparación de rendimiento |
| `src/autocompletar.js` | Búsqueda por prefijo |
| `src/probar_autocompletar.js` | Pruebas de autocompletar |

### Ejecución

```bash
node src/probar_top_k.js
node src/medir_top_k.js
node src/probar_autocompletar.js
```


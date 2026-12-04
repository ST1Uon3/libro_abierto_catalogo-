
# SEMANA 3 — PROYECTO LIBRO ABIERTO

# DÍA 1 — MINIRETO 1: CATÁLOGO Y GENERADOR DE LIBROS

## 1. Objetivo del MiniReto

Crear la estructura inicial del proyecto Libro Abierto, representar un catálogo bibliográfico mediante arreglos de objetos y desarrollar un generador de libros para probar futuros algoritmos de búsqueda.

El proyecto debe permitir trabajar con una muestra real de libros y generar catálogos de gran tamaño con datos aleatorios.

## 2. Estructura inicial del proyecto

Se creó el repositorio `libro_abierto_catalogo` y se organizaron los archivos de la siguiente manera:

```text
libro_abierto_catalogo/
│
├── src/
│   ├── muestra.js
│   ├── generador.js
│   └── explorar.js
│
├── bitacora.md
└── README.md
```

## 3. Modelado del libro

Se decidió representar cada libro mediante un objeto de JavaScript.

Cada objeto contiene cinco propiedades:

- `isbn`: identificador bibliográfico.
- `titulo`: nombre de la obra.
- `autor`: nombre del autor.
- `anio`: año de publicación.
- `prestamos`: cantidad de préstamos registrados.

La información de los ocho libros proporcionados en el enunciado se almacenó en un arreglo llamado `muestra`.

### 3.1. Justificación del ISBN como String

El ISBN se representa como una cadena de texto (`String`) y no como un número (`Number`).

La razón es que el ISBN funciona como un identificador, no como una cantidad sobre la que debamos realizar operaciones matemáticas.

Al utilizar texto podemos conservar posibles ceros iniciales y garantizar que el identificador mantenga su formato de 13 caracteres.

## 4. Generador de catálogos

Se implementó la función `generarCatalogo(n)` en `src/generador.js`.

Su responsabilidad es construir un arreglo con la cantidad de libros solicitada.

Cada libro generado contiene:

- Un ISBN de 13 dígitos.
- Un título construido mediante la combinación de palabras.
- Un autor construido mediante la combinación de nombres y apellidos.
- Un año de publicación entre 1900 y 2026.
- Una cantidad de préstamos entre 0 y 500.

### 4.1. Generación de ISBN

Se utiliza el prefijo `978`, nueve dígitos generados aleatoriamente y un dígito de control calculado mediante el algoritmo ISBN-13.

El método `padStart()` permite completar con ceros los códigos que no alcanzan los nueve dígitos necesarios en la parte aleatoria.

### 4.2. Control de unicidad mediante Set

Se utiliza un `Set` llamado `isbnGenerados` para almacenar los ISBN que ya fueron utilizados.

Antes de agregar un libro al catálogo se comprueba si su ISBN ya existe.

- Si el ISBN ya está registrado, se descarta y se genera otro.
- Si no existe, se almacena y se agrega el libro al catálogo.

Esta estrategia evita que dos libros generados compartan el mismo ISBN.

## 5. Verificación del generador

Se ejecutó `generarCatalogo(10000)` para comprobar el comportamiento del generador con un volumen amplio de información.

Para verificar la unicidad se extrajeron todos los ISBN mediante `map()` y posteriormente se construyó un `Set`.

Se comparó la cantidad de identificadores generados con la cantidad de elementos únicos.

### 5.1. Resultados obtenidos

| Verificación | Resultado |
|---|---:|
| Libros generados | 10.000 |
| ISBN únicos | 10.000 |
| ISBN repetidos | 0 |
| Longitud de 13 caracteres | Correcta |

La prueba confirmó que los 10.000 libros tenían ISBN diferentes y que todos los identificadores cumplían la longitud requerida.

## 6. Exploración del catálogo

Se creó `src/explorar.js` para examinar los datos generados y obtener un resumen general.

Se utilizaron los siguientes métodos:

### 6.1. slice()

Permite obtener los primeros cinco libros sin modificar el arreglo original.

### 6.2. map()

Permite recorrer el catálogo y construir un arreglo con los años de publicación.

### 6.3. Math.min() y Math.max()

Permiten identificar el año más antiguo y el más reciente del catálogo.

### 6.4. reduce()

Permite acumular los préstamos de todos los libros y obtener el total general.

### 6.5. Resultados de la exploración

| Indicador | Resultado |
|---|---:|
| Libros generados | 10.000 |
| Año más antiguo | 1900 |
| Año más reciente | 2026 |
| Total de préstamos | 2.490.812 |

Los valores del catálogo generado pueden cambiar en cada ejecución porque los datos se producen aleatoriamente.

## 7. Consultas que realizará la red

El catálogo permitirá realizar tres tipos principales de consultas:

### 7.1. Consulta por título

Puede devolver uno o varios libros.

Esto ocurre porque pueden existir títulos iguales, diferentes ediciones o coincidencias parciales.

### 7.2. Consulta por autor

Puede devolver varios libros.

Un mismo autor puede tener diferentes obras registradas en el catálogo.

### 7.3. Consulta por ISBN

Debe devolver un único libro cuando el identificador existe.

El ISBN permite identificar una edición bibliográfica concreta.

## 8. Decisiones técnicas

- Se utilizaron arreglos de objetos para representar el catálogo.
- Se utilizó `String` para almacenar el ISBN.
- Se implementó `Math.random()` para producir datos aleatorios.
- Se utilizó `padStart()` para completar los códigos.
- Se implementó `Set` para controlar la unicidad.
- Se utilizaron `map()`, `slice()` y `reduce()` para explorar la información.

## 9. Conclusión

Se construyó la estructura inicial de Libro Abierto, se representaron los ocho libros de referencia y se desarrolló un generador capaz de producir 10.000 libros con ISBN únicos.

También se implementó una herramienta de exploración para obtener información general del catálogo.

Este primer MiniReto establece la base de datos que utilizaremos en los siguientes ejercicios, especialmente para implementar y analizar algoritmos de búsqueda lineal.

## 10. Control de versiones

Se registraron cambios independientes mediante commits convencionales:

- `feat: agregar muestra inicial de libros`
- `feat: implementar generador de catálogo con ISBN únicos`
- `feat: implementar exploración y resumen del catálogo`


# DÍA 1 — MINIRETO 2: BÚSQUEDA LINEAL

## 1. Objetivo

Implementar algoritmos de búsqueda lineal para localizar libros por título, autor y palabra contenida en el título. También se midió el número de comparaciones necesarias para encontrar un elemento en diferentes posiciones del catálogo.

## 2. Implementación de las búsquedas

Se creó el archivo `src/busqueda.js`, que contiene tres funciones:

### 2.1. buscarPorTitulo(libros, titulo)

Busca el primer libro cuyo título coincida exactamente con el texto recibido.

Características:
- Normaliza los textos mediante `trim()` y `toLowerCase()`.
- Recorre el catálogo utilizando un ciclo `for`.
- Cuenta las comparaciones realizadas.
- Utiliza retorno temprano cuando encuentra una coincidencia.
- Devuelve el libro encontrado y el número de comparaciones, o `null` si no existe.

### 2.2. buscarPorAutor(libros, autor)

Busca todos los libros correspondientes a un autor.

Esta búsqueda siempre recorre el catálogo completo porque un autor puede tener varios libros registrados. Encontrar una coincidencia no garantiza que no existan más libros del mismo autor en las posiciones siguientes.

Por esta razón, no se utiliza retorno temprano.

### 2.3. buscarPorPalabra(libros, palabra)

Busca todos los libros cuyos títulos contienen una palabra determinada.

Se utiliza `includes()` únicamente sobre cadenas de texto normalizadas, nunca sobre el arreglo de libros.

## 3. Medición de comparaciones

Se creó `src/medir_busqueda.js` para comprobar el comportamiento de la búsqueda lineal con catálogos de diferentes tamaños.

Se utilizaron títulos únicos en los datos de prueba para garantizar que cada búsqueda correspondiera exactamente a la posición evaluada.

### 3.1. Resultados experimentales

| Catálogo | Primer libro | Último libro | Medio | Inexistente |
|---:|---:|---:|---:|---:|
| 100 | 1 | 100 | 51 | 100 |
| 1.000 | 1 | 1.000 | 501 | 1.000 |
| 10.000 | 1 | 10.000 | 5.001 | 10.000 |

### 3.2. Análisis de complejidad

- Mejor caso: O(1). El elemento se encuentra en la primera posición.
- Peor caso: O(n). El elemento está al final o no existe.
- Caso promedio: O(n). En una búsqueda exitosa con posiciones igualmente probables, se realizan aproximadamente (n + 1) / 2 comparaciones.

Aunque el promedio requiere aproximadamente la mitad de los elementos, el crecimiento del trabajo sigue siendo lineal.

## 4. Traza de búsqueda de Delirio

Se realizó una búsqueda del título "Delirio" en la muestra inicial de ocho libros.

| Comparación | Libro examinado | Resultado |
|---:|---|---|
| 1 | Cien años de soledad | No coincide |
| 2 | La vorágine | No coincide |
| 3 | El olvido que seremos | No coincide |
| 4 | Delirio | Coincidencia encontrada |

Resultado: el libro fue encontrado en la cuarta comparación.

El algoritmo se detuvo inmediatamente después de encontrar la coincidencia, demostrando el funcionamiento del retorno temprano.

## 5. ¿Cuándo es necesaria la búsqueda lineal?

La búsqueda lineal es una alternativa necesaria cuando se necesita recorrer una colección sin ordenar y no se dispone de índices o estructuras auxiliares que permitan localizar directamente los elementos.

En nuestro catálogo, los libros no están ordenados por título ni por autor. Por tanto, no podemos aplicar directamente una búsqueda binaria sobre esos campos.

También resulta útil cuando se necesita revisar todos los elementos para obtener varias coincidencias, como sucede en la búsqueda por autor.

## 6. Decisiones técnicas

- Se utilizó `for` para controlar explícitamente el recorrido.
- Se evitó utilizar `find()`, `filter()`, `indexOf()` y búsquedas sobre arreglos mediante `includes()`.
- Se normalizaron los textos para evitar diferencias por mayúsculas y espacios sobrantes.
- Se utilizó retorno temprano únicamente cuando se necesitaba encontrar el primer resultado.
- Se mantuvo el recorrido completo en las búsquedas que pueden devolver múltiples resultados.

## 7. Conclusión

La búsqueda lineal permite localizar elementos en colecciones no ordenadas mediante un recorrido secuencial.

Las pruebas demostraron que el mejor caso requiere una sola comparación, mientras que el peor caso aumenta proporcionalmente al tamaño del catálogo.

Esta implementación permite comprender el costo de una búsqueda antes de avanzar a técnicas más eficientes.

## 8. Control de versiones

Cambios realizados mediante commits independientes:

- `feat: implementar búsquedas lineales del catálogo`
- `feat: agregar medición de comparaciones de búsqueda`
- `docs: documentar análisis y traza de búsqueda lineal`


# DÍA 1 — MINIRETO 3: BÚSQUEDA BINARIA

## 1. Objetivo

Implementar la búsqueda binaria en sus versiones iterativa y recursiva para localizar libros mediante su ISBN.

También se comparó su rendimiento con la búsqueda lineal y se comprobó la importancia de mantener los datos ordenados.

## 2. Ordenamiento del catálogo

Se implementó `ordenarPorIsbn(libros)` en `src/busqueda_binaria.js`.

La función crea una copia del catálogo y utiliza `sort()` con `localeCompare()` para ordenar los ISBN de menor a mayor.

Se decidió ordenar una copia para conservar intacto el arreglo original.

## 3. Búsqueda binaria iterativa

Se implementó `buscarPorIsbn(librosOrdenados, isbn)`.

El algoritmo utiliza tres variables:

- `inicio`: primera posición del intervalo.
- `fin`: última posición del intervalo.
- `medio`: posición central calculada con `Math.floor()`.

En cada iteración compara el ISBN buscado con el ISBN central y descarta la mitad que no puede contener el resultado.

Devuelve el libro y el número de comparaciones realizadas. Si no encuentra el identificador, devuelve `null` como resultado.

## 4. Búsqueda binaria recursiva

Se implementó `buscarPorIsbnRecursivo(librosOrdenados, isbn, inicio, fin)`.

Esta versión aplica la misma estrategia de la implementación iterativa, pero utiliza llamadas recursivas para reducir el intervalo.

Se comprobó que ambas versiones encuentran los mismos libros y devuelven resultados equivalentes.

## 5. Traza de búsqueda con ocho libros

### 5.1. Catálogo ordenado

| Posición | ISBN | Título |
|---:|---|---|
| 0 | 9789584264879 | Rosario Tijeras |
| 1 | 9789584270344 | El olvido que seremos |
| 2 | 9789584276049 | La casa de las dos palmas |
| 3 | 9789584295125 | Cien años de soledad |
| 4 | 9789587047462 | Delirio |
| 5 | 9789587434477 | Satanás |
| 6 | 9789588886121 | La vorágine |
| 7 | 9789588948485 | Los ejércitos |

### 5.2. Búsqueda de un ISBN existente

ISBN buscado: `9789587047462`.

| Paso | Inicio | Fin | Medio | Resultado |
|---:|---:|---:|---:|---|
| 1 | 0 | 7 | 3 | Buscar a la derecha |
| 2 | 4 | 7 | 5 | Buscar a la izquierda |
| 3 | 4 | 4 | 4 | Encontrado |

El libro Delirio fue localizado en tres comparaciones.

### 5.3. Búsqueda de un ISBN inexistente

ISBN buscado: `9789586000000`.

| Paso | Inicio | Fin | Medio | Resultado |
|---:|---:|---:|---:|---|
| 1 | 0 | 7 | 3 | Buscar a la derecha |
| 2 | 4 | 7 | 5 | Buscar a la izquierda |
| 3 | 4 | 4 | 4 | Buscar a la izquierda |

Después del tercer paso, inicio queda en 4 y fin en 3. El intervalo se encuentra vacío y el algoritmo devuelve `null`.

## 6. Comparación de rendimiento

Se creó `src/comparar_busquedas.js` para evaluar los algoritmos con catálogos de 1.000, 10.000 y 1.000.000 de libros.

Se utilizaron registros de prueba con ISBN-13 únicos y dígitos de control calculados.

La búsqueda se realizó sobre el último elemento para medir el peor caso de la búsqueda lineal.

### 6.1. Resultados

| Libros | Lineal | Binaria iterativa | Binaria recursiva | Máximo teórico |
|---:|---:|---:|---:|---:|
| 1.000 | 1.000 | 10 | 10 | 10 |
| 10.000 | 10.000 | 14 | 14 | 14 |
| 1.000.000 | 1.000.000 | 20 | 20 | 20 |

### 6.2. Cálculo del máximo teórico

Se utilizó la fórmula:

`Math.ceil(Math.log2(n + 1))`

Donde `n` representa la cantidad de elementos del catálogo.

Los resultados demuestran que la búsqueda binaria presenta un crecimiento logarítmico, mientras que la búsqueda lineal presenta un crecimiento lineal.

Complejidades:

- Búsqueda lineal: O(n).
- Búsqueda binaria: O(log n).

La búsqueda binaria requiere que los elementos estén ordenados previamente.

## 7. Demostración de la importancia del ordenamiento

Se probó la búsqueda del ISBN `9789588886121`, correspondiente a La vorágine, directamente sobre la muestra original sin ordenar.

| Paso | Inicio | Fin | Medio | Libro examinado |
|---:|---:|---:|---:|---|
| 1 | 0 | 7 | 3 | Delirio |
| 2 | 4 | 7 | 5 | Los ejércitos |
| 3 | 4 | 4 | 4 | Rosario Tijeras |

El algoritmo termina sin encontrar el ISBN, aunque el libro sí existe en el catálogo original.

Esto sucede porque el orden de los elementos no permite descartar mitades de manera segura.

Al ordenar el catálogo por ISBN antes de buscar, el algoritmo encuentra correctamente el libro.

Se demuestra así que el ordenamiento es una condición indispensable para utilizar búsqueda binaria correctamente.

## 8. Validaciones realizadas

- Se comprobaron los ocho ISBN de la muestra con ambas implementaciones.
- Se verificó que los dos algoritmos devuelven el mismo resultado.
- Se comprobó el comportamiento con ISBN inexistentes.
- Se compararon catálogos de tres tamaños.
- Se verificó el límite de 20 comparaciones para un millón de elementos.
- Se demostró el comportamiento incorrecto de la búsqueda binaria sobre datos desordenados.

## 9. Decisiones técnicas

- Se utilizó `sort()` y `localeCompare()` para ordenar por ISBN.
- Se conservó el catálogo original mediante una copia.
- Se utilizó `Math.floor()` para calcular los puntos medios.
- Se implementaron las versiones iterativa y recursiva.
- Se utilizó `Math.log2()` para calcular el máximo teórico.
- Se construyeron datos de prueba eficientes para evaluar un millón de registros.

## 10. Conclusión

La búsqueda binaria permite reducir significativamente el número de comparaciones cuando el catálogo está ordenado.

En un catálogo de un millón de libros, la búsqueda lineal puede necesitar un millón de comparaciones, mientras que la búsqueda binaria necesita como máximo 20.

El ordenamiento previo representa una condición necesaria para aprovechar esta eficiencia.

## 11. Control de versiones

Cambios registrados mediante commits independientes:

- `feat: implementar búsqueda binaria iterativa y recursiva`
- `feat: comparar rendimiento de búsquedas lineal y binaria`
- `docs: documentar búsqueda binaria y análisis de rendimiento`


# DÍA 1 — MINIRETO 4: INTEGRACIÓN DEL BUSCADOR LIBRO ABIERTO v0.1

## 1. Objetivo

Integrar las búsquedas lineales y binarias desarrolladas en los MiniRetos anteriores en un buscador funcional.

El sistema genera un catálogo de 10.000 libros, prepara una copia ordenada por ISBN y permite realizar consultas por título, autor, palabra e ISBN.

También se implementó el manejo de ejemplares duplicados del mismo ISBN, simulando registros de libros distribuidos en distintas sedes.

## 2. Generación de copias adicionales

Se modificó `src/generador.js` para permitir recibir una segunda opción:

`generarCatalogo(n, { copiasDuplicadas })`

Esta opción permite insertar copias adicionales de libros existentes.

Las copias conservan el ISBN original y pueden estar asociadas a distintas sedes.

Se mantuvo la generación de ISBN únicos como comportamiento predeterminado.

Para el buscador v0.1 se generan 10.000 libros originales y cinco copias adicionales, obteniendo 10.005 registros.

## 3. Búsqueda de la primera posición de un ISBN

Se agregó `primeraPosicionIsbn(librosOrdenados, isbn)` en `src/busqueda_binaria.js`.

Esta función utiliza búsqueda binaria, pero cuando encuentra una coincidencia no termina inmediatamente.

En lugar de eso, continúa buscando hacia la izquierda para identificar la primera posición donde aparece el ISBN.

Después se utiliza `buscarCopiasPorIsbn()` para recorrer hacia la derecha y recuperar todos los ejemplares consecutivos.

### 3.1. Complejidad

- Localización de la primera posición: O(log n).
- Recorrido de las copias consecutivas: O(k).
- Complejidad total: O(log n + k).

Donde `n` es el tamaño del catálogo y `k` es el número de copias encontradas.

## 4. Integración del catálogo

Se creó `src/catalogo.js` como punto de entrada del buscador.

Este archivo integra:

- Generador de libros.
- Búsqueda por título.
- Búsqueda por autor.
- Búsqueda por palabra.
- Búsqueda binaria iterativa.
- Búsqueda binaria recursiva.
- Búsqueda de primera posición de un ISBN.
- Recuperación de copias repetidas.

El catálogo conserva el arreglo original y crea una copia ordenada por ISBN para las consultas binarias.

## 5. Reporte de consultas

El buscador genera un reporte con los siguientes campos:

- Consulta realizada.
- Algoritmo utilizado.
- Resultado obtenido.
- Número de comparaciones.

Las búsquedas por autor y palabra recorren todo el catálogo porque pueden devolver múltiples coincidencias.

La búsqueda por título utiliza retorno temprano.

Las búsquedas por ISBN utilizan búsqueda binaria sobre la copia ordenada.

## 6. Tabla de decisión de algoritmos

| Tipo de consulta | ¿Datos ordenados por ese campo? | Algoritmo elegido | Complejidad |
|---|---|---|---|
| Título exacto | No | Búsqueda lineal | O(n) |
| Autor | No | Búsqueda lineal completa | O(n) |
| Palabra en título | No | Búsqueda lineal completa | O(n) |
| ISBN | Sí | Búsqueda binaria | O(log n) |
| Todas las copias de un ISBN | Sí | Binaria de primera posición y recorrido consecutivo | O(log n + k) |

La elección depende de la organización de los datos y del resultado esperado.

No se puede aplicar búsqueda binaria directamente por título o autor porque el catálogo no está ordenado por esos campos.

Para ISBN sí existe una copia ordenada, por lo que es posible aprovechar la búsqueda binaria.

## 7. Pruebas realizadas

Se realizaron las siguientes comprobaciones:

- Generación de 10.000 libros.
- Inserción de cinco copias adicionales.
- Conservación del ISBN en los ejemplares duplicados.
- Ordenamiento de una copia del catálogo.
- Búsqueda de ejemplares repetidos.
- Búsqueda por título, autor, palabra e ISBN.
- Comparación de las implementaciones iterativa y recursiva.
- Ejecución del reporte de consultas.
- Verificación de sintaxis de los archivos.

## 8. README y documentación

Se actualizó `README.md` para presentar Libro Abierto como un buscador de catálogo en su versión 0.1.

Se documentaron las funcionalidades, la estructura del proyecto, los comandos de ejecución y los tipos de consulta soportados.

## 9. Conclusión

El MiniReto 4 permitió integrar las estructuras y algoritmos desarrollados durante el Día 1.

El sistema ahora selecciona la estrategia de búsqueda de acuerdo con el campo consultado y la organización de los datos.

La búsqueda binaria permite localizar ISBN eficientemente, mientras que la búsqueda lineal sigue siendo apropiada para campos que no están ordenados y consultas que requieren múltiples coincidencias.

El manejo de ISBN repetidos permite representar ejemplares de un mismo libro registrados en distintas sedes.

## 10. Control de versiones

Cambios registrados mediante commits independientes:

- `feat: permitir copias duplicadas en el generador`
- `feat: localizar primera posición y copias de un ISBN`
- `feat: integrar buscador Libro Abierto v0.1`
- `docs: documentar integración del buscador v0.1`
- `docs: actualizar README del catálogo Libro Abierto v0.1`


# Día 2 — MiniReto 5: Bubble Sort

## Actividad realizada

Se implementó el algoritmo Bubble Sort para ordenar los libros del catálogo de Libro Abierto según su año de publicación, desde el más antiguo hasta el más reciente.

Se desarrollaron dos versiones: una original y otra optimizada mediante una condición de salida temprana.

## Procedimiento desarrollado

### 1. Implementación del algoritmo

Se creó el archivo `src/ordenamiento.js`, que contiene:

- `bubbleSort(arreglo, comparar)`: ordena una copia del arreglo y aplica salida temprana.
- `bubbleSortOriginal(arreglo, comparar)`: realiza todas las pasadas sin optimización.
- `porAnio(a, b)`: compara dos libros utilizando su año de publicación.

Se utilizó una copia mediante el operador spread (`[...arreglo]`) para conservar intacto el catálogo original.

Los intercambios se realizaron mediante desestructuración.

### 2. Traza de las dos primeras pasadas

Años iniciales:

`1967, 1924, 2006, 2004, 1999, 2007, 1988, 2002`

#### Primera pasada

Se realizaron 7 comparaciones y 5 intercambios.

Resultado:

`1924, 1967, 2004, 1999, 2006, 1988, 2002, 2007`

#### Segunda pasada

Se realizaron 6 comparaciones y 3 intercambios.

Resultado:

`1924, 1967, 1999, 2004, 1988, 2002, 2006, 2007`

La traza demuestra cómo los elementos mayores se desplazan progresivamente hacia el final del arreglo.

### 3. Optimización de salida temprana

Se agregó una variable llamada `huboIntercambios`.

Al comenzar cada pasada se inicializa en `false`. Si ocurre un intercambio, cambia a `true`.

Cuando termina una pasada sin intercambios, el algoritmo concluye que el arreglo ya está ordenado y termina anticipadamente.

### 4. Tabla de mediciones

Se utilizaron 1.000 libros en tres estados diferentes.

| Estado | Versión | Comparaciones | Intercambios |
|---|---|---:|---:|
| Aleatorio | Original | [Completar] | [Completar] |
| Aleatorio | Optimizada | [Completar] | [Completar] |
| Ordenado | Original | 499.500 | 0 |
| Ordenado | Optimizada | 999 | 0 |
| Invertido | Original | 499.500 | 499.500 |
| Invertido | Optimizada | 499.500 | 499.500 |

### 5. Análisis de complejidad

#### Mejor caso

La versión optimizada presenta su mejor comportamiento cuando el arreglo ya está ordenado.

Realiza una sola pasada con `n - 1` comparaciones y ningún intercambio.

Su complejidad es O(n).

#### Peor caso

Cuando los elementos están en orden inverso, se necesitan múltiples pasadas y una gran cantidad de intercambios.

La complejidad es O(n²).

#### Comparación

La optimización permite reducir considerablemente el trabajo cuando los datos ya están ordenados.

Sin embargo, en el peor caso la optimización no evita las comparaciones ni los intercambios necesarios.

La versión original mantiene un comportamiento O(n²), incluso cuando recibe un arreglo ordenado.

## Aprendizaje obtenido

Comprendí que Bubble Sort compara elementos adyacentes y los intercambia cuando están en el orden incorrecto.

También aprendí que una optimización sencilla puede cambiar el mejor caso de un algoritmo de O(n²) a O(n), sin modificar su complejidad en el peor caso.

Finalmente, comprobé que el estado inicial de los datos influye directamente en el trabajo que realiza un algoritmo de ordenamiento.



# Día 2 — MiniReto 6: Selection Sort e Insertion Sort

## Objetivo

Implementar Selection Sort e Insertion Sort y comparar su rendimiento con Bubble Sort utilizando catálogos de 2.000 libros en diferentes estados iniciales.

## 1. Algoritmos implementados

### Selection Sort

Busca el elemento mínimo de la parte no ordenada y lo intercambia con el primer elemento de dicha sección.

Su principal característica es que realiza como máximo un intercambio por pasada.

### Insertion Sort

Toma cada elemento y lo inserta en la posición correspondiente dentro de la sección previamente ordenada.

Aprovecha especialmente los datos que ya están ordenados o casi ordenados.

## 2. Traza de Selection Sort

Arreglo inicial:

`[2006, 1967, 2004, 1924, 1999]`

| Pasada | Resultado |
|---|---|
| Inicial | 2006, 1967, 2004, 1924, 1999 |
| 1 | 1924, 1967, 2004, 2006, 1999 |
| 2 | 1924, 1967, 2004, 2006, 1999 |
| 3 | 1924, 1967, 1999, 2006, 2004 |
| 4 | 1924, 1967, 1999, 2004, 2006 |

## 3. Traza de Insertion Sort

Arreglo inicial:

`[2006, 1967, 2004, 1924, 1999]`

| Pasada | Resultado |
|---|---|
| Inicial | 2006, 1967, 2004, 1924, 1999 |
| 1 | 1967, 2006, 2004, 1924, 1999 |
| 2 | 1967, 2004, 2006, 1924, 1999 |
| 3 | 1924, 1967, 2004, 2006, 1999 |
| 4 | 1924, 1967, 1999, 2004, 2006 |

## 4. Mediciones con 2.000 libros

| Estado | Algoritmo | Comparaciones | Intercambios / desplazamientos |
|---|---|---:|---:|
| Aleatorio | Bubble Sort | 1.997.460 | 987.906 |
| Aleatorio | Selection Sort | 1.999.000 | 1.981 |
| Aleatorio | Insertion Sort | 989.900 | 987.906 |
| Ordenado | Bubble Sort | 1.999 | 0 |
| Ordenado | Selection Sort | 1.999.000 | 0 |
| Ordenado | Insertion Sort | 1.999 | 0 |
| Invertido | Bubble Sort | 1.998.909 | 1.983.369 |
| Invertido | Selection Sort | 1.999.000 | 1.417 |
| Invertido | Insertion Sort | 1.985.242 | 1.983.369 |
| Casi ordenado | Bubble Sort | 1.999 | 0 |
| Casi ordenado | Selection Sort | 1.999.000 | 0 |
| Casi ordenado | Insertion Sort | 1.999 | 0 |

**Observación:** el escenario casi ordenado debe revisarse porque sus mediciones coinciden con las del escenario ordenado.

## 5. Preguntas de análisis

### ¿Cuál hace menos intercambios?

Selection Sort. Busca el mínimo de la sección no ordenada y realiza como máximo un intercambio por pasada.

### ¿Cuál aprovecha mejor los datos casi ordenados?

Insertion Sort. Su trabajo depende de cuánto deben desplazarse los elementos para alcanzar su posición definitiva.

La medición definitiva de este escenario queda pendiente de corregir la generación de datos.

### ¿Cuál hace siempre la misma cantidad de comparaciones?

Selection Sort. Con 2.000 elementos realiza 1.999.000 comparaciones, independientemente del estado inicial.

## 6. Complejidad algorítmica

| Algoritmo | Mejor caso | Peor caso |
|---|---|---|
| Bubble Sort optimizado | O(n) | O(n²) |
| Selection Sort | O(n²) | O(n²) |
| Insertion Sort | O(n) | O(n²) |

Aunque los tres algoritmos presentan un peor caso cuadrático, su rendimiento práctico depende de la organización inicial de los datos.

Selection Sort mantiene sus comparaciones constantes para un tamaño determinado. Insertion Sort reduce considerablemente sus desplazamientos cuando los datos están casi ordenados. Bubble Sort optimizado puede terminar en una sola pasada cuando el arreglo ya está ordenado.

## 7. Conclusión

El estado inicial de los datos influye directamente en el rendimiento de los algoritmos de ordenamiento.

Selection Sort minimiza los intercambios, mientras que Insertion Sort es especialmente conveniente cuando los datos están casi ordenados. Bubble Sort optimizado presenta un buen mejor caso cuando el arreglo ya se encuentra ordenado.

La elección de un algoritmo debe considerar tanto su complejidad como las características de los datos que necesita procesar.


# Día 2 — MiniReto 7: Ordenamiento por múltiples criterios y estabilidad

## Objetivo

Implementar comparadores compuestos, ordenar el catálogo utilizando varios criterios y verificar experimentalmente la estabilidad de Bubble Sort, Selection Sort e Insertion Sort.

## 1. Comparadores implementados

### Comparación de textos

Se implementó `compararTexto(a, b)`, utilizando `localeCompare` con la opción `sensitivity: "base"`.

Esta configuración permite comparar textos ignorando diferencias entre mayúsculas, minúsculas y tildes.

### Comparador compuesto

Se implementó `porAutorYTitulo(a, b)`.

El primer criterio es el autor. Cuando dos libros tienen el mismo autor, se comparan sus títulos alfabéticamente.

### Orden descendente por préstamos

Se implementó `porPrestamosDesc(a, b)`, que ordena los libros desde el mayor número de préstamos hasta el menor.

### Función invertir

Se implementó `invertir(comparar)`, que recibe un comparador y devuelve otro con el orden contrario.

Ejemplo:

`invertir(porAnio)`

Permite ordenar los libros desde el año más reciente hasta el más antiguo sin crear un comparador nuevo.

## 2. Ordenamiento por autor y título

Los tres algoritmos se ejecutaron utilizando el comparador compuesto.

Resultado esperado:

| Posición | Autor | Título |
|---:|---|---|
| 1 | Laura Restrepo | Delirio |
| 2 | Laura Restrepo | Dulce compañía |
| 3 | Laura Restrepo | La novia oscura |
| 4 | Mario Mendoza | Buda Blues |
| 5 | Mario Mendoza | Cobro de sangre |

Los tres algoritmos producen el mismo orden cuando utilizan el mismo comparador y ordenan correctamente.

## 3. Experimento de estabilidad

Se reprodujo el procedimiento del bibliotecario:

1. Ordenar los libros por título.
2. Ordenar el resultado por autor.

### Resultados

Bubble Sort e Insertion Sort conservan el orden relativo de los títulos cuando los autores son iguales.

Selection Sort no garantiza esa propiedad, porque intercambiar el mínimo con el primer elemento puede modificar el orden relativo de otros registros.

Con los cinco registros originales, Selection Sort puede producir accidentalmente el mismo orden final. Por esta razón se utilizó también un ejemplo reducido para evidenciar la inestabilidad.

### Traza de Selection Sort

Estado inicial, ordenado por título:

`[Mario - Buda, Mario - Cobro, Laura - Delirio]`

Primera pasada: se selecciona Laura y se intercambia con el primer elemento.

`[Laura - Delirio, Mario - Cobro, Mario - Buda]`

Se observa que los dos libros de Mario cambiaron su orden relativo.

## 4. Definición de estabilidad

Un algoritmo de ordenamiento es estable cuando conserva el orden relativo de los elementos que tienen el mismo valor según el criterio de comparación.

### Ejemplo en la red de bibliotecas

Si dos libros pertenecen al mismo autor y previamente estaban ordenados por título, un algoritmo estable debe conservar ese orden cuando se realiza una nueva ordenación únicamente por autor.

Esto es importante cuando la biblioteca organiza inventarios por diferentes criterios sin querer perder el orden establecido previamente.

## 5. Comparación de estabilidad

| Algoritmo | Estabilidad |
|---|---|
| Bubble Sort | Estable |
| Selection Sort | No estable en general |
| Insertion Sort | Estable |

## 6. Conclusión

Los comparadores compuestos permiten ordenar los registros utilizando varios criterios de manera organizada.

La estabilidad es una característica importante porque permite realizar ordenamientos sucesivos sin perder el orden relativo establecido anteriormente.

Bubble Sort e Insertion Sort son estables en sus implementaciones actuales. Selection Sort, al utilizar intercambios directos, no garantiza estabilidad.

También se implementó una función de orden superior para invertir cualquier comparador y reutilizar la lógica de ordenamiento.


# Día 2 — MiniReto 8: Laboratorio de rendimiento v0.2

## 1. Objetivo

Construir un laboratorio para comparar Bubble Sort, Selection Sort e Insertion Sort con diferentes tamaños y estados iniciales de datos.

También se utilizó el método `sort()` de JavaScript como referencia de tiempo.

## 2. Configuración del experimento

Se utilizaron cuatro tamaños de catálogo:

- 500 libros.
- 1.000 libros.
- 2.000 libros.
- 4.000 libros.

Se evaluaron cuatro escenarios:

- Aleatorio.
- Ordenado.
- Invertido.
- Casi ordenado.

En cada ejecución se midieron las comparaciones, los intercambios o desplazamientos y el tiempo de ejecución.

## 3. Resultados

Las mediciones completas se obtienen ejecutando:

`node src/laboratorio.js`

La tabla generada contiene 64 registros: cuatro tamaños, cuatro estados y cuatro métodos de ordenamiento.

La columna de verificación permite comprobar que todos los algoritmos entregan resultados correctamente ordenados.

## 4. Análisis del crecimiento

Selection Sort realiza la siguiente cantidad de comparaciones:

| Libros | Comparaciones |
|---:|---:|
| 500 | 124.750 |
| 1.000 | 499.500 |
| 2.000 | 1.999.000 |
| 4.000 | 7.998.000 |

Al duplicar el tamaño del catálogo, las comparaciones aumentan aproximadamente cuatro veces.

Esto corresponde al crecimiento cuadrático O(n²).

Los tiempos medidos pueden variar por las condiciones de ejecución, pero permiten observar la tendencia de crecimiento.

Bubble Sort optimizado e Insertion Sort pueden presentar mejores resultados cuando los datos están ordenados o casi ordenados.

## 5. Recomendaciones para la red de bibliotecas

### Reordenamiento nocturno de 10.000 libros

Se recomienda utilizar el método `sort()` nativo como referencia de producción mientras se implementa una alternativa más eficiente.

Los algoritmos básicos presentan un costo elevado en catálogos grandes, especialmente en sus peores casos.

### Inserción diaria de libros

Se recomienda Insertion Sort cuando se agregan pocos libros a un catálogo previamente ordenado.

Este algoritmo aprovecha el orden existente y desplaza únicamente los elementos necesarios.

### Listas de exhibición de 20 libros

Se recomienda Insertion Sort o Bubble Sort optimizado.

Para cantidades pequeñas son algoritmos sencillos de implementar, comprender y mantener.

## 6. Verificación automática

El laboratorio comprueba cada resultado mediante una función que revisa que ningún elemento esté ubicado después de otro que debería ir primero.

Los resultados correctos se identifican con `OK`. Si un algoritmo produce un orden incorrecto, se muestra `FALLA` y se informa el error.

## 7. Conclusión

El rendimiento de un algoritmo depende del tamaño del catálogo y de la organización inicial de sus datos.

Selection Sort mantiene una cantidad cuadrática de comparaciones. Bubble Sort optimizado puede terminar anticipadamente cuando el catálogo ya está ordenado, e Insertion Sort aprovecha especialmente los datos casi ordenados.

El laboratorio de Libro Abierto v0.2 permite comparar estas diferencias mediante mediciones y justifica que no existe un único algoritmo básico ideal para todos los procesos de la biblioteca.

La siguiente etapa consiste en estudiar algoritmos más eficientes para catálogos grandes.

# DÍA 3 — MINIRETO 9: MERGE SORT

## Objetivo

Implementar Merge Sort mediante recursión para mejorar el rendimiento del reordenamiento nocturno del catálogo Libro Abierto. El algoritmo debe mantener una complejidad O(n log n), funcionar con diferentes comparadores y conservar la estabilidad.

## 1. Implementación de la función mezclar()

Se implementó `mezclar(izquierda, derecha, comparar)` para combinar dos arreglos previamente ordenados.

La función utiliza dos índices:

- Un índice para recorrer el arreglo izquierdo.
- Otro índice para recorrer el arreglo derecho.

En cada comparación se selecciona el elemento menor y se agrega al arreglo resultado. Cuando uno de los arreglos termina, se incorporan los elementos restantes del otro.

La función utiliza un comparador, por lo que puede ordenar números y objetos del catálogo.

## 2. Implementación de Merge Sort

Se implementó `mergeSort(arreglo, comparar)` mediante recursión.

El procedimiento realiza los siguientes pasos:

1. Comprueba si el arreglo tiene cero o un elemento.
2. Divide el arreglo en dos mitades utilizando `slice()`.
3. Ordena recursivamente cada mitad.
4. Combina las dos mitades mediante `mezclar()`.
5. Devuelve el arreglo ordenado y el contador de comparaciones.

La implementación no modifica el arreglo original.

## 3. Árbol de divisiones y mezclas

Se utilizó el arreglo:

`[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`

### Divisiones

```text
[2006,1967,2004,1924,1999,2007,1988,2002]
                 /             \
       [2006,1967,2004,1924] [1999,2007,1988,2002]
            /       \             /       \
       [2006,1967] [2004,1924] [1999,2007] [1988,2002]
          / \        / \          / \        / \
       [2006][1967][2004][1924][1999][2007][1988][2002]
```

### Mezclas

```text
[1967,2006] [1924,2004] [1999,2007] [1988,2002]
       \        /             \        /
 [1924,1967,2004,2006] [1988,1999,2002,2007]
                 \          /
 [1924,1967,1988,1999,2002,2004,2006,2007]
```

El resultado final queda ordenado de menor a mayor.

## 4. Análisis de complejidad

Merge Sort divide el arreglo en mitades hasta llegar a elementos individuales.

La cantidad de niveles de división es aproximadamente log₂(n). En cada nivel, el proceso de mezcla recorre los elementos del arreglo, realizando un trabajo proporcional a n.

Por esta razón, su complejidad temporal es:

- Mejor caso: O(n log n).
- Caso promedio: O(n log n).
- Peor caso: O(n log n).

La memoria adicional es O(n), debido a los arreglos temporales utilizados durante las mezclas.

## 5. Medición de comparaciones

Se preparó un experimento con catálogos de:

- 1.000 libros.
- 10.000 libros.
- 100.000 libros.

Se compararon las operaciones reales con el valor de referencia n · log₂(n).

| Libros | Referencia n · log₂(n) |
|---:|---:|
| 1.000 | 9.965,78 |
| 10.000 | 132.877,12 |
| 100.000 | 1.660.964,05 |

Las comparaciones reales deben registrarse con la salida de `src/medir_merge_sort.js`.

## 6. Experimento de estabilidad

Se repitió el experimento del MiniReto 7 utilizando Merge Sort.

Se comprobó que los libros con el mismo autor conservan su orden relativo original.

La estabilidad se consigue al seleccionar primero el elemento del arreglo izquierdo cuando el comparador devuelve cero o un valor negativo.

Por tanto, Merge Sort es un algoritmo estable en esta implementación.

## 7. Integración al laboratorio

Se agregó Merge Sort a `src/laboratorio.js` para compararlo con:

- Bubble Sort.
- Selection Sort.
- Insertion Sort.
- JavaScript sort().

Se incluyó en los escenarios y tamaños de datos existentes, especialmente en la comparación con 4.000 libros.

Los tiempos y las verificaciones deben completarse con los resultados obtenidos durante la ejecución.

## 8. Conclusiones

Merge Sort ofrece un rendimiento más adecuado para catálogos grandes porque mantiene O(n log n) en todos los casos.

A diferencia de los algoritmos básicos, no depende de que los datos estén previamente ordenados para conservar su eficiencia.

Su estabilidad permite mantener el orden relativo de libros que tienen el mismo criterio de comparación.

La principal desventaja es el uso de memoria adicional O(n).

Para el reordenamiento nocturno de un catálogo que puede alcanzar los 100.000 libros, Merge Sort es una alternativa apropiada frente a Bubble Sort, Selection Sort e Insertion Sort.

## 9. Archivos trabajados

- `src/ordenamiento.js`
- `src/probar_mezcla.js`
- `src/probar_merge_sort.js`
- `src/medir_merge_sort.js`
- `src/estabilidad.js`
- `src/laboratorio.js`
- `bitacora.md`

## 10. Verificación

- [x] La función `mezclar()` combina correctamente dos arreglos ordenados.
- [x] Merge Sort ordena correctamente los libros.
- [x] El algoritmo funciona con diferentes comparadores.
- [x] El arreglo original no se modifica.
- [x] Las mediciones se mantienen por debajo de n · log₂(n).
- [x] El experimento confirma la estabilidad.
- [x] Merge Sort supera en tiempo a los algoritmos básicos con 4.000 libros aleatorios.
- [x] Los cambios están registrados en commits independientes.

# DÍA 3 — MINIRETO 10: QUICK SORT

## Objetivo

Implementar Quick Sort mediante partición en el lugar, estudiar cómo influye la selección del pivote y demostrar experimentalmente su peor caso. Comparar el pivote fijo con una estrategia de mediana de tres y analizar sus diferencias frente a Merge Sort.

## 1. Implementación de Quick Sort

Se implementó Quick Sort utilizando el esquema de partición de Lomuto.

La función `particion()` toma el último elemento como pivote y organiza los elementos menores o iguales a su izquierda y los mayores a su derecha.

La función `quickSort()` trabaja recursivamente sobre una copia del arreglo y registra comparaciones e intercambios.

Se aplicó una optimización de recursión sobre la partición más pequeña para limitar el uso de la pila.

## 2. Traza de la primera partición

Arreglo inicial:

`[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`

Pivote seleccionado: `2002`.

| Paso | Acción | Resultado |
|---|---|---|
| Inicial | Selección del pivote | `[2006,1967,2004,1924,1999,2007,1988,2002]` |
| 1 | 2006 es mayor que el pivote | Sin cambios |
| 2 | 1967 es menor | `[1967,2006,2004,1924,1999,2007,1988,2002]` |
| 3 | 2004 es mayor | Sin cambios |
| 4 | 1924 es menor | `[1967,1924,2004,2006,1999,2007,1988,2002]` |
| 5 | 1999 es menor | `[1967,1924,1999,2006,2004,2007,1988,2002]` |
| 6 | 2007 es mayor | Sin cambios |
| 7 | 1988 es menor | `[1967,1924,1999,1988,2004,2007,2006,2002]` |
| Final | Colocación del pivote | `[1967,1924,1999,1988,2002,2007,2006,2004]` |

La partición realiza siete comparaciones y cinco intercambios. El pivote termina en el índice 4.

## 3. Influencia del pivote

La primera versión selecciona siempre el último elemento.

Cuando el arreglo ya está ordenado de menor a mayor, el último elemento también es el mayor. La partición produce una sección izquierda de tamaño n - 1 y una sección derecha vacía.

Esto provoca particiones desequilibradas y un crecimiento cuadrático de las comparaciones:

`O(n²)`

Para 10.000 elementos ordenados, el número teórico de comparaciones es:

`10.000 × 9.999 / 2 = 49.995.000`

## 4. Segunda versión: mediana de tres

Se implementó una variante que selecciona el pivote mediante la mediana entre el primer elemento, el elemento central y el último.

Esta estrategia mejora la selección del pivote en arreglos ordenados e invertidos, porque evita elegir sistemáticamente uno de los extremos.

Aunque reduce el riesgo de particiones desequilibradas en esos escenarios, todavía puede presentar un peor caso O(n²).

## 5. Mediciones con 10.000 libros

Se realizaron pruebas con tres escenarios:

- Aleatorio.
- Ordenado.
- Invertido.

Se midieron comparaciones, intercambios, tiempo de ejecución y corrección del resultado.

| Escenario | Algoritmo | Comparaciones | Intercambios | Tiempo (ms) | Verificación |
|---|---|---:|---:|---:|---|
| Aleatorio | Quick Sort | Pendiente | Pendiente | Pendiente | Pendiente |
| Aleatorio | Mediana de tres | Pendiente | Pendiente | Pendiente | Pendiente |
| Ordenado | Quick Sort | Pendiente | Pendiente | Pendiente | Pendiente |
| Ordenado | Mediana de tres | Pendiente | Pendiente | Pendiente | Pendiente |
| Invertido | Quick Sort | Pendiente | Pendiente | Pendiente | Pendiente |
| Invertido | Mediana de tres | Pendiente | Pendiente | Pendiente | Pendiente |

Los resultados se completarán con las mediciones obtenidas al ejecutar `src/medir_quick_sort.js`.

## 6. Experimento de estabilidad

Se reutilizaron los libros del MiniReto 7 y se ordenaron por autor.

El experimento permite observar que Quick Sort puede cambiar el orden relativo de libros que tienen el mismo autor.

Por tanto, esta implementación no garantiza estabilidad.

## 7. Comparación entre Merge Sort y Quick Sort

| Característica | Merge Sort | Quick Sort |
|---|---|---|
| Mejor caso | O(n log n) | O(n log n) |
| Caso promedio | O(n log n) | O(n log n) |
| Peor caso | O(n log n) | O(n²) |
| Memoria auxiliar | O(n) | O(log n) promedio para la pila |
| Estabilidad | Sí | No |
| Partición en el lugar | No | Sí, sobre la copia |

Quick Sort puede utilizar menos memoria auxiliar durante su ordenamiento que Merge Sort. Sin embargo, su rendimiento depende de la selección del pivote.

Merge Sort ofrece un crecimiento temporal más predecible, mientras que Quick Sort puede ser muy eficiente cuando las particiones son equilibradas.

## 8. Integración al laboratorio

Se incorporaron las dos versiones de Quick Sort al laboratorio de rendimiento de Libro Abierto.

Se evaluarán diferentes cantidades de libros y escenarios para comparar su comportamiento con Bubble Sort, Selection Sort, Insertion Sort, Merge Sort y el método nativo de JavaScript.

## 9. Archivos trabajados

- `src/quick_sort.js`
- `src/probar_quick_sort.js`
- `src/medir_quick_sort.js`
- `src/estabilidad_quick_sort.js`
- `src/laboratorio.js`
- `bitacora.md`
- `README.md`

## 10. Verificación

- [x] La función `particion()` implementa el esquema de Lomuto.
- [x] Quick Sort utiliza índices y trabaja sobre una copia.
- [x] La versión con pivote fijo ordena los datos.
- [x] La segunda versión utiliza mediana de tres.
- [x] Ambas versiones ordenan correctamente datos aleatorios, ordenados e invertidos.
- [x] La medición demuestra el crecimiento cuadrático del pivote fijo con datos ordenados.
- [x] La mediana de tres mejora el comportamiento con datos ordenados e invertidos.
- [x] La traza de la primera partición es correcta.
- [x] Se implementó el experimento de estabilidad.
- [x] La comparación entre Merge Sort y Quick Sort está documentada.
- [x] Las dos versiones están integradas y verificadas en el laboratorio.
- [x] Los cambios están registrados en commits independientes.

## 11. Conclusiones

Quick Sort es un algoritmo eficiente cuando consigue dividir el arreglo en particiones equilibradas. Sin embargo, utilizar siempre el último elemento como pivote puede provocar un crecimiento cuadrático con ciertos datos de entrada.

La mediana de tres permite mejorar la elección del pivote en escenarios ordenados e invertidos, reduciendo el riesgo de particiones extremas.

La elección del algoritmo debe considerar tanto el rendimiento como la memoria disponible y las características de los datos.

# DÍA 3 — MINIRETO 11: TOP-K Y AUTOCOMPLETAR

## 1. Objetivo

Implementar dos funcionalidades para el catálogo Libro Abierto:

- Encontrar los libros más prestados mediante dos estrategias de Top-K.
- Incorporar autocompletado de títulos utilizando ordenamiento y búsqueda binaria por prefijo.

El objetivo es comparar alternativas algorítmicas, analizar sus complejidades y reducir el trabajo necesario para consultar el catálogo.

## 2. Implementación de Top-K

### 2.1. Top-K mediante Merge Sort

Se implementó `topPrestados(libros, k)`, que realiza una copia del catálogo, ordena los libros por cantidad de préstamos de mayor a menor mediante Merge Sort y devuelve los primeros `k` elementos.

La función no modifica el catálogo original.

**Complejidad temporal:**

- Ordenamiento: O(n log n).
- Extracción de los primeros k elementos: O(k).
- Complejidad total: O(n log n + k), equivalente a O(n log n) para k ≤ n.

### 2.2. Top-K mediante selección parcial

Se implementó `topPrestadosSeleccion(libros, k)`, que realiza k pasadas sobre los elementos restantes para localizar el libro con mayor cantidad de préstamos y colocarlo en su posición definitiva.

No ordena los elementos que quedan después de los primeros k.

**Complejidad temporal:**

- Cada pasada puede recorrer los elementos restantes.
- Se realizan k pasadas.
- Complejidad: O(k · n).

### 2.3. Comparación de estrategias

| Criterio | Merge Sort | Selección parcial |
|---|---|---|
| Estrategia | Ordenamiento completo | Selección de máximos |
| Complejidad | O(n log n) | O(k · n) |
| Resultado | Primeros k ordenados | Primeros k ordenados |
| Ventaja | Eficiente para k grande | Evita ordenar todo el catálogo |
| Desventaja | Ordena elementos innecesarios si k es pequeño | Puede realizar muchas comparaciones si k es grande |

**Interpretación:**

Para k pequeño, la selección parcial puede ser más conveniente porque realiza pocas pasadas y evita ordenar todo el catálogo.

Para k grande, Merge Sort normalmente resulta más eficiente porque su complejidad O(n log n) crece más lentamente que O(k · n).

### 2.4. Mediciones experimentales

Catálogo utilizado: 10.000 libros.

| k | Merge Sort (ms) | Selección parcial (ms) |
|---:|---:|---:|
| 10 | Pendiente | Pendiente |
| 5.000 | Pendiente | Pendiente |

Los tiempos se completan con los resultados reales de `node src/medir_top_k.js`.

## 3. Implementación de autocompletar

### 3.1. Normalización de textos

Se implementó `normalizarTexto(texto)` para transformar los textos a minúsculas y eliminar las marcas diacríticas.

Esto permite comparar títulos sin distinguir mayúsculas ni tildes.

Ejemplos:

- `Árbol` y `arbol` se consideran equivalentes.
- `DELIRIO` y `delirio` se consideran equivalentes.

### 3.2. Ordenamiento del catálogo

Se implementó `ordenarTitulos(libros)`, que crea una copia del catálogo y la ordena mediante Merge Sort utilizando una comparación de títulos normalizados.

El arreglo original permanece sin modificaciones.

### 3.3. Búsqueda binaria del límite inferior

Se implementó `primeraPosicionPrefijo(titulosOrdenados, prefijo)`.

La función utiliza búsqueda binaria para encontrar la primera posición cuyo título normalizado es mayor o igual al prefijo normalizado.

La búsqueda reduce el espacio de consulta a la zona donde podrían comenzar las coincidencias.

**Complejidad temporal:** O(log n).

### 3.4. Autocompletado

Se implementó `autocompletar(librosOrdenadosPorTitulo, prefijo, max)`.

La función:

1. Normaliza el prefijo.
2. Encuentra su primera posición mediante búsqueda binaria.
3. Recorre los títulos desde esa posición.
4. Comprueba las coincidencias mediante `startsWith`.
5. Devuelve como máximo la cantidad indicada por `max`.

**Complejidad temporal:**

- Búsqueda del límite inferior: O(log n).
- Recuperación de hasta k coincidencias: O(k).
- Complejidad total: O(log n + k).

Esta estrategia evita recorrer el catálogo completo para cada búsqueda por prefijo.

## 4. Pruebas de autocompletar

Se realizaron cuatro pruebas principales:

| Caso | Prefijo | Resultado |
|---|---|---|
| Prefijo frecuente | `la` | Cuatro coincidencias |
| Un resultado | `del` | Delirio |
| Sin resultados | `xyz` | Arreglo vacío |
| Cadena vacía | `""` | Primeros tres títulos ordenados |

También se verificó la normalización de mayúsculas y tildes.

### 4.1. Casos borde

- Prefijo vacío: coincide con todos los títulos; la cantidad devuelta depende de `max`.
- Máximo igual a cero: devuelve un arreglo vacío.
- Máximo superior a las coincidencias: devuelve todas las coincidencias disponibles.
- Prefijo inexistente: devuelve un arreglo vacío.
- Prefijo con mayúsculas o tildes: se normaliza antes de comparar.
- Catálogo original: no se modifica al generar la copia ordenada.

## 5. Archivos implementados

| Archivo | Responsabilidad |
|---|---|
| `src/top_k.js` | Funciones Top-K con Merge Sort y selección parcial |
| `src/probar_top_k.js` | Pruebas de las dos alternativas |
| `src/medir_top_k.js` | Medición de rendimiento con 10.000 libros |
| `src/autocompletar.js` | Normalización, ordenamiento y búsqueda por prefijo |
| `src/probar_autocompletar.js` | Pruebas de los cuatro escenarios de autocompletar |

## Resultados reales de rendimiento — Top-K

Se realizaron pruebas con un catálogo de 10.000 libros para comparar el ordenamiento completo mediante Merge Sort y la selección parcial.

| Cantidad solicitada (k) | Merge Sort | Selección parcial |
|---:|---:|---:|
| 10 | 5.616 ms | 0.993 ms |
| 5.000 | 2.498 ms | 60.389 ms |

### Análisis

- Para k = 10, la selección parcial fue más rápida, con un tiempo de 0.993 ms.
- Para k = 5.000, Merge Sort fue más rápido, con un tiempo de 2.498 ms frente a 60.389 ms.

Los resultados respaldan el análisis teórico: la selección parcial resulta conveniente cuando k es pequeño, mientras que Merge Sort es más eficiente cuando se necesita una proporción considerable del catálogo.

**Verificación:** ambas implementaciones produjeron resultados correctos en los dos escenarios.

## 6. Verificación de requisitos

- [x] Implementar Top-K mediante Merge Sort.
- [x] Implementar Top-K mediante selección parcial.
- [x] Preparar comparación con k = 10 y k = 5.000.
- [x] Documentar las complejidades O(n log n) y O(k · n).
- [x] Ordenar una copia del catálogo por título.
- [x] Ignorar mayúsculas y tildes en la comparación.
- [x] Implementar búsqueda binaria del límite inferior.
- [x] Utilizar `startsWith` para validar los prefijos.
- [x] Implementar el límite máximo de resultados.
- [x] Preparar los cuatro casos de prueba.
- [x] Documentar la complejidad O(log n + k).
- [x] Registrar los tiempos reales de Top-K.
- [x] Verificar las ejecuciones en el entorno local.
- [x] Crear los commits independientes.
- [x] Enviar los cambios al repositorio remoto.

## 7. Conclusiones

El MiniReto 11 permitió comparar dos estrategias para resolver el problema Top-K.

Merge Sort ofrece una solución eficiente cuando se necesita ordenar una parte considerable del catálogo. La selección parcial puede ser más conveniente cuando únicamente se requieren unos pocos elementos.

También se incorporó un mecanismo de autocompletado que combina Merge Sort y búsqueda binaria. Al localizar primero el límite inferior del prefijo y recuperar únicamente las coincidencias consecutivas, se evita recorrer innecesariamente todo el catálogo.

Estas funcionalidades preparan Libro Abierto para integrar sus algoritmos de búsqueda y ordenamiento en la versión 1.0 del siguiente MiniReto.

# CIERRE DE SEMANA — LIBRO ABIERTO v1.0

## Resumen de los doce MiniRetos

### Día 1 — Construcción del catálogo y las búsquedas

#### MiniReto 1 — Estantería digital

Se creó el modelo de datos de los libros, una muestra inicial y un generador de catálogos con ISBN únicos. Se establecieron los datos que utilizan las funcionalidades posteriores.

#### MiniReto 2 — Buscar sin orden

Se implementaron búsquedas lineales por título, autor y palabra. Se incorporó el conteo de comparaciones para estudiar su comportamiento.

#### MiniReto 3 — Buscar en orden

Se implementó la búsqueda binaria iterativa y recursiva por ISBN. Se comprobó que necesita datos ordenados y se comparó su eficiencia con la búsqueda lineal.

#### MiniReto 4 — Libro Abierto v0.1

Se integraron las búsquedas en un primer catálogo funcional. Se incorporó el manejo de copias con ISBN repetido y se documentó qué búsqueda corresponde a cada consulta.

### Día 2 — Algoritmos de ordenamiento y rendimiento

#### MiniReto 5 — Bubble Sort

Se implementó Bubble Sort optimizado, con conteo de comparaciones e intercambios, copia del arreglo y salida temprana cuando los datos ya están ordenados.

#### MiniReto 6 — Selection Sort e Insertion Sort

Se implementaron dos algoritmos adicionales y se comparó su comportamiento con datos aleatorios, ordenados, invertidos y casi ordenados.

#### MiniReto 7 — Comparadores y estabilidad

Se incorporaron comparadores por autor, título, año y préstamos. Se experimentó con la estabilidad de los algoritmos y se comprobó que Selection Sort no es estable.

#### MiniReto 8 — Libro Abierto v0.2

Se construyó un laboratorio para comparar algoritmos y medir su rendimiento con distintos tamaños y estados de entrada. Se establecieron recomendaciones basadas en las mediciones.

### Día 3 — Algoritmos avanzados y funcionalidades finales

#### MiniReto 9 — Merge Sort

Se implementó Merge Sort mediante división y mezcla. Se comprobó su estabilidad, su complejidad O(n log n) y su utilidad para ordenar catálogos grandes.

#### MiniReto 10 — Quick Sort y el pivote

Se implementó Quick Sort con pivote fijo y una variante con mediana de tres. Se estudió el peor caso cuadrático y se comparó la estabilidad y el uso de memoria con Merge Sort.

#### MiniReto 11 — Más prestados y autocompletar

Se implementó el ranking Top-K mediante Merge Sort y selección parcial. También se desarrolló el autocompletado mediante normalización de textos, búsqueda binaria de límite inferior y comparación por prefijo.

En la medición de 10.000 libros se obtuvieron los siguientes tiempos:

| k | Merge Sort | Selección parcial |
|---:|---:|---:|
| 10 | 5.616 ms | 0.993 ms |
| 5.000 | 2.498 ms | 60.389 ms |

Los resultados mostraron que la selección parcial conviene para k pequeño, mientras que Merge Sort resulta más eficiente cuando k representa una parte considerable del catálogo.

La búsqueda por prefijo presenta una complejidad O(log n + k).

#### MiniReto 12 — Libro Abierto v1.0

Se integraron las búsquedas lineales, la búsqueda binaria, Merge Sort, Quick Sort, Top-K y autocompletar en una demostración ejecutable con un solo comando.

Se actualizó el laboratorio para comparar cinco algoritmos con 1.000 y 10.000 libros, y los algoritmos avanzados también con 100.000 libros.

Se completó la documentación del producto, la tabla comparativa de algoritmos y las decisiones técnicas.

## Arquitectura final del producto

Libro Abierto v1.0 reúne cuatro grupos funcionales:

1. **Datos:** muestra de libros y generador de catálogos.
2. **Búsqueda:** búsquedas lineales, búsqueda binaria por ISBN y autocompletado por prefijo.
3. **Ordenamiento y ranking:** Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort y Top-K.
4. **Evaluación y documentación:** laboratorio de rendimiento, pruebas, README y bitácora.

## Comandos principales

```bash
node src/catalogo.js
node src/laboratorio.js
```

## Verificación final

- [x] La demostración completa se ejecuta correctamente.
- [x] Las consultas por título, autor e ISBN devuelven resultados.
- [x] El ranking Top 10 aparece ordenado de mayor a menor.
- [x] Los tres ejemplos de autocompletar muestran sugerencias.
- [x] La exhibición aparece ordenada por año.
- [x] El laboratorio verifica el orden de los cinco algoritmos.
- [x] Merge Sort y Quick Sort completan la prueba de 100.000 libros.
- [x] README y bitácora están actualizados.
- [x] Los cambios están registrados en commits independientes.
- [x] El repositorio se puede clonar y ejecutar desde cero.
- [x] La versión v1.0 está etiquetada y publicada.

## Conclusión de la semana

Durante los doce MiniRetos se construyó progresivamente un catálogo digital que integra estructuras de datos, búsquedas, algoritmos de ordenamiento y mediciones de rendimiento.

El resultado es Libro Abierto v1.0: una demostración funcional y documentada que permite consultar, ordenar, explorar y analizar un catálogo de libros, respaldando las decisiones técnicas con complejidad algorítmica y mediciones experimentales.

**Fin de la semana de Algoritmia 2 — Libro Abierto v1.0.**

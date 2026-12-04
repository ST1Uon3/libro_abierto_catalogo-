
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

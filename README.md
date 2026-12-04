
# 📚 Libro Abierto — Catálogo de Biblioteca

Proyecto desarrollado durante la Semana 3 de Algoritmia 2.

Su propósito es modelar un catálogo bibliográfico y generar grandes cantidades de libros para probar y analizar diferentes algoritmos de búsqueda.

## 🎯 Objetivo

Construir una estructura inicial de catálogo mediante arreglos de objetos y desarrollar un generador de libros con identificadores ISBN únicos.

El proyecto servirá como base para implementar consultas por título, autor e ISBN en los siguientes MiniRetos.

## ⚙️ Tecnologías utilizadas

- JavaScript
- Node.js
- Visual Studio Code
- Git
- GitHub
- PowerShell

## 📂 Estructura del proyecto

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

## 📖 Modelo de datos

Cada libro se representa mediante un objeto de JavaScript con las siguientes propiedades:

| Propiedad | Tipo | Descripción |
|---|---|---|
| `isbn` | String | Identificador bibliográfico de 13 dígitos. |
| `titulo` | String | Título de la obra. |
| `autor` | String | Nombre del autor. |
| `anio` | Number | Año de publicación. |
| `prestamos` | Number | Cantidad de préstamos registrados. |

El ISBN se almacena como texto porque es un identificador y no una cantidad numérica.

## 🧩 Funcionalidades

### 1. Muestra inicial

Archivo: `src/muestra.js`

Contiene ocho libros de referencia con información bibliográfica y cantidad de préstamos.

### 2. Generador de catálogos

Archivo: `src/generador.js`

Implementa la función `generarCatalogo(n)`, que permite crear una cantidad determinada de libros con:

- ISBN únicos de 13 dígitos.
- Títulos generados mediante combinaciones de palabras.
- Autores generados mediante nombres y apellidos.
- Años entre 1900 y 2026.
- Préstamos entre 0 y 500.

Se utiliza un `Set` para controlar que no se repitan los ISBN.

### 3. Exploración del catálogo

Archivo: `src/explorar.js`

Genera un catálogo de 10.000 libros y presenta:

- Los primeros cinco registros.
- El año de publicación más antiguo.
- El año de publicación más reciente.
- La suma total de préstamos.
- La cantidad total de libros.

## 🚀 Instalación y ejecución

### Requisitos previos

- Node.js instalado.
- Git instalado.
- Visual Studio Code recomendado.

### Ejecutar el proyecto

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta:

```bash
cd libro_abierto_catalogo
```

Ejecutar la exploración:

```bash
node src/explorar.js
```

No se requieren dependencias externas para ejecutar este MiniReto.

## 🧪 Verificación del generador

Se comprobó la generación de 10.000 libros mediante un `Set`.

Resultados obtenidos:

| Verificación | Resultado |
|---|---:|
| Libros generados | 10.000 |
| ISBN únicos | 10.000 |
| ISBN repetidos | 0 |
| Longitud de ISBN | 13 caracteres |

## 🔎 Consultas previstas

El catálogo servirá para implementar tres tipos de búsqueda:

| Criterio | Resultado esperado |
|---|---|
| Título | Uno o varios libros. |
| Autor | Uno o varios libros. |
| ISBN | Un único libro. |

Estas consultas serán desarrolladas en los próximos MiniRetos.

## 📝 Bitácora

El proceso de desarrollo, las explicaciones algorítmicas, las decisiones técnicas, las pruebas y las conclusiones se encuentran documentados en `bitacora.md`.

## 📌 Estado del proyecto

**MiniReto 1 — Completado**

- [x] Estructura inicial del proyecto.
- [x] Modelado de ocho libros.
- [x] Generador de catálogos.
- [x] ISBN únicos.
- [x] Generación de 10.000 registros.
- [x] Exploración y resumen del catálogo.
- [x] Documentación inicial.

## 🔮 Próxima etapa

**MiniReto 2:** implementar las primeras consultas del catálogo utilizando algoritmos de búsqueda lineal.

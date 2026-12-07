# Videojuegos

El trabajo esta creado encima de otro anterior por lo que los commits que salen en github son de los dos, los mas recientes son los del proyecto requerido.

## Análisis de la web

Es un ejercicio de JavaScript para llevar una lista sencilla de videojuegos y practicar arrays, objetos y funciones.

## Que guarda cada juego

Hay ocho juegos de ejemplo. Puedes cambiar los datos por juegos que conozcas o que tengas en tu lista.

| Dato | Para que sirve |
| --- | --- |
| `id` | Numero para encontrar el juego |
| `titulo` | Nombre del juego |
| `genero` | Tipo de juego |
| `plataforma` | Donde se puede jugar |
| `horasJugadas` | Horas que llevo jugadas |
| `valoracion` | Nota que le doy, del 1 al 10 |
| `fechaInicio` | Fecha en la que lo empece |

## Que hace

Al abrir `index.html` se ven los ejemplos en la consola del navegador. Desde ahi se pueden probar las funciones:

- `listar(juegos)` muestra los juegos.
- `filtrarJuegos(juegos, 20)` busca los juegos de aventura o simulacion que no pasan de esas horas.
- `contarPorGenero(juegos, "aventura")` cuenta los juegos de ese genero.
- `buscarPorTexto(juegos, "ISLA")` busca por nombre o genero, aunque se escriba en mayusculas.
- `anadir(juegos, juegoNuevo)` añade un juego y devuelve su id.
- `eliminarPorId(juegos, 99)` devuelve `false` si no encuentra el id.
- `estadisticas(juegos)` enseña las horas totales, la media y el juego con mas horas.
- `estadisticas(juegos, "valoracion")` calcula esas estadisticas sobre las valoraciones.

Tambien use un `Set` para ver generos distintos y un `Map` para contarlos.

## Sesiones 7 y 8

En el proyecto actual el codigo esta repartido en los modulos de `js/`:

- Sesion 7, reto 1: datos de los videojuegos.
- Sesion 7, reto 2: listado con etiqueta, filtro compuesto y recuento con `switch`.
- Sesion 8, reto 1: lista de la compra con arrays, `Set` y `Map`, dentro de `ejecutarRetoListaCompra()`.
- Sesion 8, reto 2: busqueda, alta y eliminacion. El listado de S7 tambien sirve como `listar(lista)`.
- Sesion 8, reto 3: estadisticas.
- Mejoras opcionales de S8: generos distintos con `Set` y recuento con `Map`.

El trabajo del proyecto esta repartido en `js/datos.js`, `js/logica.js` e `js/interfaz.js`. Los retos individuales que no forman parte del proyecto no estan incluidos en la aplicacion.

## Como se abre

Abre el proyecto con Live Server. La pagina carga `js/interfaz.js` como modulo y obtiene los datos desde `datos/videojuegos.json`. No hace falta cargar los archivos de practica por separado.

## Sprint 2

### Modulos

- `js/datos.js` contiene los datos exportables del proyecto.
- `js/logica.js` contiene funciones de busqueda, ordenacion, alta, eliminacion y estadisticas.
- `js/interfaz.js` gestiona el DOM, los eventos y la carga de datos.

### Clases

- `Videojuego` representa cada elemento de la coleccion.
- `Videojuego` hereda de `Publicacion` con `extends` y `super`.
- `VideojuegosColeccion` gestiona buscar, listar, añadir, eliminar y calcular estadisticas.

### Datos externos

Los videojuegos se cargan desde `datos/videojuegos.json` mediante `fetch`. La carga usa `async/await`, `try/catch/finally` y comprueba `respuesta.ok`.

### Funcionalidades

- Busqueda por titulo o genero mientras se escribe.
- Ordenacion por titulo y por horas jugadas.
- Resumen con el numero de elementos visibles.
- Aviso cuando no existen resultados.
- Cookie que recuerda el ultimo criterio de ordenacion.
- Panel con horas totales, media y juegos cortos.
- Aviso de carga y mensaje de error si no llegan los datos.

## Uso de IA

Use un asistente de IA para ayudarme a cambiar el tema y revisar el codigo. Tengo que revisar los ejemplos, poner mis propios juegos si quiero y asegurarme de que entiendo las funciones antes de entregarlo.

## Trabajo

Trabajo individual.

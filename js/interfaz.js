import { VideojuegosColeccion } from "./videojuegosColeccion.js";
import {
  buscarPorTexto,
  ordenar,
  anadir,
  eliminarPorId,
  estadisticas
} from "./logica.js";

let textoBuscado = "";
let criterio = "ninguno";
let coleccion = null;

function crearTarjeta(juego) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("tarjeta");

  const titulo = document.createElement("h3");
  titulo.textContent = juego.titulo;

  const datos = document.createElement("p");
  const duracion = juego.esCorto() ? "Corto" : "Largo";
  datos.textContent =
    `${juego.descripcion()} · ${juego.horasTexto} · ${duracion}`;

  tarjeta.append(titulo, datos);
  return tarjeta;
}

function pintar(lista) {
  const listado = document.querySelector("#listado");
  listado.replaceChildren();

  for (const juego of lista) {
    listado.append(crearTarjeta(juego));
  }
}

function pintarEstadisticas() {
  const elementoEstadisticas = document.querySelector("#estadisticas");
  const resultado = coleccion.estadisticas();

  if (resultado === null) {
    elementoEstadisticas.replaceChildren();
    return;
  }

  const datos = [
    `Horas totales: ${resultado.total}`,
    `Media: ${resultado.media.toFixed(1)} horas`,
    `Juegos cortos: ${resultado.cortos}`
  ];

  elementoEstadisticas.replaceChildren();
  for (const dato of datos) {
    const elemento = document.createElement("li");
    elemento.textContent = dato;
    elementoEstadisticas.append(elemento);
  }
}

function actualizar() {
  if (coleccion === null) {
    return;
  }

  const juegosEncontrados = buscarPorTexto(coleccion.listar(), textoBuscado);
  const juegosOrdenados = ordenar(juegosEncontrados, criterio);
  const resumen = document.querySelector("#resumen");

  pintar(juegosOrdenados);

  if (juegosOrdenados.length === 0) {
    resumen.textContent =
      `No hay resultados. Mostrando 0 de ${coleccion.total} videojuegos.`;
    return;
  }

  resumen.textContent =
    `Mostrando ${juegosOrdenados.length} de ${coleccion.total} videojuegos.`;
}

function guardarCookie(nombre, valor, dias) {
  const segundos = dias * 24 * 60 * 60;
  const texto = encodeURIComponent(valor);
  document.cookie =
    `${nombre}=${texto}; max-age=${segundos}; path=/`;
}

function leerCookie(nombre) {
  const partes = document.cookie.split("; ");

  for (const parte of partes) {
    const [clave, valor] = parte.split("=");
    if (clave === nombre) {
      return decodeURIComponent(valor);
    }
  }

  return null;
}

const buscador = document.querySelector("#buscador");
const botonOrdenTitulo = document.querySelector("#ordenTitulo");
const botonOrdenHoras = document.querySelector("#ordenHoras");

buscador.addEventListener("input", () => {
  textoBuscado = buscador.value;
  actualizar();
});

botonOrdenTitulo.addEventListener("click", () => {
  criterio = "titulo";
  guardarCookie("ordenVideojuegos", criterio, 30);
  actualizar();
});

botonOrdenHoras.addEventListener("click", () => {
  criterio = "horasJugadas";
  guardarCookie("ordenVideojuegos", criterio, 30);
  actualizar();
});

const ordenGuardado = leerCookie("ordenVideojuegos");
if (
  ordenGuardado === "titulo" ||
  ordenGuardado === "horasJugadas"
) {
  criterio = ordenGuardado;
}

async function cargarVideojuegos() {
  const avisoCarga = document.querySelector("#avisoCarga");
  avisoCarga.textContent = "Cargando…";

  try {
    const respuesta = await fetch("datos/videojuegos.json");

    if (!respuesta.ok) {
      throw new Error(`Error ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    coleccion = VideojuegosColeccion.desdeDatos(datos);
    avisoCarga.textContent = "";
    pintarEstadisticas();
    actualizar();
  } catch (error) {
    avisoCarga.textContent = "No se pudieron cargar los datos.";
  } finally {
    console.log("Carga finalizada.");
  }
}

cargarVideojuegos();

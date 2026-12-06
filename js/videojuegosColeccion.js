import { Videojuego } from "./videojuego.js";
import {
  buscarPorTexto,
  anadir,
  eliminarPorId
} from "./logica.js";

/**
 * Gestiona la colección de videojuegos.
 */
export class VideojuegosColeccion {
  /**
   * Crea una colección con las instancias indicadas.
   * @param {Videojuego[]} videojuegos - Lista inicial de videojuegos.
   */
  constructor(videojuegos) {
    this._videojuegos = videojuegos;
  }

  /**
   * Devuelve el número de videojuegos de la colección.
   * @returns {number} El total de videojuegos.
   */
  get total() {
    return this._videojuegos.length;
  }

  /**
   * Devuelve una copia de la colección.
   * @returns {Videojuego[]} Copia de los videojuegos.
   */
  listar() {
    return [...this._videojuegos];
  }

  /**
   * Busca videojuegos por título o género.
   * @param {string} texto - Texto a buscar.
   * @returns {Videojuego[]} Videojuegos que coinciden.
   */
  buscar(texto) {
    return buscarPorTexto(this._videojuegos, texto);
  }

  /**
   * Añade un videojuego a la colección.
   * @param {Videojuego} videojuego - Videojuego que se añade.
   * @returns {number} Identificador asignado.
   */
  anadir(videojuego) {
    return anadir(this._videojuegos, videojuego);
  }

  /**
   * Elimina un videojuego por su identificador.
   * @param {number} id - Identificador a eliminar.
   * @returns {boolean} Indica si se eliminó.
   */
  eliminar(id) {
    return eliminarPorId(this._videojuegos, id);
  }

  /**
   * Calcula estadísticas sobre la colección.
   * @returns {Object|null} Horas totales, media y cantidad de juegos cortos.
   */
  estadisticas() {
    if (this._videojuegos.length === 0) {
      return null;
    }

    const total = this._videojuegos.reduce(
      (suma, videojuego) => suma + videojuego.horasJugadas,
      0
    );
    const cortos = this._videojuegos.filter(
      (videojuego) => videojuego.esCorto()
    ).length;
    const generos = this._videojuegos.map(
      (videojuego) => videojuego.genero
    );

    return {
      total,
      media: total / this._videojuegos.length,
      cortos,
      generos
    };
  }

  /**
   * Crea una colección a partir de datos planos.
   * @param {Object[]} datos - Datos de los videojuegos.
   * @returns {VideojuegosColeccion} Colección creada.
   */
  static desdeDatos(datos) {
    const videojuegos = datos.map((datosJuego) =>
      new Videojuego(datosJuego)
    );
    return new VideojuegosColeccion(videojuegos);
  }
}

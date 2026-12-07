import { Publicacion } from "./publicacion.js";

/**
 * Representa un videojuego de la colección.
 */
export class Videojuego extends Publicacion {
  /**
   * Crea un videojuego a partir de datos planos.
   * @param {Object} datos - Datos del videojuego.
   */
  constructor(datos) {
    super(datos.titulo, datos.genero);
    this.id = datos.id;
    this.plataforma = datos.plataforma;
    this.horasJugadas = datos.horasJugadas;
    this.valoracion = datos.valoracion;
    this.fechaInicio = datos.fechaInicio;
  }

  /**
   * Devuelve las horas jugadas almacenadas.
   * @returns {number} Horas jugadas.
   */
  get horasJugadas() {
    return this._horasJugadas;
  }

  /**
   * Establece y valida las horas jugadas.
   * @param {number} valor - Nuevas horas jugadas.
   * @returns {void}
   */
  set horasJugadas(valor) {
    if (typeof valor !== "number" || valor < 0) {
      throw new Error("Las horas jugadas no son válidas.");
    }

    this._horasJugadas = valor;
  }

  /**
   * Devuelve las horas en formato de texto.
   * @returns {string} Horas con su unidad.
   */
  get horasTexto() {
    return `${this.horasJugadas} horas`;
  }

  /**
   * Describe el videojuego con sus datos principales.
   * @returns {string} Descripción del videojuego.
   */
  descripcion() {
    return `${super.descripcion()} · ${this.plataforma}`;
  }

  /**
   * Comprueba si el videojuego es corto según un límite.
   * @param {number} limite - Máximo de horas para considerarlo corto.
   * @returns {boolean} Indica si el videojuego es corto.
   */
  esCorto(limite = 20) {
    return this.horasJugadas <= limite;
  }
}

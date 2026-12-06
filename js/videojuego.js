import { Publicacion } from "./publicacion.js";

export class Videojuego extends Publicacion {
  constructor(datos) {
    super(datos.titulo, datos.genero);
    this.id = datos.id;
    this.plataforma = datos.plataforma;
    this.horasJugadas = datos.horasJugadas;
    this.valoracion = datos.valoracion;
    this.fechaInicio = datos.fechaInicio;
  }

  get horasJugadas() {
    return this._horasJugadas;
  }

  set horasJugadas(valor) {
    if (typeof valor !== "number" || valor < 0) {
      throw new Error("Las horas jugadas no son válidas.");
    }

    this._horasJugadas = valor;
  }

  get horasTexto() {
    return `${this.horasJugadas} horas`;
  }

  descripcion() {
    return `${super.descripcion()} · ${this.plataforma}`;
  }

  esCorto(limite = 20) {
    return this.horasJugadas <= limite;
  }
}

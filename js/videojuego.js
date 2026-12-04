export class Videojuego {
  constructor(datos) {
    this.id = datos.id;
    this.titulo = datos.titulo;
    this.genero = datos.genero;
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
    return `${this.titulo} · ${this.genero} · ${this.plataforma}`;
  }
}

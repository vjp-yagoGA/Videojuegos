export class Publicacion {
  constructor(titulo, genero) {
    this.titulo = titulo;
    this.genero = genero;
  }

  descripcion() {
    return `${this.titulo} · ${this.genero}`;
  }
}

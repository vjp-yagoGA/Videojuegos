/**
 * Representa una publicación con título y género.
 */
export class Publicacion {
  /**
   * Crea una publicación.
   * @param {string} titulo - Título de la publicación.
   * @param {string} genero - Género de la publicación.
   */
  constructor(titulo, genero) {
    this.titulo = titulo;
    this.genero = genero;
  }

  /**
   * Describe la publicación.
   * @returns {string} Título y género.
   */
  descripcion() {
    return `${this.titulo} · ${this.genero}`;
  }
}

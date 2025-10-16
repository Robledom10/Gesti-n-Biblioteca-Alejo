class Publicacion {
  private __titulo: string;
  private __autor: string;
  private __anio: number;
  private __disponible: boolean;

  constructor(titulo: string, autor: string, anio: number, disponible: boolean = true) {
    this.__titulo = titulo;
    this.__autor = autor;
    this.__anio = anio;
    this.__disponible = disponible;
  }

  get getTitulo() {
    return this.__titulo;
  }

  set setTitulo(titulo: string) {
    this.__titulo = titulo;
  }

  get getAutor() {
    return this.__autor;
  }

  set setAutor(autor: string) {
    this.__autor = autor;
  }

  get getAnio() {
    return this.__anio;
  }

  set setAnio(anio: number) {
    this.__anio = anio;
  }

  get getDisponible() {
    return this.__disponible;
  }

  set setDisponible(disponible: boolean) {
    this.__disponible = disponible;
  }

  mostrarInfo(): string {
    return `"${this.getTitulo}" - ${this.getAutor} (${
      this.getAnio
    }) | Disponible: ${this.getDisponible ? "Sí" : "No"}`;
  }

  prestar(): void {
    if (!this.getDisponible) {
      console.log(`"${this.getTitulo}" no esta disponible`);
      return;
    }

    this.setDisponible = false;
    console.log(`"${this.getTitulo}" el libro ha sido prestado`);
  }

  devolver(): void {
    this.setDisponible = true;
  }
}

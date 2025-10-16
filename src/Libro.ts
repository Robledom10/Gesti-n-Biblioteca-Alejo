export class Libro extends Publicacion {
  paginas: number;
  genero: string;

  constructor(
    titulo: string,
    autor: string,
    anio: number,
    paginas: number,
    genero: string,
    disponible: boolean = true
  ) {
    super(titulo, autor, anio, disponible);
    this.paginas = paginas;
    this.genero = genero;
  }

  get getPaginas() {
    return this.paginas
  }

  get getGenero() {
    return this.genero;
  }

  mostrarInfo(): string {
    return `${this.getTitulo} - ${this.getAutor} (${this.getAnio}) paginas "${this.getPaginas}" Genero "${this.getGenero}"| Disponible: ${this.getDisponible ? "Sí" : "No"}`;
  }

  
}

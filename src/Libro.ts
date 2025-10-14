class Libro extends Publicacion {
  paginas: number;
  genero: string;

  constructor(
    titulo: string,
    autor: string,
    anio: number,
    disponible: boolean,
    paginas: number,
    genero: string
  ) {
    super(titulo, autor, anio, disponible);
    this.paginas = paginas;
    this.genero = genero;
  }
}

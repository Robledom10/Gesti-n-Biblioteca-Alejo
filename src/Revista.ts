export class Revista extends Publicacion {
    private numeroEdicion: number;
    private mesPublicacion: string

    constructor(titulo: string, autor: string, anio: number, numeroEdicion: number, mesPublicacion: string, disponible: boolean = true) {
        super(titulo, autor, anio, disponible);
        this.numeroEdicion = numeroEdicion
        this.mesPublicacion = mesPublicacion;
    }

    get getNumeroEdicion() {
        return this.numeroEdicion
    }

    get getMesPublicacion() {
        return this.mesPublicacion;
    }

    public mostrarInfo(): string {
        return `${this.getTitulo} - ${this.getAutor} (${this.getAnio}) | Edición: ${this.getNumeroEdicion} (${this.getMesPublicacion}) | Disponible: ${this.getDisponible ? "Sí" : "No"}`;
    }

}
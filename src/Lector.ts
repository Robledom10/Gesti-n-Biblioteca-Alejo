import { Usuario } from "./Usuario";

export class Lector implements Usuario {
    public nombre: string;
    public id: number;
    private prestamos: Publicacion[] = [];

    constructor(nombre: string, id: number) {
        this.nombre = nombre;
        this.id = id;
    }



    public prestarPublicacion(pub: Publicacion): void {
        if (!pub.getDisponible) {
            console.log(`${this.nombre} no puede prestar "${pub.getTitulo}" porque no está disponible.`);
            return;
        }

        pub.prestar();
        this.prestamos.push(pub);
        console.log(`${this.nombre} ha prestado "${pub.getTitulo}".`);
    }

    public devolverPublicacion(pub: Publicacion): void {
        const index = this.prestamos.indexOf(pub);
        if (index === -1) {
            console.log(`${this.nombre} no tiene "${pub.getTitulo}" prestado.`);
            return;
        }

        pub.devolver();
        this.prestamos.splice(index, 1);
        console.log(`${this.nombre} ha devuelto "${pub.getTitulo}".`);
    }

    public mostrarHistorial(): void {
        console.log(`\nHistorial de ${this.nombre}:`);
        if (this.prestamos.length === 0) {
            console.log("  No tiene publicaciones prestadas.");
        } else {
            this.prestamos.forEach(pub => {
                console.log(`  - ${pub.mostrarInfo()}`);
            });
        }
    }
}
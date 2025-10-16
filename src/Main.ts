import { Libro } from "./Libro";
import { Revista } from "./Revista";
import { Lector } from "./Lector";

console.log("Bienvenido al sistema de Biblioteca Digital\n");

// Crear publicaciones
const libro1 = new Libro("El Quijote", "Cervantes", 1605, 863, "Novela");
const libro2 = new Libro("1984", "George Orwell", 1949, 328, "Distopía");
const revista1 = new Revista("National Geographic", "Varios", 2023, 187, "Octubre");

// Crear lectores
const lector1 = new Lector("Ana", 1);
const lector2 = new Lector("Luis", 2);

// Simular préstamos y devoluciones
console.log("\n--- Préstamos ---");
lector1.prestarPublicacion(libro1);
lector1.prestarPublicacion(revista1);
lector2.prestarPublicacion(libro1); // Este debe fallar

console.log("\n--- Devoluciones ---");
lector1.devolverPublicacion(libro1);
lector2.prestarPublicacion(libro1);

console.log("\n--- Información de publicaciones ---");
console.log(libro1.mostrarInfo());
console.log(libro2.mostrarInfo());
console.log(revista1.mostrarInfo());

console.log("\n👥 --- Información de lectores ---");
lector1.mostrarHistorial();
lector2.mostrarHistorial();

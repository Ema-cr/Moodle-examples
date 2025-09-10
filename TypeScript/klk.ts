/* let mensaje: string = "Hola, Coder";
console.log(mensaje);

interface Persona {
    nombre: string;
    edad: number;
}

interface Empleado extends Persona {
    salario: number;
}


const empleado: Empleado = {
    nombre: "Sofia",
    edad: 30,
    salario: 50000
};
*/

/* ============== Union Types ================
let identificador: string | number;

identificador = "123ABC";
identificador = 123;
    ===========================================
*/ 

/* ================ Interseccion Types ======================
interface Persona {
    nombre: string;
}

interface Empleado {
    salario: number;
}

type PersonaEmpleado = Persona & Empleado;

const empleado: PersonaEmpleado = {
    nombre: "Luis",
    salario: 40000
};
    =============================================================
*/

/* ==================== Literal Types ============================

let direccion: "norte" | "sur" | "este" | "oeste";

direccion = "norte"; // valido
direccion = "noreste" // Error: noreste no es un valor permitido

*/

/* ==================== Type Aliases ==========================

type ID = string | number; 

let userId: ID;
userId = "ABC123"; //  valido
userId = 98765; // valido x2
    =============================================================
*/

function saludar(nombre: string): string {
    return `Hola, ${nombre}!`;
}

console.log(saludar("Coder"))

function sumar(a: number, b: number):
number {
    return a + b;
}

console.log(sumar(5, 3));

let sumarAnonima = function(a: number, b: number): number {
    return a + b;
}

let sumarFlecha = (a: number, b: number): number => a + b;
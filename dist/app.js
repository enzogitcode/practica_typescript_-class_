"use strict";
// vamos a "estudiar las clases en TypeScript"
// una clase es un molde para crear objetos
// una clase es un conjunto de propiedades y metodos
// una clase es un conjunto de instrucciones para crear objetos
class Persona {
    //el constructor es un metodo especial que se ejecuta cuando se crea una instancia de la clase
    constructor(nombre, edad) {
        // el this hace referencia a la instancia de la clase
        // el readonly hace que la propiedad no pueda ser modificada
        this.pais = "Argentina";
        // los modificadores de acceso controlan la visibilidad de las propiedades y metodos
        // public: la propiedad o metodo es accesible desde cualquier lugar (por defecto)
        // private: la propiedad o metodo es accesible solo desde la clase
        // protected: la propiedad o metodo es accesible desde la clase y sus subclases
        this.dni = "12345678";
        this.nombre = nombre;
        this.edad = edad;
    }
    // los metodos son funciones que pertenecen a la clase
    saludar() {
        console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años`);
    }
    // un metodo estatico se llama desde la clase y no desde la instancia
    static infoEspecie() {
        console.log(`La especie es ${this.especie}`);
    }
    //los getters y setters son metodos especiales que permiten acceder y modificar las propiedades privadas
    getDni() {
        return this.dni;
    }
    //el setter permite modificar la propiedad privada
    setDni(dni) {
        this.dni = dni;
    }
    // los getters y setters se usan para validar los datos antes de asignarlos a la propiedad privada
    //ejemplo
    setEdad(edad) {
        if (edad < 0) {
            throw new Error("La edad no puede ser negativa");
        }
        this.edad = edad;
    }
}
//en nest js se usa readonly para definir constantes
//ej 
// readonly PI: number = 3.14;
// las propiedades y metodos estaticos pertenecen a la clase y no a la instancia
// el static hace que la propiedad o metodo pertenezca a la clase y no a la instancia
Persona.especie = "Humano";
// se puede extender una clase para crear una subclase
class Empleado extends Persona {
    constructor(nombre, edad, salario) {
        super(nombre, edad); //super llama al constructor de la clase padre
        this.salario = salario;
    }
    trabajar() {
        console.log(`${this.nombre} está trabajando y gana ${this.salario}`);
    }
}
// crear una instancia de la clase
const empleado1 = new Empleado("Pedro", 25, 50000);
empleado1.saludar();
empleado1.trabajar();
console.log(empleado1.pais); //Argentina
//console.log(empleado1.dni); //Error: la propiedad dni es privada
console.log(empleado1.getDni()); //12345678
empleado1.setDni("87654321");
console.log(empleado1.getDni()); //87654321
//ejemplo de uso de metodo estatico
const persona1 = new Persona("Juan", 30);
Persona.infoEspecie();

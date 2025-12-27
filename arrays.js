// dato complejo / compuesto
// conjunto de datos
// es un tipo de dato mutable

// lista ordenada de elementos
// en colores hay tres elementos



const colores = [
    "amarillo", "azul", "rojo", "verde"
]
console.log (colores)

// en js la primer posicion es 0
// longitud de un array
// lenght -< longitud -> cantidad de elementos

console.log (colores.length)

const materiasDeudadas = ["lengua", "matematica", "historia"]

materiasDeudadas.length > 2 ? console.log ("repetis") : console.log ("puedes rendir las materias")

materiasDeudadas.push ("Ciencias naturales")

console.log(materiasDeudadas)

// push -> agrega un elemento al final del array
// unshift -> agrega un elemento al principio del array

const carrito = []

carrito.push("computadora")
carrito.unshift("teclado")
carrito.push("discos")
carrito.push("cepillo")
carrito.push("guitarra")


carrito.pop()
carrito.shift()

carrito.splice(1, 1)

console.log (carrito)

// pop -> borra simpre el ultimo elemnto del array

// shift -> borra siempre el primer elemento del array

// splice -> elimina un elemento puntual del arrays


if (carrito.length === 0) {console.log ("ve a la tienda")
} else if (carrito.length === 1) {
    console.log ("el carrito tiene 1 producto")
}


// como leer elementos de un array

const alumnos = ["anotnella", "Matias", "Fernando","Pepe","Carlos","Lando"]

const alumno3 = alumnos[2]

console.log(alumnos[1])

//accediendo a un elemento por posicion
const ultimoAlumno =alumnos[alumnos.length -1]

// tambien podemos: -> const ultimoAlumno =alumnos.at(-1)

console.log(ultimoAlumno)

if (!colores.includes("rosado")) {
    console.log ("No incluye rosado")
}
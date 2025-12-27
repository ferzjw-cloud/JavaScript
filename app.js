// programar -> generacion de sistemas automatizados//
// pensar en soluciones algoritmicas
// algoritmo es un proceso organizado y ordenado de solucionar algo

// condicional

// situacion base y posibles resultados

//


const clima = "lluvioso"

// si llueve -> console log ("Esta lloviendo, lleva paraguas")
// si no llueve -> console log ("No esta lloviendo, andá tranqui")

// {} -> scope -> zona privada

if (clima === "lluvioso") {
    console.log("Esta lloviendo, lleva paraguas")
    console.log("Voy a comprar chipa para tomar con mates")
} else {console.log("No esta lloviendo, andá tranqui")
}

const edad = 15
let estaAcompañado = true

if (edad > 16) {
    console.log("Podes ver la peli")
    } else if (edad === 15) {
        console.log ("Solo podes verla acompañado de un mayor de edad, con quien estas?")
        if (estaAcompañado === true) {
            console.log ("Estas acompañado de un mayor, podes pasar a ver la pelicula")
        } else {
            console.log ("no podes ver la peli, volvé acompañado de un mayor de edad")
        }
    } else if (edad === 14) {
        console.log ("Sos muy pequeño, podes ir a la sala de juegos")
    } else {
        console.log ("No podes ver la peli, sos menor de edad")
    }

    const tengoCarnet = false
    const multas = 0

    //CASO DE EXITO
    if (tengoCarnet) {
        console.log ("puedo conducir")
    } else {
    // CASO DE NO EXITO
        console.log ("no puedo conducir")
    }

    // SI SIRVE AND> &&
    if (tengoCarnet && multas === 0) {
        console.log ("Puedes conducir, estás en norma")
    }

    //NO SIRVE OR> ||
    if (tengoCarnet || multas === 0) {
        console.log ("Puedes conducir, estás en norma")
    }

    const vidas = 1
    const poder = 9
    const pociones = 3

    // Enfrentar al dragon final
    // Debes contar con mas de dos vidas, mas de 4 poder y debes tener un valor diferente a 7 pociones el siete es mala suerte ennuestro juego.

    // !== (diferente)

    if (vidas > 2 && poder > 4 && pociones!== 7 ) {
        console.log ("Puedes enfrentar al dragon final")
    } else {
        console.log ("No puedes enfrentar al dragon")
    }

    //----------
    // operadores logico (&& ||)
    // negacion (!) da vuelta el valor booleano

    const logueado = false

    // Es correcto que el usuario no esta logueado?
    if (!logueado) {
        console.log ("❌ Usuario deslogueado")
    } else {
        console.log ("✔️ Estas logueado")
    }

    // Operador ternario
    // condicion -> caso exito y caso no exito

    logueado === true ? console.log("Logueado") : console.log ("deslogueado")

    const color = "violeta"
    let grupo

    const n = 1243

    n % 2 === 0 ? console.log ("Es par") : console.log ("es impar")
const SEPARADOR_SUCESION = ", "

function construirSucesion(desde, hasta) {
    let sucesion = ""
    for (let numero = desde; numero <= hasta; numero++) {
        if (numero === desde) {
            sucesion = "" + numero
        } else {
            sucesion = sucesion + SEPARADOR_SUCESION + numero
        }
    }
    return sucesion
}

console.log(construirSucesion(1, 5))
console.log(construirSucesion(3, 3))
console.log(construirSucesion(5, 1))
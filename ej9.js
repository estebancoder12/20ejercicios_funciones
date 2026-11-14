function obtenerResto(dividendo, divisor) {
    let resto = dividendo;
    while (resto >= divisor) {
        resto = resto - divisor;
    }
    return resto;
}

function esMultiplo(numero, base) {
    return obtenerResto(numero, base) === 0;
}

function contarDivisores(numero) {
    let cantidad = 0;
    for (let candidato = 1; candidato <= numero; candidato++) {
        if (esMultiplo(numero, candidato)) {
            cantidad = cantidad + 1;
        }
    }
    return cantidad;
}

console.log(contarDivisores(12));
console.log(contarDivisores(7));
console.log(contarDivisores(1));
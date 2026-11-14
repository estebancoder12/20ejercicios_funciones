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

console.log(esMultiplo(10, 5));
console.log(esMultiplo(10, 3));
console.log(esMultiplo(0, 4));
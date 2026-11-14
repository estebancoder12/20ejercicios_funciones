function obtenerResto(dividendo, divisor) {
    let resto = dividendo;
    while (resto >= divisor) {
        resto = resto - divisor;
    }
    return resto;
}

console.log(obtenerResto(17, 5));
console.log(obtenerResto(20, 5));
console.log(obtenerResto(3, 7));
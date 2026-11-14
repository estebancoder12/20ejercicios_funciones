function calcularPotencia(base, exponente) {
    let resultado = 1;
    for (let i = 0; i < exponente; i++) {
        resultado = resultado * base;
    }
    return resultado;
}

console.log(calcularPotencia(2, 10));
console.log(calcularPotencia(3, 3));
console.log(calcularPotencia(7, 1));
console.log(calcularPotencia(5, 0));
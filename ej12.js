const calcularFactorial = (n) => {
    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado = resultado * i;
    }
    return resultado;
};

console.log(calcularFactorial(0));
console.log(calcularFactorial(5));
console.log(calcularFactorial(10));
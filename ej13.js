const calcularFibonacci = (posicion) => {
    let actual = 0;
    let siguiente = 1;
    for (let i = 0; i < posicion; i++) {
        const suma = actual + siguiente;
        actual = siguiente;
        siguiente = suma;
    }
    return actual;
};

console.log(calcularFibonacci(0));
console.log(calcularFibonacci(1));
console.log(calcularFibonacci(7));
console.log(calcularFibonacci(10));
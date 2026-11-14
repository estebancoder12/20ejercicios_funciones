const DIVISOR_PAR = 2;

function esPar(numero) {
    return numero % DIVISOR_PAR === 0;
}

console.log(esPar(4));
console.log(esPar(7));
console.log(esPar(0));
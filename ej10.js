const CANTIDAD_DIVISORES_PRIMO = 2;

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

function esPrimo(numero) {
    return contarDivisores(numero) === CANTIDAD_DIVISORES_PRIMO;
}

function iniciar() {
    const numero = Number(prompt("Ingresá un número"));
    let mensaje = "El " + numero + " tiene " + contarDivisores(numero) + " divisores y ";

    if (esPrimo(numero)) {
        mensaje = mensaje + "es primo.";
    } else {
        mensaje = mensaje + "no es primo.";
    }

    alert(mensaje);
}

console.log(esPrimo(2));
console.log(esPrimo(13));
console.log(esPrimo(12));
console.log(esPrimo(1));

iniciar();
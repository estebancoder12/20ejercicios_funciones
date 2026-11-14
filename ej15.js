const DIVISOR_MITAD = 2;

const tieneAntiguedadAlta = (edad, antiguedad) => antiguedad > edad / DIVISOR_MITAD;

console.log(tieneAntiguedadAlta(30, 20));
console.log(tieneAntiguedadAlta(40, 10));
console.log(tieneAntiguedadAlta(30, 15));
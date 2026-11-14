const DIVISOR_MITAD = 2;
const TURNO_NOCTURNO = "N";

const tieneAntiguedadAlta = (edad, antiguedad) => antiguedad > edad / DIVISOR_MITAD;

const esTurnoNocturno = (turno) => turno === TURNO_NOCTURNO;

console.log(esTurnoNocturno("N"));
console.log(esTurnoNocturno("M"));
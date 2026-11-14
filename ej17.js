const DIVISOR_MITAD = 2;
const TURNO_NOCTURNO = "N";
const BONO_BASE = 500;
const PORCENTAJE_EXTRA_ANTIGUEDAD = 0.1;
const PORCENTAJE_EXTRA_NOCTURNO = 0.05;

const tieneAntiguedadAlta = (edad, antiguedad) => antiguedad > edad / DIVISOR_MITAD;

const esTurnoNocturno = (turno) => turno === TURNO_NOCTURNO;

const calcularBonoChofer = (edad, antiguedad, turno) => {
    let bono = BONO_BASE;
    if (tieneAntiguedadAlta(edad, antiguedad)) {
        bono = bono + BONO_BASE * PORCENTAJE_EXTRA_ANTIGUEDAD;
    }
    if (esTurnoNocturno(turno)) {
        bono = bono + BONO_BASE * PORCENTAJE_EXTRA_NOCTURNO;
    }
    return bono;
};

console.log(calcularBonoChofer(40, 10, "T"));
console.log(calcularBonoChofer(30, 20, "M"));
console.log(calcularBonoChofer(35, 5, "N"));
console.log(calcularBonoChofer(28, 20, "N"));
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

const calcularPromedio = (suma, cantidad) => suma / cantidad;

console.log(calcularPromedio(90, 3));
console.log(calcularPromedio(35, 1));
const DIVISOR_MITAD = 2;
const TURNO_NOCTURNO = "N";
const BONO_BASE = 500;
const PORCENTAJE_EXTRA_ANTIGUEDAD = 0.1;
const PORCENTAJE_EXTRA_NOCTURNO = 0.05;
const TURNO_MANANA = "M";
const TURNO_TARDE = "T";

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

const obtenerTurnoMasJoven = (promManana, promTarde, promNoche) => {
    let turnoMasJoven = TURNO_NOCTURNO;
    if (promManana <= promTarde) {
        if (promManana <= promNoche) {
            turnoMasJoven = TURNO_MANANA;
        }
    } else if (promTarde <= promNoche) {
        turnoMasJoven = TURNO_TARDE;
    }
    return turnoMasJoven;
};

console.log(obtenerTurnoMasJoven(30, 35, 28));
console.log(obtenerTurnoMasJoven(26, 35, 40));
console.log(obtenerTurnoMasJoven(33, 29, 31));
console.log(obtenerTurnoMasJoven(30, 30, 30));
const DIVISOR_MITAD = 2;
const TURNO_NOCTURNO = "N";
const BONO_BASE = 500;
const PORCENTAJE_EXTRA_ANTIGUEDAD = 0.1;
const PORCENTAJE_EXTRA_NOCTURNO = 0.05;
const TURNO_MANANA = "M";
const TURNO_TARDE = "T";
const SALTO_DE_LINEA = "\n";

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

const armarReporte = (bonoTotal, turnoMasJoven) =>
    "Bono total: $" + bonoTotal +
    SALTO_DE_LINEA +
    "Turno con choferes más jóvenes: " + turnoMasJoven;

const iniciar = () => {
    let bonoTotal = 0;
    let sumaEdadManana = 0;
    let cantidadManana = 0;
    let sumaEdadTarde = 0;
    let cantidadTarde = 0;
    let sumaEdadNoche = 0;
    let cantidadNoche = 0;
    let hayMasChoferes = true;

    while (hayMasChoferes) {
        const edad = Number(prompt("Ingresá la edad del chofer"));
        const antiguedad = Number(prompt("Ingresá la antigüedad del chofer"));
        const turno = prompt("Ingresá el turno del chofer (M, T o N)");

        bonoTotal = bonoTotal + calcularBonoChofer(edad, antiguedad, turno);

        if (turno === TURNO_MANANA) {
            sumaEdadManana = sumaEdadManana + edad;
            cantidadManana = cantidadManana + 1;
        } else if (turno === TURNO_TARDE) {
            sumaEdadTarde = sumaEdadTarde + edad;
            cantidadTarde = cantidadTarde + 1;
        } else if (turno === TURNO_NOCTURNO) {
            sumaEdadNoche = sumaEdadNoche + edad;
            cantidadNoche = cantidadNoche + 1;
        }

        hayMasChoferes = confirm("¿Deseás ingresar otro chofer?");
    }

    const promManana = calcularPromedio(sumaEdadManana, cantidadManana);
    const promTarde = calcularPromedio(sumaEdadTarde, cantidadTarde);
    const promNoche = calcularPromedio(sumaEdadNoche, cantidadNoche);
    const turnoMasJoven = obtenerTurnoMasJoven(promManana, promTarde, promNoche);

    alert(armarReporte(bonoTotal, turnoMasJoven));
};

console.log(armarReporte(1625, "N"));

iniciar();
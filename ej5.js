const GENERO_FEMENINO = "F";
const GENERO_MASCULINO = "M";
const EDAD_JUBILACION_MUJER = 60;
const EDAD_JUBILACION_HOMBRE = 65;

function estaEnEdadDeJubilarse(edad, genero) {
    let puedeJubilarse = false;
    if (genero === GENERO_FEMENINO) {
        puedeJubilarse = edad >= EDAD_JUBILACION_MUJER;
    } else if (genero === GENERO_MASCULINO) {
        puedeJubilarse = edad >= EDAD_JUBILACION_HOMBRE;
    }
    return puedeJubilarse;
}

console.log(estaEnEdadDeJubilarse(60, "F"));
console.log(estaEnEdadDeJubilarse(59, "F"));
console.log(estaEnEdadDeJubilarse(64, "M"));
console.log(estaEnEdadDeJubilarse(65, "M"));
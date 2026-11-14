const LIMITE_TABLA = 10;
const SEPARADOR_DE_LINEA = "\n";

const construirTablaDelNumero = (numero) => {
    let tabla = "";
    for (let multiplicador = 1; multiplicador <= LIMITE_TABLA; multiplicador++) {
        if (multiplicador > 1) {
            tabla = tabla + SEPARADOR_DE_LINEA;
        }
        tabla = tabla + numero + " x " + multiplicador + " = " + numero * multiplicador;
    }
    return tabla;
};

console.log(construirTablaDelNumero(3));
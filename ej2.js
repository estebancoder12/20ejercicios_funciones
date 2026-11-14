function construirLinea(cantidad, simbolo) {
    let linea = ""
    for (let i = 0; i < cantidad; i++) {
        linea = linea + simbolo;
    }
    return linea
}

console.log(construirLinea(5, "*"))
console.log(construirLinea(3, "-"))
console.log(construirLinea(0, "#"))
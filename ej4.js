const SUELDO_FIJO = 14000;
const PORCENTAJE_COMISION = 0.16;

function calcularSueldoVendedor(valorUnitario, cantidad) {
    const montoTotal = valorUnitario * cantidad;
    return SUELDO_FIJO + montoTotal * PORCENTAJE_COMISION;
}

console.log(calcularSueldoVendedor(1000, 10));
console.log(calcularSueldoVendedor(50, 100));
console.log(calcularSueldoVendedor(0, 0));
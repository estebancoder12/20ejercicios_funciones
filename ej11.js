const IVA = 0.21;

const calcularPrecioConIVA = (precio) => precio + precio * IVA;

console.log(calcularPrecioConIVA(100));
console.log(calcularPrecioConIVA(1000));
console.log(calcularPrecioConIVA(0));

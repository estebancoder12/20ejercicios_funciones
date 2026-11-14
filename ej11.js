const RELACION_ESCALA = 1.8;
const DESFASE_FAHRENHEIT = 32;

const convertirCelsiusAFahrenheit = (celsius) => celsius * RELACION_ESCALA + DESFASE_FAHRENHEIT;

console.log(convertirCelsiusAFahrenheit(0));
console.log(convertirCelsiusAFahrenheit(25));
console.log(convertirCelsiusAFahrenheit(100));
console.log(convertirCelsiusAFahrenheit(-40));
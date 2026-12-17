
const { generarVentasNo } = require("./generador");

const { clientesRecurrentes } = require("./analitica");

const cantidades = [1000, 2000, 4000, 8000, 16000];

let resultados = [];
for (const n of cantidades) {
    const ventas = generarVentasNo(n);
    let inicio = Date.now();
    console.time("ventas " + n);
    clientesRecurrentes(ventas);
    console.timeEnd("ventas " + n);
    let tiempo = Date.now() - inicio;
    resultados.push({
        ventas: n,
        tiempo: tiempo + " ms"
    });
}
console.table(resultados);

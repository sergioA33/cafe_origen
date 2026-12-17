
const { generarVentasNo } = require("./generador");

const {
    totalVendidoContador,
    ventaMayorContador,
    totalPorCiudadContador
} = require("./analitica");

function primeraVenta(ventas) {
    return ventas[0];
}

const cantidades = [100, 1000, 10000, 100000];

let resultados = [];

for (const n of cantidades) {
    const ventas = generarVentasNo(n);

    let contadorTotal = { operaciones: 0 };
    let contadorMayor = { operaciones: 0 };
    let contadorCiudad = { operaciones: 0 };

    totalVendidoContador(ventas, contadorTotal);
    ventaMayorContador(ventas, contadorMayor);
    totalPorCiudadContador(ventas, contadorCiudad);

    resultados.push({
        ventas: n,
        totalVendido: contadorTotal.operaciones,
        ventaMayor: contadorMayor.operaciones,
        totalPorCiudad: contadorCiudad.operaciones,
        primeraVenta: 1
    });
}

console.table(resultados);



const { ventas } = require("./datos");
const {
    totalVendido,
    totalUnidades,
    ventaMayorValor,
    ventasDeCiudad,
    promedioPorVenta,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require("./analitica");

console.log("total vendido:");
console.log(totalVendido(ventas));

console.log("unidades vendidas:");
console.log(totalUnidades(ventas));

console.log("venta mayor:");
console.log(ventaMayorValor(ventas));

console.log("ventas de medellin:");
console.table(ventasDeCiudad(ventas, "Medellín"));

console.log("promedio por venta:");
console.log(promedioPorVenta(ventas));

console.log("pruebas con una venta:");
console.log(totalVendido([ventas[0]]));
console.log(totalUnidades([ventas[0]]));
console.log(ventaMayorValor([ventas[0]]));
console.log(promedioPorVenta([ventas[0]]));

console.log("pruebas con arreglo vacio:");
console.log(totalVendido([]));
console.log(totalUnidades([]));
console.log(ventaMayorValor([]));
console.log(ventasDeCiudad([], "Medellín"));
console.log(promedioPorVenta([]));

const {
    ventasValidas,
    resumenVentas,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    mejorSemanaBruta,
    mejorSemana,
      parMasCercano
} = require("./analitica");

console.log("ventas validas:");
console.table(ventasValidas(ventas));

console.log("resumen de ventas:");
console.table(resumenVentas(ventas));

console.log("total por ciudad:");
console.log(totalPorCiudad(ventas));

console.log("unidades por producto:");
console.log(unidadesPorProducto(ventas));

console.log("top 3 productos:");
console.log(topProductosPorValor(ventas, 3));

const { generarVentasNo } = require("./generador");
console.log("clientes recurrentes originales:");
console.log(clientesRecurrentes(ventas));

console.log("clientes recurrentes con Set:");
console.log(clientesRecurrentesSet(ventas));

console.log("clientes recurrentes con Map:");
console.log(clientesRecurrentesMap(ventas));

const ventasPrueba = generarVentasNo(5000);
console.log("prueba con 5000 ventas:");
console.log(clientesRecurrentesSet(ventasPrueba).sort());
console.log(clientesRecurrentesMap(ventasPrueba).sort());



const cantidadesMedicion = [1000, 10000, 100000];

for (const n of cantidadesMedicion) {
    const datosMedicion = generarVentasNo(n);
    console.log("medicion con", n, "ventas:");
    if (n <= 10000) {
        console.time("original " + n);
        clientesRecurrentes(datosMedicion);
        console.timeEnd("original " + n);
    }
    console.time("Set " + n);
    clientesRecurrentesSet(datosMedicion);
    console.timeEnd("Set " + n);

    console.time("Map " + n);
    clientesRecurrentesMap(datosMedicion);
    console.timeEnd("Map " + n);
}

const { catalogo } = require("./catalogo");
const { comboRegalo, comboRegaloMap } = require("./analitica");

console.log("combo de 87.000:");
console.log(comboRegaloMap(catalogo, 87000));

console.log("combo de 61.000:");
console.log(comboRegaloMap(catalogo, 61000));

console.log("combo de 50.000:");
console.log(comboRegaloMap(catalogo, 50000));

console.log("producto estrella por ciudad:");
console.log(productoEstrellaPorCiudad(ventas));

console.log("primer cliente unico:");
console.log(primerClienteUnico(ventas));

console.log("prueba con ventas vacias:");
console.log(productoEstrellaPorCiudad([]));
console.log(primerClienteUnico([]));


const ventasDiarias = [
320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

console.log("semana por fuerza bruta:");
console.log(mejorSemanaBruta(ventasDiarias, 7));

console.log("semana optimizada:");
console.log(mejorSemana(ventasDiarias, 7));


const diasGenerados = Array.from(
    { length: 100000 },
    () => Math.floor(Math.random() * 1000)
);

console.time("fuerza bruta");
const resultadoBruto = mejorSemanaBruta(diasGenerados, 7);
console.timeEnd("fuerza bruta");
console.time("ventana deslizante");
const resultadoOptimizado = mejorSemana(diasGenerados, 7);
console.timeEnd("ventana deslizante");
console.log("resultados iguales:",
    JSON.stringify(resultadoBruto) === JSON.stringify(resultadoOptimizado)
);



const preciosOrdenados = [...catalogo].sort((a, b) => a.precio - b.precio);
console.log("presupuesto de 100.000:");
console.log(parMasCercano(preciosOrdenados, 100000));
console.log("presupuesto de 140.000:");
console.log(parMasCercano(preciosOrdenados, 140000));
console.log("presupuesto de 40.000:");
console.log(parMasCercano(preciosOrdenados, 40000));
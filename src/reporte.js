const { ventas: ventasIniciales } = require("./datos");
const { generarVentasNo } = require("./generador");
const { catalogo } = require("./catalogo");
const { ventasDiarias } = require("./ventasDiarias");
const {
    ventasValidas,
    resumenVentas,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
     comboRegaloMap,
    primerClienteUnico,
    mejorSemana
} = require("./analitica");

let ventas = ventasIniciales;
const cantidad = Number(process.argv[2]);

if (cantidad > 0) {
    ventas = generarVentasNo(cantidad);
}
console.log("REPORTE DE CAFE ORIGEN");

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

console.log("cantidad de ventas originales:");
console.log(ventas.length);

console.log("prueba de inmutabilidad:");

if (ventas.length === 12) {
    console.log("cantidad de ventas: OK");
} else {
 console.log("cantidad de ventas: DIFERENTE");
}
console.table(ventas);
console.log("total de ventas originales:", ventas.length);


console.log("clientes recurrentes:");
console.log(clientesRecurrentesSet(ventas));

console.log("producto estrella por ciudad:");
console.log(productoEstrellaPorCiudad(ventas));

console.log("combo de regalo:");
console.log(comboRegaloMap(require("./catalogo").catalogo, 87000));

console.log("primer cliente unico:");
console.log(primerClienteUnico(ventas));

console.log("mejor semana:");
console.log(mejorSemana(ventasDiarias, 7));
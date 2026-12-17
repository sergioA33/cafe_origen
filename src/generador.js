
function generarVentasNo(n) {
    const productos = [
        { producto: "Origen Huila 500 g", precio: 42000 },
        { producto: "Origen Nariño 250 g", precio: 26000 },
        { producto: "Prensa francesa", precio: 95000 },
        { producto: "Origen Sierra 500 g", precio: 45000 },
        { producto: "Molino manual", precio: 120000 }
    ];

    const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

    const numeroClientes = Math.max(1, Math.floor(n / 3));

    let ventas = [];

    for (let i = 0; i < n; i++) {
        let producto = productos[Math.floor(Math.random() * productos.length)];
        let ciudad = ciudades[Math.floor(Math.random() * ciudades.length)];
        let cliente = Math.floor(Math.random() * numeroClientes) + 1;
        let cantidad = Math.floor(Math.random() * 5) + 1;

        ventas.push({
            id: i + 1,
            fecha: "2026-09-01",
            cliente: "C" + String(cliente).padStart(2, "0"),
            producto: producto.producto,
            ciudad: ciudad,
            cantidad: cantidad,
            precio: producto.precio
        });
    }

    return ventas;
}

module.exports = { generarVentasNo };


function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total = total + valorVenta(venta);
        }
    }

    return total;
}

function totalUnidades(ventas) {
    let unidades = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            unidades = unidades + venta.cantidad;
        }
    }

    return unidades;
}

function ventaMayorValor(ventas) {
    let mayor = null;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
                mayor = venta;
            }
        }
    }

    return mayor;
}

function ventasDeCiudad(ventas, ciudad) {
    let resultado = [];

    for (const venta of ventas) {
        if (
            venta.cantidad > 0 &&
            venta.ciudad.trim().toLowerCase() === ciudad.trim().toLowerCase()
        ) {
            resultado.push(venta);
        }
    }

    return resultado;
}

function promedioPorVenta(ventas) {
    let total = 0;
    let contador = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total = total + valorVenta(venta);
            contador = contador + 1;
        }
    }

    if (contador === 0) {
        return 0;
    }

    return total / contador;
}

function ventasValidas(ventas) {
    return ventas.filter(venta => venta.cantidad > 0);
}
function resumenVentas(ventas) {
    let validas = ventasValidas(ventas);

    return validas.map(venta => ({
        id: venta.id,
        producto: venta.producto,
        ciudad: venta.ciudad.trim().toLowerCase(),
        total: venta.cantidad * venta.precio
    }));
}
function totalPorCiudad(ventas) {
    return ventasValidas(ventas).reduce((totales, venta) => {
        let ciudad = venta.ciudad.trim().toLowerCase();

        if (totales[ciudad] === undefined) {
            totales[ciudad] = 0;
        }

        totales[ciudad] += venta.cantidad * venta.precio;

        return totales;
    }, {});
}

function unidadesPorProducto(ventas) {
    return ventasValidas(ventas).reduce((unidades, venta) => {
        let producto = venta.producto;

        if (unidades[producto] === undefined) {
            unidades[producto] = 0;
        }

        unidades[producto] += venta.cantidad;

        return unidades;
    }, {});
}

function topProductosPorValor(ventas, k) {
    let totales = ventasValidas(ventas).reduce((resultado, venta) => {
        let producto = venta.producto;

        if (resultado[producto] === undefined) {
            resultado[producto] = 0;
        }

        resultado[producto] += venta.cantidad * venta.precio;

        return resultado;
    }, {});

    let productos = [...Object.entries(totales)];

    productos.sort((a, b) => b[1] - a[1]);

    return productos.slice(0, k).map(producto => producto[0]);
}


function totalVendidoContador(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        contador.operaciones++;

        if (venta.cantidad > 0) {
            total += venta.cantidad * venta.precio;
        }
    }

    return total;
}

function ventaMayorContador(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
        contador.operaciones++;

        if (venta.cantidad > 0) {
            if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
                mayor = venta;
            }
        }
    }

    return mayor;
}

function totalPorCiudadContador(ventas, contador) {
    let totales = {};

    for (const venta of ventas) {
        contador.operaciones++;

        let ciudad = venta.ciudad.trim().toLowerCase();

        if (totales[ciudad] === undefined) {
            totales[ciudad] = 0;
        }

        totales[ciudad] += valorVenta(venta);
    }

    return totales;
}



function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudades = ventas.map(venta => venta.ciudad.trim().toLowerCase());
    const ventasCiudad = ventas.filter((venta, index) => {
        return ciudades[index] === ciudad.trim().toLowerCase();
    });

    const valores = ventasCiudad.map(venta => venta.cantidad * venta.precio);
    return valores.reduce((total, valor) => total + valor, 0);
}
function totalCiudadUnaPasada(ventas, ciudad) {
    let total = 0;
    let ciudadBuscada = ciudad.trim().toLowerCase();
    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === ciudadBuscada) {
            total += venta.cantidad * venta.precio;
        }
    }
    return total;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    }

    return [...recurrentes];
}
function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        if (compras.has(venta.cliente)) {
            compras.set(venta.cliente, compras.get(venta.cliente) + 1);
        } else {
            compras.set(venta.cliente, 1);
        }
    }

    return compras;
}
function clientesRecurrentesMap(ventas) {
    const compras = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

function comboRegalo(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }
    return null;
}

function comboRegaloMap(catalogo, valor) {
    const vistos = new Map();

    for (const producto of catalogo) {
        let complemento = valor - producto.precio;
        if (vistos.has(complemento)) {
            return [vistos.get(complemento), producto];
        }
        vistos.set(producto.precio, producto);
    }
    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const ciudades = new Map();

    for (const venta of ventas) {
        let ciudad = venta.ciudad.trim().toLowerCase();
        let producto = venta.producto;

        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, new Map());
        }
        let productos = ciudades.get(ciudad);

        if (productos.has(producto)) {
            productos.set(producto, productos.get(producto) + 1);
        } else {
            productos.set(producto, 1);
        }
    }

    let resultado = {};

    for (const [ciudad, productos] of ciudades) {
        let mayor = 0;
        let estrella = "";

        for (const [producto, cantidad] of productos) {
            if (cantidad > mayor) {
                mayor = cantidad;
                estrella = producto;
            }
        }

        resultado[ciudad] = estrella;
    }
    return resultado;
}

function primerClienteUnico(ventas) {
    const clientes = new Map();
    for (const venta of ventas) {
        if (clientes.has(venta.cliente)) {
            clientes.set(venta.cliente, clientes.get(venta.cliente) + 1);
        } else {
            clientes.set(venta.cliente, 1);
        }
    }
    for (const venta of ventas) {
        if (clientes.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }
    return null;
}

function mejorSemanaBruta(dias, k) {
    let mayor = 0;
    let inicio = 0;
    for (let i = 0; i <= dias.length - k; i++) {
        let total = 0;
        for (let j = i; j < i + k; j++) {
            total += dias[j];
        }
        if (total > mayor) {
         mayor = total;
         inicio = i;
        }
    }
    return {
        total: mayor,
        diaInicio: inicio + 1
    };
}
function mejorSemana(dias, k) {
    if (k > dias.length || k <= 0) {
        return null;
    }
    let total = 0;
    for (let i = 0; i < k; i++) {
        total += dias[i];
    }
    let mayor = total;
    let inicio = 0;
    for (let i = k; i < dias.length; i++) {
        total = total + dias[i] - dias[i - k];
        if (total > mayor) {
        mayor = total;
         inicio = i - k + 1;
        }
    }
    return {
        total: mayor,
        diaInicio: inicio + 1
  };
}


function parMasCercano(precios, presupuesto) {
    let izquierda = 0;
    let derecha = precios.length - 1;
    let mejor = null;
    let mayor = 0;
    while (izquierda < derecha) {
        let suma = precios[izquierda].precio + precios[derecha].precio;
        if (suma <= presupuesto && suma > mayor) {
            mayor = suma;
            mejor = [precios[izquierda], precios[derecha]];
        }
        if (suma > presupuesto) {
         derecha--;
        } else {
          izquierda++;
        }
    }
    return mejor;
}
module.exports = {
    valorVenta,
    totalVendido,
    totalUnidades,
    ventaMayorValor,
    ventasDeCiudad,
    promedioPorVenta,
    ventasValidas,
    resumenVentas,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    totalVendidoContador,
    ventaMayorContador,
    totalPorCiudadContador,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
     comboRegaloMap,
   primerClienteUnico,
    mejorSemana
};

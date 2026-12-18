
------mini reto 1 -----
diccionario de datos:

 id: number, numero que identifica cada venta
 fecha: string, fecha en que se hizo la venta
 cliente: string, codigo del cliente
 producto: string, nombre del producto
 ciudad: string, ciudad donde se hizo la venta
 cantidad: number, cantidad de productos vendidos
 precio: number, precio del producto

-----caso de bordes-----

En el registro 5 la ciudad aparece como medellin en minuscula. 
Mi decision es corregirla mas adelante para que todas las ciudades
tengan el mismo formato.

En el registro 8 la cantidad aparece en 0. Mi decision es revisar
ese dato porque no hubo productos vendidos.

Algunos clientes aparecen varias veces, como C01 y C02. Mi decision es
dejar esos datos porque un mismo cliente puede comprar varias veces.

---------mini reto 2--------
 plan de trabajo

patrones y resultado

totalVendido(ventas):
-patron usado: acumulador y filtro.
-resultado con todas las ventas: 985000.
-resultado con una venta: 84000.
-resultado con arreglo vacio: 0.

totalUnidades(ventas):
patron usado: acumulador y filtro.
-resultado con todas las ventas: 21.
-resultado con una venta: 2.
-resultado con arreglo vacio: 0.

ventaMayorValor(ventas):
patron usado: maximo y filtro.
-resultado con todas las ventas: 168000, id 10.
-resultado con una venta: 84000, id 1.
-resultado con arreglo vacio: null.

ventasDeCiudad(ventas, ciudad):
patron usado: filtro manual y comparacion de texto.
-resultado con medellin: 4 registros.
-resultado con una venta: devuelve esa venta si -pertenece a la ciudad buscada.
-resultado con arreglo vacio: [].

promedioPorVenta(ventas):
patron usado: acumulador y contador.
resultado con todas las ventas: 89545.45.
resultado con una venta: 84000.
resultado con arreglo vacio: 0.
trazas manuales

total vendido:
-se sumaron los valores de las 12 ventas.
-resultado final: 985000.

promedio por venta:
-se sumaron las ventas validas: 985000.
-se contaron 11 ventas validas.
-operacion: 985000 / 11.
-resultado final: 89545.45.

--------mini reto 3----

en este mini reto trabaje con cinco funciones nuevas para organizar y analizar las ventas de cafe Origen ,primero hice la funcion ventasValidas, que revisa las ventas y deja solamente las que tienen una cantidad mayor que cero. Después hice resumenVentas, que toma esas ventas y muestra informacion mas corta con el id, el producto, la ciudad y el total de cada venta.
luego trabaje con totalPorCiudad, que agrupa las ventas por ciudad y suma el dinero que se vendio en cada una. tambien hice unidadesPorProducto, que permite saber cuántas unidades se vendieron de cada producto.
Por ultimo, hice topProductosPorValor, que organiza los productos segun el dinero que generaron y muestra los tres que tuvieron mayores ventas.


--------mini reto 4-------
En este minirreto cree el archivo reporte.js para ejecutar las funciones de los retos anteriores y mostrar los resultados de las ventas.

Al ejecutar el reporte no aparecieron errores y pude revisar las ventas validas, el resumen, los totales por ciudad, las unidades por producto y los tres productos que mas dinero generaron.

Tambien comprobe que el arreglo original conservara sus 12 ventas.

----------mino reto  5-------
En este minirreto cree el archivo generador.js para generar ventas automaticamente con diferentes productos, ciudades y clientes.

tambien agregue tres funciones que cuentan las operaciones que realizan al revisar las ventas. Luego cree medir.js para probarlas con 100, 1.000, 10.000 y 100.000 ventas.

complejidad big o

totalVendidoContador: O(n), porque revisa todas las ventas.

ventaMayorContador: O(n), porque busca la venta de mayor valor.

totalPorCiudadContador: O(n), porque suma las ventas por ciudad.

primeraVenta: O(1), porque obtiene directamente la primera venta.

-----------mini reto 6----------

n este minirreto cree la funcion clientesRecurrentes, que permite encontrar los clientes que han comprado mas de una vez.
La funcion utiliza dos ciclos para comparar los clientes y tambien usa includes para revisar si ya fueron agregados.
Al probarla con las ventas originales, encontro los clientes C01, C02 y C03.

medicion de tiempos

1.000 ventas: 5,063 ms.
2.000 ventas: 13,422 ms.
4.000 ventas: 43,93 ms.
8.000 ventas: 200,267 ms.
16.000 ventas: 797,107 ms.
100.000 ventas: 38,715 segundos.

Al duplicar la cantidad de ventas, el tiempo aumenta bastante. Esto se relaciona con O(n²), porque se realizan muchas comparaciones entre las ventas. El uso de includes tambien agrega trabajo.

----------mini reto 7 --------

En este minirreto compare dos formas de calcular las ventas de una ciudad.
La primera utiliza map, filter y reduce. La segunda utiliza un solo ciclo for...of.
Con 10.000 ventas, las dos funciones dieron el mismo resultado: 486058000.
La version con metodos realiza cuatro recorridos completos y crea tres arreglos nuevos. La version de una pasada realiza un recorrido y no crea arreglos intermedios.

Las dos tienen complejidad O(n) en tiempo, porque las constantes no se tienen en cuenta en Big O. En memoria, la primera es O(n) y la segunda O(1).
Decidi dejar la version de una pasada porque utiliza menos memoria y realiza menos recorridos.

---------mini reto 9--------

en este minirreto trabaje en mejorar la forma de encontrar los clientes que compran mas de una vez.

1 entender el problema

primero revise lo que hacia la funcion y entendi que necesitaba encontrar los clientes que aparecian varias veces en las ventas.

2 ejemplos

con las ventas que tenia desde el inicio, los clientes que se repetian eran C01, C02 y C03. tambien tuve en cuenta que podia no haber ventas o que ningun cliente se repitiera.

3 primera forma de hacerlo

al principio la funcion comparaba los clientes usando dos ciclos. funcionaba bien, pero al probar con mas ventas se demoraba mucho.

4 buscar una mejor forma

despues hice dos nuevas versiones. una usando Set y otra usando Map. la idea era evitar tantas comparaciones y encontrar los clientes repetidos de una forma mas sencilla.

5 pruebas y resultados

probe las tres versiones con las ventas originales y con 5.000 ventas generadas. todas encontraron los mismos clientes.

tambien medi cuanto tardaba cada una:
![pruebas de clientes recurrentes](img/minirreto9.png)

la version original no la probe con 100.000 ventas porque podia tardar demasiado.


--------mini reto 10 ---------
En este minirreto trabaje con el catalogo de productos y sus precios.

Primero hice una funcion para buscar dos productos que sumaran el valor de una tarjeta de regalo. Empece con dos ciclos y despues hice otra version usando Map, que permite encontrar la combinacion mas rapido
Tambien hice una funcion para encontrar el producto mas vendido en cada ciudad y otra para encontrar el primer cliente que compro una sola vez

Realice varias pruebas y los resultados fueron correctos. Para la tarjeta de 87.000 encontre el cafe Huila de 500 g y el Sierra de 500 g. Para 61.000 encontre el Nariño de 250 g y la taza de ceramica. Con 50.000 no encontro ninguna combinacion.

El primer cliente unico fue C04 y tambien pude encontrar el producto estrella de cada ciudad.

Con este ejercicio aprendi a usar Map para buscar precios y contar productos sin tener que repetir tantos recorridos.

-----------mini reto 11--------
En este ejercicio trabaje con las ventas de septiembre para encontrar la mejor semana, tomando siete dias seguidos.
Primero hice una funcion que suma cada grupo de siete dias desde cero. Despues hice otra version usando ventana deslizante, que aprovecha la suma anterior para trabajar mas rapido.
Las dos funciones encontraron el mismo resultado: la mejor semana empieza el dia 24 y tiene un total de 3670.
Tambien hice una prueba con 100.000 dias generados al azar. Los resultados fueron iguales, pero la ventana deslizante tardo menos tiempo: la fuerza bruta tardo 2.091 ms y la optimizada 1.216 ms.
Para la segunda parte hice una funcion que busca dos productos que se acerquen lo mas posible a un presupuesto sin pasarse. Para esto ordene los precios y use dos punteros, uno al inicio y otro al final.

Realice pruebas con tres presupuestos:

100.000: filtros de papel y Huila de 1 kg, para un total de 97.000.

140.000: Sierra de 500 g y prensa francesa, para un total de 140.000.

40.000: no encontro una combinacion y devolvio null.

--------mini reto 12----------
n este ultimo minirreto reuni las funciones que fui creando durante los ejercicios anteriores para completar el reporte de Cafe Origen.

Actualice el archivo reporte.js para mostrar los resultados de las ventas, los clientes recurrentes, el producto mas vendido por ciudad, las combinaciones de productos para las tarjetas de regalo, el primer cliente unico y la mejor semana de ventas.
Tambien prepare el reporte para trabajar con las 12 ventas iniciales o con una cantidad de ventas generadas desde la terminal. Por ejemplo, puedo ejecutar el programa con 1000 o 100000 ventas.


# informe de rendimiento - cafe origen v0.2

## 1. objetivo

en este documento voy a explicar como trabajan las funciones de cafe origen, cuanta memoria usan y que pasa cuando aumenta la cantidad de ventas.
## tabla de rendimiento

![tabla de rendimiento](img/tabla-rendimiento.png)

## 3. proyeccion para 1.000.000 de ventas

cuando aumenta la cantidad de ventas, algunas funciones necesitan hacer mas trabajo.

- las funciones O(1) mantienen casi el mismo trabajo.
- las funciones O(n) revisan los datos una vez.
- `totalCiudadCadena` hace cuatro recorridos y crea tres arreglos.
- `totalCiudadUnaPasada` hace un solo recorrido y usa menos memoria.
- `topProductosPorValor` necesita ordenar los productos despues de sumarlos.
- `clientesRecurrentes` es la funcion que mas preocupa porque compara muchas ventas entre si.

con 100.000 ventas, `clientesRecurrentes` tardo 38,715 segundos. usando ese resultado, se calcula que con 1.000.000 de ventas podria tardar cerca de 64,5 minutos.

para las demas funciones no tenemos tiempos exactos en milisegundos, por eso no voy a inventar esos resultados. sabemos que las funciones O(n) tienen que revisar mas datos cuando aumenta el numero de ventas.

## 4. riesgos

de mayor a menor riesgo:

1. `clientesRecurrentes`: es la que mas puede tardar porque tiene dos ciclos y usa includes para buscar clientes.
2. `topProductosPorValor`: tiene que organizar los productos por el dinero que generan.
3. funciones que crean arreglos y objetos: pueden usar mas memoria cuando hay muchas ventas.
4. `totalCiudadCadena`: recorre varias veces la informacion y crea arreglos nuevos.
5. funciones de una sola pasada: revisan los datos una vez y usan poca memoria.
6. funciones O(1): hacen un trabajo pequeño que no depende de la cantidad de ventas.

el riesgo se organizo teniendo en cuenta cuanto aumenta el trabajo y la memoria cuando hay mas datos.

## 5. plan de optimizacion

la primera funcion que mejoraria seria `clientesRecurrentes`.

el problema es que compara las ventas entre si y usa includes para revisar si un cliente ya esta guardado. esto hace que repita muchas busquedas.

una forma de mejorarla seria usar un objeto para guardar los clientes que ya aparecieron. asi seria mas facil revisar si un cliente ya existe sin tener que buscarlo tantas veces.

por ahora solo dejo la idea escrita. no voy a cambiar la funcion en este ejercicio.

## 6. conclusion

con este ejercicio pude entender que algunas funciones trabajan rapido aunque aumenten las ventas, pero otras necesitan mucho mas tiempo y memoria.

la funcion que mas necesita una mejora es `clientesRecurrentes`, porque puede tardar bastante cuando recibe muchos datos.

lo importante es revisar primero las funciones que pueden hacer mas lento el sistema y buscar formas de que trabajen mejor.
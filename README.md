Sistema de Gestion de Ventas - ACT2-BIM3

Este proyecto es el control de facturacion y punto de venta desarrollado en TypeScript para la Actividad 2 del tercer bimestre que aplica una arquitectura modular por capas separando datos, modelos y servicios de calculo algebraico con el impuesto del IVA (12%) integrado.

Estructura del Proyecto
La distribucion de carpetas dentro de src se organiza de la siguiente manera:

src/
data/
    inventario.ts      Control de persistencia temporal en memoria para clientes y productos.
models/
    Cliente.ts         Estructuras, enums y validaciones del cliente (NIT/DPI, Tipo de cliente).
    Producto.ts        Estructuras y reglas de negocio para el catalogo de productos.
 services/
    calculos.ts        Logica matematica aislada
 index.ts               Controlador del menu interactivo y flujo principal por consola.

Por que esta organizacion?
Se implemento una arquitectura limpia dividida en capas para separar responsabilidades. De esta manera, la terminal index.ts solo maneja la interaccion con el usuario, los modelos controlan las reglas de los objetos de negocio, la capa data simula la base de datos y la capa de servicios (calculos.ts) realiza operaciones matematicas, facilitando el mantenimiento y la legibilidad del codigo.


Requisitos Previos
Antes de ejecutar el proyecto, es necesario tener instalado en la computadora:
1. Node.js (Version 18 o superior recomendada)
2. pnpm (Gestor de paquetes utilizado para el proyecto)

Si no tienes pnpm instalado de forma global, puedes instalarlo ejecutando:
npm install -g pnpm

## Instalacion y Ejecucion

Sigue estos comandos en la terminal desde la raiz del proyecto:

1. Instalar dependencias necesarias:
   bash
   pnpm install
   
   (Nota: Si pnpm le solicita aprobar la construccion de esbuild de forma interactiva, presione Espacio para seleccionarlo y luego Enter para confirmar).

2. Ejecutar la aplicacion en modo desarrollo:
   pnpm dev

## Desglose del Codigo

1. Capa de Modelos (src/models/)
Define los contratos de datos y metodos de auditoria inicial para evitar registros vacios o incorrectos.

Cliente.ts: Maneja los perfiles mediante ICliente y el enum TipoCliente (regular, corporativo, vip), validando la identificacion institucional y formato de correo electronico.
Producto.ts: Contiene el contrato IProducto y verifica que los precios unitarios sean estrictamente mayores a Q0 y las existencias no contengan valores negativos.

2. Capa de Datos (src/data/)
inventario.ts: Funciona como el estado global de la aplicacion en tiempo de ejecucion, reteniendo las listas mutables de productos agregados y la informacion del comprador logueado.

3. Capa de Servicios (src/services/)
Contiene las funciones para procesar importes contables:
calcularSubtotalItem: Multiplica el costo de un producto por las unidades explicitas seleccionadas.
calcularIva: Extrae de forma exacta el 12% del total de los articulos pedidos.
calcularTotal: Consolida la suma del subtotal y el impuesto acumulado.

4. Controlador Principal (src/index.ts)
es la interfaz de linea de comandos ofreciendo opciones interactivas para:
1. Registrar la informacion fiscal del cliente.
2. Agregar productos individuales en el catalogo.
3. Desplegar el modulo de punto de venta, solicitando las unidades que el cliente va a tomar para generar el formato final de la Factura de Compra.
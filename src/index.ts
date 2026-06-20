import promptSync from "prompt-sync"; 
import { TipoCliente, verificarCliente } from "./models/Cliente.js"; 
import { CategoriaProducto, verificarProducto } from "./models/Producto.js"; 
import { calcularSubtotalItem, calcularIva, calcularTotal } from "./services/calculos.js";
import { inventarioProductos, clienteRegistrado, setCliente } from "./data/inventario.js";
import type { ICliente } from "./models/Cliente.js"; 
import type { IProducto } from "./models/Producto.js"; 
 
const leerInput = promptSync({ sigint: true }); 
 
function iniciarAplicacion() { 
  let continuar = true; 
 
  while (continuar) { 
    console.clear(); 
    console.log("=======================================");
    console.log("   SISTEMA DE GESTION DE VENTAS    ");
    console.log("=======================================");
    console.log("1. Registrar nuevo Cliente"); 
    console.log("2. Registrar nuevo Producto en Almacen"); 
    console.log("3. Procesar Venta / Emitir Factura");
    console.log("4. Salir del programa"); 
    console.log("=======================================");
     
    const seleccion = leerInput("Seleccione una opcion: ").trim(); 
 
    switch (seleccion) {
      case "1": { 
        console.log("\n--- REGISTRO DEL CLIENTE ---"); 
        const id = parseInt(leerInput("ID de cuenta: ")); 
        const nombre = leerInput("Nombre completo: "); 
        const identificacion = leerInput("NIT o DPI: "); 
         
        console.log("Tipos: Regular, Corporativo, Vip"); 
        const entradaTipo = leerInput("Tipo de cliente: ").toLowerCase(); 
        const tipo = Object.values(TipoCliente).find(t => t === entradaTipo) as TipoCliente; 
        const correo = leerInput("Email de contacto: "); 
 
        const datosCliente: Partial<ICliente> = { id, nombre, identificacion, tipo, correo }; 
        const auditoria = verificarCliente(datosCliente); 
 
        if (auditoria.esValido) { 
          setCliente(datosCliente as ICliente);
          console.log("Cliente guardado exitosamente."); 
        } else { 
          console.log("Deficiencias detectadas:"); 
          auditoria.fallos.forEach(error => console.log(` -> ${error}`)); 
        } 
        leerInput("Presione enter para continuar..."); 
        break; 
      } 
 
      case "2": { 
        console.log("\n--- REGISTRO DEL PRODUCTO ---"); 
        const codigo = leerInput("Codigo / SKU: "); 
        const nombre = leerInput("Nombre comercial: "); 
         
        console.log("Categorias: Tecnologia, Hogar, Servicios"); 
        const entradaCat = leerInput("Categoria: ").toLowerCase(); 
        const categoria = Object.values(CategoriaProducto).find(c => c === entradaCat) as CategoriaProducto; 
        const precio = parseFloat(leerInput("Precio Unitario (Q): ")); 
        const existencia = parseInt(leerInput("Unidades en existencia: ")); 
 
        const datosProducto: Partial<IProducto> = { codigo, nombre, categoria, precio, existencia }; 
        const auditoria = verificarProducto(datosProducto); 
 
        if (auditoria.esValido) { 
          inventarioProductos.push(datosProducto as IProducto);
          console.log("Producto agregado."); 
        } else { 
          console.log("Criterios no validos:"); 
          auditoria.fallos.forEach(error => console.log(` -> ${error}`)); 
        } 
        leerInput("\nPresione enter para continuar..."); 
        break; 
      } 
 
      case "3": {
        console.log("--- PUNTO DE VENTA Y FACTURACION ---");
        if (inventarioProductos.length === 0) {
          console.log("Catálogo vacio. Registre articulos primero.");
          leerInput("Presione entrer para continuar");
          break;
        }

        let subtotalVenta = 0;
        const lineasFactura: Array<{ nombre: string; cant: number; totalItem: number }> = [];

        for (const producto of inventarioProductos) {
          const unidadesInput = leerInput(`¿Cuantas unidades de "${producto.nombre}" (Q${producto.precio.toFixed(2)}) llevara?: `);
          const cantidad = parseInt(unidadesInput) || 0;

          if (cantidad > 0) {
            const costoLinea = calcularSubtotalItem(producto, cantidad);
            subtotalVenta += costoLinea;
            lineasFactura.push({ nombre: producto.nombre, cant: cantidad, totalItem: costoLinea });
          }
        }

        if (lineasFactura.length === 0) {
          console.log("No se selecciono nada para comprar.");
        } else {
          const iva = calcularIva(subtotalVenta);
          const totalFinal = calcularTotal(subtotalVenta, iva);

          console.log("\n=====================================");
          console.log("        FACTURA DE COMPRA         ");
          console.log("=====================================");
          console.log(`Cliente:    ${clienteRegistrado ? clienteRegistrado.nombre : "Consumidor Final"}`);
          console.log(`NIT/DPI:    ${clienteRegistrado ? clienteRegistrado.identificacion : "C/F"}`);
          console.log("-------------------------------------");
          lineasFactura.forEach(linea => {
            console.log(` * ${linea.cant}x ${linea.nombre} -> Q${linea.totalItem.toFixed(2)}`);
          });
          console.log("-------------------------------------");
          console.log(`Subtotal:      Q${subtotalVenta.toFixed(2)}`);
          console.log(`IVA (del 12%):     Q${iva.toFixed(2)}`);
          console.log("-------------------------------------");
          console.log(`TOTAL A PAGAR: Q${totalFinal.toFixed(2)}`);
          console.log("=====================================");
        }
        leerInput("Presione enter para continuar...");
        break;
      }

      case "4": 
        console.log("Cerrando el sistema de ventas."); 
        continuar = false; 
        break; 
 
      default: 
        console.log("Seleccion erronea."); 
        leerInput("Presione enter para reintentar"); 
    } 
  } 
} 
 
iniciarAplicacion();
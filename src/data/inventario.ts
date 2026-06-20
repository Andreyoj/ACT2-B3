import type { ICliente } from "../models/Cliente.js";
import type { IProducto } from "../models/Producto.js";

export let clienteRegistrado: ICliente | null = null;
export const inventarioProductos: IProducto[] = [];

export const setCliente = (cliente: ICliente) => { clienteRegistrado = cliente; };
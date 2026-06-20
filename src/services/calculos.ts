import type { IProducto } from '../models/Producto.js';

export const calcularSubtotalItem = (producto: IProducto, cantidad: number): number => {
    return producto.precio * cantidad;
};

export const calcularIva = (subtotal: number, tasaIva: number = 0.12): number => {
    return subtotal * tasaIva;
};

export const calcularTotal = (subtotal: number, iva: number): number => {
    return subtotal + iva;
};
export enum CategoriaProducto {
  Tecnologia = "tecnologia",
  Hogar = "hogar",
  Servicios = "servicios"
}

export interface IProducto {
  codigo: string;
  nombre: string;
  categoria: CategoriaProducto;
  precio: number;
  existencia: number;
}

export function verificarProducto(datos: Partial<IProducto>): { esValido: boolean; fallos: string[] } {
  const fallos: string[] = [];

  if (!datos.codigo?.trim()) fallos.push("El codigo identificador del articulo es obligatorio.");
  if (!datos.nombre?.trim()) fallos.push("El nombre descriptivo del producto es requerido.");
  if (!datos.categoria) fallos.push("Seleccione una categoria valida para el articulo.");
  if (datos.precio === undefined || datos.precio <= 0) fallos.push("El precio asignado debe ser mayor a Q0.");
  if (datos.existencia === undefined || datos.existencia < 0) fallos.push("El inventario no puede ser negativo.");

  return { esValido: fallos.length === 0, fallos };
}
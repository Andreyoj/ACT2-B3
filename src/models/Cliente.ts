export enum TipoCliente {
  Regular = "regular",
  Corporativo = "corporativo",
  Vip = "vip"
}

export interface ICliente {
  id: number;
  nombre: string;
  identificacion: string;
  tipo: TipoCliente;
  correo: string;
}

export function verificarCliente(datos: Partial<ICliente>): { esValido: boolean; fallos: string[] } {
  const fallos: string[] = [];
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!datos.nombre?.trim()) fallos.push("Es requerido ingresar el nombre del cliente.");
  if (!datos.identificacion?.trim()) fallos.push("La identificacion (DPI/NIT) no puede quedar vacia.");
  if (!datos.correo || !patronCorreo.test(datos.correo)) fallos.push("La direccion de correo electronico no es valida.");
  if (!datos.tipo) fallos.push("Debe asignar un tipo de cliente valido.");

  return { esValido: fallos.length === 0, fallos };
}
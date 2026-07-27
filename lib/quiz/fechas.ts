/** Edad en años cumplidos a partir de una fecha de nacimiento "YYYY-MM-DD". */
export function calcularEdad(fechaNacimientoISO: string, hoy: Date = new Date()): number {
  const nacimiento = new Date(fechaNacimientoISO);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const diferenciaMes = hoy.getMonth() - nacimiento.getMonth();
  if (diferenciaMes < 0 || (diferenciaMes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }
  return edad;
}

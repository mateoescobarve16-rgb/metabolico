/** Convierte el texto libre de alergias/intolerancias en una lista de tags normalizados. */
export function normalizarAlergias(texto: string): string[] {
  return texto
    .split(/[\n,.;]+/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);
}

import type { GrupoAlimento, Macros, PorcionesPorGrupo } from './tipos';

/**
 * Gramos de macronutriente que equivalen a "1 porción" de cada grupo — sistema de
 * intercambio clínico estándar (proteína/cereal/fruta en carbohidrato, grasa en grasa).
 */
export const GRAMOS_POR_PORCION: Record<GrupoAlimento, number> = {
  proteinas: 7,
  cereales: 15,
  frutas: 15,
  verduras: 5,
  grasas: 5,
};

export interface OpcionesPorciones {
  /** Porciones fijas de verdura al día — se asignan como cantidad libre/generosa, no desde los macros. */
  verdurasPorDia?: number;
  /** Fracción (0–1) de los carbohidratos restantes (tras descontar verduras) asignada a fruta vs. cereal. */
  proporcionFrutaVsCereal?: number;
}

function redondearAMedios(valor: number): number {
  return Math.round(valor * 2) / 2;
}

export function convertirMacrosAPorciones(
  macros: Macros,
  opciones: OpcionesPorciones = {}
): PorcionesPorGrupo {
  const verdurasPorDia = opciones.verdurasPorDia ?? 5;
  const proporcionFruta = opciones.proporcionFrutaVsCereal ?? 0.2;

  const proteinas = redondearAMedios(macros.proteinaG / GRAMOS_POR_PORCION.proteinas);
  const grasas = redondearAMedios(macros.grasaG / GRAMOS_POR_PORCION.grasas);

  const carbohidratosCubiertosPorVerduras = verdurasPorDia * GRAMOS_POR_PORCION.verduras;
  const carbohidratosRestantes = Math.max(0, macros.carbohidratosG - carbohidratosCubiertosPorVerduras);

  const carbohidratosFruta = carbohidratosRestantes * proporcionFruta;
  const carbohidratosCereal = carbohidratosRestantes - carbohidratosFruta;

  const frutas = redondearAMedios(carbohidratosFruta / GRAMOS_POR_PORCION.frutas);
  const cereales = redondearAMedios(carbohidratosCereal / GRAMOS_POR_PORCION.cereales);

  return { proteinas, cereales, frutas, verduras: verdurasPorDia, grasas };
}

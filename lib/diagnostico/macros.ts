import type { FaseNombre, Macros } from './tipos';

const KCAL_POR_G_PROTEINA = 4;
const KCAL_POR_G_CARBOHIDRATO = 4;
const KCAL_POR_G_GRASA = 9;

/** g de proteína por kg de peso corporal — más alto en déficit para preservar músculo. */
const PROTEINA_G_POR_KG: Record<FaseNombre, number> = {
  deficit: 2.2,
  superavit: 1.8,
  mantenimiento: 1.8,
};

/** Mínimo de grasa por kg de peso corporal, por función hormonal — no baja de aquí en ninguna fase. */
const GRASA_G_POR_KG_MINIMO = 0.7;

export interface ParametrosMacros {
  pesoKg: number;
  caloriasObjetivo: number;
  fase: FaseNombre;
}

/**
 * Fija proteína y grasa primero (por kg de peso), y el carbohidrato absorbe el resto de las
 * calorías objetivo — así los tres macros siempre suman exactamente `caloriasObjetivo`.
 */
export function calcularMacros(params: ParametrosMacros): Macros {
  const proteinaGKg = PROTEINA_G_POR_KG[params.fase];
  const proteinaG = proteinaGKg * params.pesoKg;
  const proteinaKcal = proteinaG * KCAL_POR_G_PROTEINA;

  const grasaGKg = GRASA_G_POR_KG_MINIMO;
  const grasaG = grasaGKg * params.pesoKg;
  const grasaKcal = grasaG * KCAL_POR_G_GRASA;

  const carbohidratosKcal = Math.max(0, params.caloriasObjetivo - proteinaKcal - grasaKcal);
  const carbohidratosG = carbohidratosKcal / KCAL_POR_G_CARBOHIDRATO;

  return {
    proteinaGKg,
    proteinaG,
    proteinaKcal,
    grasaGKg,
    grasaG,
    grasaKcal,
    carbohidratosG,
    carbohidratosKcal,
  };
}

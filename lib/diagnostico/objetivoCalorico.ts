import type { FaseNombre, PrioridadPlan, ResultadoObjetivoCalorico } from './tipos';

export const PISO_SEGURIDAD_KCAL_MINIMO = 1200;
const FACTOR_PISO_TMB = 1.2;

/** Punto medio de los rangos recomendados: déficit 500-750 kcal, superávit 200-300 kcal. */
const DEFICIT_KCAL = 600;
const SUPERAVIT_KCAL = 250;

export interface ParametrosObjetivoCalorico {
  get: number;
  tmb: number;
  prioridad: PrioridadPlan;
}

/**
 * Nunca por debajo de este piso, sin importar cuánto empuje el déficit — protege contra
 * un objetivo calórico peligrosamente bajo en personas con TMB alto o bajo.
 */
export function calcularPisoSeguridad(tmb: number): number {
  return Math.max(PISO_SEGURIDAD_KCAL_MINIMO, tmb * FACTOR_PISO_TMB);
}

export function calcularObjetivoCalorico(params: ParametrosObjetivoCalorico): ResultadoObjetivoCalorico {
  const piso = calcularPisoSeguridad(params.tmb);

  let fase: FaseNombre;
  let ajusteKcal: number;
  let duracionSemanasEstimada: number;

  if (params.prioridad === 'perdida_grasa') {
    fase = 'deficit';
    ajusteKcal = -DEFICIT_KCAL;
    duracionSemanasEstimada = 12;
  } else if (params.prioridad === 'ganancia_musculo') {
    fase = 'superavit';
    ajusteKcal = SUPERAVIT_KCAL;
    duracionSemanasEstimada = 16;
  } else {
    fase = 'mantenimiento';
    ajusteKcal = 0;
    duracionSemanasEstimada = 12;
  }

  const caloriasObjetivo = Math.max(piso, params.get + ajusteKcal);

  return { fase, ajusteKcal, caloriasObjetivo, duracionSemanasEstimada };
}

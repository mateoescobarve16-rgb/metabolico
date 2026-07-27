import type {
  NivelMeta,
  PrioridadPlan,
  ResultadoMetaGrasa,
  ResultadoMetaMusculo,
  ResultadoMetas,
  Sexo,
} from './tipos';

/**
 * Los 3 niveles de meta se expresan como % de grasa corporal objetivo, no como kg fijos,
 * para que siempre sean coherentes con el punto de partida de cada persona. "Moderada" es
 * la mitad del recorrido hacia "máxima" — no son tres números independientes.
 */
const REDUCCION_GRASA_MAXIMA_PCT = 10;
const GRASA_CORPORAL_PISO_PCT = 10;

export interface ParametrosMetaGrasa {
  grasaCorporalActualPct: number;
  pesoKg: number;
  nivel: NivelMeta;
}

export function calcularMetaGrasa(params: ParametrosMetaGrasa): ResultadoMetaGrasa {
  const reduccion =
    params.nivel === 'conservadora'
      ? REDUCCION_GRASA_MAXIMA_PCT * 0.25
      : params.nivel === 'moderada'
        ? REDUCCION_GRASA_MAXIMA_PCT * 0.5
        : REDUCCION_GRASA_MAXIMA_PCT;

  const grasaCorporalObjetivoPct = Math.max(
    GRASA_CORPORAL_PISO_PCT,
    params.grasaCorporalActualPct - reduccion
  );

  const grasaActualKg = params.pesoKg * (params.grasaCorporalActualPct / 100);
  const grasaObjetivoKg = params.pesoKg * (grasaCorporalObjetivoPct / 100);

  return {
    nivel: params.nivel,
    grasaCorporalObjetivoPct,
    grasaObjetivoKg,
    kgAPerder: Math.max(0, grasaActualKg - grasaObjetivoKg),
  };
}

/** Ganancia máxima razonable de masa muscular por ciclo (kg) — punto de partida por sexo. */
const GANANCIA_MUSCULO_MAXIMA_KG: Record<Sexo, number> = {
  masculino: 4,
  femenino: 2,
};

export interface ParametrosMetaMusculo {
  masaMuscularActualKg: number;
  sexo: Sexo;
  nivel: NivelMeta;
}

export function calcularMetaMusculo(params: ParametrosMetaMusculo): ResultadoMetaMusculo {
  const maxima = GANANCIA_MUSCULO_MAXIMA_KG[params.sexo];
  const kgAGanar =
    params.nivel === 'conservadora' ? 0 : params.nivel === 'moderada' ? maxima / 2 : maxima;

  return {
    nivel: params.nivel,
    masaMuscularObjetivoKg: params.masaMuscularActualKg + kgAGanar,
    kgAGanar,
  };
}

/**
 * Compara la magnitud relativa de ambas metas (normalizada contra el peso corporal) para
 * decidir cuál domina el enfoque calórico del plan.
 */
export function determinarPrioridad(
  grasa: ResultadoMetaGrasa,
  musculo: ResultadoMetaMusculo,
  pesoKg: number
): PrioridadPlan {
  const magnitudGrasa = grasa.kgAPerder / pesoKg;
  const magnitudMusculo = musculo.kgAGanar / pesoKg;
  const diferencia = magnitudGrasa - magnitudMusculo;

  if (Math.abs(diferencia) < 0.01) return 'recomposicion';
  return diferencia > 0 ? 'perdida_grasa' : 'ganancia_musculo';
}

export interface ParametrosMetas {
  grasaCorporalActualPct: number;
  masaMuscularActualKg: number;
  pesoKg: number;
  sexo: Sexo;
  nivelMetaGrasa: NivelMeta;
  nivelMetaMusculo: NivelMeta;
}

export function calcularMetas(params: ParametrosMetas): ResultadoMetas {
  const grasa = calcularMetaGrasa({
    grasaCorporalActualPct: params.grasaCorporalActualPct,
    pesoKg: params.pesoKg,
    nivel: params.nivelMetaGrasa,
  });
  const musculo = calcularMetaMusculo({
    masaMuscularActualKg: params.masaMuscularActualKg,
    sexo: params.sexo,
    nivel: params.nivelMetaMusculo,
  });
  const prioridad = determinarPrioridad(grasa, musculo, params.pesoKg);

  return { grasa, musculo, prioridad };
}

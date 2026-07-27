import type { DatosActividad, Intensidad, NivelActividadNEAT, ResultadoGastoEnergetico } from './tipos';

/** Factor de actividad cotidiana (NEAT), independiente del ejercicio estructurado. */
export const FACTOR_NEAT: Record<NivelActividadNEAT, number> = {
  sedentaria: 1.2,
  mixta: 1.35,
  activa: 1.5,
};

const KCAL_POR_MINUTO_POR_INTENSIDAD: Record<Intensidad, number> = {
  baja: 4,
  moderada: 7,
  alta: 10,
};

/** Gasto calórico diario promedio del entrenamiento estructurado (0 si no entrena). */
export function calcularGastoEntrenamiento(datos: DatosActividad): number {
  if (!datos.entrena || !datos.diasEntrenoPorSemana || !datos.duracionEntrenoMinutos || !datos.intensidadEntreno) {
    return 0;
  }
  const kcalPorSesion = datos.duracionEntrenoMinutos * KCAL_POR_MINUTO_POR_INTENSIDAD[datos.intensidadEntreno];
  const kcalPorSemana = kcalPorSesion * datos.diasEntrenoPorSemana;
  return kcalPorSemana / 7;
}

/** Gasto Energético Total = TMB × factor NEAT + gasto de entrenamiento estructurado. */
export function calcularGET(tmb: number, datos: DatosActividad): ResultadoGastoEnergetico {
  const factorNEAT = FACTOR_NEAT[datos.neat];
  const gastoEntrenamientoKcal = calcularGastoEntrenamiento(datos);
  const get = tmb * factorNEAT + gastoEntrenamientoKcal;

  return { tmb, factorNEAT, gastoEntrenamientoKcal, get };
}

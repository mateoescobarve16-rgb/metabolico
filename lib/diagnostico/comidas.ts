import type { Comida, ResultadoComidas } from './tipos';

const COMIDAS_BASE: Comida[] = ['desayuno', 'almuerzo', 'cena'];

/**
 * Umbral heurístico: por encima de esto, repartir todas las calorías en solo 3-4 comidas
 * sería poco práctico (porciones demasiado grandes por toma).
 */
const KCAL_POR_KG_ALTO = 30;

const TOPE_COMIDAS = 5;

export interface ParametrosComidas {
  diasEntrenoPorSemana: number;
  caloriasObjetivo: number;
  pesoKg: number;
}

/**
 * El número de comidas se decide y se comunica, no se pregunta: el público de este producto
 * prefiere que se le diga qué hacer. Base de 3, +1 por entrenar seguido, +1 si el objetivo
 * calórico es alto — tope de 5 para no complicarle el día a alguien sedentario.
 */
export function determinarComidas(params: ParametrosComidas): ResultadoComidas {
  const comidas: Comida[] = [...COMIDAS_BASE];
  const motivo: string[] = [];

  if (params.diasEntrenoPorSemana >= 4) {
    comidas.splice(1, 0, 'media_manana');
    motivo.push(
      'Se agregó una comida a media mañana para cubrir la ventana peri-entreno (entrena 4 o más días por semana).'
    );
  }

  const kcalPorKg = params.caloriasObjetivo / params.pesoKg;
  if (kcalPorKg > KCAL_POR_KG_ALTO && comidas.length < TOPE_COMIDAS) {
    comidas.splice(comidas.length - 1, 0, 'media_tarde');
    motivo.push(
      'Se agregó una comida a media tarde porque el objetivo calórico es alto y repartirlo en pocas tomas sería poco práctico.'
    );
  }

  return { comidas, motivo };
}

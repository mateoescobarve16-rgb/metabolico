/** Horas de sueño entre dos horas "HH:MM", manejando el cruce de medianoche. */
export function calcularHorasSueno(horaAcostarse: string, horaLevantarse: string): number {
  const [hA, mA] = horaAcostarse.split(':').map(Number);
  const [hL, mL] = horaLevantarse.split(':').map(Number);

  const minutosAcostarse = hA * 60 + mA;
  const minutosLevantarse = hL * 60 + mL;

  let diferencia = minutosLevantarse - minutosAcostarse;
  if (diferencia <= 0) diferencia += 24 * 60;

  return diferencia / 60;
}

export type CalificacionSueno = 'bajo' | 'saludable' | 'alto';

const SUENO_MINIMO_SALUDABLE = 6;
const SUENO_MAXIMO_SALUDABLE = 9;

export function calificarHorasSueno(horas: number): CalificacionSueno {
  if (horas < SUENO_MINIMO_SALUDABLE) return 'bajo';
  if (horas > SUENO_MAXIMO_SALUDABLE) return 'alto';
  return 'saludable';
}

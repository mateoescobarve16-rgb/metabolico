import { calcularEdad } from '@/lib/quiz/fechas';
import type { ParametrosPlanCompleto } from '@/lib/diagnostico/planCompleto';
import type { RespuestasCompletas } from './tipos';

/** Ensambla los parámetros que el algoritmo necesita a partir de las respuestas del wizard. */
export function construirParametrosPlan(respuestas: RespuestasCompletas): ParametrosPlanCompleto | null {
  const { datosPersonales, metricasCorporales, actividadFisica, entrenamiento, metas } = respuestas;

  if (!datosPersonales || !metricasCorporales || !actividadFisica || !entrenamiento || !metas) {
    return null;
  }

  return {
    datosCorporales: {
      pesoKg: metricasCorporales.pesoKg,
      estaturaCm: metricasCorporales.estaturaCm,
      edad: calcularEdad(datosPersonales.fechaNacimiento),
      sexo: datosPersonales.sexoBiologico,
      grasaVisualPct: metricasCorporales.grasaVisualPct,
    },
    actividad: {
      neat: actividadFisica.neat,
      entrena: entrenamiento.entrena,
      diasEntrenoPorSemana: entrenamiento.diasEntrenoPorSemana,
      duracionEntrenoMinutos: entrenamiento.duracionEntrenoMinutos,
      intensidadEntreno: entrenamiento.intensidadEntreno,
    },
    nivelMetaGrasa: metas.nivelMetaGrasa,
    nivelMetaMusculo: metas.nivelMetaMusculo,
  };
}

/** Razones de restricción dura acumuladas de Salud y Condiciones + Relación con la comida. */
export function razonesRestriccion(respuestas: RespuestasCompletas): string[] {
  const razones: string[] = [];

  if (respuestas.saludCondiciones?.evaluacion.veredictoFinal === 'restriccion') {
    respuestas.saludCondiciones.evaluacion.resultados
      .filter((r) => r.veredicto === 'restriccion')
      .forEach((r) => razones.push(r.razon));
  }

  if (respuestas.relacionComida?.resultado.nivel === 'restriccion' && respuestas.relacionComida.resultado.razon) {
    razones.push(respuestas.relacionComida.resultado.razon);
  }

  return razones;
}

export type VeredictoGlobal = 'continua' | 'ajuste' | 'restriccion';

/** El peor veredicto entre condiciones médicas y relación con la comida, para persistir un resumen. */
export function veredictoGlobal(respuestas: RespuestasCompletas): VeredictoGlobal {
  if (razonesRestriccion(respuestas).length > 0) return 'restriccion';

  const condiciones = respuestas.saludCondiciones?.evaluacion.veredictoFinal ?? 'continua';
  const relacion = respuestas.relacionComida?.resultado.nivel;

  if (condiciones === 'ajuste' || relacion === 'tarjeta_advertencia' || relacion === 'nota_suave') {
    return 'ajuste';
  }
  return 'continua';
}

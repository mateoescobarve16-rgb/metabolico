export type FrecuenciaPercepcion = 'tranquila' | 'a_veces_ansiedad' | 'culpa_frecuente' | 'conflictiva';
export type FrecuenciaAtracones = 'nunca' | 'a_veces' | 'frecuentemente';
export type ConductaCompensatoria = 'vomito' | 'laxantes_diureticos' | 'ejercicio_compensatorio' | 'restriccion_severa';

export interface RespuestasRelacionComida {
  /** Pregunta 1: "¿Cómo describirías tu relación con la comida?" */
  percepcion: FrecuenciaPercepcion;
  /** Pregunta 2: "¿Has tenido episodios de comer en exceso sin hambre física?" */
  atracones: FrecuenciaAtracones;
  /** Pregunta 3: "¿Has utilizado alguna de estas conductas?" — selección múltiple, vacío = "Ninguna". */
  conductas: ConductaCompensatoria[];
}

export type NivelRelacionComida = 'restriccion' | 'tarjeta_advertencia' | 'nota_suave' | 'sin_nota';

export interface ResultadoRelacionComida {
  nivel: NivelRelacionComida;
  razon?: string;
}

/**
 * Árbol de decisión de seguridad para "Relación con la comida" (riesgo de TCA). La pregunta 3
 * pregunta por hechos concretos y por sí sola puede bloquear; las preguntas 1 y 2 son
 * percepción subjetiva y solo pueden activar una tarjeta informativa, nunca un bloqueo.
 *
 * El umbral de la tarjeta está deliberadamente bajo: este es un producto de déficit calórico
 * y conteo de porciones para recomposición corporal — justo el tipo de entorno que puede
 * intensificar un patrón ya frágil de relación con la comida.
 */
export function evaluarRelacionComida(r: RespuestasRelacionComida): ResultadoRelacionComida {
  if (r.conductas.length > 0) {
    return {
      nivel: 'restriccion',
      razon:
        'Se reportó al menos una conducta compensatoria activa (vómito, laxantes/diuréticos, ejercicio compensatorio o restricción severa) — la señal más objetiva de riesgo real en todo el cuestionario.',
    };
  }

  if (r.percepcion === 'conflictiva' || r.atracones === 'frecuentemente') {
    return {
      nivel: 'tarjeta_advertencia',
      razon:
        'Una relación con la comida conflictiva desde hace tiempo, o atracones frecuentes, activa por sí sola la tarjeta de advertencia.',
    };
  }

  if (r.percepcion === 'culpa_frecuente' && r.atracones === 'a_veces') {
    return {
      nivel: 'tarjeta_advertencia',
      razon: 'La combinación de culpa frecuente hacia la comida y atracones ocasionales amerita acompañamiento.',
    };
  }

  if (r.percepcion === 'tranquila' && r.atracones === 'nunca') {
    return { nivel: 'sin_nota' };
  }

  return {
    nivel: 'nota_suave',
    razon: 'Hay una señal leve de relación con la comida a vigilar, sin ameritar una tarjeta aparte.',
  };
}

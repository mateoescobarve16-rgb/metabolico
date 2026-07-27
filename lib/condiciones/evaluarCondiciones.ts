import { buscarCriterio, type Respuesta3, type ResultadoCondicion, type VeredictoCondicion, type RespuestasCondicion } from './matriz';

export interface EntradaCondicion {
  condicionId: string;
  respuestas?: RespuestasCondicion;
}

export interface ResultadoEvaluacionCondiciones {
  resultados: ResultadoCondicion[];
  veredictoFinal: VeredictoCondicion;
  requiereDerivacion: boolean;
}

const PESO_VEREDICTO: Record<VeredictoCondicion, number> = {
  continua: 0,
  ajuste: 1,
  restriccion: 2,
};

/**
 * Evalúa todas las condiciones marcadas por la persona contra la matriz, más el screening
 * incondicional de riesgo de glicemia (se pregunta a todos, sin importar el checklist).
 * Función pura: mismas respuestas, mismo veredicto siempre.
 */
export function evaluarCondiciones(
  condicionesMarcadas: EntradaCondicion[],
  screeningGlicemia?: Respuesta3
): ResultadoEvaluacionCondiciones {
  const resultados: ResultadoCondicion[] = condicionesMarcadas.map((entrada) => {
    const criterio = buscarCriterio(entrada.condicionId);
    if (!criterio) {
      throw new Error(`Condición desconocida: ${entrada.condicionId}`);
    }
    return criterio.evaluar(entrada.respuestas ?? {});
  });

  if (screeningGlicemia === 'si') {
    resultados.push({
      condicionId: 'screening_glicemia',
      veredicto: 'ajuste',
      razon:
        'Red de seguridad: un profesional indicó riesgo de diabetes o glicemia alterada, aunque no se marcó ninguna condición relacionada en el checklist.',
    });
  }

  const veredictoFinal = resultados.reduce<VeredictoCondicion>(
    (peor, actual) => (PESO_VEREDICTO[actual.veredicto] > PESO_VEREDICTO[peor] ? actual.veredicto : peor),
    'continua'
  );

  return { resultados, veredictoFinal, requiereDerivacion: veredictoFinal === 'restriccion' };
}

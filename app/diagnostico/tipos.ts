import type {
  DatosPersonales,
  RespuestasActividadFisica,
  RespuestasAlergias,
  RespuestasEntrenamiento,
  RespuestasHabitosGenerales,
  RespuestasMetas,
  RespuestasMetricasCorporales,
} from '@/lib/quiz/tipos';
import type { ResultadoSaludCondiciones } from './components/SaludCondicionesStep';
import type { ResultadoRelacionComidaCompleto } from './components/RelacionComidaStep';

/** El estado acumulado de respuestas de todo el wizard, Fase 1 + Fase 2. */
export interface RespuestasCompletas {
  datosPersonales?: DatosPersonales;
  apodo?: string;
  saludCondiciones?: ResultadoSaludCondiciones;
  contextoHormonal?: 'si' | 'no';
  alergias?: RespuestasAlergias;
  actividadFisica?: RespuestasActividadFisica;
  habitosGenerales?: RespuestasHabitosGenerales;
  relacionComida?: ResultadoRelacionComidaCompleto;
  metricasCorporales?: RespuestasMetricasCorporales;
  entrenamiento?: RespuestasEntrenamiento;
  metas?: RespuestasMetas;
}

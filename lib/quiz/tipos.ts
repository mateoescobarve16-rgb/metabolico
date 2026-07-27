import type { Intensidad, NivelActividadNEAT, NivelMeta, Sexo } from '../diagnostico/tipos';

export interface DatosPersonales {
  nombreCompleto: string;
  email: string;
  whatsapp: string;
  fechaNacimiento: string;
  pais: string;
  ciudad: string;
  documento: string;
  sexoBiologico: Sexo;
}

export interface OpcionPregunta {
  id: string;
  label: string;
}

export interface SeguimientoCondicionPregunta {
  /** Debe coincidir con la clave que espera `evaluar()` de la condición en lib/condiciones/matriz.ts. */
  campo: string;
  texto: string;
  tipo: 'opciones' | 'texto';
  opciones?: OpcionPregunta[];
}

export interface RespuestasAlergias {
  tiene: 'si' | 'no';
  detalle?: string;
  tagsNormalizados: string[];
}

export type EjercicioEstructurado = 'regular' | 'no' | 'retomar';

export interface RespuestasActividadFisica {
  ejercicioEstructurado: EjercicioEstructurado;
  neat: NivelActividadNEAT;
}

export type ConsumoAgua = 'menos_1L' | '1_a_2L' | '2_a_3L' | 'mas_3L';
export type FrecuenciaAlcohol = 'no_consumo' | 'ocasionalmente' | 'frecuentemente';

export interface RespuestasHabitosGenerales {
  horaAcostarse: string;
  horaLevantarse: string;
  horasSueno: number;
  agua: ConsumoAgua;
  alcohol: FrecuenciaAlcohol;
}

export interface RespuestasMetricasCorporales {
  pesoKg: number;
  estaturaCm: number;
  grasaVisualPct: number;
}

export interface RespuestasEntrenamiento {
  diasEntrenoPorSemana: number;
  entrena: boolean;
  horaEntrenar?: string;
  duracionEntrenoMinutos?: number;
  intensidadEntreno?: Intensidad;
}

export interface RespuestasMetas {
  nivelMetaGrasa: NivelMeta;
  nivelMetaMusculo: NivelMeta;
}

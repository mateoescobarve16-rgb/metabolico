export type Sexo = 'masculino' | 'femenino';

export type NivelActividadNEAT = 'sedentaria' | 'mixta' | 'activa';

export type Intensidad = 'baja' | 'moderada' | 'alta';

export interface DatosInBody {
  grasaCorporalPct?: number;
  masaMuscularKg?: number;
}

export interface DatosCorporales {
  pesoKg: number;
  estaturaCm: number;
  edad: number;
  sexo: Sexo;
  /** % de grasa corporal estimado a partir de la silueta que la persona eligió, si no hay InBody. */
  grasaVisualPct?: number;
  inbody?: DatosInBody;
}

export interface ResultadoComposicionCorporal {
  tmb: number;
  imc: number;
  grasaCorporalPct: number;
  masaGrasaKg: number;
  masaMagraKg: number;
  masaMuscularKg: number;
  fuente: 'inbody' | 'estimado';
  /** true si la selección visual y la fórmula de Deurenberg difieren por más del umbral esperado. */
  advertenciaDiscrepancia: boolean;
}

export interface DatosActividad {
  neat: NivelActividadNEAT;
  entrena: boolean;
  diasEntrenoPorSemana?: number;
  duracionEntrenoMinutos?: number;
  intensidadEntreno?: Intensidad;
}

export interface ResultadoGastoEnergetico {
  tmb: number;
  factorNEAT: number;
  gastoEntrenamientoKcal: number;
  get: number;
}

export type NivelMeta = 'conservadora' | 'moderada' | 'maxima';

export interface ResultadoMetaGrasa {
  nivel: NivelMeta;
  grasaCorporalObjetivoPct: number;
  grasaObjetivoKg: number;
  kgAPerder: number;
}

export interface ResultadoMetaMusculo {
  nivel: NivelMeta;
  masaMuscularObjetivoKg: number;
  kgAGanar: number;
}

export type PrioridadPlan = 'perdida_grasa' | 'ganancia_musculo' | 'recomposicion';

export interface ResultadoMetas {
  grasa: ResultadoMetaGrasa;
  musculo: ResultadoMetaMusculo;
  prioridad: PrioridadPlan;
}

export type FaseNombre = 'deficit' | 'superavit' | 'mantenimiento';

export interface ResultadoObjetivoCalorico {
  fase: FaseNombre;
  ajusteKcal: number;
  caloriasObjetivo: number;
  duracionSemanasEstimada: number;
}

export interface Macros {
  proteinaGKg: number;
  proteinaG: number;
  proteinaKcal: number;
  grasaGKg: number;
  grasaG: number;
  grasaKcal: number;
  carbohidratosG: number;
  carbohidratosKcal: number;
}

export type GrupoAlimento = 'proteinas' | 'cereales' | 'frutas' | 'verduras' | 'grasas';

export type PorcionesPorGrupo = Record<GrupoAlimento, number>;

export type Comida =
  | 'desayuno'
  | 'media_manana'
  | 'almuerzo'
  | 'media_tarde'
  | 'cena'
  | 'pre_entreno'
  | 'post_entreno';

export interface ResultadoComidas {
  comidas: Comida[];
  /** Explicación de cada comida que se agregó por encima de las 3 base — se le muestra a la persona, no se le pregunta. */
  motivo: string[];
}

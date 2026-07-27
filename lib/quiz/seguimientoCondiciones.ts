import type { SeguimientoCondicionPregunta } from './tipos';

const RESPUESTA3_OPCIONES = [
  { id: 'si', label: 'Sí' },
  { id: 'no', label: 'No' },
  { id: 'no_se', label: 'No estoy seguro/a' },
];

/**
 * Preguntas de seguimiento por condición — solo para las condiciones cuyo veredicto en
 * lib/condiciones/matriz.ts depende de una respuesta (las demás continúan o se ajustan sin
 * necesitar más información). Los `campo` deben coincidir exactamente con lo que cada
 * `evaluar()` de la matriz espera encontrar en `respuestas`.
 */
export const SEGUIMIENTO_CONDICIONES: Record<string, SeguimientoCondicionPregunta[]> = {
  diabetes: [
    { campo: 'usaInsulina', texto: '¿Usas insulina actualmente?', tipo: 'opciones', opciones: RESPUESTA3_OPCIONES },
  ],
  hipotiroidismo: [
    {
      campo: 'enTratamiento',
      texto: '¿Estás en tratamiento (levotiroxina)?',
      tipo: 'opciones',
      opciones: RESPUESTA3_OPCIONES,
    },
  ],
  hipertiroidismo: [
    { campo: 'enTratamiento', texto: '¿Estás en tratamiento?', tipo: 'opciones', opciones: RESPUESTA3_OPCIONES },
  ],
  cirugia_bariatrica: [
    {
      campo: 'tiempoDesdeCirugia',
      texto: '¿Hace cuánto fue la cirugía?',
      tipo: 'opciones',
      opciones: [
        { id: 'menos_12_meses', label: 'Menos de 12 meses' },
        { id: 'mas_12_meses', label: 'Más de 12 meses' },
      ],
    },
  ],
  dislipidemia: [
    {
      campo: 'reporte',
      texto: '¿Qué te reportaron principalmente?',
      tipo: 'opciones',
      opciones: [
        { id: 'ldl', label: 'LDL alto' },
        { id: 'trigliceridos', label: 'Triglicéridos altos' },
        { id: 'ambos', label: 'Ambos' },
        { id: 'no_se', label: 'No estoy seguro/a' },
      ],
    },
  ],
  enfermedad_renal: [
    {
      campo: 'levaControlada',
      texto: '¿Tu condición renal es leve y controlada por un profesional?',
      tipo: 'opciones',
      opciones: RESPUESTA3_OPCIONES,
    },
  ],
  eii: [
    {
      campo: 'diagnostico',
      texto: '¿Cuál te diagnosticaron?',
      tipo: 'opciones',
      opciones: [
        { id: 'crohn', label: 'Crohn' },
        { id: 'colitis', label: 'Colitis ulcerativa' },
        { id: 'no_se', label: 'No estoy seguro/a' },
      ],
    },
    { campo: 'enBrote', texto: '¿Estás en brote actualmente?', tipo: 'opciones', opciones: RESPUESTA3_OPCIONES },
  ],
  tca: [
    {
      campo: 'conductasDiagnosticadas',
      texto: '¿Has tenido anorexia, bulimia o atracones diagnosticados o conductas compensatorias?',
      tipo: 'opciones',
      opciones: RESPUESTA3_OPCIONES,
    },
  ],
  otra: [
    {
      campo: 'descripcion',
      texto: '¿Cuál condición te diagnosticaron y estás en tratamiento actualmente?',
      tipo: 'texto',
    },
  ],
};

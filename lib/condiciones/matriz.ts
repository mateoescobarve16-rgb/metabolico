export type VeredictoCondicion = 'continua' | 'ajuste' | 'restriccion';

/** Patrón de respuesta más común para las preguntas de seguimiento: Sí / No / No estoy seguro. */
export type Respuesta3 = 'si' | 'no' | 'no_se';

export type RespuestasCondicion = Record<string, string | undefined>;

export interface ResultadoCondicion {
  condicionId: string;
  veredicto: VeredictoCondicion;
  razon: string;
}

export interface CriterioCondicion {
  id: string;
  nombre: string;
  evaluar: (respuestas: RespuestasCondicion) => ResultadoCondicion;
}

function resultado(condicionId: string, veredicto: VeredictoCondicion, razon: string): ResultadoCondicion {
  return { condicionId, veredicto, razon };
}

/**
 * Las 21 condiciones del checklist "Salud y Condiciones", con su pregunta de seguimiento (si
 * aplica) y el veredicto resultante. Ver el documento de diseño para el razonamiento completo
 * detrás de cada decisión — aquí solo vive la traducción a código.
 */
export const MATRIZ_CONDICIONES: CriterioCondicion[] = [
  {
    id: 'prediabetes',
    nombre: 'Prediabetes',
    evaluar: () =>
      resultado(
        'prediabetes',
        'ajuste',
        'Reducir carbohidratos refinados y fraccionar comidas es una guía general segura, sin insulina de por medio.'
      ),
  },
  {
    id: 'diabetes',
    nombre: 'Diabetes',
    evaluar: (r) => {
      const usaInsulina = r.usaInsulina as Respuesta3 | undefined;
      if (usaInsulina === 'si') {
        return resultado(
          'diabetes',
          'restriccion',
          'El riesgo real es la hipoglucemia por descalce entre la dosis de insulina y un déficit calórico automatizado — no la etiqueta "tipo 1" o "tipo 2".'
        );
      }
      return resultado('diabetes', 'ajuste', 'Sin insulina de por medio, un ajuste de carbohidratos es una guía segura.');
    },
  },
  {
    id: 'resistencia_insulina',
    nombre: 'Resistencia a la insulina',
    evaluar: () =>
      resultado(
        'resistencia_insulina',
        'ajuste',
        'Mismo criterio que prediabetes: calidad de carbohidratos, sin necesidad de supervisión para una guía general.'
      ),
  },
  {
    id: 'hipotiroidismo',
    nombre: 'Hipotiroidismo',
    evaluar: (r) => {
      const enTratamiento = r.enTratamiento as Respuesta3 | undefined;
      if (enTratamiento === 'no') {
        return resultado(
          'hipotiroidismo',
          'ajuste',
          'Sin tratar, el TMB calculado puede estar sobreestimado — se agrega nota de precaución, no un bloqueo.'
        );
      }
      return resultado('hipotiroidismo', 'ajuste', 'Tratado, el metabolismo es predecible y el cálculo estándar de TMB es válido.');
    },
  },
  {
    id: 'hipertiroidismo',
    nombre: 'Hipertiroidismo',
    evaluar: (r) => {
      const enTratamiento = r.enTratamiento as Respuesta3 | undefined;
      if (enTratamiento === 'no') {
        return resultado(
          'hipertiroidismo',
          'ajuste',
          'Sin tratar, el gasto energético es más alto e impredecible — se evita un déficit agresivo, sin bloquear.'
        );
      }
      return resultado('hipertiroidismo', 'ajuste', 'Tratado, el gasto energético es predecible.');
    },
  },
  {
    id: 'sop',
    nombre: 'Síndrome de ovario poliquístico',
    evaluar: () =>
      resultado(
        'sop',
        'continua',
        'Frecuentemente ligado a resistencia insulínica — se aplica el mismo criterio de carbohidratos, sin fricción adicional.'
      ),
  },
  {
    id: 'embarazo',
    nombre: 'Embarazo',
    evaluar: () =>
      resultado(
        'embarazo',
        'restriccion',
        'Las necesidades calóricas y de micronutrientes son individualizadas por trimestre. Un déficit no supervisado está contraindicado.'
      ),
  },
  {
    id: 'lactancia',
    nombre: 'Lactancia',
    evaluar: () =>
      resultado(
        'lactancia',
        'ajuste',
        'Necesita calorías extra sobre el mantenimiento. Se bloquea únicamente la meta de "pérdida máxima"; el resto del recurso sigue disponible.'
      ),
  },
  {
    id: 'cirugia_bariatrica',
    nombre: 'Cirugía bariátrica',
    evaluar: (r) => {
      if (r.tiempoDesdeCirugia === 'menos_12_meses') {
        return resultado(
          'cirugia_bariatrica',
          'restriccion',
          'La fase temprana post-cirugía requiere protocolos médicos de reintroducción alimentaria.'
        );
      }
      return resultado(
        'cirugia_bariatrica',
        'ajuste',
        'Pasado el año, el riesgo de un plan general baja considerablemente; se mantiene una nota de precaución.'
      );
    },
  },
  {
    id: 'hipertension',
    nombre: 'Hipertensión',
    evaluar: () =>
      resultado(
        'hipertension',
        'continua',
        'Un patrón bajo en sodio y alto en potasio es una guía segura y ampliamente respaldada, sin necesitar supervisión caso a caso.'
      ),
  },
  {
    id: 'dislipidemia',
    nombre: 'Colesterol alto / Dislipidemia',
    evaluar: (r) => {
      const detalle =
        r.reporte === 'ldl'
          ? 'menos grasa saturada'
          : r.reporte === 'trigliceridos'
            ? 'menos azúcares simples'
            : r.reporte === 'ambos'
              ? 'menos grasa saturada y menos azúcares simples'
              : 'un ajuste general de grasas y azúcares';
      return resultado('dislipidemia', 'ajuste', `Se prioriza ${detalle} según lo reportado.`);
    },
  },
  {
    id: 'enfermedad_renal',
    nombre: 'Enfermedad renal',
    evaluar: (r) => {
      const levaControlada = r.levaControlada as Respuesta3 | undefined;
      if (levaControlada === 'si') {
        return resultado(
          'enfermedad_renal',
          'ajuste',
          'Leve y controlada por un profesional: se modera la proteína dentro de un rango conservador.'
        );
      }
      return resultado(
        'enfermedad_renal',
        'restriccion',
        'Manejar proteína, potasio y fósforo en enfermedad renal más avanzada requiere supervisión médica estricta.'
      );
    },
  },
  {
    id: 'enfermedad_celiaca',
    nombre: 'Enfermedad celíaca',
    evaluar: () =>
      resultado(
        'enfermedad_celiaca',
        'ajuste',
        'Se excluye el gluten sin importar si el diagnóstico fue confirmado formalmente — bajo riesgo, alto beneficio.'
      ),
  },
  {
    id: 'sii',
    nombre: 'Síndrome de intestino irritable',
    evaluar: () =>
      resultado('sii', 'continua', 'Principios generales bajos en FODMAP son una guía común y segura.'),
  },
  {
    id: 'eii',
    nombre: 'Enfermedad inflamatoria intestinal',
    evaluar: (r) => {
      const enBrote = r.enBrote as Respuesta3 | undefined;
      if (enBrote === 'si') {
        return resultado(
          'eii',
          'restriccion',
          'En brote activo las necesidades nutricionales cambian drásticamente — generalizar aquí es riesgoso.'
        );
      }
      return resultado('eii', 'ajuste', 'En remisión, un plan general antiinflamatorio es adecuado.');
    },
  },
  {
    id: 'reflujo_gastritis',
    nombre: 'Reflujo gastroesofágico / Gastritis',
    evaluar: () =>
      resultado('reflujo_gastritis', 'continua', 'Evitar irritantes conocidos es seguro sin importar la respuesta.'),
  },
  {
    id: 'anemia',
    nombre: 'Anemia',
    evaluar: () =>
      resultado(
        'anemia',
        'ajuste',
        'Priorizar hierro + vitamina C es una guía general segura; se añade nota de complementar con su médico si es severa.'
      ),
  },
  {
    id: 'tca',
    nombre: 'Trastornos de la conducta alimentaria',
    evaluar: (r) => {
      const conductas = r.conductasDiagnosticadas as Respuesta3 | undefined;
      if (conductas === 'si') {
        return resultado(
          'tca',
          'restriccion',
          'Un plan de déficit automatizado es un riesgo real con este historial.'
        );
      }
      return resultado(
        'tca',
        'continua',
        'Sin conductas diagnosticadas confirmadas aquí — se cruza igualmente con el bloque "Relación con la comida".'
      );
    },
  },
  {
    id: 'depresion_ansiedad',
    nombre: 'Depresión / Ansiedad',
    evaluar: () =>
      resultado(
        'depresion_ansiedad',
        'continua',
        'No hay una implicación nutricional directa que forzar. Se ofrece una nota de acompañamiento, nunca una restricción.'
      ),
  },
  {
    id: 'otra',
    nombre: 'Otra condición',
    evaluar: () =>
      resultado(
        'otra',
        'ajuste',
        'No se puede evaluar texto libre clínicamente. El plan se genera igual, siempre con una nota obligatoria de comentarlo con su médico.'
      ),
  },
];

export function buscarCriterio(condicionId: string): CriterioCondicion | undefined {
  return MATRIZ_CONDICIONES.find((c) => c.id === condicionId);
}

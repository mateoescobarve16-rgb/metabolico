import type { Sexo } from '../diagnostico/tipos';

/**
 * Secuencia de pantallas de nivel superior del wizard. La ramificación por condición médica
 * (preguntas de seguimiento dinámicas) vive DENTRO del paso "salud-condiciones", no aquí —
 * igual que el prototipo de referencia mostraba "Pregunta X de Y" anidado dentro de un mismo
 * paso general, en vez de aplanar cada posible rama en este arreglo.
 *
 * "contexto-hormonal" es el único paso de nivel superior que sí es condicional (solo si el
 * sexo biológico es femenino) — por eso PASOS se calcula con una función en vez de ser una
 * constante fija.
 */
export type Paso =
  | { tipo: 'datos-personales' }
  | { tipo: 'apodo' }
  | { tipo: 'salud-condiciones' }
  | { tipo: 'contexto-hormonal' }
  | { tipo: 'alergias' }
  | { tipo: 'actividad-fisica' }
  | { tipo: 'habitos-generales' }
  | { tipo: 'relacion-comida' }
  | { tipo: 'metricas-corporales' }
  | { tipo: 'entrenamiento' }
  | { tipo: 'meta-grasa' }
  | { tipo: 'meta-musculo' };

export function calcularPasos(sexoBiologico?: Sexo): Paso[] {
  const pasos: Paso[] = [{ tipo: 'datos-personales' }, { tipo: 'apodo' }, { tipo: 'salud-condiciones' }];

  if (sexoBiologico === 'femenino') {
    pasos.push({ tipo: 'contexto-hormonal' });
  }

  pasos.push(
    { tipo: 'alergias' },
    { tipo: 'actividad-fisica' },
    { tipo: 'habitos-generales' },
    { tipo: 'relacion-comida' },
    { tipo: 'metricas-corporales' },
    { tipo: 'entrenamiento' },
    { tipo: 'meta-grasa' },
    { tipo: 'meta-musculo' }
  );

  return pasos;
}

export function tituloDePaso(paso: Paso): string {
  switch (paso.tipo) {
    case 'datos-personales':
      return 'Datos personales';
    case 'apodo':
      return 'Cómo te llamamos';
    case 'salud-condiciones':
      return 'Salud y condiciones';
    case 'contexto-hormonal':
      return 'Contexto hormonal';
    case 'alergias':
      return 'Alergias e intolerancias';
    case 'actividad-fisica':
      return 'Actividad física';
    case 'habitos-generales':
      return 'Hábitos generales';
    case 'relacion-comida':
      return 'Relación con la comida';
    case 'metricas-corporales':
      return 'Métricas corporales';
    case 'entrenamiento':
      return 'Entrenamiento';
    case 'meta-grasa':
      return 'Meta de pérdida de grasa';
    case 'meta-musculo':
      return 'Meta de ganancia de músculo';
  }
}

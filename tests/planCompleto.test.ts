import { describe, expect, it } from 'vitest';
import { calcularPlanCompleto } from '../lib/diagnostico/planCompleto';
import type { ParametrosPlanCompleto } from '../lib/diagnostico/planCompleto';

function baseParametros(overrides: Partial<ParametrosPlanCompleto> = {}): ParametrosPlanCompleto {
  return {
    datosCorporales: { pesoKg: 90, estaturaCm: 165, edad: 30, sexo: 'masculino', grasaVisualPct: 35 },
    actividad: { neat: 'sedentaria', entrena: true, diasEntrenoPorSemana: 3, duracionEntrenoMinutos: 45, intensidadEntreno: 'moderada' },
    nivelMetaGrasa: 'maxima',
    nivelMetaMusculo: 'moderada',
    ...overrides,
  };
}

describe('calcularPlanCompleto', () => {
  it('produce el mismo resultado que encadenar los módulos manualmente (mismo escenario que el test de integración)', () => {
    const resultado = calcularPlanCompleto(baseParametros());

    expect(resultado.composicion.imc).toBeCloseTo(33.06, 1);
    expect(resultado.metas.grasa.kgAPerder).toBeCloseTo(9, 0);
    expect(resultado.metas.prioridad).toBe('perdida_grasa');
    expect(resultado.objetivo.fase).toBe('deficit');
    expect(resultado.comidas.comidas).toEqual(['desayuno', 'almuerzo', 'cena']);
  });

  it('es determinístico: mismos parámetros, mismo resultado siempre', () => {
    const a = calcularPlanCompleto(baseParametros());
    const b = calcularPlanCompleto(baseParametros());
    expect(a).toEqual(b);
  });

  it('los macros siempre suman exactamente las calorías objetivo', () => {
    const resultado = calcularPlanCompleto(baseParametros());
    const total = resultado.macros.proteinaKcal + resultado.macros.grasaKcal + resultado.macros.carbohidratosKcal;
    expect(total).toBeCloseTo(resultado.objetivo.caloriasObjetivo, 5);
  });

  it('agrega una comida extra si entrena 4 o más días por semana', () => {
    const resultado = calcularPlanCompleto(
      baseParametros({ actividad: { neat: 'sedentaria', entrena: true, diasEntrenoPorSemana: 4, duracionEntrenoMinutos: 45, intensidadEntreno: 'moderada' } })
    );
    expect(resultado.comidas.comidas).toContain('media_manana');
  });
});

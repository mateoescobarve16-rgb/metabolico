import { describe, expect, it } from 'vitest';
import {
  calcularObjetivoCalorico,
  calcularPisoSeguridad,
  PISO_SEGURIDAD_KCAL_MINIMO,
} from '../lib/diagnostico/objetivoCalorico';

describe('calcularPisoSeguridad', () => {
  it('usa el mínimo absoluto cuando 1.2×TMB es más bajo', () => {
    expect(calcularPisoSeguridad(900)).toBe(PISO_SEGURIDAD_KCAL_MINIMO);
  });

  it('usa 1.2×TMB cuando es más alto que el mínimo absoluto', () => {
    expect(calcularPisoSeguridad(1500)).toBeCloseTo(1800, 5);
  });
});

describe('calcularObjetivoCalorico', () => {
  // GET=3000 y TMB=1600 mantienen el piso de seguridad (max(1200, 1600*1.2)=1920) muy por
  // debajo de cualquiera de los ajustes, para que estas pruebas midan el ajuste, no el piso.
  it('prioridad de pérdida de grasa produce fase de déficit', () => {
    const resultado = calcularObjetivoCalorico({ get: 3000, tmb: 1600, prioridad: 'perdida_grasa' });
    expect(resultado.fase).toBe('deficit');
    expect(resultado.ajusteKcal).toBeLessThan(0);
    expect(resultado.caloriasObjetivo).toBeCloseTo(3000 - 600, 5);
    expect(resultado.duracionSemanasEstimada).toBe(12);
  });

  it('prioridad de ganancia de músculo produce fase de superávit', () => {
    const resultado = calcularObjetivoCalorico({ get: 3000, tmb: 1600, prioridad: 'ganancia_musculo' });
    expect(resultado.fase).toBe('superavit');
    expect(resultado.ajusteKcal).toBeGreaterThan(0);
    expect(resultado.caloriasObjetivo).toBeCloseTo(3000 + 250, 5);
    expect(resultado.duracionSemanasEstimada).toBe(16);
  });

  it('recomposición produce fase de mantenimiento sin ajuste', () => {
    const resultado = calcularObjetivoCalorico({ get: 3000, tmb: 1600, prioridad: 'recomposicion' });
    expect(resultado.fase).toBe('mantenimiento');
    expect(resultado.ajusteKcal).toBe(0);
    expect(resultado.caloriasObjetivo).toBeCloseTo(3000, 5);
  });

  it('nunca deja el objetivo calórico por debajo del piso de seguridad', () => {
    // GET bajo + déficit fuerte empujaría por debajo del piso si no se protegiera.
    const resultado = calcularObjetivoCalorico({ get: 1300, tmb: 1200, prioridad: 'perdida_grasa' });
    expect(resultado.caloriasObjetivo).toBe(calcularPisoSeguridad(1200));
  });
});

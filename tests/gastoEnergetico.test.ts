import { describe, expect, it } from 'vitest';
import { calcularGastoEntrenamiento, calcularGET, FACTOR_NEAT } from '../lib/diagnostico/gastoEnergetico';
import type { DatosActividad } from '../lib/diagnostico/tipos';

function baseActividad(overrides: Partial<DatosActividad> = {}): DatosActividad {
  return {
    neat: 'sedentaria',
    entrena: false,
    ...overrides,
  };
}

describe('calcularGastoEntrenamiento', () => {
  it('devuelve 0 si la persona no entrena', () => {
    expect(calcularGastoEntrenamiento(baseActividad())).toBe(0);
  });

  it('devuelve 0 si faltan datos de entrenamiento aunque "entrena" sea true', () => {
    expect(calcularGastoEntrenamiento(baseActividad({ entrena: true }))).toBe(0);
  });

  it('calcula el promedio diario a partir de frecuencia, duración e intensidad', () => {
    const gasto = calcularGastoEntrenamiento(
      baseActividad({
        entrena: true,
        diasEntrenoPorSemana: 4,
        duracionEntrenoMinutos: 60,
        intensidadEntreno: 'moderada',
      })
    );
    // 60 min * 7 kcal/min * 4 días/semana / 7 días = 240 kcal/día
    expect(gasto).toBeCloseTo(240, 5);
  });

  it('a mayor intensidad, mayor gasto para la misma duración y frecuencia', () => {
    const base = { entrena: true, diasEntrenoPorSemana: 3, duracionEntrenoMinutos: 45 } as const;
    const baja = calcularGastoEntrenamiento(baseActividad({ ...base, intensidadEntreno: 'baja' }));
    const alta = calcularGastoEntrenamiento(baseActividad({ ...base, intensidadEntreno: 'alta' }));
    expect(alta).toBeGreaterThan(baja);
  });
});

describe('calcularGET', () => {
  it('combina TMB × factor NEAT + gasto de entrenamiento', () => {
    const resultado = calcularGET(1700, baseActividad({ neat: 'mixta' }));
    expect(resultado.factorNEAT).toBe(FACTOR_NEAT.mixta);
    expect(resultado.gastoEntrenamientoKcal).toBe(0);
    expect(resultado.get).toBeCloseTo(1700 * 1.35, 5);
  });

  it('suma el gasto de entrenamiento al gasto de NEAT', () => {
    const resultado = calcularGET(
      1700,
      baseActividad({
        neat: 'mixta',
        entrena: true,
        diasEntrenoPorSemana: 4,
        duracionEntrenoMinutos: 60,
        intensidadEntreno: 'moderada',
      })
    );
    expect(resultado.get).toBeCloseTo(1700 * 1.35 + 240, 5);
  });

  it('una actividad NEAT más alta produce un GET mayor con el mismo TMB', () => {
    const sedentaria = calcularGET(1700, baseActividad({ neat: 'sedentaria' }));
    const activa = calcularGET(1700, baseActividad({ neat: 'activa' }));
    expect(activa.get).toBeGreaterThan(sedentaria.get);
  });
});

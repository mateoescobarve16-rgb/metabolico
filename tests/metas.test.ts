import { describe, expect, it } from 'vitest';
import {
  calcularMetaGrasa,
  calcularMetaMusculo,
  calcularMetas,
  determinarPrioridad,
} from '../lib/diagnostico/metas';
import type { ResultadoMetaGrasa, ResultadoMetaMusculo } from '../lib/diagnostico/tipos';

describe('calcularMetaGrasa', () => {
  const base = { grasaCorporalActualPct: 35, pesoKg: 90 };

  it('conservadora reduce 2.5 puntos porcentuales (un cuarto del máximo)', () => {
    const meta = calcularMetaGrasa({ ...base, nivel: 'conservadora' });
    expect(meta.grasaCorporalObjetivoPct).toBeCloseTo(32.5, 5);
    expect(meta.kgAPerder).toBeCloseTo(2.25, 5);
  });

  it('moderada es exactamente la mitad del recorrido hacia máxima', () => {
    const moderada = calcularMetaGrasa({ ...base, nivel: 'moderada' });
    const maxima = calcularMetaGrasa({ ...base, nivel: 'maxima' });
    const conservadora = calcularMetaGrasa({ ...base, nivel: 'conservadora' });

    const recorridoModerada = base.grasaCorporalActualPct - moderada.grasaCorporalObjetivoPct;
    const recorridoMaxima = base.grasaCorporalActualPct - maxima.grasaCorporalObjetivoPct;
    expect(recorridoModerada).toBeCloseTo(recorridoMaxima / 2, 5);

    // Las tres metas están ordenadas: conservadora < moderada < máxima en kg a perder.
    expect(conservadora.kgAPerder).toBeLessThan(moderada.kgAPerder);
    expect(moderada.kgAPerder).toBeLessThan(maxima.kgAPerder);
  });

  it('nunca baja del piso de grasa corporal mínimo', () => {
    const meta = calcularMetaGrasa({ grasaCorporalActualPct: 12, pesoKg: 70, nivel: 'maxima' });
    expect(meta.grasaCorporalObjetivoPct).toBeGreaterThanOrEqual(10);
  });
});

describe('calcularMetaMusculo', () => {
  it('conservadora es mantener (0 kg a ganar)', () => {
    const meta = calcularMetaMusculo({ masaMuscularActualKg: 32, sexo: 'femenino', nivel: 'conservadora' });
    expect(meta.kgAGanar).toBe(0);
    expect(meta.masaMuscularObjetivoKg).toBe(32);
  });

  it('moderada es la mitad de máxima', () => {
    const moderada = calcularMetaMusculo({ masaMuscularActualKg: 32, sexo: 'femenino', nivel: 'moderada' });
    const maxima = calcularMetaMusculo({ masaMuscularActualKg: 32, sexo: 'femenino', nivel: 'maxima' });
    expect(moderada.kgAGanar).toBeCloseTo(maxima.kgAGanar / 2, 5);
  });

  it('el potencial máximo de ganancia es mayor para hombres que para mujeres', () => {
    const hombre = calcularMetaMusculo({ masaMuscularActualKg: 32, sexo: 'masculino', nivel: 'maxima' });
    const mujer = calcularMetaMusculo({ masaMuscularActualKg: 32, sexo: 'femenino', nivel: 'maxima' });
    expect(hombre.kgAGanar).toBeGreaterThan(mujer.kgAGanar);
  });
});

describe('determinarPrioridad', () => {
  const pesoKg = 90;

  it('devuelve "recomposicion" cuando ambas metas tienen magnitud relativa igual', () => {
    const grasa: ResultadoMetaGrasa = {
      nivel: 'moderada',
      grasaCorporalObjetivoPct: 30,
      grasaObjetivoKg: 27,
      kgAPerder: 2,
    };
    const musculo: ResultadoMetaMusculo = { nivel: 'moderada', masaMuscularObjetivoKg: 33, kgAGanar: 2 };
    expect(determinarPrioridad(grasa, musculo, pesoKg)).toBe('recomposicion');
  });

  it('devuelve "perdida_grasa" cuando esa meta domina', () => {
    const grasa: ResultadoMetaGrasa = {
      nivel: 'maxima',
      grasaCorporalObjetivoPct: 25,
      grasaObjetivoKg: 22.5,
      kgAPerder: 9,
    };
    const musculo: ResultadoMetaMusculo = { nivel: 'moderada', masaMuscularObjetivoKg: 33, kgAGanar: 2 };
    expect(determinarPrioridad(grasa, musculo, pesoKg)).toBe('perdida_grasa');
  });

  it('devuelve "ganancia_musculo" cuando esa meta domina', () => {
    const grasa: ResultadoMetaGrasa = {
      nivel: 'conservadora',
      grasaCorporalObjetivoPct: 32.5,
      grasaObjetivoKg: 29.25,
      kgAPerder: 1,
    };
    const musculo: ResultadoMetaMusculo = { nivel: 'maxima', masaMuscularObjetivoKg: 36, kgAGanar: 5 };
    expect(determinarPrioridad(grasa, musculo, pesoKg)).toBe('ganancia_musculo');
  });
});

describe('calcularMetas', () => {
  it('combina grasa, músculo y prioridad en un solo resultado', () => {
    const resultado = calcularMetas({
      grasaCorporalActualPct: 35,
      masaMuscularActualKg: 32,
      pesoKg: 90,
      sexo: 'femenino',
      nivelMetaGrasa: 'maxima',
      nivelMetaMusculo: 'moderada',
    });
    expect(resultado.grasa.kgAPerder).toBeCloseTo(9, 5);
    expect(resultado.musculo.kgAGanar).toBeCloseTo(1, 5);
    expect(resultado.prioridad).toBe('perdida_grasa');
  });
});

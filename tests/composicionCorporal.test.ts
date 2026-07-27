import { describe, expect, it } from 'vitest';
import {
  calcularIMC,
  calcularTMB,
  estimarComposicionCorporal,
  estimarGrasaCorporalDeurenberg,
  estimarMasaMuscularLeeJanssen,
  UMBRAL_DISCREPANCIA_GRASA_PCT,
} from '../lib/diagnostico/composicionCorporal';
import type { DatosCorporales } from '../lib/diagnostico/tipos';

function baseDatos(overrides: Partial<DatosCorporales> = {}): DatosCorporales {
  return {
    pesoKg: 80,
    estaturaCm: 180,
    edad: 30,
    sexo: 'masculino',
    ...overrides,
  };
}

describe('calcularIMC', () => {
  it('calcula el IMC a partir de peso y estatura', () => {
    expect(calcularIMC(80, 180)).toBeCloseTo(24.69, 2);
  });
});

describe('calcularTMB', () => {
  it('usa Mifflin-St Jeor con el ajuste +5 para hombres', () => {
    expect(calcularTMB(80, 180, 30, 'masculino')).toBe(1780);
  });

  it('usa Mifflin-St Jeor con el ajuste -161 para mujeres', () => {
    expect(calcularTMB(80, 180, 30, 'femenino')).toBe(1614);
  });

  it('la diferencia entre sexos es siempre 166 kcal para los mismos datos', () => {
    const hombre = calcularTMB(65, 165, 45, 'masculino');
    const mujer = calcularTMB(65, 165, 45, 'femenino');
    expect(hombre - mujer).toBe(166);
  });
});

describe('estimarGrasaCorporalDeurenberg', () => {
  it('calcula % de grasa corporal para hombres', () => {
    const imc = calcularIMC(80, 180);
    expect(estimarGrasaCorporalDeurenberg(imc, 30, 'masculino')).toBeCloseTo(20.33, 1);
  });

  it('calcula % de grasa corporal más alto para mujeres con los mismos datos', () => {
    const imc = calcularIMC(80, 180);
    const hombre = estimarGrasaCorporalDeurenberg(imc, 30, 'masculino');
    const mujer = estimarGrasaCorporalDeurenberg(imc, 30, 'femenino');
    expect(mujer).toBeGreaterThan(hombre);
    expect(mujer - hombre).toBeCloseTo(10.8, 1);
  });
});

describe('estimarMasaMuscularLeeJanssen', () => {
  it('estima masa muscular esquelética para hombres', () => {
    expect(estimarMasaMuscularLeeJanssen(80, 180, 30, 'masculino')).toBeCloseTo(33.92, 1);
  });

  it('estima menos masa muscular para mujeres con los mismos datos', () => {
    const hombre = estimarMasaMuscularLeeJanssen(80, 180, 30, 'masculino');
    const mujer = estimarMasaMuscularLeeJanssen(80, 180, 30, 'femenino');
    expect(mujer).toBeLessThan(hombre);
  });
});

describe('estimarComposicionCorporal', () => {
  it('usa los datos de InBody directamente cuando existen, sin marcar discrepancia', () => {
    const resultado = estimarComposicionCorporal(
      baseDatos({ grasaVisualPct: 35, inbody: { grasaCorporalPct: 22, masaMuscularKg: 34 } })
    );
    expect(resultado.fuente).toBe('inbody');
    expect(resultado.grasaCorporalPct).toBe(22);
    expect(resultado.masaMuscularKg).toBe(34);
    expect(resultado.advertenciaDiscrepancia).toBe(false);
  });

  it('promedia la selección visual con Deurenberg cuando no hay InBody', () => {
    const resultado = estimarComposicionCorporal(baseDatos({ grasaVisualPct: 25 }));
    expect(resultado.fuente).toBe('estimado');
    // Deurenberg para estos datos es ~20.33; el promedio con 25 debe caer entre ambos.
    expect(resultado.grasaCorporalPct).toBeGreaterThan(20.33);
    expect(resultado.grasaCorporalPct).toBeLessThan(25);
  });

  it('marca advertencia de discrepancia cuando la selección visual y Deurenberg difieren mucho', () => {
    const cercano = estimarComposicionCorporal(baseDatos({ grasaVisualPct: 25 }));
    const lejano = estimarComposicionCorporal(baseDatos({ grasaVisualPct: 35 }));
    expect(cercano.advertenciaDiscrepancia).toBe(false);
    expect(lejano.advertenciaDiscrepancia).toBe(true);
    expect(Math.abs(35 - 20.33)).toBeGreaterThan(UMBRAL_DISCREPANCIA_GRASA_PCT);
  });

  it('usa solo Deurenberg cuando no hay InBody ni selección visual', () => {
    const resultado = estimarComposicionCorporal(baseDatos());
    expect(resultado.grasaCorporalPct).toBeCloseTo(20.33, 1);
  });

  it('deriva masa grasa y masa magra consistentemente del peso total', () => {
    const resultado = estimarComposicionCorporal(baseDatos({ inbody: { grasaCorporalPct: 20 } }));
    expect(resultado.masaGrasaKg).toBeCloseTo(16, 5); // 80 * 20%
    expect(resultado.masaMagraKg).toBeCloseTo(64, 5);
    expect(resultado.masaGrasaKg + resultado.masaMagraKg).toBeCloseTo(80, 5);
  });
});

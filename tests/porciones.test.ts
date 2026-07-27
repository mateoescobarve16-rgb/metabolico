import { describe, expect, it } from 'vitest';
import { convertirMacrosAPorciones, GRAMOS_POR_PORCION } from '../lib/diagnostico/porciones';
import type { Macros } from '../lib/diagnostico/tipos';

describe('GRAMOS_POR_PORCION', () => {
  it('refleja el sistema de intercambio clínico estándar', () => {
    expect(GRAMOS_POR_PORCION.proteinas).toBe(7);
    expect(GRAMOS_POR_PORCION.cereales).toBe(15);
    expect(GRAMOS_POR_PORCION.frutas).toBe(15);
    expect(GRAMOS_POR_PORCION.grasas).toBe(5);
  });
});

function baseMacros(overrides: Partial<Macros> = {}): Macros {
  return {
    proteinaGKg: 2.2,
    proteinaG: 198,
    proteinaKcal: 792,
    grasaGKg: 0.7,
    grasaG: 63,
    grasaKcal: 567,
    carbohidratosG: 154.5,
    carbohidratosKcal: 618,
    ...overrides,
  };
}

describe('convertirMacrosAPorciones', () => {
  it('convierte proteína y grasa a porciones redondeadas a incrementos de 0.5', () => {
    const porciones = convertirMacrosAPorciones(baseMacros());
    expect(porciones.proteinas).toBe(28.5);
    expect(porciones.grasas).toBe(12.5);
  });

  it('asigna verduras como una cantidad fija/generosa, independiente de los macros', () => {
    const porciones = convertirMacrosAPorciones(baseMacros(), { verdurasPorDia: 5 });
    expect(porciones.verduras).toBe(5);

    const conMasVerduras = convertirMacrosAPorciones(baseMacros(), { verdurasPorDia: 8 });
    expect(conMasVerduras.verduras).toBe(8);
  });

  it('reparte el carbohidrato restante (tras descontar verduras) entre cereales y frutas', () => {
    const porciones = convertirMacrosAPorciones(baseMacros());
    expect(porciones.frutas).toBe(1.5);
    expect(porciones.cereales).toBe(7);
  });

  it('una proporción de fruta más alta le quita porciones a cereales y se las da a frutas', () => {
    const conMasFruta = convertirMacrosAPorciones(baseMacros(), { proporcionFrutaVsCereal: 0.5 });
    const default_ = convertirMacrosAPorciones(baseMacros());
    expect(conMasFruta.frutas).toBeGreaterThan(default_.frutas);
    expect(conMasFruta.cereales).toBeLessThan(default_.cereales);
  });

  it('nunca deja porciones negativas si las verduras cubren todo el carbohidrato disponible', () => {
    const porciones = convertirMacrosAPorciones(baseMacros({ carbohidratosG: 10 }), { verdurasPorDia: 5 });
    expect(porciones.cereales).toBe(0);
    expect(porciones.frutas).toBe(0);
  });
});

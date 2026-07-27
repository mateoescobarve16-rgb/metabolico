import { describe, expect, it } from 'vitest';
import { calcularMacros } from '../lib/diagnostico/macros';

describe('calcularMacros', () => {
  it('fija proteína y grasa por kg de peso, y el carbohidrato absorbe el resto', () => {
    const macros = calcularMacros({ pesoKg: 90, caloriasObjetivo: 1977, fase: 'deficit' });

    expect(macros.proteinaG).toBeCloseTo(198, 5); // 2.2 g/kg en déficit
    expect(macros.grasaG).toBeCloseTo(63, 5); // 0.7 g/kg mínimo
    expect(macros.carbohidratosG).toBeCloseTo(154.5, 5);
  });

  it('los tres macros en kcal siempre suman exactamente las calorías objetivo', () => {
    const macros = calcularMacros({ pesoKg: 75, caloriasObjetivo: 2200, fase: 'superavit' });
    const total = macros.proteinaKcal + macros.grasaKcal + macros.carbohidratosKcal;
    expect(total).toBeCloseTo(2200, 5);
  });

  it('usa más proteína por kg en déficit que en superávit o mantenimiento', () => {
    const enDeficit = calcularMacros({ pesoKg: 80, caloriasObjetivo: 2000, fase: 'deficit' });
    const enSuperavit = calcularMacros({ pesoKg: 80, caloriasObjetivo: 2000, fase: 'superavit' });
    expect(enDeficit.proteinaGKg).toBeGreaterThan(enSuperavit.proteinaGKg);
  });

  it('nunca deja el carbohidrato en negativo si proteína+grasa superan las calorías objetivo', () => {
    const macros = calcularMacros({ pesoKg: 90, caloriasObjetivo: 1200, fase: 'deficit' });
    expect(macros.carbohidratosKcal).toBe(0);
    expect(macros.carbohidratosG).toBe(0);
  });
});

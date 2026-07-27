import { describe, expect, it } from 'vitest';
import { determinarComidas } from '../lib/diagnostico/comidas';

describe('determinarComidas', () => {
  it('con poco entrenamiento y calorías moderadas, se queda en las 3 comidas base', () => {
    const resultado = determinarComidas({ diasEntrenoPorSemana: 2, caloriasObjetivo: 1600, pesoKg: 80 });
    expect(resultado.comidas).toEqual(['desayuno', 'almuerzo', 'cena']);
    expect(resultado.motivo).toHaveLength(0);
  });

  it('entrenar 4+ días por semana agrega una comida a media mañana', () => {
    const resultado = determinarComidas({ diasEntrenoPorSemana: 4, caloriasObjetivo: 1600, pesoKg: 80 });
    expect(resultado.comidas).toEqual(['desayuno', 'media_manana', 'almuerzo', 'cena']);
    expect(resultado.motivo).toHaveLength(1);
  });

  it('un objetivo calórico alto agrega una comida a media tarde', () => {
    const resultado = determinarComidas({ diasEntrenoPorSemana: 2, caloriasObjetivo: 2800, pesoKg: 80 });
    expect(resultado.comidas).toEqual(['desayuno', 'almuerzo', 'media_tarde', 'cena']);
    expect(resultado.motivo).toHaveLength(1);
  });

  it('ambas condiciones a la vez llegan al tope de 5 comidas', () => {
    const resultado = determinarComidas({ diasEntrenoPorSemana: 5, caloriasObjetivo: 2800, pesoKg: 80 });
    expect(resultado.comidas).toEqual(['desayuno', 'media_manana', 'almuerzo', 'media_tarde', 'cena']);
    expect(resultado.comidas).toHaveLength(5);
    expect(resultado.motivo).toHaveLength(2);
  });

  it('nunca se le pregunta al usuario cuántas comidas quiere — el resultado es siempre determinístico', () => {
    const a = determinarComidas({ diasEntrenoPorSemana: 4, caloriasObjetivo: 2000, pesoKg: 70 });
    const b = determinarComidas({ diasEntrenoPorSemana: 4, caloriasObjetivo: 2000, pesoKg: 70 });
    expect(a).toEqual(b);
  });
});

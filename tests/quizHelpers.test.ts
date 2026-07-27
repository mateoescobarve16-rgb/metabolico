import { describe, expect, it } from 'vitest';
import { calcularHorasSueno, calificarHorasSueno } from '../lib/quiz/horarios';
import { calcularEdad } from '../lib/quiz/fechas';
import { normalizarAlergias } from '../lib/quiz/normalizarTexto';

describe('calcularHorasSueno', () => {
  it('calcula horas dentro del mismo día lógico (cruzando medianoche)', () => {
    expect(calcularHorasSueno('23:00', '06:00')).toBeCloseTo(7, 5);
  });

  it('maneja acostarse después de medianoche', () => {
    expect(calcularHorasSueno('01:15', '06:15')).toBeCloseTo(5, 5);
  });

  it('maneja acostarse muy temprano y levantarse muy tarde (caso extremo)', () => {
    expect(calcularHorasSueno('18:00', '09:00')).toBeCloseTo(15, 5);
  });
});

describe('calificarHorasSueno', () => {
  it('menos de 6 horas es "bajo"', () => {
    expect(calificarHorasSueno(5)).toBe('bajo');
  });

  it('entre 6 y 9 horas es "saludable"', () => {
    expect(calificarHorasSueno(7.5)).toBe('saludable');
  });

  it('más de 9 horas es "alto"', () => {
    expect(calificarHorasSueno(15)).toBe('alto');
  });
});

describe('calcularEdad', () => {
  it('calcula la edad cumplida cuando ya pasó el cumpleaños este año', () => {
    expect(calcularEdad('1994-05-10', new Date('2026-07-25'))).toBe(32);
  });

  it('resta un año cuando el cumpleaños todavía no ha pasado este año', () => {
    expect(calcularEdad('1994-12-10', new Date('2026-07-25'))).toBe(31);
  });

  it('maneja el día exacto del cumpleaños', () => {
    expect(calcularEdad('1994-07-25', new Date('2026-07-25'))).toBe(32);
  });
});

describe('normalizarAlergias', () => {
  it('separa por saltos de línea, comas y puntos, sin espacios ni mayúsculas', () => {
    expect(normalizarAlergias('Lactosa.\nBrocoli.\nMani.')).toEqual(['lactosa', 'brocoli', 'mani']);
  });

  it('ignora entradas vacías', () => {
    expect(normalizarAlergias('Maní,, ,Lactosa')).toEqual(['maní', 'lactosa']);
  });
});

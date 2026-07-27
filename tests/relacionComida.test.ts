import { describe, expect, it } from 'vitest';
import { evaluarRelacionComida } from '../lib/condiciones/relacionComida';
import type { RespuestasRelacionComida } from '../lib/condiciones/relacionComida';

function baseRespuestas(overrides: Partial<RespuestasRelacionComida> = {}): RespuestasRelacionComida {
  return {
    percepcion: 'tranquila',
    atracones: 'nunca',
    conductas: [],
    ...overrides,
  };
}

describe('evaluarRelacionComida', () => {
  it('sin ninguna señal, no hay nota', () => {
    const resultado = evaluarRelacionComida(baseRespuestas());
    expect(resultado.nivel).toBe('sin_nota');
  });

  it('cualquier conducta compensatoria activa la restricción, sin importar el resto', () => {
    const resultado = evaluarRelacionComida(
      baseRespuestas({ percepcion: 'tranquila', atracones: 'nunca', conductas: ['vomito'] })
    );
    expect(resultado.nivel).toBe('restriccion');
  });

  it('la restricción gana incluso si las otras dos respuestas son las más severas', () => {
    const resultado = evaluarRelacionComida(
      baseRespuestas({ percepcion: 'conflictiva', atracones: 'frecuentemente', conductas: ['restriccion_severa'] })
    );
    expect(resultado.nivel).toBe('restriccion');
  });

  it('"conflictiva hace tiempo" por sí sola activa la tarjeta de advertencia', () => {
    const resultado = evaluarRelacionComida(baseRespuestas({ percepcion: 'conflictiva', atracones: 'nunca' }));
    expect(resultado.nivel).toBe('tarjeta_advertencia');
  });

  it('atracones "frecuentemente" por sí solos activan la tarjeta de advertencia', () => {
    const resultado = evaluarRelacionComida(baseRespuestas({ percepcion: 'tranquila', atracones: 'frecuentemente' }));
    expect(resultado.nivel).toBe('tarjeta_advertencia');
  });

  it('"culpa frecuente" combinada con atracones "a veces" activa la tarjeta', () => {
    const resultado = evaluarRelacionComida(
      baseRespuestas({ percepcion: 'culpa_frecuente', atracones: 'a_veces' })
    );
    expect(resultado.nivel).toBe('tarjeta_advertencia');
  });

  it('"culpa frecuente" sola (sin atracones frecuentes) es solo una nota suave', () => {
    const resultado = evaluarRelacionComida(baseRespuestas({ percepcion: 'culpa_frecuente', atracones: 'nunca' }));
    expect(resultado.nivel).toBe('nota_suave');
  });

  it('"a veces ansiedad" aislado es una nota suave', () => {
    const resultado = evaluarRelacionComida(baseRespuestas({ percepcion: 'a_veces_ansiedad', atracones: 'nunca' }));
    expect(resultado.nivel).toBe('nota_suave');
  });
});

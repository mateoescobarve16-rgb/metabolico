import { describe, expect, it } from 'vitest';
import { evaluarCondiciones } from '../lib/condiciones/evaluarCondiciones';

describe('evaluarCondiciones', () => {
  it('diabetes con uso de insulina es restricción — el tipo no importa, la insulina sí', () => {
    const resultado = evaluarCondiciones([{ condicionId: 'diabetes', respuestas: { usaInsulina: 'si' } }]);
    expect(resultado.veredictoFinal).toBe('restriccion');
    expect(resultado.requiereDerivacion).toBe(true);
  });

  it('diabetes sin insulina es un ajuste, no una restricción', () => {
    const resultado = evaluarCondiciones([{ condicionId: 'diabetes', respuestas: { usaInsulina: 'no' } }]);
    expect(resultado.veredictoFinal).toBe('ajuste');
    expect(resultado.requiereDerivacion).toBe(false);
  });

  it('embarazo siempre es restricción, sin pregunta de seguimiento', () => {
    const resultado = evaluarCondiciones([{ condicionId: 'embarazo' }]);
    expect(resultado.veredictoFinal).toBe('restriccion');
  });

  it('SOP continúa sin fricción', () => {
    const resultado = evaluarCondiciones([{ condicionId: 'sop' }]);
    expect(resultado.veredictoFinal).toBe('continua');
  });

  it('cirugía bariátrica: restricción si fue hace menos de 12 meses, ajuste si fue hace más', () => {
    const reciente = evaluarCondiciones([
      { condicionId: 'cirugia_bariatrica', respuestas: { tiempoDesdeCirugia: 'menos_12_meses' } },
    ]);
    const antigua = evaluarCondiciones([
      { condicionId: 'cirugia_bariatrica', respuestas: { tiempoDesdeCirugia: 'mas_12_meses' } },
    ]);
    expect(reciente.veredictoFinal).toBe('restriccion');
    expect(antigua.veredictoFinal).toBe('ajuste');
  });

  it('enfermedad renal: ajuste solo si está confirmada como leve y controlada', () => {
    const controlada = evaluarCondiciones([
      { condicionId: 'enfermedad_renal', respuestas: { levaControlada: 'si' } },
    ]);
    const noControlada = evaluarCondiciones([
      { condicionId: 'enfermedad_renal', respuestas: { levaControlada: 'no' } },
    ]);
    const noSabe = evaluarCondiciones([
      { condicionId: 'enfermedad_renal', respuestas: { levaControlada: 'no_se' } },
    ]);
    expect(controlada.veredictoFinal).toBe('ajuste');
    expect(noControlada.veredictoFinal).toBe('restriccion');
    expect(noSabe.veredictoFinal).toBe('restriccion');
  });

  it('EII: restricción solo si está en brote activo', () => {
    const enBrote = evaluarCondiciones([{ condicionId: 'eii', respuestas: { enBrote: 'si' } }]);
    const enRemision = evaluarCondiciones([{ condicionId: 'eii', respuestas: { enBrote: 'no' } }]);
    expect(enBrote.veredictoFinal).toBe('restriccion');
    expect(enRemision.veredictoFinal).toBe('ajuste');
  });

  it('trastornos de la conducta alimentaria: restricción si hay conductas diagnosticadas', () => {
    const conConductas = evaluarCondiciones([
      { condicionId: 'tca', respuestas: { conductasDiagnosticadas: 'si' } },
    ]);
    expect(conConductas.veredictoFinal).toBe('restriccion');
  });

  it('lanza un error si la condición no existe en la matriz', () => {
    expect(() => evaluarCondiciones([{ condicionId: 'no_existe' }])).toThrow();
  });

  it('el veredicto agregado toma siempre el peor de todas las condiciones marcadas', () => {
    const resultado = evaluarCondiciones([
      { condicionId: 'sop' }, // continua
      { condicionId: 'hipertension' }, // continua
      { condicionId: 'enfermedad_celiaca' }, // ajuste
      { condicionId: 'embarazo' }, // restriccion
    ]);
    expect(resultado.veredictoFinal).toBe('restriccion');
    expect(resultado.resultados).toHaveLength(4);
  });

  it('el screening incondicional de glicemia agrega un ajuste aunque no se haya marcado ninguna condición', () => {
    const resultado = evaluarCondiciones([], 'si');
    expect(resultado.resultados).toHaveLength(1);
    expect(resultado.resultados[0].condicionId).toBe('screening_glicemia');
    expect(resultado.veredictoFinal).toBe('ajuste');
  });

  it('sin condiciones marcadas y sin señal de screening, el veredicto es continúa', () => {
    const resultado = evaluarCondiciones([]);
    expect(resultado.veredictoFinal).toBe('continua');
    expect(resultado.requiereDerivacion).toBe(false);
  });
});

import { describe, expect, it } from 'vitest';
import { estimarComposicionCorporal } from '../lib/diagnostico/composicionCorporal';
import { calcularGET } from '../lib/diagnostico/gastoEnergetico';
import { calcularMetas } from '../lib/diagnostico/metas';
import { calcularObjetivoCalorico } from '../lib/diagnostico/objetivoCalorico';
import { calcularMacros } from '../lib/diagnostico/macros';
import { convertirMacrosAPorciones } from '../lib/diagnostico/porciones';
import { determinarComidas } from '../lib/diagnostico/comidas';
import { evaluarCondiciones } from '../lib/condiciones/evaluarCondiciones';
import { evaluarRelacionComida } from '../lib/condiciones/relacionComida';

/**
 * Encadena TODOS los módulos con un escenario realista (basado en el prototipo de
 * referencia explorado con el usuario) para confirmar que la tubería completa produce
 * un plan coherente de principio a fin — no solo que cada pieza funcione aislada.
 */
describe('Escenario completo: de datos crudos a plan generado', () => {
  it('produce un plan coherente para una persona sedentaria con prioridad de pérdida de grasa', () => {
    // 1. Datos de entrada, estilo cuestionario.
    const datosCorporales = {
      pesoKg: 90,
      estaturaCm: 165,
      edad: 30,
      sexo: 'masculino' as const,
      grasaVisualPct: 35,
    };
    const actividad = {
      neat: 'sedentaria' as const,
      entrena: true,
      diasEntrenoPorSemana: 3,
      duracionEntrenoMinutos: 45,
      intensidadEntreno: 'moderada' as const,
    };

    // 2. Composición corporal.
    const composicion = estimarComposicionCorporal(datosCorporales);
    expect(composicion.grasaCorporalPct).toBeCloseTo(32.68, 1);
    expect(composicion.advertenciaDiscrepancia).toBe(false);

    // 3. Gasto energético.
    const gasto = calcularGET(composicion.tmb, actividad);
    expect(gasto.get).toBeCloseTo(2278.5, 1);

    // 4. Metas y prioridad.
    const metas = calcularMetas({
      grasaCorporalActualPct: composicion.grasaCorporalPct,
      masaMuscularActualKg: composicion.masaMuscularKg,
      pesoKg: datosCorporales.pesoKg,
      sexo: datosCorporales.sexo,
      nivelMetaGrasa: 'maxima',
      nivelMetaMusculo: 'moderada',
    });
    expect(metas.grasa.kgAPerder).toBeCloseTo(9, 0);
    expect(metas.prioridad).toBe('perdida_grasa');

    // 5. Objetivo calórico y fase — aquí el piso de seguridad SÍ se activa: con un TMB alto
    // (persona de 90kg), el déficit estándar de 600 kcal empujaría por debajo de 1.2×TMB.
    const objetivo = calcularObjetivoCalorico({ get: gasto.get, tmb: composicion.tmb, prioridad: metas.prioridad });
    expect(objetivo.fase).toBe('deficit');
    expect(objetivo.caloriasObjetivo).toBeCloseTo(composicion.tmb * 1.2, 1);
    expect(objetivo.caloriasObjetivo).toBeLessThan(gasto.get); // sigue siendo un déficit real, solo que protegido

    // 6. Macronutrientes — siempre deben sumar exacto al objetivo calórico.
    const macros = calcularMacros({
      pesoKg: datosCorporales.pesoKg,
      caloriasObjetivo: objetivo.caloriasObjetivo,
      fase: objetivo.fase,
    });
    expect(macros.proteinaKcal + macros.grasaKcal + macros.carbohidratosKcal).toBeCloseTo(
      objetivo.caloriasObjetivo,
      5
    );

    // 7. Porciones por grupo de alimento.
    const porciones = convertirMacrosAPorciones(macros);
    expect(porciones.proteinas).toBeGreaterThan(0);
    expect(porciones.verduras).toBe(5);

    // 8. Número de comidas — prescrito, no preguntado. 3 días/semana no llega al umbral de 4+.
    const comidas = determinarComidas({
      diasEntrenoPorSemana: actividad.diasEntrenoPorSemana,
      caloriasObjetivo: objetivo.caloriasObjetivo,
      pesoKg: datosCorporales.pesoKg,
    });
    expect(comidas.comidas).toEqual(['desayuno', 'almuerzo', 'cena']);

    // 9. Condiciones médicas — resistencia a la insulina + celiaquía, ambas "ajuste", sin restricción.
    const condiciones = evaluarCondiciones([
      { condicionId: 'resistencia_insulina' },
      { condicionId: 'enfermedad_celiaca' },
    ]);
    expect(condiciones.veredictoFinal).toBe('ajuste');
    expect(condiciones.requiereDerivacion).toBe(false);

    // 10. Relación con la comida — culpa frecuente + atracones ocasionales activa la tarjeta.
    const relacionComida = evaluarRelacionComida({
      percepcion: 'culpa_frecuente',
      atracones: 'a_veces',
      conductas: [],
    });
    expect(relacionComida.nivel).toBe('tarjeta_advertencia');

    // 11. Snapshot legible del plan completo, para revisión humana.
    console.log(`
--- Escenario completo ---
Composición: IMC ${composicion.imc.toFixed(1)} · Grasa ${composicion.grasaCorporalPct.toFixed(1)}% (${composicion.masaGrasaKg.toFixed(1)}kg) · Músculo ${composicion.masaMuscularKg.toFixed(1)}kg
Gasto:       TMB ${composicion.tmb.toFixed(0)} kcal · GET ${gasto.get.toFixed(0)} kcal
Meta grasa:  -${metas.grasa.kgAPerder.toFixed(1)}kg → ${metas.grasa.grasaCorporalObjetivoPct.toFixed(1)}% · Prioridad: ${metas.prioridad}
Fase:        ${objetivo.fase} (${objetivo.duracionSemanasEstimada} semanas) · Objetivo: ${objetivo.caloriasObjetivo.toFixed(0)} kcal/día
Macros:      P ${macros.proteinaG.toFixed(0)}g · C ${macros.carbohidratosG.toFixed(0)}g · G ${macros.grasaG.toFixed(0)}g
Porciones:   Prot ${porciones.proteinas} · Cer ${porciones.cereales} · Fru ${porciones.frutas} · Verd ${porciones.verduras} · Gra ${porciones.grasas}
Comidas:     ${comidas.comidas.join(', ')}
Condiciones: ${condiciones.veredictoFinal} (derivación: ${condiciones.requiereDerivacion})
Rel. comida: ${relacionComida.nivel}
---------------------------`);
  });
});

import type {
  DatosActividad,
  DatosCorporales,
  Macros,
  NivelMeta,
  PorcionesPorGrupo,
  ResultadoComidas,
  ResultadoComposicionCorporal,
  ResultadoGastoEnergetico,
  ResultadoMetas,
  ResultadoObjetivoCalorico,
} from './tipos';
import { estimarComposicionCorporal } from './composicionCorporal';
import { calcularGET } from './gastoEnergetico';
import { calcularMetas } from './metas';
import { calcularObjetivoCalorico } from './objetivoCalorico';
import { calcularMacros } from './macros';
import { convertirMacrosAPorciones } from './porciones';
import { determinarComidas } from './comidas';

export interface ParametrosPlanCompleto {
  datosCorporales: DatosCorporales;
  actividad: DatosActividad;
  nivelMetaGrasa: NivelMeta;
  nivelMetaMusculo: NivelMeta;
}

export interface ResultadoPlanCompleto {
  composicion: ResultadoComposicionCorporal;
  gasto: ResultadoGastoEnergetico;
  metas: ResultadoMetas;
  objetivo: ResultadoObjetivoCalorico;
  macros: Macros;
  porciones: PorcionesPorGrupo;
  comidas: ResultadoComidas;
}

/**
 * Encadena todo el algoritmo (composición corporal → gasto energético → metas → objetivo
 * calórico → macros → porciones → comidas). Función pura y determinística, reutilizada tanto
 * por la UI (para mostrar el plan) como por el endpoint que lo persiste — una sola fuente de
 * verdad para el cálculo, nunca duplicada.
 */
export function calcularPlanCompleto(params: ParametrosPlanCompleto): ResultadoPlanCompleto {
  const composicion = estimarComposicionCorporal(params.datosCorporales);
  const gasto = calcularGET(composicion.tmb, params.actividad);

  const metas = calcularMetas({
    grasaCorporalActualPct: composicion.grasaCorporalPct,
    masaMuscularActualKg: composicion.masaMuscularKg,
    pesoKg: params.datosCorporales.pesoKg,
    sexo: params.datosCorporales.sexo,
    nivelMetaGrasa: params.nivelMetaGrasa,
    nivelMetaMusculo: params.nivelMetaMusculo,
  });

  const objetivo = calcularObjetivoCalorico({
    get: gasto.get,
    tmb: composicion.tmb,
    prioridad: metas.prioridad,
  });

  const macros = calcularMacros({
    pesoKg: params.datosCorporales.pesoKg,
    caloriasObjetivo: objetivo.caloriasObjetivo,
    fase: objetivo.fase,
  });

  const porciones = convertirMacrosAPorciones(macros);

  const comidas = determinarComidas({
    diasEntrenoPorSemana: params.actividad.diasEntrenoPorSemana ?? 0,
    caloriasObjetivo: objetivo.caloriasObjetivo,
    pesoKg: params.datosCorporales.pesoKg,
  });

  return { composicion, gasto, metas, objetivo, macros, porciones, comidas };
}

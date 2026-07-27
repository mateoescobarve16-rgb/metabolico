import type { DatosCorporales, ResultadoComposicionCorporal, Sexo } from './tipos';

/** Si la selección visual y Deurenberg difieren por más de esto (puntos porcentuales), se marca la advertencia interna. */
export const UMBRAL_DISCREPANCIA_GRASA_PCT = 8;

export function calcularIMC(pesoKg: number, estaturaCm: number): number {
  const estaturaM = estaturaCm / 100;
  return pesoKg / (estaturaM * estaturaM);
}

/** Tasa Metabólica Basal — fórmula de Mifflin-St Jeor. */
export function calcularTMB(pesoKg: number, estaturaCm: number, edad: number, sexo: Sexo): number {
  const base = 10 * pesoKg + 6.25 * estaturaCm - 5 * edad;
  return sexo === 'masculino' ? base + 5 : base - 161;
}

/** % de grasa corporal estimado a partir del IMC — fórmula de Deurenberg (1991). */
export function estimarGrasaCorporalDeurenberg(imc: number, edad: number, sexo: Sexo): number {
  const factorSexo = sexo === 'masculino' ? 1 : 0;
  return 1.2 * imc + 0.23 * edad - 10.8 * factorSexo - 5.4;
}

/**
 * Estimación de masa muscular esquelética por antropometría — ecuación de Lee et al. (2000),
 * calibrada para aproximarse a lo que reportaría una báscula de bioimpedancia (InBody).
 */
export function estimarMasaMuscularLeeJanssen(
  pesoKg: number,
  estaturaCm: number,
  edad: number,
  sexo: Sexo
): number {
  const estaturaM = estaturaCm / 100;
  const factorSexo = sexo === 'masculino' ? 1 : 0;
  return 0.244 * pesoKg + 7.8 * estaturaM - 0.098 * edad + 6.6 * factorSexo - 3.3;
}

/**
 * Combina InBody (si existe) con la selección visual + Deurenberg para estimar la composición
 * corporal completa. Función pura y determinística: mismos datos, mismo resultado siempre.
 */
export function estimarComposicionCorporal(datos: DatosCorporales): ResultadoComposicionCorporal {
  const tmb = calcularTMB(datos.pesoKg, datos.estaturaCm, datos.edad, datos.sexo);
  const imc = calcularIMC(datos.pesoKg, datos.estaturaCm);

  let grasaCorporalPct: number;
  let fuente: ResultadoComposicionCorporal['fuente'];
  let advertenciaDiscrepancia = false;

  if (datos.inbody?.grasaCorporalPct != null) {
    grasaCorporalPct = datos.inbody.grasaCorporalPct;
    fuente = 'inbody';
  } else {
    const deurenberg = estimarGrasaCorporalDeurenberg(imc, datos.edad, datos.sexo);
    if (datos.grasaVisualPct != null) {
      grasaCorporalPct = (datos.grasaVisualPct + deurenberg) / 2;
      advertenciaDiscrepancia = Math.abs(datos.grasaVisualPct - deurenberg) > UMBRAL_DISCREPANCIA_GRASA_PCT;
    } else {
      grasaCorporalPct = deurenberg;
    }
    fuente = 'estimado';
  }

  const masaGrasaKg = datos.pesoKg * (grasaCorporalPct / 100);
  const masaMagraKg = datos.pesoKg - masaGrasaKg;
  const masaMuscularKg =
    datos.inbody?.masaMuscularKg ??
    estimarMasaMuscularLeeJanssen(datos.pesoKg, datos.estaturaCm, datos.edad, datos.sexo);

  return {
    tmb,
    imc,
    grasaCorporalPct,
    masaGrasaKg,
    masaMagraKg,
    masaMuscularKg,
    fuente,
    advertenciaDiscrepancia,
  };
}

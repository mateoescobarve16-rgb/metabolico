import { calcularPlanCompleto } from '@/lib/diagnostico/planCompleto';
import type { RespuestasCompletas } from '../tipos';
import { construirParametrosPlan, razonesRestriccion } from '../construirParametrosPlan';
import { PantallaDerivacion } from './PantallaDerivacion';

const NOMBRE_COMIDA: Record<string, string> = {
  desayuno: 'Desayuno',
  media_manana: 'Media mañana',
  almuerzo: 'Almuerzo',
  media_tarde: 'Media tarde',
  cena: 'Cena',
};

const NOMBRE_FASE: Record<string, string> = {
  deficit: 'Déficit',
  superavit: 'Superávit',
  mantenimiento: 'Mantenimiento',
};

const NOMBRE_PRIORIDAD: Record<string, string> = {
  perdida_grasa: 'Pérdida de grasa',
  ganancia_musculo: 'Ganancia de músculo',
  recomposicion: 'Recomposición corporal',
};

export function PlanGenerado({ respuestas }: { respuestas: RespuestasCompletas }) {
  const razones = razonesRestriccion(respuestas);
  if (razones.length > 0) {
    return <PantallaDerivacion razones={razones} />;
  }

  const parametros = construirParametrosPlan(respuestas);
  if (!parametros) {
    return <p className="text-sm text-neutral-500">Faltan datos para generar el plan.</p>;
  }

  const { composicion, gasto, metas, objetivo, macros, porciones, comidas } = calcularPlanCompleto(parametros);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Este es tu Plan de Alimentación Personalizado, {respuestas.apodo}</h2>
      </div>

      <div className="rounded-md border border-neutral-200 bg-white p-4 text-sm">
        <p className="mb-1 font-semibold">Diagnóstico</p>
        <p>
          IMC {composicion.imc.toFixed(1)} · Grasa {composicion.grasaCorporalPct.toFixed(1)}% · Músculo{' '}
          {composicion.masaMuscularKg.toFixed(1)}kg
        </p>
        <p>Prioridad: {NOMBRE_PRIORIDAD[metas.prioridad]}</p>
      </div>

      <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm">
        <p className="mb-1 font-semibold text-emerald-900">Análisis calórico</p>
        <p>
          TMB {composicion.tmb.toFixed(0)} kcal · GET {gasto.get.toFixed(0)} kcal
        </p>
        <p>
          Fase: {NOMBRE_FASE[objetivo.fase]} ({objetivo.duracionSemanasEstimada} semanas)
        </p>
        <p className="text-lg font-bold text-emerald-900">{objetivo.caloriasObjetivo.toFixed(0)} kcal/día</p>
        <p>
          Proteína {macros.proteinaG.toFixed(0)}g · Carbohidratos {macros.carbohidratosG.toFixed(0)}g · Grasas{' '}
          {macros.grasaG.toFixed(0)}g
        </p>
      </div>

      <div className="rounded-md border border-neutral-200 bg-white p-4 text-sm">
        <p className="mb-2 font-semibold">Porciones diarias por grupo</p>
        <div className="grid grid-cols-5 gap-2 text-center">
          <div>
            <p className="font-bold">{porciones.proteinas}</p>
            <p className="text-xs text-neutral-500">Prot.</p>
          </div>
          <div>
            <p className="font-bold">{porciones.cereales}</p>
            <p className="text-xs text-neutral-500">Cer.</p>
          </div>
          <div>
            <p className="font-bold">{porciones.frutas}</p>
            <p className="text-xs text-neutral-500">Fru.</p>
          </div>
          <div>
            <p className="font-bold">{porciones.verduras}</p>
            <p className="text-xs text-neutral-500">Verd.</p>
          </div>
          <div>
            <p className="font-bold">{porciones.grasas}</p>
            <p className="text-xs text-neutral-500">Gra.</p>
          </div>
        </div>
      </div>

      <div className="rounded-md border border-neutral-200 bg-white p-4 text-sm">
        <p className="mb-2 font-semibold">Tus comidas</p>
        <p>{comidas.comidas.map((c) => NOMBRE_COMIDA[c] ?? c).join(' · ')}</p>
        {comidas.motivo.length > 0 && (
          <ul className="mt-2 list-inside list-disc text-xs text-neutral-500">
            {comidas.motivo.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-xs text-neutral-500">
        Este plan no reemplaza consulta médica. El banco de alimentos por porción todavía está en construcción —
        por ahora este es el esqueleto calórico y de porciones del plan.
      </p>
    </div>
  );
}

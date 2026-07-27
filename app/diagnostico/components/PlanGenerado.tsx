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

const GRUPOS_PORCIONES: { clave: 'proteinas' | 'cereales' | 'frutas' | 'verduras' | 'grasas'; label: string; color: string }[] = [
  { clave: 'proteinas', label: 'Proteína', color: 'bg-brand-500' },
  { clave: 'cereales', label: 'Cereales', color: 'bg-gold-500' },
  { clave: 'frutas', label: 'Frutas', color: 'bg-rose-400' },
  { clave: 'verduras', label: 'Verduras', color: 'bg-emerald-500' },
  { clave: 'grasas', label: 'Grasas', color: 'bg-sky-500' },
];

export function PlanGenerado({ respuestas }: { respuestas: RespuestasCompletas }) {
  const razones = razonesRestriccion(respuestas);
  if (razones.length > 0) {
    return <PantallaDerivacion razones={razones} />;
  }

  const parametros = construirParametrosPlan(respuestas);
  if (!parametros) {
    return <p className="text-sm text-foreground-soft">Faltan datos para generar el plan.</p>;
  }

  const { composicion, metas, objetivo, macros, porciones, comidas } = calcularPlanCompleto(parametros);

  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">Tu plan está listo</p>
        <h2 className="step-title mt-1">Hola {respuestas.apodo}, esto es lo que armamos para ti</h2>
      </div>

      {/* Hero: calorías objetivo */}
      <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-white shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-100">Calorías objetivo</p>
        <p className="font-display text-5xl font-semibold tracking-tight">
          {objetivo.caloriasObjetivo.toFixed(0)}
          <span className="ml-2 text-lg font-sans font-medium text-brand-100">kcal/día</span>
        </p>
        <p className="mt-2 text-sm text-brand-50">
          Fase de {NOMBRE_FASE[objetivo.fase]} · {objetivo.duracionSemanasEstimada} semanas · Prioridad:{' '}
          {NOMBRE_PRIORIDAD[metas.prioridad]}
        </p>
      </div>

      {/* Diagnóstico */}
      <div className="card p-4 text-sm">
        <p className="mb-2 font-semibold text-foreground">Diagnóstico corporal</p>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="font-display text-xl font-semibold text-foreground">{composicion.imc.toFixed(1)}</p>
            <p className="text-xs text-foreground-soft">IMC</p>
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-foreground">
              {composicion.grasaCorporalPct.toFixed(1)}%
            </p>
            <p className="text-xs text-foreground-soft">Grasa</p>
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-foreground">
              {composicion.masaMuscularKg.toFixed(1)}kg
            </p>
            <p className="text-xs text-foreground-soft">Músculo</p>
          </div>
        </div>
      </div>

      {/* Macros */}
      <div className="card p-4 text-sm">
        <p className="mb-3 font-semibold text-foreground">Macronutrientes</p>
        <div className="space-y-2.5">
          <BarraMacro
            label="Proteína"
            gramos={macros.proteinaG}
            kcal={macros.proteinaKcal}
            totalKcal={objetivo.caloriasObjetivo}
            color="bg-brand-500"
          />
          <BarraMacro
            label="Carbohidratos"
            gramos={macros.carbohidratosG}
            kcal={macros.carbohidratosKcal}
            totalKcal={objetivo.caloriasObjetivo}
            color="bg-gold-500"
          />
          <BarraMacro
            label="Grasas"
            gramos={macros.grasaG}
            kcal={macros.grasaKcal}
            totalKcal={objetivo.caloriasObjetivo}
            color="bg-sky-500"
          />
        </div>
      </div>

      {/* Porciones */}
      <div className="card p-4 text-sm">
        <p className="mb-3 font-semibold text-foreground">Porciones diarias por grupo</p>
        <div className="grid grid-cols-5 gap-2 text-center">
          {GRUPOS_PORCIONES.map((g) => (
            <div key={g.clave}>
              <div className="mx-auto mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-neutral-50">
                <span className={`h-2.5 w-2.5 rounded-full ${g.color}`} />
              </div>
              <p className="font-display text-lg font-semibold text-foreground">{porciones[g.clave]}</p>
              <p className="text-[0.7rem] text-foreground-soft">{g.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Comidas */}
      <div className="card p-4 text-sm">
        <p className="mb-2 font-semibold text-foreground">Tus comidas</p>
        <div className="flex flex-wrap gap-1.5">
          {comidas.comidas.map((c) => (
            <span key={c} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
              {NOMBRE_COMIDA[c] ?? c}
            </span>
          ))}
        </div>
        {comidas.motivo.length > 0 && (
          <ul className="mt-3 list-inside list-disc space-y-1 text-xs text-foreground-soft">
            {comidas.motivo.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-xs text-foreground-soft">
        Este plan no reemplaza consulta médica. El banco de alimentos por porción todavía está en construcción —
        por ahora este es el esqueleto calórico y de porciones del plan.
      </p>
    </div>
  );
}

function BarraMacro({
  label,
  gramos,
  kcal,
  totalKcal,
  color,
}: {
  label: string;
  gramos: number;
  kcal: number;
  totalKcal: number;
  color: string;
}) {
  const porcentaje = totalKcal > 0 ? Math.round((kcal / totalKcal) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-foreground">{label}</span>
        <span className="text-foreground-soft">
          {gramos.toFixed(0)}g · {kcal.toFixed(0)} kcal
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-neutral-100">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(100, porcentaje)}%` }} />
      </div>
    </div>
  );
}

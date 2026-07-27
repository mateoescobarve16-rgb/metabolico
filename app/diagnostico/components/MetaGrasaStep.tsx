'use client';

import { calcularMetaGrasa } from '@/lib/diagnostico/metas';
import type { NivelMeta } from '@/lib/diagnostico/tipos';

const NIVELES: { id: NivelMeta; label: string; recomendada?: boolean }[] = [
  { id: 'conservadora', label: 'Meta conservadora' },
  { id: 'moderada', label: 'Meta moderada', recomendada: true },
  { id: 'maxima', label: 'Meta máxima' },
];

export function MetaGrasaStep({
  grasaCorporalActualPct,
  pesoKg,
  onContinuar,
}: {
  grasaCorporalActualPct: number;
  pesoKg: number;
  onContinuar: (nivel: NivelMeta) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="step-title">Escoge tu meta de pérdida de grasa</h2>
        <p className="step-subtitle">
          Esta es una estimación promedio. La cantidad puede variar según tu genética, nivel de entrenamiento,
          alimentación y descanso.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {NIVELES.map((n) => {
          const meta = calcularMetaGrasa({ grasaCorporalActualPct, pesoKg, nivel: n.id });
          return (
            <button
              key={n.id}
              type="button"
              className="btn-opcion flex items-center justify-between gap-3"
              onClick={() => onContinuar(n.id)}
            >
              <div>
                <span className="flex items-center gap-2 font-semibold text-foreground">
                  {n.label}
                  {n.recomendada && <span className="badge-recomendada">Recomendada</span>}
                </span>
                <p className="mt-0.5 text-sm text-foreground-soft">
                  Bajar ~{meta.kgAPerder.toFixed(1)} kg de grasa → {meta.grasaCorporalObjetivoPct.toFixed(1)}% de
                  grasa corporal
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

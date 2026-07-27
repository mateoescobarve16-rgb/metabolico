'use client';

import { calcularMetaGrasa } from '@/lib/diagnostico/metas';
import type { NivelMeta } from '@/lib/diagnostico/tipos';

const NIVELES: { id: NivelMeta; label: string }[] = [
  { id: 'conservadora', label: 'Meta conservadora' },
  { id: 'moderada', label: 'Meta moderada (recomendada)' },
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
        <h2 className="text-xl font-semibold">Escoge tu meta de pérdida de grasa</h2>
        <p className="text-sm text-neutral-600">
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
              className="rounded-md border border-neutral-300 p-3 text-left text-sm hover:border-emerald-600 hover:bg-emerald-50"
              onClick={() => onContinuar(n.id)}
            >
              <p className="font-semibold">{n.label}</p>
              <p className="text-neutral-600">
                Bajar ~{meta.kgAPerder.toFixed(1)} kg de grasa → {meta.grasaCorporalObjetivoPct.toFixed(1)}% de
                grasa corporal
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

'use client';

import { calcularMetaMusculo } from '@/lib/diagnostico/metas';
import type { NivelMeta, Sexo } from '@/lib/diagnostico/tipos';

const NIVELES: { id: NivelMeta; label: string }[] = [
  { id: 'conservadora', label: 'Meta conservadora' },
  { id: 'moderada', label: 'Meta moderada (recomendada)' },
  { id: 'maxima', label: 'Meta máxima' },
];

export function MetaMusculoStep({
  masaMuscularActualKg,
  sexo,
  onContinuar,
}: {
  masaMuscularActualKg: number;
  sexo: Sexo;
  onContinuar: (nivel: NivelMeta) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Escoge tu meta de ganancia de músculo</h2>
        <p className="text-sm text-neutral-600">
          Esta es una estimación promedio. La cantidad puede variar según tu genética, nivel de entrenamiento,
          alimentación y descanso.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {NIVELES.map((n) => {
          const meta = calcularMetaMusculo({ masaMuscularActualKg, sexo, nivel: n.id });
          return (
            <button
              key={n.id}
              type="button"
              className="rounded-md border border-neutral-300 p-3 text-left text-sm hover:border-emerald-600 hover:bg-emerald-50"
              onClick={() => onContinuar(n.id)}
            >
              <p className="font-semibold">{n.label}</p>
              <p className="text-neutral-600">
                {meta.kgAGanar === 0
                  ? 'Mantener masa muscular'
                  : `Aumentar ~${meta.kgAGanar.toFixed(1)} kg de masa muscular → ${meta.masaMuscularObjetivoKg.toFixed(1)} kg`}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

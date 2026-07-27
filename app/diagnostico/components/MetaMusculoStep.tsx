'use client';

import { calcularMetaMusculo } from '@/lib/diagnostico/metas';
import type { NivelMeta, Sexo } from '@/lib/diagnostico/tipos';

const NIVELES: { id: NivelMeta; label: string; recomendada?: boolean }[] = [
  { id: 'conservadora', label: 'Meta conservadora' },
  { id: 'moderada', label: 'Meta moderada', recomendada: true },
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
        <h2 className="step-title">Escoge tu meta de ganancia de músculo</h2>
        <p className="step-subtitle">
          Esta es una estimación promedio. La cantidad puede variar según tu genética, nivel de entrenamiento,
          alimentación y descanso.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {NIVELES.map((n) => {
          const meta = calcularMetaMusculo({ masaMuscularActualKg, sexo, nivel: n.id });
          return (
            <button key={n.id} type="button" className="btn-opcion" onClick={() => onContinuar(n.id)}>
              <span className="flex items-center gap-2 font-semibold text-foreground">
                {n.label}
                {n.recomendada && <span className="badge-recomendada">Recomendada</span>}
              </span>
              <p className="mt-0.5 text-sm text-foreground-soft">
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

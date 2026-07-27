'use client';

import { useState } from 'react';
import type { RespuestasMetricasCorporales } from '@/lib/quiz/tipos';
import { Campo } from './Campo';

const SILUETAS = [12, 15, 20, 25, 30, 35, 40, 45];

export function MetricasCorporalesStep({
  onCompletar,
}: {
  onCompletar: (r: RespuestasMetricasCorporales) => void;
}) {
  const [pesoKg, setPesoKg] = useState('');
  const [estaturaCm, setEstaturaCm] = useState('');
  const [grasaVisualPct, setGrasaVisualPct] = useState<number | null>(null);

  const esValido = Boolean(pesoKg && estaturaCm && grasaVisualPct != null);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="step-title">Métricas corporales</h2>
        <p className="step-subtitle">Ingresa tu peso, estatura y selecciona la silueta más parecida a la tuya.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Campo label="Peso (kg)">
          <input className="input" type="number" value={pesoKg} onChange={(e) => setPesoKg(e.target.value)} />
        </Campo>
        <Campo label="Estatura (cm)">
          <input
            className="input"
            type="number"
            value={estaturaCm}
            onChange={(e) => setEstaturaCm(e.target.value)}
          />
        </Campo>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Selecciona la imagen que más se asemeje a tu cuerpo actualmente</p>
        <p className="mb-2 text-xs text-foreground-soft">
          Cada valor corresponde a un porcentaje de grasa corporal de referencia
        </p>
        <div className="grid grid-cols-4 gap-2">
          {SILUETAS.map((pct) => (
            <button
              key={pct}
              type="button"
              className={`rounded-lg border px-2 py-3 text-center text-sm font-medium transition-all ${
                grasaVisualPct === pct
                  ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm'
                  : 'border-line text-foreground-soft hover:border-brand-200'
              }`}
              onClick={() => setGrasaVisualPct(pct)}
            >
              {pct}%
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        disabled={!esValido}
        className="btn-primary"
        onClick={() =>
          esValido &&
          onCompletar({ pesoKg: Number(pesoKg), estaturaCm: Number(estaturaCm), grasaVisualPct: grasaVisualPct! })
        }
      >
        Continuar
      </button>
    </div>
  );
}

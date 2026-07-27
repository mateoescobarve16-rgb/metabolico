'use client';

import { useState } from 'react';
import { calcularHorasSueno, calificarHorasSueno } from '@/lib/quiz/horarios';
import type { ConsumoAgua, FrecuenciaAlcohol, RespuestasHabitosGenerales } from '@/lib/quiz/tipos';
import { Campo } from './Campo';

const OPCIONES_AGUA: { id: ConsumoAgua; label: string }[] = [
  { id: 'menos_1L', label: 'Menos de 1 litro' },
  { id: '1_a_2L', label: '1-2 litros' },
  { id: '2_a_3L', label: '2-3 litros' },
  { id: 'mas_3L', label: 'Más de 3 litros' },
];

const OPCIONES_ALCOHOL: { id: FrecuenciaAlcohol; label: string }[] = [
  { id: 'no_consumo', label: 'No consumo alcohol' },
  { id: 'ocasionalmente', label: 'Ocasionalmente (eventos especiales)' },
  { id: 'frecuentemente', label: 'Frecuentemente' },
];

const MENSAJE_CALIFICACION: Record<string, string> = {
  bajo: 'Pocas horas, puede afectar el descanso',
  saludable: 'Rango saludable',
  alto: 'Muchas horas, puede afectar el descanso',
};

export function HabitosGeneralesStep({ onContinuar }: { onContinuar: (r: RespuestasHabitosGenerales) => void }) {
  const [horaAcostarse, setHoraAcostarse] = useState('');
  const [horaLevantarse, setHoraLevantarse] = useState('');
  const [agua, setAgua] = useState<ConsumoAgua | ''>('');
  const [alcohol, setAlcohol] = useState<FrecuenciaAlcohol | ''>('');

  const horasSueno = horaAcostarse && horaLevantarse ? calcularHorasSueno(horaAcostarse, horaLevantarse) : null;
  const calificacion = horasSueno != null ? calificarHorasSueno(horasSueno) : null;
  const esValido = Boolean(horaAcostarse && horaLevantarse && agua && alcohol);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Hábitos generales</h2>
        <p className="text-sm text-neutral-600">Tu rutina diaria nos ayuda a personalizar tu plan.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Campo label="¿A qué hora te acuestas?">
          <input
            className="input"
            type="time"
            value={horaAcostarse}
            onChange={(e) => setHoraAcostarse(e.target.value)}
          />
        </Campo>
        <Campo label="¿A qué hora te levantas?">
          <input
            className="input"
            type="time"
            value={horaLevantarse}
            onChange={(e) => setHoraLevantarse(e.target.value)}
          />
        </Campo>
      </div>

      {horasSueno != null && calificacion && (
        <div className="rounded-md border border-neutral-200 bg-neutral-50 p-3 text-xs">
          <strong>Horas de sueño estimadas:</strong> {horasSueno.toFixed(1)}h — {MENSAJE_CALIFICACION[calificacion]}
        </div>
      )}

      <Campo label="¿Cuánta agua tomas al día aproximadamente?">
        <select className="input" value={agua} onChange={(e) => setAgua(e.target.value as ConsumoAgua)}>
          <option value="" disabled>
            Selecciona...
          </option>
          {OPCIONES_AGUA.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </Campo>

      <Campo label="¿Con qué frecuencia consumes alcohol?">
        <select className="input" value={alcohol} onChange={(e) => setAlcohol(e.target.value as FrecuenciaAlcohol)}>
          <option value="" disabled>
            Selecciona...
          </option>
          {OPCIONES_ALCOHOL.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </Campo>

      <button
        type="button"
        disabled={!esValido}
        className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40"
        onClick={() =>
          esValido &&
          onContinuar({
            horaAcostarse,
            horaLevantarse,
            horasSueno: horasSueno!,
            agua: agua as ConsumoAgua,
            alcohol: alcohol as FrecuenciaAlcohol,
          })
        }
      >
        Continuar
      </button>
    </div>
  );
}

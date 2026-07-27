'use client';

import { useState } from 'react';
import type { Intensidad } from '@/lib/diagnostico/tipos';
import type { RespuestasEntrenamiento } from '@/lib/quiz/tipos';
import { Campo } from './Campo';

const OPCIONES_FRECUENCIA = [0, 1, 2, 3, 4, 5, 6, 7];

const OPCIONES_DURACION: { id: string; label: string; minutos: number }[] = [
  { id: 'menos_30', label: 'Menos de 30 minutos', minutos: 20 },
  { id: '30_45', label: '30-45 minutos', minutos: 37 },
  { id: '45_60', label: '45-60 minutos', minutos: 52 },
  { id: '60_90', label: '1 hora - 1 hora 30 min', minutos: 75 },
  { id: '90_120', label: '1 hora 30 min - 2 horas', minutos: 105 },
  { id: 'mas_120', label: 'Más de 2 horas', minutos: 135 },
];

const OPCIONES_INTENSIDAD: { id: Intensidad; label: string; ayuda: string }[] = [
  { id: 'baja', label: 'Baja intensidad', ayuda: 'Puedes mantener una conversación sin dificultad' },
  { id: 'moderada', label: 'Intensidad moderada', ayuda: 'Respiras más rápido, pero puedes hablar con frases cortas' },
  { id: 'alta', label: 'Alta intensidad', ayuda: 'Respiración agitada, dificultad para hablar durante el esfuerzo' },
];

type SubEtapa = 'frecuencia' | 'hora' | 'duracion' | 'intensidad';

export function EntrenamientoStep({ onCompletar }: { onCompletar: (r: RespuestasEntrenamiento) => void }) {
  const [subEtapa, setSubEtapa] = useState<SubEtapa>('frecuencia');
  const [diasEntrenoPorSemana, setDiasEntrenoPorSemana] = useState<number | null>(null);
  const [horaEntrenar, setHoraEntrenar] = useState('');
  const [duracionEntrenoMinutos, setDuracionEntrenoMinutos] = useState<number | null>(null);

  if (subEtapa === 'frecuencia') {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Entrenamiento</h2>
          <p className="text-sm text-neutral-600">Esto define cuánta energía necesita tu plan.</p>
        </div>
        <p className="font-medium">¿Con qué frecuencia vas a entrenar? (días por semana)</p>
        <div className="grid grid-cols-4 gap-2">
          {OPCIONES_FRECUENCIA.map((n) => (
            <button
              key={n}
              type="button"
              className="rounded-md border border-neutral-300 px-2 py-2.5 text-sm hover:border-emerald-600 hover:bg-emerald-50"
              onClick={() => {
                setDiasEntrenoPorSemana(n);
                if (n === 0) {
                  onCompletar({ diasEntrenoPorSemana: 0, entrena: false });
                } else {
                  setSubEtapa('hora');
                }
              }}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (subEtapa === 'hora') {
    return (
      <div className="space-y-4">
        <Encabezado />
        <p className="font-medium">¿A qué hora quieres entrenar?</p>
        <Campo label="Hora de entrenamiento">
          <input
            className="input"
            type="time"
            value={horaEntrenar}
            onChange={(e) => setHoraEntrenar(e.target.value)}
          />
        </Campo>
        <button
          type="button"
          disabled={!horaEntrenar}
          className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40"
          onClick={() => setSubEtapa('duracion')}
        >
          Continuar
        </button>
      </div>
    );
  }

  if (subEtapa === 'duracion') {
    return (
      <div className="space-y-4">
        <Encabezado />
        <p className="font-medium">Duración típica de cada sesión</p>
        <p className="text-xs text-neutral-500">Esto nos ayuda a calcular mejor tu gasto calórico.</p>
        <div className="flex flex-col gap-2">
          {OPCIONES_DURACION.map((o) => (
            <button
              key={o.id}
              className="btn-opcion text-left"
              onClick={() => {
                setDuracionEntrenoMinutos(o.minutos);
                setSubEtapa('intensidad');
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // subEtapa === 'intensidad'
  return (
    <div className="space-y-4">
      <Encabezado />
      <p className="font-medium">¿Qué intensidad va a tener?</p>
      <p className="text-xs text-neutral-500">Elegí lo que mejor describe el esfuerzo típico.</p>
      <div className="flex flex-col gap-2">
        {OPCIONES_INTENSIDAD.map((o) => (
          <button
            key={o.id}
            className="btn-opcion text-left"
            onClick={() =>
              onCompletar({
                diasEntrenoPorSemana: diasEntrenoPorSemana!,
                entrena: true,
                horaEntrenar,
                duracionEntrenoMinutos: duracionEntrenoMinutos!,
                intensidadEntreno: o.id,
              })
            }
          >
            <span className="block">{o.label}</span>
            <span className="block text-xs font-normal text-neutral-500">{o.ayuda}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Encabezado() {
  return (
    <div>
      <h2 className="text-xl font-semibold">Entrenamiento</h2>
    </div>
  );
}

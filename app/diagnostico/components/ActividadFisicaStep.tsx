'use client';

import { useState } from 'react';
import type { NivelActividadNEAT } from '@/lib/diagnostico/tipos';
import type { EjercicioEstructurado, RespuestasActividadFisica } from '@/lib/quiz/tipos';

const OPCIONES_EJERCICIO: { id: EjercicioEstructurado; label: string; ayuda: string }[] = [
  { id: 'regular', label: 'Sí, hago ejercicio de forma regular', ayuda: 'Tengo una rutina establecida' },
  { id: 'no', label: 'No, no suelo hacer actividad física', ayuda: 'Actualmente no hago ejercicio' },
  { id: 'retomar', label: 'No, pero voy a retomar', ayuda: 'He hecho ejercicio antes y planeo volver' },
];

const OPCIONES_NEAT: { id: NivelActividadNEAT; label: string; ayuda: string }[] = [
  { id: 'sedentaria', label: 'Principalmente sedentaria', ayuda: 'Trabajo sentada, poco movimiento durante el día' },
  {
    id: 'mixta',
    label: 'Mixta',
    ayuda: 'Combinas periodos sentada con caminatas o movimiento frecuente',
  },
  { id: 'activa', label: 'Activa', ayuda: 'Pasas gran parte del día de pie, caminando o moviéndote' },
];

export function ActividadFisicaStep({ onContinuar }: { onContinuar: (r: RespuestasActividadFisica) => void }) {
  const [paso, setPaso] = useState<1 | 2>(1);
  const [ejercicioEstructurado, setEjercicioEstructurado] = useState<EjercicioEstructurado | null>(null);

  if (paso === 1) {
    return (
      <div className="space-y-4">
        <Encabezado sub="Paso 1 de 2" />
        <p className="font-medium">¿Actualmente realizas actividad física o ejercicio estructurado?</p>
        <div className="flex flex-col gap-2">
          {OPCIONES_EJERCICIO.map((o) => (
            <button
              key={o.id}
              className="btn-opcion text-left"
              onClick={() => {
                setEjercicioEstructurado(o.id);
                setPaso(2);
              }}
            >
              <span className="block">{o.label}</span>
              <span className="block text-xs font-normal text-neutral-500">{o.ayuda}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Encabezado sub="Paso 2 de 2" />
      <p className="font-medium">Durante la mayor parte del día, tu actividad habitual es:</p>
      <p className="text-xs text-neutral-500">Esto es independiente del ejercicio que hagas</p>
      <div className="flex flex-col gap-2">
        {OPCIONES_NEAT.map((o) => (
          <button
            key={o.id}
            className="btn-opcion text-left"
            onClick={() => onContinuar({ ejercicioEstructurado: ejercicioEstructurado!, neat: o.id })}
          >
            <span className="block">{o.label}</span>
            <span className="block text-xs font-normal text-neutral-500">{o.ayuda}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Encabezado({ sub }: { sub: string }) {
  return (
    <div>
      <h2 className="text-xl font-semibold">Actividad física</h2>
      <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">{sub}</p>
    </div>
  );
}

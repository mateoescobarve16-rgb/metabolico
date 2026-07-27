'use client';

import { useState } from 'react';
import { evaluarRelacionComida } from '@/lib/condiciones/relacionComida';
import type {
  ConductaCompensatoria,
  FrecuenciaAtracones,
  FrecuenciaPercepcion,
  RespuestasRelacionComida,
  ResultadoRelacionComida,
} from '@/lib/condiciones/relacionComida';

const OPCIONES_PERCEPCION: { id: FrecuenciaPercepcion; label: string; ayuda: string }[] = [
  { id: 'tranquila', label: 'Tranquila', ayuda: 'Disfruto la comida sin preocupaciones excesivas' },
  { id: 'a_veces_ansiedad', label: 'A veces siento ansiedad', ayuda: 'Ocasionalmente me preocupo por lo que como' },
  { id: 'culpa_frecuente', label: 'Culpa frecuente', ayuda: 'Me siento mal después de comer ciertos alimentos' },
  { id: 'conflictiva', label: 'Conflictiva hace tiempo', ayuda: 'Llevo tiempo luchando con la comida' },
];

const OPCIONES_ATRACONES: { id: FrecuenciaAtracones; label: string }[] = [
  { id: 'nunca', label: 'Nunca' },
  { id: 'a_veces', label: 'A veces' },
  { id: 'frecuentemente', label: 'Frecuentemente' },
];

const OPCIONES_CONDUCTAS: { id: ConductaCompensatoria; label: string }[] = [
  { id: 'vomito', label: 'Vómito' },
  { id: 'laxantes_diureticos', label: 'Laxantes / Diuréticos' },
  { id: 'ejercicio_compensatorio', label: 'Ejercicio compensatorio' },
  { id: 'restriccion_severa', label: 'Restricción severa' },
];

export interface ResultadoRelacionComidaCompleto {
  respuestas: RespuestasRelacionComida;
  resultado: ResultadoRelacionComida;
}

export function RelacionComidaStep({ onCompletar }: { onCompletar: (r: ResultadoRelacionComidaCompleto) => void }) {
  const [paso, setPaso] = useState<1 | 2 | 3>(1);
  const [percepcion, setPercepcion] = useState<FrecuenciaPercepcion | null>(null);
  const [atracones, setAtracones] = useState<FrecuenciaAtracones | null>(null);
  const [conductas, setConductas] = useState<ConductaCompensatoria[]>([]);

  function finalizar(conductasFinal: ConductaCompensatoria[]) {
    const respuestas: RespuestasRelacionComida = {
      percepcion: percepcion!,
      atracones: atracones!,
      conductas: conductasFinal,
    };
    onCompletar({ respuestas, resultado: evaluarRelacionComida(respuestas) });
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Relación con la comida</h2>
        <p className="text-xs text-neutral-500">
          Esta información es confidencial y nos ayuda a cuidar tu bienestar durante el proceso. No hay respuestas
          correctas o incorrectas.
        </p>
      </div>

      {paso === 1 && (
        <>
          <p className="font-medium">¿Cómo describirías tu relación con la comida?</p>
          <div className="flex flex-col gap-2">
            {OPCIONES_PERCEPCION.map((o) => (
              <button
                key={o.id}
                className="btn-opcion text-left"
                onClick={() => {
                  setPercepcion(o.id);
                  setPaso(2);
                }}
              >
                <span className="block">{o.label}</span>
                <span className="block text-xs font-normal text-neutral-500">{o.ayuda}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {paso === 2 && (
        <>
          <p className="font-medium">¿Has tenido episodios de comer en exceso sin hambre física?</p>
          <p className="text-xs text-neutral-500">Momentos donde sientes que pierdes el control sobre lo que comes</p>
          <div className="flex flex-col gap-2">
            {OPCIONES_ATRACONES.map((o) => (
              <button
                key={o.id}
                className="btn-opcion text-left"
                onClick={() => {
                  setAtracones(o.id);
                  setPaso(3);
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
        </>
      )}

      {paso === 3 && <Paso3Conductas conductas={conductas} setConductas={setConductas} onFinalizar={finalizar} />}
    </div>
  );
}

function Paso3Conductas({
  conductas,
  setConductas,
  onFinalizar,
}: {
  conductas: ConductaCompensatoria[];
  setConductas: (c: ConductaCompensatoria[]) => void;
  onFinalizar: (c: ConductaCompensatoria[]) => void;
}) {
  function alternar(id: ConductaCompensatoria) {
    setConductas(conductas.includes(id) ? conductas.filter((c) => c !== id) : [...conductas, id]);
  }

  return (
    <>
      <p className="font-medium">¿Has utilizado alguna de estas conductas?</p>
      <p className="text-xs text-neutral-500">Puedes seleccionar más de una opción</p>
      <div className="flex flex-col gap-2">
        {OPCIONES_CONDUCTAS.map((o) => (
          <label
            key={o.id}
            className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${
              conductas.includes(o.id) ? 'border-emerald-600 bg-emerald-50' : 'border-neutral-300'
            }`}
          >
            <input type="checkbox" checked={conductas.includes(o.id)} onChange={() => alternar(o.id)} />
            {o.label}
          </label>
        ))}
        <button type="button" className="btn-opcion" onClick={() => onFinalizar([])}>
          Ninguna
        </button>
      </div>
      <button
        type="button"
        disabled={conductas.length === 0}
        className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40"
        onClick={() => onFinalizar(conductas)}
      >
        Continuar
      </button>
    </>
  );
}

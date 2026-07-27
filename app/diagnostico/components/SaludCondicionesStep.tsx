'use client';

import { useState } from 'react';
import { MATRIZ_CONDICIONES, type Respuesta3 } from '@/lib/condiciones/matriz';
import { SEGUIMIENTO_CONDICIONES } from '@/lib/quiz/seguimientoCondiciones';
import {
  evaluarCondiciones,
  type EntradaCondicion,
  type ResultadoEvaluacionCondiciones,
} from '@/lib/condiciones/evaluarCondiciones';
import type { SeguimientoCondicionPregunta } from '@/lib/quiz/tipos';

const OPCIONES_SCREENING = [
  { id: 'si', label: 'Sí' },
  { id: 'no', label: 'No' },
  { id: 'no_se', label: 'No estoy seguro/a' },
];

type SubEtapa = 'pregunta_inicial' | 'checklist' | 'seguimiento' | 'screening';

interface PreguntaPendiente extends SeguimientoCondicionPregunta {
  condicionId: string;
}

export interface ResultadoSaludCondiciones {
  condicionesMarcadas: string[];
  respuestasSeguimiento: Record<string, Record<string, string>>;
  screeningGlicemia: Respuesta3;
  evaluacion: ResultadoEvaluacionCondiciones;
}

export function SaludCondicionesStep({
  onCompletar,
}: {
  onCompletar: (resultado: ResultadoSaludCondiciones) => void;
}) {
  const [subEtapa, setSubEtapa] = useState<SubEtapa>('pregunta_inicial');
  const [condicionesSeleccionadas, setCondicionesSeleccionadas] = useState<string[]>([]);
  const [preguntasPendientes, setPreguntasPendientes] = useState<PreguntaPendiente[]>([]);
  const [indicePregunta, setIndicePregunta] = useState(0);
  const [respuestasSeguimiento, setRespuestasSeguimiento] = useState<Record<string, Record<string, string>>>({});

  function iniciarSeguimiento(seleccionadas: string[]) {
    const pendientes: PreguntaPendiente[] = [];
    for (const condicionId of seleccionadas) {
      const preguntas = SEGUIMIENTO_CONDICIONES[condicionId];
      if (preguntas) {
        for (const p of preguntas) pendientes.push({ condicionId, ...p });
      }
    }
    setPreguntasPendientes(pendientes);
    setIndicePregunta(0);
    setSubEtapa(pendientes.length > 0 ? 'seguimiento' : 'screening');
  }

  function responderSeguimiento(valor: string) {
    const pregunta = preguntasPendientes[indicePregunta];
    const siguientesRespuestas = {
      ...respuestasSeguimiento,
      [pregunta.condicionId]: { ...respuestasSeguimiento[pregunta.condicionId], [pregunta.campo]: valor },
    };
    setRespuestasSeguimiento(siguientesRespuestas);

    if (indicePregunta + 1 < preguntasPendientes.length) {
      setIndicePregunta(indicePregunta + 1);
    } else {
      setSubEtapa('screening');
    }
  }

  function finalizar(screening: Respuesta3) {
    const entradas: EntradaCondicion[] = condicionesSeleccionadas.map((condicionId) => ({
      condicionId,
      respuestas: respuestasSeguimiento[condicionId],
    }));
    const evaluacion = evaluarCondiciones(entradas, screening);
    onCompletar({
      condicionesMarcadas: condicionesSeleccionadas,
      respuestasSeguimiento,
      screeningGlicemia: screening,
      evaluacion,
    });
  }

  if (subEtapa === 'pregunta_inicial') {
    return (
      <div className="space-y-4">
        <Encabezado />
        <p className="font-medium">¿Tienes alguna enfermedad o condición médica diagnosticada?</p>
        <div className="flex gap-2">
          <button className="btn-opcion" onClick={() => setSubEtapa('checklist')}>
            Sí
          </button>
          <button className="btn-opcion" onClick={() => iniciarSeguimiento([])}>
            No
          </button>
        </div>
      </div>
    );
  }

  if (subEtapa === 'checklist') {
    return (
      <div className="space-y-4">
        <Encabezado />
        <p className="font-medium">Selecciona todas las condiciones que apliquen:</p>
        <div className="max-h-80 space-y-1 overflow-y-auto pr-1">
          {MATRIZ_CONDICIONES.map((c) => {
            const marcada = condicionesSeleccionadas.includes(c.id);
            return (
              <label
                key={c.id}
                className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${
                  marcada ? 'border-emerald-600 bg-emerald-50' : 'border-neutral-200'
                }`}
              >
                <input
                  type="checkbox"
                  checked={marcada}
                  onChange={(e) => {
                    setCondicionesSeleccionadas((prev) =>
                      e.target.checked ? [...prev, c.id] : prev.filter((id) => id !== c.id)
                    );
                  }}
                />
                {c.nombre}
              </label>
            );
          })}
        </div>
        <button
          type="button"
          disabled={condicionesSeleccionadas.length === 0}
          className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40"
          onClick={() => iniciarSeguimiento(condicionesSeleccionadas)}
        >
          Continuar
        </button>
      </div>
    );
  }

  if (subEtapa === 'seguimiento') {
    const pregunta = preguntasPendientes[indicePregunta];
    return (
      <div className="space-y-4">
        <Encabezado />
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">
          Pregunta {indicePregunta + 1} de {preguntasPendientes.length}
        </p>
        <p className="font-medium">{pregunta.texto}</p>
        {pregunta.tipo === 'opciones' && (
          <div className="flex flex-col gap-2">
            {pregunta.opciones!.map((o) => (
              <button key={o.id} className="btn-opcion text-left" onClick={() => responderSeguimiento(o.id)}>
                {o.label}
              </button>
            ))}
          </div>
        )}
        {pregunta.tipo === 'texto' && <TextoLibre onEnviar={responderSeguimiento} />}
      </div>
    );
  }

  // subEtapa === 'screening'
  return (
    <div className="space-y-4">
      <Encabezado />
      <p className="font-medium">¿Algún profesional te indicó riesgo de diabetes o valores alterados de glicemia?</p>
      <div className="flex flex-col gap-2">
        {OPCIONES_SCREENING.map((o) => (
          <button key={o.id} className="btn-opcion text-left" onClick={() => finalizar(o.id as Respuesta3)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Encabezado() {
  return (
    <div>
      <h2 className="text-xl font-semibold">Salud y condiciones</h2>
      <p className="text-sm text-neutral-600">Esta información nos ayuda a personalizar tu plan de forma segura.</p>
    </div>
  );
}

function TextoLibre({ onEnviar }: { onEnviar: (valor: string) => void }) {
  const [valor, setValor] = useState('');
  return (
    <div className="space-y-3">
      <textarea
        className="input min-h-24"
        placeholder="Describe tu condición..."
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />
      <button
        type="button"
        disabled={!valor.trim()}
        className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40"
        onClick={() => onEnviar(valor.trim())}
      >
        Continuar
      </button>
    </div>
  );
}

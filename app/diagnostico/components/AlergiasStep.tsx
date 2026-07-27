'use client';

import { useState } from 'react';
import { normalizarAlergias } from '@/lib/quiz/normalizarTexto';
import type { RespuestasAlergias } from '@/lib/quiz/tipos';

export function AlergiasStep({ onContinuar }: { onContinuar: (r: RespuestasAlergias) => void }) {
  const [tiene, setTiene] = useState<'si' | 'no' | null>(null);
  const [detalle, setDetalle] = useState('');

  if (tiene !== 'si') {
    return (
      <div className="space-y-4">
        <Encabezado />
        <p className="font-medium">¿Tienes alguna alergia o intolerancia alimentaria?</p>
        <div className="flex gap-2">
          <button className="btn-opcion" onClick={() => setTiene('si')}>
            Sí
          </button>
          <button className="btn-opcion" onClick={() => onContinuar({ tiene: 'no', tagsNormalizados: [] })}>
            No
          </button>
        </div>
        <NotaImportante />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Encabezado />
      <p className="font-medium">Cuéntanos brevemente cuáles</p>
      <textarea className="input min-h-24" value={detalle} onChange={(e) => setDetalle(e.target.value)} />
      <button
        type="button"
        disabled={!detalle.trim()}
        className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40"
        onClick={() =>
          onContinuar({ tiene: 'si', detalle: detalle.trim(), tagsNormalizados: normalizarAlergias(detalle) })
        }
      >
        Continuar
      </button>
      <NotaImportante />
    </div>
  );
}

function Encabezado() {
  return (
    <div>
      <h2 className="text-xl font-semibold">Alergias e intolerancias</h2>
      <p className="text-sm text-neutral-600">Así tu plan solo incluye lo que te hace bien.</p>
    </div>
  );
}

function NotaImportante() {
  return (
    <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
      <strong>Nota importante:</strong> Si hay alimentos que no toleras, los dejamos fuera y escoges opciones que sí
      funcionen para ti. Tu plan se adapta a ti.
    </div>
  );
}

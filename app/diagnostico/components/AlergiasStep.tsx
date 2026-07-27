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
          <button className="btn-opcion flex-1 text-center" onClick={() => setTiene('si')}>
            Sí
          </button>
          <button
            className="btn-opcion flex-1 text-center"
            onClick={() => onContinuar({ tiene: 'no', tagsNormalizados: [] })}
          >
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
        className="btn-primary"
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
      <h2 className="step-title">Alergias e intolerancias</h2>
      <p className="step-subtitle">Así tu plan solo incluye lo que te hace bien.</p>
    </div>
  );
}

function NotaImportante() {
  return (
    <div className="callout-info">
      <strong>Nota importante:</strong> Si hay alimentos que no toleras, los dejamos fuera y escoges opciones que sí
      funcionen para ti. Tu plan se adapta a ti.
    </div>
  );
}

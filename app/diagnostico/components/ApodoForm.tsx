'use client';

import { useState } from 'react';

export function ApodoForm({
  valorInicial,
  onContinuar,
}: {
  valorInicial?: string;
  onContinuar: (apodo: string) => void;
}) {
  const [apodo, setApodo] = useState(valorInicial ?? '');

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">¿Cómo te gustaría que te llamemos?</h2>
        <p className="text-sm text-neutral-600">Me llaman...</p>
      </div>

      <input className="input" placeholder="Ej. Dani" value={apodo} onChange={(e) => setApodo(e.target.value)} />

      <button
        type="button"
        disabled={!apodo.trim()}
        className="w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-40"
        onClick={() => onContinuar(apodo.trim())}
      >
        Continuar
      </button>
    </div>
  );
}

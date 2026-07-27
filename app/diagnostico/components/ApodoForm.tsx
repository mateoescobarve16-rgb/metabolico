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
        <h2 className="step-title">¿Cómo te gustaría que te llamemos?</h2>
        <p className="step-subtitle">Me llaman...</p>
      </div>

      <input className="input" placeholder="Ej. Dani" value={apodo} onChange={(e) => setApodo(e.target.value)} />

      <button
        type="button"
        disabled={!apodo.trim()}
        className="btn-primary"
        onClick={() => onContinuar(apodo.trim())}
      >
        Continuar
      </button>
    </div>
  );
}

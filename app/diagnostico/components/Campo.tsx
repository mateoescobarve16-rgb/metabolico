import type { ReactNode } from 'react';

export function Campo({ label, ayuda, children }: { label: string; ayuda?: string; children: ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-neutral-700">{label}</span>
      {ayuda && <span className="mb-1 block text-xs text-neutral-500">{ayuda}</span>}
      {children}
    </label>
  );
}

import type { ReactNode } from 'react';

export function Campo({ label, ayuda, children }: { label: string; ayuda?: string; children: ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-foreground">{label}</span>
      {ayuda && <span className="mb-1 block text-xs text-foreground-soft">{ayuda}</span>}
      {children}
    </label>
  );
}

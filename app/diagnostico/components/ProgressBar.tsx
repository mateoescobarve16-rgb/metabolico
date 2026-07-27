export function ProgressBar({ pasoActual, totalPasos }: { pasoActual: number; totalPasos: number }) {
  const porcentaje = Math.min(100, Math.round((pasoActual / totalPasos) * 100));
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-brand-50">
        <div
          className="h-full rounded-full bg-brand-500 transition-all duration-500 ease-out"
          style={{ width: `${porcentaje}%` }}
        />
      </div>
      <span className="font-sans text-xs font-semibold tabular-nums text-foreground-soft">
        {Math.min(pasoActual, totalPasos)}/{totalPasos}
      </span>
    </div>
  );
}

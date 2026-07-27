export function ProgressBar({ pasoActual, totalPasos }: { pasoActual: number; totalPasos: number }) {
  const porcentaje = Math.min(100, Math.round((pasoActual / totalPasos) * 100));
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
      <div
        className="h-full rounded-full bg-emerald-600 transition-all duration-300"
        style={{ width: `${porcentaje}%` }}
      />
    </div>
  );
}

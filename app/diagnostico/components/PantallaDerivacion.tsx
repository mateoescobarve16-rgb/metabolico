export function PantallaDerivacion({ razones }: { razones: string[] }) {
  return (
    <div className="space-y-4">
      <div className="callout-warn">
        <p className="font-semibold text-amber-900">Atención</p>
        <p className="mt-1 text-sm text-amber-900">
          Con base en tus respuestas, un plan automático no es lo más adecuado para ti en este momento. Un asesor
          se comunicará contigo para asegurarnos de que recibas el acompañamiento correcto.
        </p>
      </div>
      {razones.length > 0 && (
        <ul className="list-inside list-disc space-y-1 text-sm text-foreground-soft">
          {razones.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <div className="max-w-sm text-center">
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand-500" />
          <span className="font-display text-lg font-semibold tracking-tight">Metabólico</span>
        </div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
          Tu plan de alimentación,
          <br />
          hecho para tu cuerpo
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-foreground-soft">
          Andamiaje del proyecto en construcción — la lógica del plan nutricional vive en{" "}
          <code className="rounded bg-brand-50 px-1 py-0.5 text-brand-700">lib/diagnostico/</code> y{" "}
          <code className="rounded bg-brand-50 px-1 py-0.5 text-brand-700">lib/condiciones/</code>.
        </p>
        <Link href="/diagnostico" className="btn-primary mt-7 flex items-center justify-center gap-2">
          Iniciar diagnóstico
          <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}

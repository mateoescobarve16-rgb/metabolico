import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold">Metabolico</h1>
        <p className="mt-2 text-sm text-neutral-600">
          Andamiaje del proyecto en construcción — la lógica del plan
          nutricional vive en <code>lib/diagnostico/</code> y{" "}
          <code>lib/condiciones/</code>.
        </p>
        <Link
          href="/diagnostico"
          className="mt-6 inline-block rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white"
        >
          Iniciar diagnóstico
        </Link>
      </div>
    </main>
  );
}

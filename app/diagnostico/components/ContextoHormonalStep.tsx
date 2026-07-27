'use client';

export function ContextoHormonalStep({ onContinuar }: { onContinuar: (valor: 'si' | 'no') => void }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Contexto hormonal</h2>
        <p className="text-sm text-neutral-600">Esta información nos ayuda a entender tu metabolismo.</p>
      </div>

      <p className="font-medium">¿Actualmente utilizas algún método hormonal de planificación?</p>
      <p className="text-xs text-neutral-500">
        Esto incluye pastillas anticonceptivas, parches, anillo vaginal, implante subdérmico, DIU hormonal, entre
        otros.
      </p>

      <div className="flex gap-2">
        <button className="btn-opcion" onClick={() => onContinuar('si')}>
          Sí
        </button>
        <button className="btn-opcion" onClick={() => onContinuar('no')}>
          No
        </button>
      </div>

      <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
        <strong>¿Por qué preguntamos esto?</strong> Los métodos anticonceptivos hormonales pueden influir en la
        retención de líquidos, el metabolismo y la distribución de grasa corporal. Esta información nos ayuda a
        darte recomendaciones más precisas.
      </div>
    </div>
  );
}

'use client';

export function ContextoHormonalStep({ onContinuar }: { onContinuar: (valor: 'si' | 'no') => void }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="step-title">Contexto hormonal</h2>
        <p className="step-subtitle">Esta información nos ayuda a entender tu metabolismo.</p>
      </div>

      <p className="font-medium">¿Actualmente utilizas algún método hormonal de planificación?</p>
      <p className="text-xs text-foreground-soft">
        Esto incluye pastillas anticonceptivas, parches, anillo vaginal, implante subdérmico, DIU hormonal, entre
        otros.
      </p>

      <div className="flex gap-2">
        <button className="btn-opcion flex-1 text-center" onClick={() => onContinuar('si')}>
          Sí
        </button>
        <button className="btn-opcion flex-1 text-center" onClick={() => onContinuar('no')}>
          No
        </button>
      </div>

      <div className="callout-info">
        <strong>¿Por qué preguntamos esto?</strong> Los métodos anticonceptivos hormonales pueden influir en la
        retención de líquidos, el metabolismo y la distribución de grasa corporal. Esta información nos ayuda a
        darte recomendaciones más precisas.
      </div>
    </div>
  );
}

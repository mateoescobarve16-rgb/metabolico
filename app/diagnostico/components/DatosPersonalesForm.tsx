'use client';

import { useState } from 'react';
import type { DatosPersonales } from '@/lib/quiz/tipos';
import { Campo } from './Campo';

const PAISES = ['Colombia', 'México', 'Perú', 'Chile', 'Argentina', 'Ecuador', 'Otro'];

const DATOS_VACIOS: DatosPersonales = {
  nombreCompleto: '',
  email: '',
  whatsapp: '',
  fechaNacimiento: '',
  pais: '',
  ciudad: '',
  documento: '',
  sexoBiologico: 'femenino',
};

export function DatosPersonalesForm({
  valorInicial,
  onContinuar,
}: {
  valorInicial?: DatosPersonales;
  onContinuar: (datos: DatosPersonales) => void;
}) {
  const [datos, setDatos] = useState<DatosPersonales>(valorInicial ?? DATOS_VACIOS);

  function actualizar<K extends keyof DatosPersonales>(campo: K, valor: DatosPersonales[K]) {
    setDatos((d) => ({ ...d, [campo]: valor }));
  }

  const esValido = Boolean(
    datos.nombreCompleto.trim() &&
      datos.email.trim() &&
      datos.whatsapp.trim() &&
      datos.fechaNacimiento &&
      datos.pais &&
      datos.ciudad.trim() &&
      datos.documento.trim()
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Datos personales</h2>
        <p className="text-sm text-neutral-600">Cuéntanos un poco sobre ti para personalizar tu experiencia.</p>
      </div>

      <Campo label="Nombre completo">
        <input
          className="input"
          value={datos.nombreCompleto}
          onChange={(e) => actualizar('nombreCompleto', e.target.value)}
        />
      </Campo>

      <Campo label="Correo electrónico">
        <input className="input" type="email" value={datos.email} onChange={(e) => actualizar('email', e.target.value)} />
      </Campo>

      <Campo label="WhatsApp" ayuda="Incluye el código de país">
        <input
          className="input"
          value={datos.whatsapp}
          placeholder="+57 300 123 4567"
          onChange={(e) => actualizar('whatsapp', e.target.value)}
        />
      </Campo>

      <Campo label="Fecha de nacimiento">
        <input
          className="input"
          type="date"
          value={datos.fechaNacimiento}
          onChange={(e) => actualizar('fechaNacimiento', e.target.value)}
        />
      </Campo>

      <Campo label="País de residencia">
        <select className="input" value={datos.pais} onChange={(e) => actualizar('pais', e.target.value)}>
          <option value="" disabled>
            Selecciona...
          </option>
          {PAISES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </Campo>

      <Campo label="Ciudad">
        <input className="input" value={datos.ciudad} onChange={(e) => actualizar('ciudad', e.target.value)} />
      </Campo>

      <Campo label="Documento de identidad">
        <input className="input" value={datos.documento} onChange={(e) => actualizar('documento', e.target.value)} />
      </Campo>

      <Campo label="Sexo biológico" ayuda="Necesario para los cálculos de composición corporal">
        <div className="flex gap-2">
          {(['masculino', 'femenino'] as const).map((s) => (
            <button
              key={s}
              type="button"
              className={`flex-1 rounded-md border px-3 py-2 text-sm transition-colors ${
                datos.sexoBiologico === s
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : 'border-neutral-300 text-neutral-700'
              }`}
              onClick={() => actualizar('sexoBiologico', s)}
            >
              {s === 'masculino' ? 'Masculino' : 'Femenino'}
            </button>
          ))}
        </div>
      </Campo>

      <button
        type="button"
        disabled={!esValido}
        className="mt-2 w-full rounded-md bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-40"
        onClick={() => esValido && onContinuar(datos)}
      >
        Continuar
      </button>
    </div>
  );
}

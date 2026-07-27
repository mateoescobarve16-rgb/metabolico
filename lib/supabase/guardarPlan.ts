import { crearClienteSupabase } from './client';

export interface DatosGuardarPlan {
  nombre: string;
  email: string;
  apodo?: string;
  respuestas: unknown;
  resultado: unknown;
  veredictoSeguridad: string;
}

export async function guardarPlan(datos: DatosGuardarPlan) {
  const supabase = crearClienteSupabase();
  const { error } = await supabase.from('planes').insert({
    nombre: datos.nombre,
    email: datos.email,
    apodo: datos.apodo ?? null,
    respuestas: datos.respuestas,
    resultado: datos.resultado,
    veredicto_seguridad: datos.veredictoSeguridad,
  });
  if (error) throw error;
}

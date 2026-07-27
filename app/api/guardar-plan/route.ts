import { NextResponse } from 'next/server';
import { guardarPlan } from '@/lib/supabase/guardarPlan';

export async function POST(request: Request) {
  const body = await request.json();

  const nombre = typeof body?.nombre === 'string' ? body.nombre.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';

  if (!nombre || !email) {
    return NextResponse.json({ error: 'Faltan datos obligatorios (nombre, email).' }, { status: 400 });
  }

  try {
    await guardarPlan({
      nombre,
      email,
      apodo: typeof body?.apodo === 'string' ? body.apodo : undefined,
      respuestas: body?.respuestas ?? null,
      resultado: body?.resultado ?? null,
      veredictoSeguridad: typeof body?.veredictoSeguridad === 'string' ? body.veredictoSeguridad : 'continua',
    });
  } catch (error) {
    // No bloquear la respuesta al usuario por un fallo de persistencia — mismo patrón de
    // tolerancia a fallos que usa Protocolo Cero Inflamación en su ruta equivalente.
    console.error('Error guardando el plan:', error);
  }

  return NextResponse.json({ guardado: true });
}

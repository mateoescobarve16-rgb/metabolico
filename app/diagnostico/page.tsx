'use client';

import { useEffect, useRef, useState } from 'react';
import { calcularPasos } from '@/lib/quiz/pasos';
import { calcularEdad } from '@/lib/quiz/fechas';
import { estimarComposicionCorporal } from '@/lib/diagnostico/composicionCorporal';
import { calcularPlanCompleto } from '@/lib/diagnostico/planCompleto';
import type { RespuestasCompletas } from './tipos';
import { construirParametrosPlan, razonesRestriccion, veredictoGlobal } from './construirParametrosPlan';
import { ProgressBar } from './components/ProgressBar';
import { DatosPersonalesForm } from './components/DatosPersonalesForm';
import { ApodoForm } from './components/ApodoForm';
import { SaludCondicionesStep } from './components/SaludCondicionesStep';
import { ContextoHormonalStep } from './components/ContextoHormonalStep';
import { AlergiasStep } from './components/AlergiasStep';
import { ActividadFisicaStep } from './components/ActividadFisicaStep';
import { HabitosGeneralesStep } from './components/HabitosGeneralesStep';
import { RelacionComidaStep } from './components/RelacionComidaStep';
import { MetricasCorporalesStep } from './components/MetricasCorporalesStep';
import { EntrenamientoStep } from './components/EntrenamientoStep';
import { MetaGrasaStep } from './components/MetaGrasaStep';
import { MetaMusculoStep } from './components/MetaMusculoStep';
import { PlanGenerado } from './components/PlanGenerado';

export default function DiagnosticoPage() {
  const [pasoIndex, setPasoIndex] = useState(0);
  const [respuestas, setRespuestas] = useState<RespuestasCompletas>({});
  const guardadoRef = useRef(false);

  const pasos = calcularPasos(respuestas.datosPersonales?.sexoBiologico);
  const terminado = pasoIndex >= pasos.length;
  const paso = terminado ? undefined : pasos[pasoIndex];

  useEffect(() => {
    if (!terminado || guardadoRef.current || !respuestas.datosPersonales) return;
    guardadoRef.current = true;

    const razones = razonesRestriccion(respuestas);
    const parametros = construirParametrosPlan(respuestas);
    const resultado = razones.length === 0 && parametros ? calcularPlanCompleto(parametros) : null;

    fetch('/api/guardar-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: respuestas.datosPersonales.nombreCompleto,
        email: respuestas.datosPersonales.email,
        apodo: respuestas.apodo,
        respuestas,
        resultado,
        veredictoSeguridad: veredictoGlobal(respuestas),
      }),
    }).catch((error) => {
      console.error('No se pudo guardar el plan:', error);
    });
  }, [terminado, respuestas]);

  const composicionParcial =
    respuestas.datosPersonales && respuestas.metricasCorporales
      ? estimarComposicionCorporal({
          pesoKg: respuestas.metricasCorporales.pesoKg,
          estaturaCm: respuestas.metricasCorporales.estaturaCm,
          edad: calcularEdad(respuestas.datosPersonales.fechaNacimiento),
          sexo: respuestas.datosPersonales.sexoBiologico,
          grasaVisualPct: respuestas.metricasCorporales.grasaVisualPct,
        })
      : null;

  function avanzar() {
    setPasoIndex((i) => i + 1);
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-10 sm:py-14">
      <div className="mb-8 flex items-center justify-center gap-2">
        <span className="h-2 w-2 rounded-full bg-brand-500" />
        <span className="font-display text-lg font-semibold tracking-tight text-foreground">Metabólico</span>
      </div>

      <ProgressBar pasoActual={Math.min(pasoIndex + 1, pasos.length)} totalPasos={pasos.length} />

      <div className="card mt-6 p-6 sm:p-8">
        {terminado && <PlanGenerado respuestas={respuestas} />}

        {paso?.tipo === 'datos-personales' && (
          <DatosPersonalesForm
            valorInicial={respuestas.datosPersonales}
            onContinuar={(datosPersonales) => {
              setRespuestas((r) => ({ ...r, datosPersonales }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'apodo' && (
          <ApodoForm
            valorInicial={respuestas.apodo}
            onContinuar={(apodo) => {
              setRespuestas((r) => ({ ...r, apodo }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'salud-condiciones' && (
          <SaludCondicionesStep
            onCompletar={(saludCondiciones) => {
              setRespuestas((r) => ({ ...r, saludCondiciones }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'contexto-hormonal' && (
          <ContextoHormonalStep
            onContinuar={(contextoHormonal) => {
              setRespuestas((r) => ({ ...r, contextoHormonal }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'alergias' && (
          <AlergiasStep
            onContinuar={(alergias) => {
              setRespuestas((r) => ({ ...r, alergias }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'actividad-fisica' && (
          <ActividadFisicaStep
            onContinuar={(actividadFisica) => {
              setRespuestas((r) => ({ ...r, actividadFisica }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'habitos-generales' && (
          <HabitosGeneralesStep
            onContinuar={(habitosGenerales) => {
              setRespuestas((r) => ({ ...r, habitosGenerales }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'relacion-comida' && (
          <RelacionComidaStep
            onCompletar={(relacionComida) => {
              setRespuestas((r) => ({ ...r, relacionComida }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'metricas-corporales' && (
          <MetricasCorporalesStep
            onCompletar={(metricasCorporales) => {
              setRespuestas((r) => ({ ...r, metricasCorporales }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'entrenamiento' && (
          <EntrenamientoStep
            onCompletar={(entrenamiento) => {
              setRespuestas((r) => ({ ...r, entrenamiento }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'meta-grasa' && composicionParcial && (
          <MetaGrasaStep
            grasaCorporalActualPct={composicionParcial.grasaCorporalPct}
            pesoKg={respuestas.metricasCorporales!.pesoKg}
            onContinuar={(nivelMetaGrasa) => {
              setRespuestas((r) => ({ ...r, metas: { ...r.metas, nivelMetaGrasa } as RespuestasCompletas['metas'] }));
              avanzar();
            }}
          />
        )}

        {paso?.tipo === 'meta-musculo' && composicionParcial && (
          <MetaMusculoStep
            masaMuscularActualKg={composicionParcial.masaMuscularKg}
            sexo={respuestas.datosPersonales!.sexoBiologico}
            onContinuar={(nivelMetaMusculo) => {
              setRespuestas(
                (r) => ({ ...r, metas: { ...r.metas, nivelMetaMusculo } as RespuestasCompletas['metas'] })
              );
              avanzar();
            }}
          />
        )}
      </div>
    </main>
  );
}

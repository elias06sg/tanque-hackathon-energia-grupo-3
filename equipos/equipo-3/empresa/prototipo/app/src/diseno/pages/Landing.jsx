'use client';
import Hero from '../sections/Hero.jsx';
import QueHacemos from '../sections/QueHacemos.jsx';
import SeccionDiagnostico from '../sections/SeccionDiagnostico.jsx';
import Problema from '../sections/Problema.jsx';
import Solucion from '../sections/Solucion.jsx';
import SeccionPlan from '../sections/SeccionPlan.jsx';
import Beneficios from '../sections/Beneficios.jsx';
import Preguntas from '../sections/Preguntas.jsx';
import LlamadoFinal from '../sections/LlamadoFinal.jsx';

// Landing al estilo Anode Energy: banner → qué hacemos → diagnóstico → lo demás.
// Todo lleva a "Diagnóstico gratis".
export default function Landing() {
  return (
    <>
      <Hero />
      <QueHacemos />
      <SeccionDiagnostico />
      <Problema />
      <Solucion />
      <SeccionPlan />
      <Beneficios />
      <Preguntas />
      <LlamadoFinal />
    </>
  );
}

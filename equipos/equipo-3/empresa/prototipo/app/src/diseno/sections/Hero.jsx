'use client';
import { motion } from 'motion/react';
const banner = '/img/banner.jpg';
import BlurText from '../components/BlurText.jsx';
import Boton from '../components/Boton.jsx';

// Banner al estilo Anode: texto abajo a la izquierda (donde la foto no tiene personas).
export default function Hero() {
  return (
    <section className="hero">
      <motion.img
        className="hero__imagen"
        src={banner}
        alt=""
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="hero__velo" />
      <div className="contenedor hero__contenido">
        <h1 className="hero__titulo">
          <BlurText as="span" text="La energía reactiva le está costando millones." delay={90} trigger="load" />
          <BlurText
            as="span"
            className="hero__titulo-lima"
            text="Es hora de recuperarlos."
            delay={90}
            startDelay={0.6}
            trigger="load"
          />
        </h1>
        <motion.div
          className="hero__pie"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero__bajada">La eliminamos sin que ponga un peso: el banco es suyo desde el día 1 y se paga con el mismo ahorro.</p>
          <div className="hero__acciones">
            <Boton to="/diagnostico">Diagnóstico gratis</Boton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

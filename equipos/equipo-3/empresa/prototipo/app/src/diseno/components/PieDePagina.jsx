'use client';
import { Link } from '@/diseno/enrutador';
const logo = '/img/logo.svg';

export default function PieDePagina() {
  return (
    <footer className="pie">
      <div className="contenedor pie__rejilla">
        <div>
          <img src={logo} alt="FactorUno" width="140" height="35" />
          <p className="pie__frase">
            Hable con un experto de <span className="resalte">FactorUno</span>
          </p>
          <Link to="/diagnostico" className="pie__enlace-grande">
            Empiece por su diagnóstico gratis →
          </Link>
        </div>
        <div>
          <p className="pie__titulo">Empresa</p>
          <Link to="/#que-hacemos">Qué hacemos</Link>
          <Link to="/#problema">El problema</Link>
          <Link to="/#plan">Plan</Link>
        </div>
        <div>
          <p className="pie__titulo">Solución</p>
          <Link to="/#diagnostico">Diagnóstico</Link>
          <Link to="/#solucion">Instalación y monitoreo</Link>
          <Link to="/#preguntas">Preguntas</Link>
        </div>
      </div>
      <div className="contenedor pie__legal">
        <span>© 2026 FactorUno · Equipo 3 · Tanque de Pensamiento en Energía · Universidad Icesi</span>
      </div>
    </footer>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { Link, useLocation } from '@/diseno/enrutador';
const logo = '/img/logo.svg';
const logoOscuro = '/img/logo-oscuro.svg';
import Boton from './Boton.jsx';
import Icono from './Icono.jsx';
import { useSesion } from '../context/SesionContext.jsx';

// En la landing empieza transparente sobre el banner; al bajar se vuelve blanco y lo acompaña.
// En las demás páginas siempre es blanco.
export default function Encabezado() {
  const { pathname } = useLocation();
  const enLanding = pathname === '/';
  const { usuario, cerrarSesion } = useSesion();
  // Con sesión abierta lleva directo a su panel: admin → clientes, equipo → visitas, cliente → tablero.
  const [destinoSesion, textoSesion] = !usuario
    ? ['/ingresar', 'Iniciar sesión']
    : usuario.esAdmin
      ? ['/admin', 'Panel de clientes']
      : usuario.esEquipo
        ? ['/equipo', 'Panel del equipo']
        : ['/tablero', 'Mi tablero'];
  const [bajo, setBajo] = useState(false);

  useEffect(() => {
    const revisar = () => setBajo(window.scrollY > 40);
    revisar();
    window.addEventListener('scroll', revisar, { passive: true });
    return () => window.removeEventListener('scroll', revisar);
  }, []);

  const transparente = enLanding && !bajo;

  return (
    <header className={`encabezado ${transparente ? 'encabezado--transparente' : ''}`}>
      <div className="contenedor encabezado__fila">
        <Link to="/" className="marca" aria-label="FactorUno, inicio">
          <img src={transparente ? logo : logoOscuro} alt="FactorUno" width="124" height="31" />
        </Link>
        <nav className="nav" aria-label="Principal">
          <Link to="/#que-hacemos">Qué hacemos</Link>
          <Link to="/#diagnostico">Diagnóstico</Link>
          <Link to="/#solucion">Solución</Link>
          <Link to="/#plan">Plan</Link>
          <Link to="/#preguntas">Preguntas</Link>
        </nav>
        <div className="encabezado__acciones">
          {/* Con sesión abierta lleva directo al tablero. */}
          <Link to={destinoSesion} className="sesion">
            <Icono nombre="usuario" tamano={18} />
            <span>{textoSesion}</span>
          </Link>
          {/* El equipo no tiene tablero de cliente: sale desde aquí. */}
          {usuario?.esEquipo ? (
            <Boton variante="gris" onClick={cerrarSesion}>
              Salir
            </Boton>
          ) : (
            <Boton to="/diagnostico">Diagnóstico gratis</Boton>
          )}
        </div>
      </div>
    </header>
  );
}

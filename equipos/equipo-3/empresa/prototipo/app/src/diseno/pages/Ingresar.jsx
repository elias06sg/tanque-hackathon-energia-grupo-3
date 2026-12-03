'use client';
import { useState } from 'react';
import { Link } from '@/diseno/enrutador';
import { FOTOS } from '../lib/fotos.js';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import { entrarPortal } from '@/lib/acciones/portal';

// Inicio de sesión con Supabase. El cliente va a su tablero; el equipo de ingeniería, a su panel.
export default function Ingresar() {
  const [datos, setDatos] = useState({ correo: '', clave: '' });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    setError(null);
    setEnviando(true);
    try {
      const r = await entrarPortal(datos);
      if (!r.ok) {
        setError(r.error);
        return;
      }
      // Carga completa: el encabezado y el tablero leen la sesión nueva en el servidor.
      window.location.assign(r.destino);
    } catch {
      setError('No pudimos conectar con el servidor. Intente de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="ingreso">
      <div className="ingreso__foto">
        <img src={FOTOS.tecnicoEquipo} alt="" />
        <p>
          Vea el factor de potencia de su planta <span className="resalte">en vivo.</span>
        </p>
      </div>
      <div className="ingreso__panel">
        <form onSubmit={enviar} className="ingreso__formulario">
          <Etiqueta>Clientes FactorUno</Etiqueta>
          <h1>
            Iniciar <span className="resalte">sesión</span>
          </h1>
          <label>
            Correo
            <input
              type="email"
              autoComplete="email"
              value={datos.correo}
              onChange={(e) => setDatos({ ...datos, correo: e.target.value })}
              required
            />
          </label>
          <label>
            Contraseña
            <input
              type="password"
              autoComplete="current-password"
              value={datos.clave}
              onChange={(e) => setDatos({ ...datos, clave: e.target.value })}
              required
            />
          </label>
          {error && (
            <p role="alert" className="mensaje mensaje--error">
              {error}
            </p>
          )}
          <Boton type="submit">{enviando ? 'Ingresando…' : 'Ingresar a mi tablero'}</Boton>
          <p className="texto-suave ingreso__alterno">
            ¿Aún no es cliente? <Link to="/diagnostico">Haga su diagnóstico gratis</Link>
          </p>
        </form>
      </div>
    </section>
  );
}

'use client';
import { useState } from 'react';
import { Link } from '@/diseno/enrutador';
import { FOTOS } from '../lib/fotos.js';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import { registrarPortal } from '@/lib/acciones/portal';
import { pesos } from '../lib/formato.js';

const FRANJAS = ['mañana (7 a 12)', 'tarde (12 a 5)'];

// Registro del cliente que pide la visita del ingeniero. Toma la empresa y las facturas del diagnóstico.
// En el servidor (registrarPortal): crea la cuenta en Supabase, la empresa y su planta, guarda las
// facturas, calcula la estimación y, si el ahorro alcanza el mínimo del plan, deja la visita solicitada.
export default function Registro() {
  const { empresa, resultado, facturas } = useDiagnostico();
  const [error, setError] = useState(null);
  const [aviso, setAviso] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [datos, setDatos] = useState({
    nombre: '',
    cargo: '',
    correo: '',
    telefono: '',
    empresa: empresa?.razonSocial ?? '',
    nit: '',
    ciudad: empresa?.ciudad ?? '',
    nivelTension: '2',
    franja: FRANJAS[0],
    clave: '',
  });
  const cambiar = (campo) => (e) => setDatos({ ...datos, [campo]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError(null);
    setEnviando(true);
    try {
      const r = await registrarPortal({ ...datos, facturas });
      if (!r.ok) {
        setError(r.error);
        return;
      }
      if (r.destino === '/ingresar') {
        setAviso(r.aviso); // Supabase pide confirmar el correo antes de entrar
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
        <img src={FOTOS.inspeccion} alt="" />
        <div className="ingreso__foto-texto">
          <p>
            Un ingeniero mide su planta <span className="resalte">y le presenta la propuesta.</span>
          </p>
          {resultado?.ahorroMensual > 0 && (
            <p className="ingreso__dato">
              <span className="mono">[Ahorro posible / mes]</span>
              {pesos(resultado.ahorroMensual)}
            </p>
          )}
        </div>
      </div>
      <div className="ingreso__panel">
        <form onSubmit={enviar} className="ingreso__formulario ingreso__formulario--ancho">
          <Etiqueta>Visita del ingeniero</Etiqueta>
          <h1>
            Cree su <span className="resalte">cuenta</span>
          </h1>
          <p className="texto-suave">
            Con su cuenta agenda la visita y, cuando el banco esté instalado, ve su planta en vivo. La visita
            cuesta $1,5 M; si firma, se paga con el ahorro.
          </p>
          <div className="campos">
            <label>
              Nombre completo
              <input autoComplete="name" value={datos.nombre} onChange={cambiar('nombre')} required />
            </label>
            <label>
              Cargo
              <input autoComplete="organization-title" value={datos.cargo} onChange={cambiar('cargo')} />
            </label>
            <label>
              Correo
              <input type="email" autoComplete="email" value={datos.correo} onChange={cambiar('correo')} required />
            </label>
            <label>
              Teléfono
              <input type="tel" autoComplete="tel" value={datos.telefono} onChange={cambiar('telefono')} required />
            </label>
            <label>
              Empresa
              <input autoComplete="organization" value={datos.empresa} onChange={cambiar('empresa')} required />
            </label>
            <label>
              NIT
              <input value={datos.nit} onChange={cambiar('nit')} required />
            </label>
            <label>
              Ciudad
              <input value={datos.ciudad} onChange={cambiar('ciudad')} required />
            </label>
            <label>
              Nivel de tensión (aparece en su factura)
              <select value={datos.nivelTension} onChange={cambiar('nivelTension')}>
                {['1', '2', '3', '4'].map((n) => (
                  <option key={n} value={n}>
                    Nivel {n}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Horario para la visita
              <select value={datos.franja} onChange={cambiar('franja')}>
                {FRANJAS.map((f) => (
                  <option key={f} value={f}>
                    En la {f}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Contraseña
              <input
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={datos.clave}
                onChange={cambiar('clave')}
                required
              />
            </label>
          </div>
          {error && (
            <p role="alert" className="mensaje mensaje--error">
              {error}
            </p>
          )}
          {aviso && (
            <p role="status" className="mensaje">
              {aviso}
            </p>
          )}
          <Boton type="submit">{enviando ? 'Enviando…' : 'Pedir la visita'}</Boton>
          <p className="texto-suave ingreso__alterno">
            ¿Ya tiene cuenta? <Link to="/ingresar">Inicie sesión</Link>
          </p>
          {facturas.length === 0 && (
            <p className="nota-demo">
              Aún no hizo el diagnóstico: creamos su cuenta y sus facturas se cargan después.{' '}
              <Link to="/diagnostico">Hacer el diagnóstico primero</Link>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from '@/diseno/enrutador';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import { leerFacturas } from '../lib/leerFacturas.js';
import { calcularDiagnostico } from '../lib/diagnostico.js';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';
import Icono from '../components/Icono.jsx';
import PantallaCarga from '../components/PantallaCarga.jsx';

const NUM_FACTURAS = 5;
const DURACION_CARGA = 6500;

// El cliente sube fotos o PDF de sus últimas 5 facturas; nosotros leemos los datos.
export default function Diagnostico() {
  const navigate = useNavigate();
  const { setEmpresa, setFacturas, setResultado } = useDiagnostico();
  const [datos, setDatos] = useState({ razonSocial: '', ciudad: '' });
  const [archivos, setArchivos] = useState([]); // [{ archivo, url }]
  const [arrastrando, setArrastrando] = useState(false);
  const [error, setError] = useState(null);
  const [analizando, setAnalizando] = useState(false);
  const entrada = useRef(null);

  // Libera las vistas previas al salir.
  const urls = useRef([]);
  useEffect(() => {
    urls.current = archivos.map((a) => a.url);
  }, [archivos]);
  useEffect(() => () => urls.current.forEach((u) => u && URL.revokeObjectURL(u)), []);

  const agregar = (lista) => {
    setError(null);
    const validos = [...lista].filter((f) => f.type.startsWith('image/') || f.type === 'application/pdf');
    if (validos.length < lista.length) setError('Solo se aceptan imágenes o PDF.');
    setArchivos((prev) => {
      const libres = NUM_FACTURAS - prev.length;
      if (validos.length > libres) setError(`Solo caben ${NUM_FACTURAS} facturas; tomamos las primeras.`);
      const nuevos = validos.slice(0, libres).map((archivo) => ({
        archivo,
        url: archivo.type.startsWith('image/') ? URL.createObjectURL(archivo) : null,
      }));
      return [...prev, ...nuevos];
    });
  };

  const quitar = (i) =>
    setArchivos((prev) => {
      if (prev[i].url) URL.revokeObjectURL(prev[i].url);
      return prev.filter((_, j) => j !== i);
    });

  const ejecutar = async (lista, empresa) => {
    setError(null);
    setAnalizando(true);
    window.scrollTo(0, 0);
    const facturas = await leerFacturas(lista, { duracionMs: DURACION_CARGA });
    const r = calcularDiagnostico(facturas, null);
    if (!r.ok) {
      setAnalizando(false);
      setError(r.error);
      return;
    }
    setEmpresa(empresa);
    setFacturas(facturas);
    setResultado(r.valor);
    navigate('/resultado');
  };

  const enviar = (e) => {
    e.preventDefault();
    if (archivos.length < NUM_FACTURAS) {
      setError(`Suba sus ${NUM_FACTURAS} facturas para continuar (lleva ${archivos.length}).`);
      return;
    }
    ejecutar(
      archivos.map((a) => a.archivo),
      datos,
    );
  };

  const probarEjemplo = () =>
    ejecutar(Array(NUM_FACTURAS).fill(null), { razonSocial: 'Metalmecánica de ejemplo S.A.S.', ciudad: 'Cali' });

  if (analizando) return <PantallaCarga duracionMs={DURACION_CARGA} />;

  const faltan = NUM_FACTURAS - archivos.length;

  return (
    <section className="pagina">
      <div className="contenedor">
        <div className="pagina__cabeza">
          <div>
            <Etiqueta>Diagnóstico gratis</Etiqueta>
            <h1>
              Diagnostique <span className="resalte">su empresa</span>
            </h1>
          </div>
          <p className="texto-suave">
            Suba una foto o PDF de sus últimas {NUM_FACTURAS} facturas de energía. Nosotros leemos los
            datos y en minutos le decimos cuánto paga por energía reactiva y cuánto ahorraría.
          </p>
        </div>

        <form onSubmit={enviar} className="formulario">
          <fieldset className="tarjeta">
            <legend>Su empresa</legend>
            <div className="campos">
              <label>
                Razón social
                <input
                  value={datos.razonSocial}
                  onChange={(e) => setDatos({ ...datos, razonSocial: e.target.value })}
                  required
                />
              </label>
              <label>
                Ciudad
                <input value={datos.ciudad} onChange={(e) => setDatos({ ...datos, ciudad: e.target.value })} />
              </label>
            </div>
          </fieldset>

          <fieldset className="tarjeta">
            <legend>
              Sus facturas <span className="mono subida__contador">{archivos.length} / {NUM_FACTURAS}</span>
            </legend>

            {faltan > 0 && (
              <button
                type="button"
                className={`subida ${arrastrando ? 'subida--activa' : ''}`}
                onClick={() => entrada.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setArrastrando(true);
                }}
                onDragLeave={() => setArrastrando(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setArrastrando(false);
                  agregar(e.dataTransfer.files);
                }}
              >
                <span className="chip-icono">
                  <Icono nombre="factura" />
                </span>
                <strong>Arrastre aquí sus facturas o haga clic para elegirlas</strong>
                <span className="texto-suave">
                  Fotos (JPG, PNG) o PDF · {faltan === NUM_FACTURAS ? `${NUM_FACTURAS} facturas` : `faltan ${faltan}`}
                </span>
              </button>
            )}
            <input
              ref={entrada}
              type="file"
              accept="image/*,application/pdf"
              multiple
              hidden
              onChange={(e) => {
                agregar(e.target.files);
                e.target.value = '';
              }}
            />

            <ul className="miniaturas">
              {Array.from({ length: NUM_FACTURAS }, (_, i) => {
                const a = archivos[i];
                return (
                  <li key={i} className={a ? 'miniatura miniatura--llena' : 'miniatura'}>
                    {a ? (
                      <>
                        {a.url ? <img src={a.url} alt={`Factura ${i + 1}`} /> : <span className="miniatura__pdf">PDF</span>}
                        <span className="miniatura__nombre">{a.archivo.name}</span>
                        <button type="button" className="miniatura__quitar" onClick={() => quitar(i)} aria-label={`Quitar factura ${i + 1}`}>
                          ×
                        </button>
                      </>
                    ) : (
                      <span className="mono">Factura {String(i + 1).padStart(2, '0')}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </fieldset>

          {error && (
            <p role="alert" className="mensaje mensaje--error">
              {error}
            </p>
          )}
          <div className="formulario__acciones">
            <Boton type="submit">Ejecutar diagnóstico</Boton>
            <Boton onClick={probarEjemplo} variante="gris">
              Probar con facturas de ejemplo
            </Boton>
          </div>
          <p className="nota-demo">
            Versión de demostración: el resultado se calcula con facturas de ejemplo mientras conectamos la
            lectura automática de sus imágenes.
          </p>
        </form>
      </div>
    </section>
  );
}

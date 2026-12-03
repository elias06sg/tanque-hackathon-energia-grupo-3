'use client';
import { useState } from 'react';
import { useNavigate } from '@/diseno/enrutador';
import { useDiagnostico } from '../context/DiagnosticoContext.jsx';
import { calcularDiagnostico } from '../lib/diagnostico.js';
import { facturasEjemplo } from '../lib/facturasEjemplo.js';
import Boton from '../components/Boton.jsx';
import Etiqueta from '../components/Etiqueta.jsx';

const NUM_FACTURAS = 5;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;

// Columnas de la tabla. Las opcionales se usan si aparecen en la factura; si no, el motor las calcula.
const COLUMNAS = [
  { campo: 'periodoInicio', titulo: 'Inicio del periodo', tipo: 'date', obligatorio: true },
  { campo: 'periodoFin', titulo: 'Fin del periodo', tipo: 'date', obligatorio: true },
  { campo: 'kwh', titulo: 'Energía activa (kWh)', obligatorio: true },
  { campo: 'kvarhInd', titulo: 'Reactiva inductiva (kVArh)', obligatorio: true },
  { campo: 'valorReactiva', titulo: 'Cobro por reactiva ($)', obligatorio: true },
  { campo: 'kvarhPenalizada', titulo: 'kVArh penalizada (si aparece)' },
  { campo: 'factorM', titulo: 'Factor M (si aparece)' },
  { campo: 'cargoD', titulo: 'Cargo D $/kWh (si aparece)' },
];

const filaVacia = () => Object.fromEntries(COLUMNAS.map((c) => [c.campo, '']));
const aTexto = (f) => Object.fromEntries(COLUMNAS.map((c) => [c.campo, f[c.campo] == null ? '' : String(f[c.campo])]));

/** Revisa una fila escrita a mano. Devuelve el mensaje de error o null. */
function revisarFila(f, i) {
  const n = `Factura ${i + 1}`;
  if (!FECHA.test(f.periodoInicio) || !FECHA.test(f.periodoFin)) return `${n}: escriba las fechas del periodo.`;
  if (Date.parse(f.periodoFin) < Date.parse(f.periodoInicio)) return `${n}: la fecha final va después de la inicial.`;
  for (const c of COLUMNAS.filter((x) => x.tipo !== 'date')) {
    const v = f[c.campo];
    if (v === '') {
      if (c.obligatorio) return `${n}: falta «${c.titulo}».`;
      continue;
    }
    if (!Number.isFinite(Number(v)) || Number(v) < 0) return `${n}: «${c.titulo}» debe ser un número positivo.`;
  }
  if (f.factorM !== '' && (Number(f.factorM) < 1 || Number(f.factorM) > 12)) return `${n}: el factor M va de 1 a 12.`;
  return null;
}

// El cliente escribe los datos de sus últimas 5 facturas y el motor de cálculo (lib/energia)
// aplica la regla CREG 015 con esos datos. «Cargar datos de prueba» solo llena la tabla.
export default function Diagnostico() {
  const navigate = useNavigate();
  const { empresa, facturas, setEmpresa, setFacturas, setResultado } = useDiagnostico();
  const [datos, setDatos] = useState({ razonSocial: empresa?.razonSocial ?? '', ciudad: empresa?.ciudad ?? '' });
  const [filas, setFilas] = useState(() =>
    facturas.length === NUM_FACTURAS ? facturas.map(aTexto) : Array.from({ length: NUM_FACTURAS }, filaVacia),
  );
  const [error, setError] = useState(null);

  const cambiar = (i, campo) => (e) => {
    const valor = e.target.value;
    setFilas((prev) => prev.map((f, j) => (j === i ? { ...f, [campo]: valor } : f)));
  };

  const cargarPrueba = () => {
    setError(null);
    setFilas(facturasEjemplo().map(aTexto));
    setDatos((d) => ({
      razonSocial: d.razonSocial || 'Metalmecánica de ejemplo S.A.S.',
      ciudad: d.ciudad || 'Cali',
    }));
  };

  const limpiar = () => {
    setError(null);
    setFilas(Array.from({ length: NUM_FACTURAS }, filaVacia));
  };

  const enviar = (e) => {
    e.preventDefault();
    setError(null);
    const problema = filas.map(revisarFila).find(Boolean);
    if (problema) {
      setError(problema);
      return;
    }
    const lista = filas.map((f) => ({
      periodoInicio: f.periodoInicio,
      periodoFin: f.periodoFin,
      kwh: Number(f.kwh),
      kvarhInd: Number(f.kvarhInd),
      valorReactiva: Number(f.valorReactiva),
      kvarhPenalizada: f.kvarhPenalizada === '' ? null : Number(f.kvarhPenalizada),
      factorM: f.factorM === '' ? null : Number(f.factorM),
      cargoD: f.cargoD === '' ? null : Number(f.cargoD),
    }));
    const r = calcularDiagnostico(lista, null);
    if (!r.ok) {
      setError(r.error);
      return;
    }
    setEmpresa(datos);
    setFacturas(lista);
    setResultado(r.valor);
    navigate('/resultado');
  };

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
            Escriba los datos de sus últimas {NUM_FACTURAS} facturas de energía. Con la regla de cobro de la CREG le
            decimos cuánto paga por energía reactiva y cuánto ahorraría.
          </p>
        </div>

        <form onSubmit={enviar} className="formulario" noValidate>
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
              Sus facturas <span className="mono subida__contador">{NUM_FACTURAS} meses</span>
            </legend>
            <p className="texto-suave">
              Los datos están en el detalle de consumo de la factura. Los tres últimos campos son opcionales: si
              no aparecen, los calculamos.
            </p>
            <div className="tabla-envoltura">
              <table className="tabla tabla--entrada">
                <thead>
                  <tr>
                    <th>#</th>
                    {COLUMNAS.map((c) => (
                      <th key={c.campo}>{c.titulo}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filas.map((f, i) => (
                    <tr key={i}>
                      <td className="mono">{String(i + 1).padStart(2, '0')}</td>
                      {COLUMNAS.map((c) => (
                        <td key={c.campo}>
                          <input
                            type={c.tipo ?? 'number'}
                            inputMode={c.tipo ? undefined : 'decimal'}
                            min={c.tipo ? undefined : 0}
                            step="any"
                            value={f[c.campo]}
                            onChange={cambiar(i, c.campo)}
                            aria-label={`Factura ${i + 1}: ${c.titulo}`}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </fieldset>

          {error && (
            <p role="alert" className="mensaje mensaje--error">
              {error}
            </p>
          )}
          <div className="formulario__acciones">
            <Boton type="submit">Calcular diagnóstico</Boton>
            <button type="button" className="enlace-boton" onClick={limpiar}>
              Borrar la tabla
            </button>
          </div>
          <p className="nota-demo">
            Los datos de prueba son de una planta de ejemplo: llenan la tabla y usted puede cambiarlos antes de
            calcular. El cálculo es el mismo para sus datos reales.
          </p>
          <p className="formulario__prueba">
            <button type="button" className="enlace-boton" onClick={cargarPrueba}>
              Cargar datos de prueba
            </button>
          </p>
        </form>
      </div>
    </section>
  );
}

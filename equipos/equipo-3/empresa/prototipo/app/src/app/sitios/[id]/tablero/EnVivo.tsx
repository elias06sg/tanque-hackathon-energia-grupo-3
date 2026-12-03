'use client';
// Parte en vivo del tablero: lecturas y alertas por Supabase Realtime, sin recargar la página.
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ALERTA, fechaHora, numero } from '@/lib/formato';
import { supabaseNavegador } from '@/lib/supabase-navegador';

export type LecturaVivo = {
  ts: string;
  p_kw: number;
  q_ind_kvar: number;
  q_cap_kvar: number;
  fp: number | null;
  pasos_activos: number | null;
};
export type AlertaVivo = { id: string; tipo: string; mensaje: string; inicio: string; fin: string | null; estado: string };

const MAX_LECTURAS = 720; // una hora a 5 s

export function EnVivo({
  sitioId,
  lecturasIniciales,
  alertasIniciales,
  numPasos,
}: {
  sitioId: string;
  lecturasIniciales: LecturaVivo[];
  alertasIniciales: AlertaVivo[];
  numPasos: number | null;
}) {
  const router = useRouter();
  const [lecturas, setLecturas] = useState(lecturasIniciales);
  const [alertas, setAlertas] = useState(alertasIniciales);
  const [conectado, setConectado] = useState(false);

  useEffect(() => {
    const db = supabaseNavegador();
    const canal = db
      .channel(`sitio-${sitioId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'lecturas', filter: `sitio_id=eq.${sitioId}` }, (p) => {
        const l = p.new as LecturaVivo;
        setLecturas((prev) => [...prev, l].sort((a, b) => a.ts.localeCompare(b.ts)).slice(-MAX_LECTURAS));
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'alertas', filter: `sitio_id=eq.${sitioId}` }, (p) => {
        const a = p.new as AlertaVivo;
        setAlertas((prev) => [a, ...prev.filter((x) => x.id !== a.id)]);
      })
      .subscribe((estado) => setConectado(estado === 'SUBSCRIBED'));
    // El cumplimiento del mes se recalcula en el servidor cada minuto.
    const reloj = setInterval(() => router.refresh(), 60_000);
    return () => {
      clearInterval(reloj);
      db.removeChannel(canal);
    };
  }, [sitioId, router]);

  const ultima = lecturas.at(-1);
  const activas = alertas.filter((a) => a.estado === 'activa');
  const recientes = lecturas.slice(-12).reverse();

  return (
    <>
      <section>
        <h2>Ahora</h2>
        <p>{conectado ? 'En vivo' : 'Conectando…'}</p>
        {ultima ? (
          <dl>
            <dt>Factor de potencia</dt>
            <dd>
              {numero(ultima.fp, 3)} {ultima.q_cap_kvar > ultima.q_ind_kvar ? '(capacitivo)' : '(inductivo)'}
            </dd>
            <dt>Potencia activa</dt>
            <dd>{numero(ultima.p_kw, 1)} kW</dd>
            <dt>Reactiva de la carga</dt>
            <dd>{numero(ultima.q_ind_kvar, 1)} kVAr</dd>
            <dt>Reactiva del banco</dt>
            <dd>{numero(ultima.q_cap_kvar, 1)} kVAr</dd>
            <dt>Pasos del banco conectados</dt>
            <dd>
              {ultima.pasos_activos ?? '—'}
              {numPasos ? ` de ${numPasos}` : ''}
            </dd>
            <dt>Última lectura</dt>
            <dd>{fechaHora(ultima.ts)}</dd>
          </dl>
        ) : (
          <p>Aún no hay lecturas. Encienda el simulador con el token del dispositivo.</p>
        )}
      </section>

      <section>
        <h2>Alertas activas ({activas.length})</h2>
        {activas.length === 0 ? (
          <p>Sin alertas.</p>
        ) : (
          <ul>
            {activas.map((a) => (
              <li key={a.id}>
                <strong>{ALERTA[a.tipo] ?? a.tipo}</strong>: {a.mensaje} (desde {fechaHora(a.inicio)})
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Última hora</h2>
        {/* Aquí va la gráfica de kW, kVAr y FP: `lecturas` tiene la última hora completa. La tabla muestra las 12 más recientes. */}
        <table>
          <thead>
            <tr>
              <th>Hora</th>
              <th>kW</th>
              <th>kVAr neta</th>
              <th>FP</th>
              <th>Pasos</th>
            </tr>
          </thead>
          <tbody>
            {recientes.map((l) => (
              <tr key={l.ts}>
                <td>{fechaHora(l.ts)}</td>
                <td>{numero(l.p_kw, 1)}</td>
                <td>{numero(l.q_ind_kvar - l.q_cap_kvar, 1)}</td>
                <td>{numero(l.fp, 3)}</td>
                <td>{l.pasos_activos ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Historial de alertas</h2>
        <ul>
          {alertas
            .filter((a) => a.estado !== 'activa')
            .slice(0, 20)
            .map((a) => (
              <li key={a.id}>
                {ALERTA[a.tipo] ?? a.tipo}: {fechaHora(a.inicio)} – {fechaHora(a.fin)}
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}

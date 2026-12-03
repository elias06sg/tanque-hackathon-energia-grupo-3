import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, EASE } from "../theme";
import { BlurWords, Card, CountUp, GrowBar, P, Reveal, Scene, Source, Tag, Tech } from "../ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const millones = (n: number) => "$" + n.toFixed(2).replace(".", ",") + " M";

// 3 · El cobro
export const FUProblema: React.FC = () => {
  const rows: [string, string, boolean?][] = [
    ["Energía activa", "200.000 kWh"],
    ["Energía reactiva", "150.000 kVArh"],
    ["No se cobra (50 % de la activa)", "100.000 kVArh"],
    ["Reactiva cobrada · 50.000 × $165", "$8.250.000", true],
  ];
  return (
    <Scene dark grid>
      <Tag dark>01 · Factor Uno · El problema</Tag>
      <div style={{ display: "flex", gap: 90, marginTop: 90 }}>
        <div style={{ flex: 1.1 }}>
          <div style={{ fontSize: 200, fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1, color: C.lima }}>
            <CountUp to={8.25} at={0.3} dur={2} format={millones} />
          </div>
          <BlurWords at={1.2} size={64} segs={[{ t: "al mes, por una energía que la planta" }, { t: "no usa.", c: C.lima }]} style={{ marginTop: 30 }} />
        </div>
        <div style={{ flex: 1 }}>
          <Reveal at={0.6} style={{ fontSize: 23, letterSpacing: "0.1em", color: C.grisClaro, fontWeight: 500 }}>
            [FACTURA DE ENERGÍA · NIVEL 2 · FP 0,80]
          </Reveal>
          {rows.map(([k, v, hi], i) => (
            <Reveal key={k} at={1.4 + i * 0.7} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(250,251,247,.15)", padding: "26px 0", fontSize: 34, color: hi ? C.lima : C.hueso, fontWeight: hi ? 700 : 400 }}>
              <span>{k}</span>
              <span>{v}</span>
            </Reveal>
          ))}
        </div>
      </div>
      <Source dark at={4}>
        Planta de ejemplo de 200.000 kWh/mes: cálculo propio, no es la factura de un cliente. Cargo de distribución EMCALI 2026 (~$165/kWh, nivel 2). Consumo y factor de potencia: supuestos.
      </Source>
    </Scene>
  );
};

// 4 · La regla CREG
export const FURegla: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vals = [32, 41, 48, 55, 62, 58, 44, 51, 67, 72, 49, 60];
  const H = 380;
  return (
    <Scene dark>
      <Tag dark>La regla</Tag>
      <BlurWords at={0.2} size={84} segs={[{ t: "Lo que pase del 50 % se cobra," }, { t: "hora por hora.", c: C.lima }]} style={{ marginTop: 50 }} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 60, marginTop: 60 }}>
        <div style={{ position: "relative", height: H, width: 1000, display: "flex", alignItems: "flex-end", gap: 22 }}>
          {vals.map((v, i) => {
            const s = (1.5 + i * 0.25) * fps;
            const h = interpolate(frame, [s, s + 0.6 * fps], [0, (v / 80) * H], { ...clamp, easing: EASE });
            const over = v > 50 && frame > s + 0.5 * fps;
            return <div key={i} style={{ width: 62, height: h, background: over ? C.lima : "rgba(250,251,247,.24)" }} />;
          })}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: (50 / 80) * H, borderTop: `2px dashed ${C.hueso}` }} />
          <div style={{ position: "absolute", right: -10, bottom: (50 / 80) * H + 10, fontSize: 24, letterSpacing: "0.1em", color: C.grisClaro }}>[50 % DE LA ACTIVA]</div>
        </div>
        <div style={{ flex: 1 }}>
          <Reveal at={5}>
            <div style={{ fontSize: 210, fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 0.9, color: C.lima }}>×12</div>
            <P dark style={{ marginTop: 20 }}>Si el exceso se repite, el cobro se multiplica hasta 12 veces (factor M).</P>
          </Reveal>
        </div>
      </div>
      <Source dark>CREG 015 de 2018 y CREG 199 de 2019. Las barras son un ejemplo de horas de un día.</Source>
    </Scene>
  );
};

// 5 · Cuánto duele
export const FUTamano: React.FC = () => (
  <Scene>
    <Tag>Cuánto duele</Tag>
    <BlurWords at={0.2} size={84} segs={[{ t: "No es una planta." }, { t: "Es una industria entera.", c: C.grisResalte }]} style={{ marginTop: 50 }} />
    <div style={{ display: "flex", gap: 120, marginTop: 100 }}>
      <Tech at={1.2} label="Empresas no reguladas en el Valle" value={<CountUp to={1010} at={1.2} format={(n) => Math.round(n).toLocaleString("es-CO")} />} size={190} />
      <Tech at={2.2} label="Al mes · 57 plantas · 2019" value="$6.300 M" size={190} note="de impacto reportado por grandes consumidores" />
    </div>
    <Source>XM, Sinergox: usuarios no regulados, 3.er trimestre de 2022 (conteo propio) · Cámara de Grandes Consumidores de la ANDI, octubre de 2019.</Source>
  </Scene>
);

// 6 · Por qué no lo resuelven
export const FUPorQue: React.FC = () => (
  <Scene>
    <Tag>Por qué no lo resuelven hoy</Tag>
    <BlurWords at={0.2} size={84} segs={[{ t: "Hoy la planta tiene dos salidas," }, { t: "y las dos le cuestan.", c: C.grisResalte }]} style={{ marginTop: 50 }} />
    <div style={{ display: "flex", gap: 40, marginTop: 70 }}>
      <Card at={1.4} style={{ flex: 1 }}>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>01</div>
        <div style={{ fontSize: 52, fontWeight: 500, letterSpacing: "-0.03em", marginTop: 16 }}>Pagar el cobro cada mes</div>
        <P style={{ marginTop: 18 }}>Nadie tiene tiempo de entenderlo. El exceso se acumula y el factor M sube.</P>
      </Card>
      <Card at={2} style={{ flex: 1 }}>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>02</div>
        <div style={{ fontSize: 52, fontWeight: 500, letterSpacing: "-0.03em", marginTop: 16 }}>Comprar un banco de condensadores</div>
        <P style={{ marginTop: 18 }}>~$15 M de contado. Nadie lo vigila: cuando un condensador falla, se enteran en la factura.</P>
      </Card>
    </div>
    <Reveal at={3.2} style={{ marginTop: 50, fontSize: 40, fontWeight: 500 }}>
      El jefe de mantenimiento lo usa. <span style={{ color: C.grisResalte }}>El gerente financiero lo paga.</span>
    </Reveal>
    <Source>Banco de 150 kVAr instalado: cotizaciones de Tablesa, Nova Grid y CELCO, 3 de diciembre de 2026, entre $13,9 y $16,2 M.</Source>
  </Scene>
);

// 7 · La solución
export const FUSolucion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = [
    ["Facturas", "La empresa sube sus últimas 12 facturas."],
    ["Diagnóstico", "Cuánto paga, cuánto ahorraría y su riesgo de factor M."],
    ["Plan de pago", "El banco exacto, la deuda y el mes en que termina."],
    ["Tablero en vivo", "Factor de potencia hora a hora y alertas antes del día 3 de exceso."],
  ];
  return (
    <Scene dark grid>
      <Tag dark>La solución</Tag>
      <BlurWords at={0.2} size={88} segs={[{ t: "Factor Uno encuentra el cobro" }, { t: "y lo elimina.", c: C.lima }]} style={{ marginTop: 50 }} />
      <div style={{ position: "relative", marginTop: 110 }}>
        <div style={{ position: "absolute", top: 13, left: 0, height: 2, background: C.lima, width: interpolate(frame, [1.4 * fps, 4.4 * fps], [0, 1728], { ...clamp, easing: EASE }) }} />
        <div style={{ display: "flex", gap: 40 }}>
          {steps.map(([t, d], i) => (
            <Reveal key={t} at={1.6 + i * 0.75} style={{ flex: 1 }}>
              <div style={{ width: 28, height: 28, background: C.lima }} />
              <div style={{ fontSize: 23, letterSpacing: "0.1em", color: C.grisClaro, marginTop: 30 }}>0{i + 1}</div>
              <div style={{ fontSize: 48, fontWeight: 500, letterSpacing: "-0.03em", marginTop: 10 }}>{t}</div>
              <P dark size={30} style={{ marginTop: 14 }}>{d}</P>
            </Reveal>
          ))}
        </div>
      </div>
      <Source dark at={5}>
        Prototipo en vivo (Next.js y Supabase). Funciona de verdad: el motor de cálculo con la regla CREG, el plan y la liquidación (34 pruebas). Simulado: el medidor y las facturas de ejemplo.
      </Source>
    </Scene>
  );
};

// 8 · Cómo paga el cliente
export const FUCliente: React.FC = () => (
  <Scene>
    <Tag>El modelo · cómo paga el cliente</Tag>
    <BlurWords at={0.2} size={80} segs={[{ t: "Sin inversión inicial:" }, { t: "se paga con su ahorro.", c: C.grisResalte }]} style={{ marginTop: 50 }} />
    <div style={{ marginTop: 90, display: "flex", gap: 6 }}>
      <div>
        <GrowBar w={220} h={110} color={C.gris2} at={1.2} dur={0.6} style={{ padding: "0 24px", fontSize: 30, fontWeight: 500 }}>$0</GrowBar>
        <P size={26} style={{ marginTop: 16 }}>Mes 1–2 · firma e instalación</P>
      </div>
      <div>
        <GrowBar w={560} h={110} color={C.carbon} at={1.8} dur={1} style={{ padding: "0 28px", fontSize: 32, fontWeight: 500, color: C.hueso }}>
          80 % del ahorro paga la instalación
        </GrowBar>
        <P size={26} style={{ marginTop: 16 }}>Mes 3–8 · paga $4 M, se queda $1 M</P>
      </div>
      <div>
        <GrowBar w={940} h={110} color={C.lima} at={2.8} dur={1.4} style={{ padding: "0 28px", fontSize: 32, fontWeight: 500, color: C.carbon }}>
          25 % · vigilancia, mantenimiento y garantía
        </GrowBar>
        <P size={26} style={{ marginTop: 16 }}>Mes 9–36 · paga $1,25 M, se queda $3,75 M cada mes</P>
      </div>
    </div>
    <Reveal at={4.4} style={{ marginTop: 70, fontSize: 38, fontWeight: 500 }}>
      Si un mes ahorra más, termina de pagar antes. <span style={{ color: C.grisResalte }}>Después: renovación del 10 %.</span>
    </Reveal>
    <Source>Ejemplo: empresa que ahorra $5 M al mes con un banco de $15 M. Cálculo propio en costeo_caja.py. Descuento de renta por Ley 1715 de 2014: por confirmar.</Source>
  </Scene>
);

// 9 · Cómo se financia
export const FUFinancia: React.FC = () => {
  const rows: [string, string][] = [
    ["Banco de 150 kVAr instalado", "$15,0 M"],
    ["Medidor conectado", "$2,5 M"],
    ["Ingeniero: medir, diseñar, revisar", "$1,5 M"],
  ];
  return (
    <Scene dark>
      <Tag dark>El modelo · cómo se financia</Tag>
      <BlurWords at={0.2} size={80} segs={[{ t: "El 80 % del ahorro" }, { t: "paga toda la instalación.", c: C.lima }]} style={{ marginTop: 50 }} />
      <div style={{ display: "flex", gap: 110, marginTop: 80 }}>
        <div style={{ flex: 1 }}>
          <Reveal at={1} style={{ fontSize: 23, letterSpacing: "0.1em", color: C.grisClaro }}>[EL ALIADO PAGA AL INSTALAR]</Reveal>
          {rows.map(([k, v], i) => (
            <Reveal key={k} at={1.3 + i * 0.5} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(250,251,247,.15)", padding: "22px 0", fontSize: 34 }}>
              <span>{k}</span>
              <span>{v}</span>
            </Reveal>
          ))}
          <Reveal at={2.9} style={{ display: "flex", justifyContent: "space-between", padding: "22px 0", fontSize: 40, fontWeight: 700, color: C.lima }}>
            <span>Deuda del cliente</span>
            <span>$19 M</span>
          </Reveal>
        </div>
        <div style={{ flex: 1 }}>
          <Reveal at={3.4} style={{ fontSize: 23, letterSpacing: "0.1em", color: C.grisClaro }}>[CADA MES, LA CUENTA DE RECAUDO REPARTE EL 80 %]</Reveal>
          <div style={{ display: "flex", marginTop: 30 }}>
            <GrowBar w={648} h={120} color="rgba(250,251,247,.24)" at={3.8} dur={1.2} style={{ padding: "0 26px", fontSize: 34, fontWeight: 500 }}>72 puntos al aliado</GrowBar>
            <GrowBar w={72} h={120} color={C.lima} at={5} dur={0.5} style={{ justifyContent: "center", fontSize: 34, fontWeight: 700, color: C.carbon }}>8</GrowBar>
          </div>
          <P dark size={32} style={{ marginTop: 26 }}>
            El aliado cobra primero, con ~1,3 % mensual. Con $5 M de ahorro, la deuda queda paga en el mes 8. Los 8 puntos son nuestros.
          </P>
        </div>
      </div>
      <Source dark at={4}>Cotizaciones del 3 dic 2026: CELCO $14,5 M, Tablesa $15,0 M, Nova Grid $16,2 M. Pendiente: que el aliado acepte financiar medidor e ingeniero.</Source>
    </Scene>
  );
};

// 10 · Cuánto nos deja
export const FUGanancia: React.FC = () => (
  <Scene dark grid>
    <Tag dark>El modelo · cuánto nos deja</Tag>
    <div style={{ marginTop: 70 }}>
      <Tech dark label="Por cliente de $5 M en 3 años · margen del 72 %" value={<CountUp to={28.5} at={0.4} dur={2} format={(n) => "$" + n.toFixed(1).replace(".", ",") + " M"} />} size={220} color={C.lima} />
    </div>
    <div style={{ display: "flex", gap: 100, marginTop: 90 }}>
      <Tech dark at={2} label="Peor caso" value="$12,6 M" size={110} note="banco más caro, 30 % menos ahorro y 3 fallas" />
      <Tech dark at={2.6} label="Recuperamos lo puesto" value="mes 6" size={110} note="~$14 M de caja para 5 plantas" />
      <Tech dark at={3.2} label="Año 3" value="~$94 M" size={110} note="con 1 cliente nuevo al mes, después de renta" />
    </div>
    <Source dark at={4}>Ya restamos atención al cliente, reserva de garantía, ICA (1 %, supuesto) y 1 mes de falla. Valores sin IVA. Cálculo propio en costeo_caja.py.</Source>
  </Scene>
);

// 11 · Primer cliente
export const FUPiloto: React.FC = () => (
  <Scene>
    <Tag>Primer cliente</Tag>
    <BlurWords at={0.2} size={84} segs={[{ t: "Empezamos con 5 plantas" }, { t: "en Yumbo y Acopi.", c: C.grisResalte }]} style={{ marginTop: 50 }} />
    <div style={{ display: "flex", gap: 40, marginTop: 70 }}>
      <Card at={1.2} style={{ flex: 1 }}>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>[EL PILOTO]</div>
        <P size={34} style={{ marginTop: 18, color: C.carbon }}>5 plantas que ahorren $8 M al mes o más, una por mes.</P>
        <P size={34} style={{ marginTop: 14 }}>Primero validamos con ~$1–2 M propios; después pedimos los ~$14 M del piloto.</P>
      </Card>
      <Card at={1.8} style={{ flex: 1 }}>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>[LO QUE FALTA CONFIRMAR]</div>
        <P size={34} style={{ marginTop: 18 }}>Que el aliado financie banco, medidor e ingeniero.</P>
        <P size={34} style={{ marginTop: 10 }}>El ahorro real de cada planta, con sus facturas.</P>
        <P size={34} style={{ marginTop: 10 }}>IVA, renta y la multa por retiro.</P>
      </Card>
    </div>
  </Scene>
);

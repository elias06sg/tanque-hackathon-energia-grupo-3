import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, EASE } from "../theme";
import { BlurWords, Card, CountUp, GrowBar, P, Reveal, Scene, Source, Tag, Tech } from "../ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pesos = (n: number) => "$" + Math.round(n).toLocaleString("es-CO");

// 13 · El problema: luz solo unas horas, en la noche
export const LUProblema: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Ejemplo ilustrativo: 6 horas de planta diésel, de 6 p. m. a 12 a. m.
  const on = (h: number) => h >= 18 && h < 24;
  return (
    <Scene dark>
      <Tag dark>02 · Lumbre · El problema</Tag>
      <BlurWords at={0.2} size={88} segs={[{ t: "En Nuquí, la luz llega" }, { t: "solo unas horas, en la noche.", c: C.lima }]} style={{ marginTop: 50 }} />
      <div style={{ marginTop: 90 }}>
        <Reveal at={1.2} style={{ fontSize: 23, letterSpacing: "0.1em", color: C.grisClaro, marginBottom: 20 }}>[UN DÍA EN UN CORREGIMIENTO · 24 HORAS]</Reveal>
        <div style={{ display: "flex", gap: 6 }}>
          {Array.from({ length: 24 }, (_, h) => {
            const s = (1.5 + h * 0.08) * fps;
            const o = interpolate(frame, [s, s + 0.4 * fps], [0, 1], { ...clamp, easing: EASE });
            return <div key={h} style={{ flex: 1, height: 120, opacity: o, background: on(h) ? C.lima : "rgba(250,251,247,.10)" }} />;
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: C.grisClaro, marginTop: 14 }}>
          <span>12 a. m.</span>
          <span>6 a. m.</span>
          <span>12 m.</span>
          <span>6 p. m.</span>
          <span>12 a. m.</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 90, marginTop: 70 }}>
        <Tech dark at={4} label="Horas de planta diésel al día" value="~6" size={150} color={C.lima} />
        <Reveal at={4.8} style={{ flex: 1, alignSelf: "flex-end" }}>
          <P dark size={36}>
            Luisa fue a Nuquí durante 17 años. Nos confirmó que la energía llega solo en la noche. De día: sin luz, sin celular cargado.
          </P>
        </Reveal>
      </div>
      <Source dark at={5}>
        Semana (2019): los corregimientos con planta propia «funcionan solo seis horas al día». Entrevista del equipo con Luisa (paráfrasis). La franja horaria es un ejemplo.
      </Source>
    </Scene>
  );
};

// 14 · El tamaño
export const LUTamano: React.FC = () => (
  <Scene>
    <Tag>Por qué importa</Tag>
    <BlurWords at={0.2} size={84} segs={[{ t: "Vivir sin red es la regla," }, { t: "no la excepción.", c: C.grisResalte }]} style={{ marginTop: 50 }} />
    <div style={{ display: "flex", gap: 110, marginTop: 100 }}>
      <Tech at={1.2} label="Localidades ZNI con más de 20 h al día" value={<span style={{ whiteSpace: "nowrap" }}>19 <span style={{ color: C.grisResalte }}>de 123</span></span>} size={130} note="Superservicios, 2023" />
      <Tech at={2} label="Habitantes de Nuquí" value={<CountUp to={18970} at={2} format={(n) => Math.round(n).toLocaleString("es-CO")} />} size={130} note="Proyección DANE 2026" />
      <Tech at={2.8} label="Octubre de 2023" value="0 h" size={130} note="Racionamiento total: no llegó el diésel" />
    </div>
    <Source>
      Superservicios, Informe sectorial ZNI, vigencia 2023 · Proyección DANE vía Telencuestas (de prensa) · Semana, 21 de octubre de 2023.
    </Source>
  </Scene>
);

// 15 · La solución: el ciclo de cada día
export const LUSolucion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = [
    ["Mañana", "El hogar recoge una power bank cargada en la estación."],
    ["Día", "Luz LED, celular, radio y portátil, cuando no hay diésel."],
    ["Noche", "Usa la planta diésel y devuelve la power bank."],
    ["Madrugada", "La batería de la estación, con el sol del día, la recarga."],
  ];
  return (
    <Scene dark grid>
      <Tag dark>La solución</Tag>
      <BlurWords at={0.2} size={88} segs={[{ t: "Lumbre: energía solar" }, { t: "que se presta y se cambia.", c: C.lima }]} style={{ marginTop: 50 }} />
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
      <Reveal at={5} style={{ marginTop: 70, fontSize: 38, fontWeight: 500 }}>
        Piloto: Arusí, 20 hogares. <span style={{ color: C.grisClaro }}>El hogar no compra el panel: paga por cada cambio.</span>
      </Reveal>
    </Scene>
  );
};

// Dibujo plano de la estación: techo con 4 paneles y gabinete de 12 compuertas.
const Estacion: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ap = (t: number) => interpolate(frame, [(at + t) * fps, (at + t + 0.6) * fps], [0, 1], { ...clamp, easing: EASE });
  return (
    <div style={{ position: "relative", width: 620, height: 560 }}>
      <div style={{ position: "absolute", left: 20, top: 40, width: 580, display: "flex", gap: 8, opacity: ap(0) }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ flex: 1, height: 90, background: C.carbon, backgroundImage: "linear-gradient(rgba(250,251,247,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(250,251,247,.18) 1px, transparent 1px)", backgroundSize: "24px 22px" }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, top: 130, width: 12, height: 400, background: C.grisTexto, opacity: ap(0.3) }} />
      <div style={{ position: "absolute", left: 548, top: 130, width: 12, height: 400, background: C.grisTexto, opacity: ap(0.3) }} />
      <div style={{ position: "absolute", left: 110, top: 300, width: 400, height: 230, background: C.gris2, border: `2px solid ${C.carbon}`, padding: 16, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10, opacity: ap(0.6) }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ background: i < 8 ? C.lima : C.hueso, border: `1px solid ${C.carbon}`, opacity: ap(0.9 + i * 0.08) }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, top: 536, width: 620, height: 2, background: C.carbon }} />
    </div>
  );
};

// 16 · El prototipo
export const LUPrototipo: React.FC = () => (
  <Scene>
    <Tag>El prototipo</Tag>
    <div style={{ display: "flex", gap: 90, marginTop: 40 }}>
      <Estacion at={0.4} />
      <div style={{ flex: 1 }}>
        <BlurWords at={0.2} size={72} segs={[{ t: "Una estación solar" }, { t: "y una power bank hecha por nosotros.", c: C.grisResalte }]} />
        {[
          ["[ESTACIÓN]", "4 paneles de 165 W, controlador, baterías y un gabinete cerrado de 12 compuertas."],
          ["[POWER BANK]", "8 celdas 18650 (~75 Wh), protección BMS y salida USB-C de hasta 100 W: también carga portátiles."],
          ["[MAQUETA]", "Maqueta digital interactiva: muestra por dentro cómo entra la energía y cómo sale."],
        ].map(([k, v], i) => (
          <Reveal key={k} at={1.6 + i * 0.6} style={{ marginTop: i === 0 ? 50 : 26, borderTop: `1px solid ${C.gris2}`, paddingTop: 22 }}>
            <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>{k}</div>
            <P size={32} style={{ color: C.carbon, marginTop: 6 }}>{v}</P>
          </Reveal>
        ))}
      </div>
    </div>
    <Source at={3}>Lumbre · ciudadano/prototipo/estacion.html. Componentes y precios: ciudadano/idea.md, punto 7. Las compuertas en lima son power banks cargadas.</Source>
  </Scene>
);

// 17 · Cómo se mueve la plata
export const LUCustodio: React.FC = () => (
  <Scene dark>
    <Tag dark>Cómo se mueve el dinero</Tag>
    <BlurWords at={0.2} size={84} segs={[{ t: "Sin banco y sin celular:" }, { t: "el custodio es la pieza clave.", c: C.lima }]} style={{ marginTop: 50 }} />
    <div style={{ display: "flex", alignItems: "stretch", gap: 30, marginTop: 90 }}>
      {[
        ["[HOGAR]", "$2.000", "en efectivo por cada cambio de power bank"],
        ["[CUSTODIO]", "20 %", "líder de la comunidad: atiende la estación y cobra"],
        ["[LUMBRE]", "80 %", "le llega por transferencia: mantenimiento y reposición"],
      ].map(([k, v, d], i) => (
        <React.Fragment key={k}>
          <Card dark at={1.2 + i * 0.7} style={{ flex: 1 }}>
            <div style={{ fontSize: 23, letterSpacing: "0.1em", color: C.grisClaro }}>{k}</div>
            <div style={{ fontSize: 130, fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1, marginTop: 20, color: i === 0 ? C.lima : C.hueso }}>{v}</div>
            <P dark size={30} style={{ marginTop: 18 }}>{d}</P>
          </Card>
          {i < 2 ? (
            <Reveal at={1.6 + i * 0.7} style={{ alignSelf: "center", fontSize: 60, color: C.lima }}>
              →
            </Reveal>
          ) : null}
        </React.Fragment>
      ))}
    </div>
    <Source dark at={3.4}>Tarifa de $2.000 y 20 % del custodio: supuestos del equipo, sin validar con los hogares. Transferencia por Nequi, Daviplata o corresponsal bancario.</Source>
  </Scene>
);

// 18 · Costeo
export const LUCosteo: React.FC = () => (
  <Scene dark grid>
    <Tag dark>Costeo</Tag>
    <div style={{ display: "flex", gap: 110, marginTop: 70 }}>
      <Tech dark label="Primera estación · 20 hogares" value={<CountUp to={15.03} at={0.3} dur={2} format={(n) => "$" + n.toFixed(1).replace(".", ",") + " M"} />} size={200} color={C.lima} note="Paneles, baterías, gabinete, 22 power banks, transporte y 20 % de imprevistos" />
      <Tech dark at={1.4} label="Por hogar" value="≈ $752.000" size={110} />
    </div>
    <div style={{ marginTop: 90 }}>
      <Reveal at={2.4} style={{ fontSize: 23, letterSpacing: "0.1em", color: C.grisClaro, marginBottom: 20 }}>[OPERACIÓN AL MES]</Reveal>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <GrowBar w={1200} h={70} color="rgba(250,251,247,.24)" at={2.6} dur={1} style={{ padding: "0 24px", fontSize: 30, fontWeight: 500 }}>
          Entran {pesos(1200000)} · 20 hogares × 30 días × $2.000
        </GrowBar>
      </div>
      <div style={{ display: "flex", gap: 0, marginTop: 14 }}>
        <GrowBar w={804} h={70} color="rgba(250,251,247,.10)" at={3.6} dur={0.9} style={{ padding: "0 24px", fontSize: 30 }}>
          Salen {pesos(804200)}
        </GrowBar>
        <GrowBar w={396} h={70} color={C.lima} at={4.5} dur={0.6} style={{ padding: "0 24px", fontSize: 30, fontWeight: 700, color: C.carbon }}>
          +{pesos(395800)}
        </GrowBar>
      </div>
    </div>
    <Source dark at={4}>Precios de tiendas colombianas, 3 dic 2026 (Homecenter, Electronilab, Vistronica). Módulo USB-C PD: precio de referencia importado. Operación: ciudadano/costeo.md.</Source>
  </Scene>
);

// 19 · Quién paga
export const LUQuienPaga: React.FC = () => (
  <Scene>
    <Tag>Quién paga</Tag>
    <BlurWords at={0.2} size={84} segs={[{ t: "El hogar paga el uso." }, { t: "La estación la ponen otros.", c: C.grisResalte }]} style={{ marginTop: 50 }} />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 30, marginTop: 80 }}>
      <Card at={1.2} accent>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500 }}>[FACTOR UNO]</div>
        <div style={{ fontSize: 96, fontWeight: 500, letterSpacing: "-0.05em", marginTop: 16 }}>5 %</div>
        <P size={30} style={{ color: C.carbon, marginTop: 10 }}>de sus utilidades, desde el año 2.</P>
      </Card>
      <Card at={1.8}>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>[DONANTES]</div>
        <div style={{ fontSize: 96, fontWeight: 500, letterSpacing: "-0.05em", marginTop: 16 }}>25 %</div>
        <P size={30} style={{ marginTop: 10 }}>de lo donado se descuenta de renta, si Lumbre está en el RTE.</P>
      </Card>
      <Card at={2.4}>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>[ALIADOS PÚBLICOS]</div>
        <div style={{ fontSize: 60, fontWeight: 500, letterSpacing: "-0.04em", marginTop: 30, lineHeight: 1.1 }}>Alcaldía, OCAD Paz, PDET</div>
        <P size={30} style={{ marginTop: 18 }}>pueden aportar a la inversión inicial.</P>
      </Card>
    </div>
    <Source>Lumbre es sin ánimo de lucro. Art. 257 del Estatuto Tributario; DIAN, Concepto 020527 de 2026 (de prensa).</Source>
  </Scene>
);

// 20 · Cómo escala
export const LUEscala: React.FC = () => {
  const lugares = ["Arusí", "Boca de Jagua", "Jurubirá", "El Morro", "Joví"];
  return (
    <Scene dark>
      <Tag dark>Cómo escala</Tag>
      <BlurWords at={0.2} size={84} segs={[{ t: "Una estación de $15 M" }, { t: "por cada corregimiento.", c: C.lima }]} style={{ marginTop: 50 }} />
      <div style={{ display: "flex", gap: 20, marginTop: 100 }}>
        {lugares.map((l, i) => (
          <Reveal key={l} at={1.2 + i * 0.4} style={{ flex: 1, padding: "34px 30px", background: i === 0 ? C.lima : "#1E1E1E", color: i === 0 ? C.carbon : C.hueso, border: i === 0 ? undefined : "1px solid rgba(250,251,247,.10)" }}>
            <div style={{ fontSize: 23, letterSpacing: "0.1em", opacity: 0.7 }}>{i === 0 ? "[PILOTO]" : `[0${i + 1}]`}</div>
            <div style={{ fontSize: 42, fontWeight: 500, letterSpacing: "-0.03em", marginTop: 16 }}>{l}</div>
          </Reveal>
        ))}
      </div>
      <Reveal at={3.6} style={{ marginTop: 70 }}>
        <span style={{ fontSize: 120, fontWeight: 500, letterSpacing: "-0.05em", color: C.lima }}>≈ $60 M</span>
        <P dark style={{ marginTop: 10 }}>para cuatro estaciones más: los corregimientos que se quedaron sin diésel en octubre de 2023.</P>
      </Reveal>
      <Source dark at={4}>Cálculo simple con los precios de hoy, sin descuentos por volumen. Semana, 21 de octubre de 2023.</Source>
    </Scene>
  );
};

// 21 · Lo que falta probar (las dos empresas)
export const Pendiente: React.FC = () => (
  <Scene>
    <Tag>Lo que todavía no sabemos</Tag>
    <BlurWords at={0.2} size={84} segs={[{ t: "Lo que vamos a probar" }, { t: "antes de crecer.", c: C.grisResalte }]} style={{ marginTop: 50 }} />
    <div style={{ display: "flex", gap: 40, marginTop: 80 }}>
      <Card at={1.2} style={{ flex: 1 }}>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>[FACTOR UNO]</div>
        <P size={34} style={{ marginTop: 18, color: C.carbon }}>Que el aliado financie banco, medidor e ingeniero.</P>
        <P size={34} style={{ marginTop: 10 }}>El ahorro real, con las facturas de cada planta.</P>
      </Card>
      <Card at={1.8} style={{ flex: 1 }}>
        <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>[LUMBRE]</div>
        <P size={34} style={{ marginTop: 18, color: C.carbon }}>Si los hogares de Arusí pagarían $2.000 por cambio.</P>
        <P size={34} style={{ marginTop: 10 }}>El módulo USB-C PD en Colombia, y el manejo del efectivo con el custodio.</P>
      </Card>
    </div>
  </Scene>
);

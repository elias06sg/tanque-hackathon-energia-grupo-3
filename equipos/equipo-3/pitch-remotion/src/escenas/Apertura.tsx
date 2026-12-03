import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, EASE } from "../theme";
import { BlurWords, Card, Corners, P, Reveal, Rings, Scene, Tag } from "../ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 1 · Portada
export const Portada: React.FC = () => (
  <Scene dark>
    <Rings size={980} style={{ right: -260, top: 60 }} />
    <Corners dark />
    <Tag dark>Equipo 3 · Tanque de Pensamiento en Energía</Tag>
    <div style={{ marginTop: 200 }}>
      <BlurWords segs={[{ t: "Dos problemas de energía.", w: 700 }]} size={124} lh={1} style={{ letterSpacing: "-0.045em" }} />
      <BlurWords segs={[{ t: "Una sola empresa.", c: C.lima, w: 400 }]} at={0.9} size={124} lh={1.05} style={{ letterSpacing: "-0.045em" }} />
    </div>
    <Reveal at={2.2} style={{ display: "flex", gap: 80, marginTop: 90, fontSize: 36 }}>
      <div>
        <span style={{ fontWeight: 700 }}>Factor Uno</span> <span style={{ color: C.grisClaro }}>· empresas que pagan de más</span>
      </div>
      <div>
        <span style={{ fontWeight: 700 }}>Lumbre</span> <span style={{ color: C.grisClaro }}>· hogares sin red</span>
      </div>
    </Reveal>
  </Scene>
);

// 2 · El mapa del pitch
export const Mapa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Scene>
      <Tag>El pitch</Tag>
      <div style={{ display: "flex", gap: 40, marginTop: 70 }}>
        <Card at={0.2} style={{ flex: 1, height: 400 }}>
          <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>01 · [EMPRESA]</div>
          <div style={{ fontSize: 88, fontWeight: 500, letterSpacing: "-0.035em", marginTop: 30 }}>Factor Uno</div>
          <P style={{ marginTop: 24 }}>Plantas del Valle que pagan cada mes una energía reactiva que no usan.</P>
        </Card>
        <Card at={0.6} style={{ flex: 1, height: 400 }}>
          <div style={{ fontSize: 23, letterSpacing: "0.1em", fontWeight: 500, color: C.grisTexto }}>02 · [CIUDADANO]</div>
          <div style={{ fontSize: 88, fontWeight: 500, letterSpacing: "-0.035em", marginTop: 30 }}>Lumbre</div>
          <P style={{ marginTop: 24 }}>Hogares de Nuquí, Chocó, que solo tienen luz unas horas en la noche.</P>
        </Card>
      </div>
      <div style={{ marginTop: 80 }}>
        <BlurWords at={1.6} size={66} segs={[{ t: "Lo que una empresa deja de pagar" }, { t: "enciende la luz de otra casa.", c: C.grisResalte }]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 80,
          height: 2,
          background: C.carbon,
          width: interpolate(frame, [2.5 * fps, 3.7 * fps], [0, 1728], { ...clamp, easing: EASE }),
        }}
      />
    </Scene>
  );
};

// 12 · Puente entre los dos negocios
export const Puente: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Scene dark>
      <Corners dark />
      <Tag dark>De Factor Uno a Lumbre</Tag>
      <div style={{ marginTop: 170 }}>
        <BlurWords
          size={92}
          segs={[{ t: "Desde el año 2, el 5 % de las utilidades de Factor Uno" }, { t: "enciende otra luz.", c: C.lima }]}
        />
      </div>
      <Reveal at={2.4} style={{ marginTop: 60 }}>
        <P dark size={40}>
          Lumbre es su brazo social: un proyecto sin ánimo de lucro para hogares sin red.
        </P>
      </Reveal>
      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 110,
          height: 6,
          background: C.lima,
          width: interpolate(frame, [3 * fps, 5 * fps], [0, 1728], { ...clamp, easing: EASE }),
        }}
      />
    </Scene>
  );
};

// 22 · Cierre
export const Cierre: React.FC = () => (
  <Scene dark>
    <Rings size={1200} style={{ left: 360, top: -60 }} />
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center" }}>
      <BlurWords size={72} segs={[{ t: "Lo que medimos es lo que su empresa deja de pagar." }]} style={{ maxWidth: 1700 }} />
      <BlurWords at={1.6} size={72} segs={[{ t: "Y parte de eso enciende la luz de quien no la tiene.", c: C.lima, w: 400 }]} style={{ maxWidth: 1700, marginTop: 24 }} />
      <Reveal at={3.6} style={{ marginTop: 90, fontSize: 48, fontWeight: 700, letterSpacing: "-0.03em" }}>
        Factor Uno <span style={{ color: C.grisClaro, fontWeight: 400 }}>·</span> Lumbre
      </Reveal>
      <Reveal at={4.2} style={{ marginTop: 26, fontSize: 26, color: C.grisClaro }}>
        Equipo 3 · Universidad Icesi · Tanque de Pensamiento en Energía, 2026
      </Reveal>
    </div>
  </Scene>
);

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, EASE, FONT, MARGIN } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Fondo de escena: negro u hueso, margen de 96 px y entrada con desenfoque.
export const Scene: React.FC<{ dark?: boolean; children: React.ReactNode; grid?: boolean }> = ({ dark, children, grid }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: dark ? C.negro : C.hueso,
        color: dark ? C.hueso : C.carbon,
        fontFamily: FONT,
        padding: MARGIN,
        opacity: interpolate(frame, [0, 10], [0, 1], clamp),
        backgroundImage: grid
          ? `linear-gradient(${dark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.04)"} 1px, transparent 1px), linear-gradient(90deg, ${dark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.04)"} 1px, transparent 1px)`
          : undefined,
        backgroundSize: grid ? "56px 56px" : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Bloque que sube 40 px, se enfoca y aparece.
export const Reveal: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties; y?: number }> = ({ at = 0, children, style, y = 40 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = at * fps;
  return (
    <div
      style={{
        opacity: interpolate(frame, [s, s + 0.8 * fps], [0, 1], { ...clamp, easing: EASE }),
        translate: interpolate(frame, [s, s + 0.8 * fps], [`0px ${y}px`, "0px 0px"], { ...clamp, easing: EASE }),
        filter: `blur(${interpolate(frame, [s, s + 0.8 * fps], [6, 0], { ...clamp, easing: EASE })}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Titular palabra por palabra (BlurText): cada palabra baja, se enfoca y aparece.
export type Seg = { t: string; c?: string; w?: number };
export const BlurWords: React.FC<{ segs: Seg[]; at?: number; size?: number; weight?: number; style?: React.CSSProperties; lh?: number }> = ({
  segs,
  at = 0,
  size = 96,
  weight = 500,
  style,
  lh = 1.04,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let i = 0;
  return (
    <div style={{ fontSize: size, fontWeight: weight, letterSpacing: "-0.035em", lineHeight: lh, ...style }}>
      {segs.map((seg, k) =>
        seg.t === "\n" ? (
          <br key={k} />
        ) : (
          <React.Fragment key={k}>
            {seg.t.split(" ").filter(Boolean).map((word, j) => {
              const s = (at + i++ * 0.09) * fps;
              return (
                <span
                  key={j}
                  style={{
                    display: "inline-block",
                    marginRight: "0.24em",
                    color: seg.c,
                    fontWeight: seg.w ?? weight,
                    opacity: interpolate(frame, [s, s + 0.6 * fps], [0, 1], { ...clamp, easing: EASE }),
                    translate: interpolate(frame, [s, s + 0.6 * fps], ["0px -50px", "0px 0px"], { ...clamp, easing: EASE }),
                    filter: `blur(${interpolate(frame, [s, s + 0.6 * fps], [10, 0], { ...clamp, easing: EASE })}px)`,
                  }}
                >
                  {word}
                </span>
              );
            })}
          </React.Fragment>
        ),
      )}
    </div>
  );
};

// Etiqueta de sección: cuadrito lima con borde carbón y texto.
export const Tag: React.FC<{ children: React.ReactNode; dark?: boolean; at?: number }> = ({ children, dark, at = 0 }) => (
  <Reveal at={at} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 500, color: dark ? C.grisClaro : C.grisTexto }}>
    <span style={{ width: 14, height: 14, background: C.lima, border: `1px solid ${dark ? C.lima : C.carbon}` }} />
    {children}
  </Reveal>
);

// Etiqueta técnica [ENTRE CORCHETES] con la cifra debajo.
export const Tech: React.FC<{ label: string; value: React.ReactNode; dark?: boolean; size?: number; color?: string; at?: number; note?: string }> = ({
  label,
  value,
  dark,
  size = 96,
  color,
  at = 0,
  note,
}) => (
  <Reveal at={at}>
    <div style={{ fontSize: 23, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: dark ? C.grisClaro : C.grisTexto }}>[{label}]</div>
    <div style={{ fontSize: size, fontWeight: 500, letterSpacing: "-0.045em", lineHeight: 1, marginTop: 14, color }}>{value}</div>
    {note ? <div style={{ fontSize: 30, marginTop: 14, lineHeight: 1.35, color: dark ? C.grisClaro : C.grisTexto }}>{note}</div> : null}
  </Reveal>
);

// Cifra que cuenta desde 0.
export const CountUp: React.FC<{ to: number; at?: number; dur?: number; format: (n: number) => string }> = ({ to, at = 0, dur = 1.6, format }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = interpolate(frame, [at * fps, (at + dur) * fps], [0, to], { ...clamp, easing: EASE });
  return <>{format(v)}</>;
};

// Nota de fuente, abajo a la izquierda.
export const Source: React.FC<{ children: React.ReactNode; dark?: boolean; at?: number }> = ({ children, dark, at = 1.2 }) => (
  <div style={{ position: "absolute", left: MARGIN, right: MARGIN, bottom: 56 }}>
    <Reveal at={at} y={10} style={{ fontSize: 21, lineHeight: 1.4, color: dark ? C.grisClaro : C.grisTexto }}>
      {children}
    </Reveal>
  </div>
);

// Tarjeta de esquinas rectas.
export const Card: React.FC<{ children: React.ReactNode; dark?: boolean; at?: number; style?: React.CSSProperties; accent?: boolean }> = ({ children, dark, at = 0, style, accent }) => (
  <Reveal
    at={at}
    style={{
      background: accent ? C.lima : dark ? "#1E1E1E" : C.gris1,
      color: accent ? C.carbon : undefined,
      border: dark && !accent ? "1px solid rgba(250,251,247,.10)" : undefined,
      padding: "40px 44px",
      ...style,
    }}
  >
    {children}
  </Reveal>
);

// Barra que crece de 0 a w (px) desde la izquierda.
export const GrowBar: React.FC<{ w: number; h?: number; color: string; at?: number; dur?: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({
  w,
  h = 56,
  color,
  at = 0,
  dur = 1.2,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        width: interpolate(frame, [at * fps, (at + dur) * fps], [0, w], { ...clamp, easing: EASE }),
        height: h,
        background: color,
        overflow: "hidden",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Anillos de medidor que giran muy lento (una vuelta cada 120 s).
export const Rings: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 900, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rot = (frame / (120 * fps)) * 360;
  const ticks = [];
  for (let a = 0; a < 360; a += 3) {
    const long = a % 15 === 0;
    const r1 = size / 2 - 8;
    const r2 = r1 - (long ? 26 : 12);
    const rad = (a * Math.PI) / 180;
    ticks.push(
      <line key={a} x1={size / 2 + r1 * Math.cos(rad)} y1={size / 2 + r1 * Math.sin(rad)} x2={size / 2 + r2 * Math.cos(rad)} y2={size / 2 + r2 * Math.sin(rad)} stroke={`rgba(250,251,247,${long ? 0.28 : 0.12})`} strokeWidth={2} />,
    );
  }
  return (
    <svg width={size} height={size} style={{ position: "absolute", rotate: `${rot}deg`, ...style }}>
      {ticks}
      <circle cx={size / 2} cy={size / 2} r={size / 2 - 70} fill="none" stroke="rgba(250,251,247,.14)" strokeWidth={2} />
      <circle cx={size / 2} cy={size / 2} r={size / 2 - 150} fill="none" stroke="rgba(250,251,247,.10)" strokeWidth={2} />
    </svg>
  );
};

// Escuadras de visor en las 4 esquinas.
export const Corners: React.FC<{ dark?: boolean }> = ({ dark }) => {
  const c = dark ? "rgba(250,251,247,.35)" : "rgba(34,34,34,.3)";
  const s = 36;
  const b = `2px solid ${c}`;
  const pos = [
    { top: 40, left: 40, borderTop: b, borderLeft: b },
    { top: 40, right: 40, borderTop: b, borderRight: b },
    { bottom: 40, left: 40, borderBottom: b, borderLeft: b },
    { bottom: 40, right: 40, borderBottom: b, borderRight: b },
  ];
  return (
    <>
      {pos.map((p, i) => (
        <div key={i} style={{ position: "absolute", width: s, height: s, ...p }} />
      ))}
    </>
  );
};

export const P: React.FC<{ children: React.ReactNode; dark?: boolean; size?: number; style?: React.CSSProperties }> = ({ children, dark, size = 36, style }) => (
  <div style={{ fontSize: size, lineHeight: 1.45, color: dark ? C.grisClaro : C.grisTexto, ...style }}>{children}</div>
);

import React from "react";
import { AbsoluteFill, Series, useVideoConfig } from "remotion";
import { C } from "./theme";
import { Cierre, Mapa, Portada, Puente } from "./escenas/Apertura";
import { FUCliente, FUFinancia, FUGanancia, FUPiloto, FUPorQue, FUProblema, FURegla, FUSolucion, FUTamano } from "./escenas/FactorUno";
import { LUCosteo, LUCustodio, LUEscala, LUPrototipo, LUProblema, LUQuienPaga, LUSolucion, LUTamano, Pendiente } from "./escenas/Lumbre";

// Escenas en orden con su duración en segundos. Total: 420 s (7 minutos).
export const ESCENAS: [string, React.FC, number][] = [
  ["01 Portada", Portada, 14],
  ["02 Mapa", Mapa, 16],
  ["03 FU problema", FUProblema, 22],
  ["04 FU regla", FURegla, 20],
  ["05 FU tamaño", FUTamano, 18],
  ["06 FU por qué", FUPorQue, 20],
  ["07 FU solución", FUSolucion, 22],
  ["08 FU cliente", FUCliente, 22],
  ["09 FU financia", FUFinancia, 20],
  ["10 FU ganancia", FUGanancia, 20],
  ["11 FU piloto", FUPiloto, 16],
  ["12 Puente", Puente, 16],
  ["13 LU problema", LUProblema, 22],
  ["14 LU tamaño", LUTamano, 20],
  ["15 LU solución", LUSolucion, 22],
  ["16 LU prototipo", LUPrototipo, 22],
  ["17 LU custodio", LUCustodio, 18],
  ["18 LU costeo", LUCosteo, 22],
  ["19 LU quién paga", LUQuienPaga, 18],
  ["20 LU escala", LUEscala, 16],
  ["21 Pendiente", Pendiente, 14],
  ["22 Cierre", Cierre, 20],
];

export const TOTAL_S = ESCENAS.reduce((a, [, , s]) => a + s, 0);

export const Pitch: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro }}>
      <Series>
        {ESCENAS.map(([name, Comp, s]) => (
          <Series.Sequence key={name} name={name} durationInFrames={s * fps}>
            <Comp />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};

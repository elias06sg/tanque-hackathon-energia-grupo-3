import { loadFont } from "@remotion/fonts";
import { Easing, staticFile } from "remotion";

// Estilo gráfico Factor Uno (guía estilo-grafico-factoruno.md)
export const C = {
  lima: "#DFFF5B",
  hueso: "#FAFBF7",
  carbon: "#222222",
  negro: "#141414",
  limaSuave: "#F1FFC2",
  gris1: "#F0F1EC",
  gris2: "#E4E6DF",
  grisTexto: "#62645E",
  grisResalte: "#9D9F98",
  grisClaro: "#A9ABA4",
};

export const FONT = "Satoshi";
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const MARGIN = 96;

loadFont({ family: FONT, url: staticFile("fonts/Satoshi-Regular.woff2"), weight: "400" });
loadFont({ family: FONT, url: staticFile("fonts/Satoshi-Medium.woff2"), weight: "500" });
loadFont({ family: FONT, url: staticFile("fonts/Satoshi-Bold.woff2"), weight: "700" });

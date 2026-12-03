import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Las acciones de formulario reciben el estado previo aunque no lo usen: se nombra con _.
  { rules: { "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }] } },
  // Diseño de Laura (src/diseno): BlurText viene de React Bits y lee refs al pintar a propósito;
  // las imágenes son SVG y una foto ya optimizadas, servidas tal cual desde /public.
  {
    files: ["src/diseno/**"],
    rules: { "react-hooks/refs": "off", "react-hooks/set-state-in-effect": "off", "@next/next/no-img-element": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

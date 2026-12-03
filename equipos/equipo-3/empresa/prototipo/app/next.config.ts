import type { NextConfig } from "next";

// Sin Cache Components: casi todas las pantallas dependen de la sesión y se renderizan en cada petición.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

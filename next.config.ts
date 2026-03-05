import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Asegura que Turbopack resuelva `next` desde la raíz correcta del proyecto
    root: __dirname,
  },
};

export default nextConfig;

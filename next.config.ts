import type { NextConfig } from "next";

/**
 * Configuración para deploy en Vercel (SSR/Edge compatible).
 *
 * NOTA: La configuración previa para GitHub Pages (output: "export",
 * basePath, assetPrefix) se removió porque el chat global usa una API
 * route (`/api/chat`) con streaming · esto no funciona en sitios
 * 100% estáticos. Vercel es el target oficial del proyecto.
 */
const nextConfig: NextConfig = {
  images: { unoptimized: true },
};

export default nextConfig;

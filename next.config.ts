import type { NextConfig } from "next";

// Sitio estÃ¡tico: "npm run build" deja la web lista en /out.
const config: NextConfig = { output: "export", images: { unoptimized: true }, turbopack: { root: process.cwd() } };
export default config;

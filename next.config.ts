import type { NextConfig } from "next";

// Sitio estático en out/: Cloudflare lo sirve como archivos, sin servidor.
const config: NextConfig = { output: "export", images: { unoptimized: true }, turbopack: { root: process.cwd() } };
export default config;

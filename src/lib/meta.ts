import type { Metadata } from "next";

const imagen = { url: "/og.jpg", width: 1200, height: 630, alt: "Los frentes de cinco cabañas de Kukuyú, en San José, Entre Ríos" };

/** Título, descripción e imagen para compartir de cada página. */
export function meta(title: string, description: string, url: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, url, type: "website", locale: "es_AR", siteName: "Cabañas Kukuyú", images: [imagen] },
    twitter: { card: "summary_large_image", title, description, images: [imagen] },
  };
}

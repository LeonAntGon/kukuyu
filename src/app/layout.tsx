import type { Metadata, Viewport } from "next";
import { Asap, Sansita } from "next/font/google";
import "react-day-picker/style.css";
import "./globals.css";

const asap = Asap({ subsets: ["latin"], variable: "--f-texto", display: "swap" });
const sansita = Sansita({ subsets: ["latin"], weight: "800", variable: "--f-titulo", display: "swap" });

const title = "Cabañas Kukuyú en San José, Entre Ríos";
const description =
  "Cinco cabañas para hasta 4 personas, con pileta, parque, parrilla propia y desayuno casero incluido. Elegí tus fechas y consultá por WhatsApp.";
const imagen = { url: "/compartir.jpg", width: 1200, height: 630, alt: "Hamacas paraguayas y pileta en el parque de Cabañas Kukuyú" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description,
  robots: { index: false, follow: false }, // Sacar cuando deje de ser una muestra.
  openGraph: { title, description, type: "website", locale: "es_AR", siteName: "Cabañas Kukuyú", url: "/", images: [imagen] },
  twitter: { card: "summary_large_image", title, description, images: [imagen] },
};

export const viewport: Viewport = { themeColor: "#12333a" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${asap.variable} ${sansita.variable}`}>
      <body>{children}</body>
    </html>
  );
}

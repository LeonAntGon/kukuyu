import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Josefin_Sans } from "next/font/google";
import "react-day-picker/style.css";
import "./globals.css";

const texto = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-texto", display: "swap" });
// Geométrica y fina, de la misma familia de formas que las letras del logo.
const titulo = Josefin_Sans({ subsets: ["latin"], variable: "--f-titulo", display: "swap" });

const title = "Cabañas Kukuyú en San José, Entre Ríos";
const description =
  "Cinco cabañas para hasta 4 personas, con pileta, parque, parrilla propia y desayuno casero incluido. Elegí tus fechas y consultá por WhatsApp.";
const imagen = { url: "/compartir.jpg", width: 1080, height: 567, alt: "Pérgola de madera en el parque de Cabañas Kukuyú" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description,
  robots: { index: false, follow: false }, // Sacar cuando deje de ser una muestra.
  openGraph: { title, description, type: "website", locale: "es_AR", siteName: "Cabañas Kukuyú", url: "/", images: [imagen] },
  twitter: { card: "summary_large_image", title, description, images: [imagen] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${texto.variable} ${titulo.variable}`}>
      <body>{children}</body>
    </html>
  );
}

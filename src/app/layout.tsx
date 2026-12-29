import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Josefin_Sans } from "next/font/google";
import "react-day-picker/style.css";
import IconoWhatsApp from "@/components/IconoWhatsApp";
import Menu from "@/components/Menu";
import { ENLACES, INSTAGRAM } from "@/data/sitio";
import { meta } from "@/lib/meta";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import "./globals.css";

const texto = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-texto", display: "swap" });
// Geométrica y fina, de la misma familia de formas que las letras del logo.
const titulo = Josefin_Sans({ subsets: ["latin"], variable: "--f-titulo", display: "swap" });

export const metadata: Metadata = {
  // WhatsApp necesita la dirección completa y pública de la foto: con localhost no la muestra.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kukuyu.leotuc.workers.dev"),
  ...meta(
    "Cabañas Kukuyú en San José, Entre Ríos",
    "Cinco cabañas para hasta 4 personas, con pileta, parque, parrilla propia y desayuno casero incluido. Elegí tus noches y consultá por WhatsApp.",
    "/",
  ),
  robots: { index: false, follow: false }, // Sacar cuando deje de ser una muestra.
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const externo = { target: "_blank", rel: "noopener noreferrer" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${texto.variable} ${titulo.variable}`}>
      <body>
        <a className="saltar" href="#contenido">Ir al contenido</a>

        <header className="cabecera">
          <a className="marca" href="/" translate="no" aria-label="Kukuyú, inicio">Kukuyú</a>
          <nav aria-label="Secciones">
            <ul className="enlaces">
              {ENLACES.map(([href, texto]) => <li key={href}><a href={href}>{texto}</a></li>)}
              <li><a href={enlaceWhatsApp()} {...externo}>WhatsApp</a></li>
            </ul>
            <Menu />
          </nav>
        </header>

        {children}

        <footer>
          <div className="ancho pie">
            <div>
              <p className="marca" translate="no">Kukuyú</p>
              <p>Complejo de cabañas en San José, Entre Ríos</p>
            </div>
            <ul>
              <li><a href={enlaceWhatsApp()} {...externo}>WhatsApp +54 9 11 6996-3026</a></li>
              <li><a href={INSTAGRAM} {...externo}>Instagram</a></li>
            </ul>
            <p className="muestra">Página de muestra. Las reservas se confirman por WhatsApp.</p>
          </div>
        </footer>

        <aside aria-label="Contacto rápido">
          <a className="barra-wa" href={enlaceWhatsApp()} {...externo}><IconoWhatsApp />Escribinos por WhatsApp</a>
        </aside>
      </body>
    </html>
  );
}

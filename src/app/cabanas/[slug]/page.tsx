import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cabanas from "@/components/Cabanas";
import Consulta from "@/components/Consulta";
import Galeria from "@/components/Galeria";
import { CABANAS, EQUIPAMIENTO } from "@/data/cabanas";
import { meta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CABANAS.map(({ slug }) => ({ slug }));

const buscar = async (params: Props["params"]) => {
  const { slug } = await params;
  return CABANAS.find((c) => c.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await buscar(params);
  return meta(
    `${c.nombre} | Cabañas Kukuyú`,
    `${c.nombre} de Kukuyú, en San José, Entre Ríos: hasta 4 personas, con parrilla propia y desayuno casero incluido. Elegí tus noches y consultá.`,
    `/cabanas/${c.slug}`,
  );
}

export default async function PaginaCabana({ params }: Props) {
  const c = await buscar(params);
  return (
    <main id="contenido" tabIndex={-1}>
      <div className="ancho ficha">
        <nav aria-label="Estás en" className="miga">
          <a href="/">Inicio</a> / <a href="/#cabanas">Cabañas</a> / <span aria-current="page">{c.nombre}</span>
        </nav>
        <div className="ficha-titulo">
          <div>
            <h1>{c.nombre}</h1>
            <p>Un dormitorio, estar con cocina y baño, para hasta cuatro personas. Con parrilla propia y el desayuno casero incluido.</p>
          </div>
          <a className="boton" href="#fechas">Ver fechas</a>
        </div>
        <Galeria fotos={c.fotos} titulo={`Fotos de la ${c.nombre}`} prioridad />
        {c.fotosDeReferencia && <p className="referencia">Fotos de referencia: pueden mostrar otra de las cabañas del complejo.</p>}
      </div>

      <section className="seccion" aria-labelledby="equipamiento">
        <div className="ancho preguntas">
          <h2 id="equipamiento">Qué tiene</h2>
          <dl className="equipamiento">
            {EQUIPAMIENTO.map(([ambiente, detalle]) => (
              <div key={ambiente}><dt>{ambiente}</dt><dd>{detalle}</dd></div>
            ))}
            <div><dt>Incluido</dt><dd>Desayuno casero, picada de bienvenida y wifi Starlink. Las mascotas son bienvenidas.</dd></div>
          </dl>
        </div>
      </section>

      <section id="fechas" className="seccion noche-fondo">
        <div className="ancho">
          <div className="intro">
            <h2>Elegí tus noches</h2>
            <p>Contanos cuándo y cuántos vienen, y te respondemos por la {c.nombre}.</p>
          </div>
          <Consulta cabana={c.slug} />
        </div>
      </section>

      <section className="seccion">
        <div className="ancho">
          <h2>Las otras cabañas</h2>
          <Cabanas menos={c.slug} />
        </div>
      </section>
    </main>
  );
}

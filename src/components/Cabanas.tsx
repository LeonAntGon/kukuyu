import { CABANAS } from "@/data/cabanas";
import { MAX_POR_CABANA } from "@/data/sitio";
import Foto from "./Foto";

/** Los frentes de las cabañas, cada uno con el enlace a su página. */
export default function Cabanas({ menos }: { menos?: string }) {
  return (
    <>
    <ul className="frentes">
      {CABANAS.filter((c) => c.slug !== menos).map((c) => (
        <li key={c.slug}>
          <a href={`/cabanas/${c.slug}`}>
            <span className="frente" style={{ "--encuadre": c.encuadre } as React.CSSProperties}>
              <Foto nombre={c.fotos[0][0]} alt="" sizes="(min-width: 760px) 440px, 100vw" />
            </span>
            <strong>{c.nombre}</strong>
            <span>Hasta {MAX_POR_CABANA} personas</span>
          </a>
        </li>
      ))}
    </ul>
    {CABANAS.some((c) => c.fotosDeReferencia) && <p className="referencia">Fotos de referencia: todavía no corresponden a cada cabaña.</p>}
    </>
  );
}

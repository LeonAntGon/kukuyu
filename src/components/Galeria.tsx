"use client";
import { useRef, useState } from "react";
import { GALERIA } from "@/data/sitio";
import Foto, { fuentes } from "./Foto";

export default function Galeria() {
  const dialogo = useRef<HTMLDialogElement>(null);
  const inicioX = useRef<number | null>(null);
  const [actual, setActual] = useState<number | null>(null);
  const mover = (paso: number) =>
    setActual((i) => (i === null ? i : (i + paso + GALERIA.length) % GALERIA.length));

  const abrir = (i: number) => {
    setActual(i);
    dialogo.current?.showModal();
  };
  const foto = actual === null ? null : GALERIA[actual];

  return (
    <>
      <ul className="mosaico">
        {GALERIA.map(([nombre, alt], i) => (
          <li key={nombre}>
            <button type="button" onClick={() => abrir(i)} aria-haspopup="dialog">
              <Foto nombre={nombre} alt={alt} sizes="(min-width: 1240px) 580px, (min-width: 700px) 50vw, 100vw" />
              <span className="oculto">. Ampliar foto</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogo}
        className="visor"
        aria-label="Fotos de Cabañas Kukuyú"
        onClose={() => setActual(null)}
        onClick={(e) => e.target === e.currentTarget && dialogo.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") mover(1);
          if (e.key === "ArrowLeft") mover(-1);
        }}
      >
        {foto && actual !== null && (
          <div className="visor-interior">
            <figure
              onTouchStart={(e) => {
                inicioX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
              }}
              onTouchEnd={(e) => {
                if (inicioX.current === null) return;
                const d = e.changedTouches[0].clientX - inicioX.current;
                inicioX.current = null;
                if (Math.abs(d) > 48) mover(d < 0 ? 1 : -1);
              }}
            >
              <img key={foto[0]} sizes="100vw" {...fuentes(foto[0])} alt={foto[1]} />
              <figcaption aria-live="polite">
                {foto[1]} <span>({actual + 1} de {GALERIA.length})</span>
              </figcaption>
            </figure>
            <div className="visor-botones">
              <button type="button" onClick={() => mover(-1)}>Anterior</button>
              <button type="button" onClick={() => mover(1)}>Siguiente</button>
              <button type="button" onClick={() => dialogo.current?.close()}>Cerrar</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

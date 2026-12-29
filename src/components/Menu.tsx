"use client";
import { useRef } from "react";
import { ENLACES } from "@/data/sitio";

export default function Menu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const cerrar = () => ref.current?.removeAttribute("open");
  return (
    <details
      className="menu"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !ref.current?.open) return;
        cerrar();
        ref.current.querySelector("summary")?.focus();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) cerrar();
      }}
    >
      <summary>Menú</summary>
      <ul>
        {ENLACES.map(([href, texto]) => (
          <li key={href}><a href={href} onClick={cerrar}>{texto}</a></li>
        ))}
      </ul>
    </details>
  );
}

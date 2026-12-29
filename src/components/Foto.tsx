import datos from "@/data/fotos.json";

export type NombreFoto = keyof typeof datos;

export function fuentes(nombre: NombreFoto) {
  const { w, h, anchos } = datos[nombre];
  const url = (n: number) => `/fotos/${nombre}-${n}.webp`;
  return {
    src: url(anchos.find((a) => a >= 720) ?? w),
    srcSet: anchos.map((a) => `${url(a)} ${a}w`).join(", "),
    width: w,
    height: h,
  };
}

type Props = { nombre: NombreFoto; alt: string; sizes: string; className?: string; prioridad?: boolean };

export default function Foto({ nombre, alt, sizes, className, prioridad }: Props) {
  return (
    // sizes va antes que srcSet y src para que el navegador no baje el tamaño equivocado.
    <img
      sizes={sizes}
      {...fuentes(nombre)}
      alt={alt}
      className={className}
      loading={prioridad ? "eager" : "lazy"}
      fetchPriority={prioridad ? "high" : undefined}
      decoding={prioridad ? "sync" : "async"}
    />
  );
}

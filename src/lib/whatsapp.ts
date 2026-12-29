import { WHATSAPP } from "@/data/sitio";
import { contarNoches, type ReservaPayload } from "@/lib/zentt";

const largo = new Intl.DateTimeFormat("es-AR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;
const fecha = (iso: string) => new Date(`${iso}T12:00:00`);

export function mensajeConsulta(r: ReservaPayload, cabanas: number): string {
  const noches = contarNoches(fecha(r.check_in), fecha(r.check_out));
  const personas = plural(r.adultos, "adulto", "adultos") + (r.ninos ? ` y ${plural(r.ninos, "niño", "niños")}` : "");
  return [
    `Hola, soy ${r.nombre_turista}. Quiero consultar por ${cabanas === 1 ? "una cabaña" : `${cabanas} cabañas`} en Kukuyú.`,
    "",
    `Llegada: ${largo.format(fecha(r.check_in))}`,
    `Salida: ${largo.format(fecha(r.check_out))}`,
    `Estadía: ${plural(noches, "noche", "noches")}`,
    `Personas: ${personas}`,
    ...(r.mascotas ? [`Mascotas: ${r.mascotas_detalle || "sí"}`] : []),
    ...(r.notas ? [`Notas: ${r.notas}`] : []),
    "",
    "¿Hay lugar en esas fechas? ¿Cuál es la tarifa?",
  ].join("\n");
}

export const enlaceWhatsApp = (texto = "Hola, quiero hacer una consulta sobre Cabañas Kukuyú.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

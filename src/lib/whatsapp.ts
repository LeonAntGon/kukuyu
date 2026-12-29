import { WHATSAPP } from "@/data/sitio";
import { contarNoches, desdeISO } from "./fechas";
import type { ReservaPayload } from "./zentt";

/** Mismos códigos que el formulario de La Norita. */
export const MOTIVOS = [
  ["vacaciones", "Vacaciones"],
  ["trabajo", "Trabajo"],
  ["escapada", "Escapada romántica"],
  ["familia", "Familia"],
  ["otro", "Otro"],
] as const;

const largo = new Intl.DateTimeFormat("es-AR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export function mensajeConsulta(r: ReservaPayload, cabana: string): string {
  const [entrada, salida] = [desdeISO(r.check_in), desdeISO(r.check_out)];
  const motivo = MOTIVOS.find(([codigo]) => codigo === r.motivo_viaje)?.[1];
  return [
    `Hola, soy ${r.nombre_turista}. Quiero consultar por la ${cabana} de Kukuyú.`,
    "",
    `Llegada: ${largo.format(entrada)}`,
    `Salida: ${largo.format(salida)}`,
    `Estadía: ${plural(contarNoches(entrada, salida), "noche", "noches")}`,
    `Personas: ${plural(r.adultos, "adulto", "adultos")}${r.ninos ? ` y ${plural(r.ninos, "niño", "niños")}` : ""}`,
    ...(r.mascotas ? [`Mascotas: ${r.mascotas_detalle || "sí"}`] : []),
    ...(motivo ? [`Motivo del viaje: ${motivo}`] : []),
    ...(r.notas ? [`Notas: ${r.notas}`] : []),
    `WhatsApp: ${r.telefono_turista}`,
    `Email: ${r.email_turista}`,
    "",
    "¿Hay lugar en esas fechas? ¿Cuál es la tarifa?",
  ].join("\n");
}

export const enlaceWhatsApp = (texto = "Hola, quiero hacer una consulta sobre Cabañas Kukuyú.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

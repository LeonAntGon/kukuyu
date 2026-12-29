import { desdeISO, fechaISO, sumarDias } from "./fechas";

// API pública de Zentt, con el mismo contrato que usa Cabañas La Norita.
// Se activa sola al definir NEXT_PUBLIC_ZENTT_PUBLIC_SLUG (ver README). Sin eso, la web consulta por WhatsApp.
const API = (process.env.NEXT_PUBLIC_ZENTT_API_URL || "https://zentt-backend.onrender.com/api").replace(/\/+$/, "");
const NEGOCIO = process.env.NEXT_PUBLIC_ZENTT_PUBLIC_SLUG || "";
export const ZENTT_ACTIVO = NEGOCIO !== "";

export type ReservaPayload = {
  nombre_turista: string;
  email_turista: string;
  telefono_turista: string;
  adultos: number;
  ninos: number;
  mascotas: boolean;
  mascotas_detalle: string;
  motivo_viaje: string;
  notas: string;
  /** Primera noche (yyyy-MM-dd). */
  check_in: string;
  /** Día de salida (yyyy-MM-dd): la mañana siguiente a la última noche. */
  check_out: string;
};

export class ZenttError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "ZenttError";
  }
}

const ruta = (cabana: string) => `${API}/public/${encodeURIComponent(NEGOCIO)}/cabana/${encodeURIComponent(cabana)}`;

/** Noches ocupadas: de check_in hasta la anterior a check_out. */
export async function getNochesOcupadas(cabana: string, signal?: AbortSignal): Promise<Set<string>> {
  const r = await fetch(`${ruta(cabana)}/fechas_ocupadas/`, { signal, headers: { Accept: "application/json" } });
  if (!r.ok) throw new ZenttError("No pudimos cargar la disponibilidad.", r.status);
  const noches = new Set<string>();
  for (const o of (await r.json()) as { check_in: string; check_out: string }[]) {
    for (let d = desdeISO(o.check_in); fechaISO(d) < o.check_out; d = sumarDias(d, 1)) noches.add(fechaISO(d));
  }
  return noches;
}

/** Crea la solicitud. Responde 409 si las fechas ya no están libres. */
export async function createReserva(cabana: string, datos: ReservaPayload): Promise<void> {
  const r = await fetch(`${ruta(cabana)}/reservas/`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  if (r.ok) return;
  const cuerpo = (await r.json().catch(() => null)) as Record<string, unknown> | null;
  const textos = Object.values(cuerpo ?? {}).flat().filter((v): v is string => typeof v === "string");
  throw new ZenttError(textos[0] ?? "No pudimos enviar la solicitud.", r.status);
}

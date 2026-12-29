// Contrato con la API pública de Zentt: los mismos campos que usa Cabañas La Norita.
// Hoy la web solo usa los tipos y armarReserva(). Las llamadas quedan listas para
// cuando existan las cabañas en el panel (pasos en el README).

export type FormConsulta = {
  nombre_turista: string;
  adultos: number;
  ninos: number;
  mascotas: boolean;
  mascotas_detalle: string;
  notas: string;
};

export type ReservaPayload = FormConsulta & {
  email_turista: string;
  telefono_turista: string;
  motivo_viaje: string;
  check_in: string; // yyyy-MM-dd
  check_out: string; // yyyy-MM-dd, día de salida (no se duerme)
};

export type FechaOcupada = { check_in: string; check_out: string; fuente?: string };

export function fechaISO(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function contarNoches(desde: Date, hasta: Date): number {
  const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((utc(hasta) - utc(desde)) / 86_400_000);
}

export function armarReserva(
  form: FormConsulta,
  llegada: Date,
  salida: Date,
  contacto = { email_turista: "", telefono_turista: "" },
): ReservaPayload {
  return {
    ...form,
    ...contacto,
    nombre_turista: form.nombre_turista.trim(),
    mascotas_detalle: form.mascotas ? form.mascotas_detalle.trim() : "",
    notas: form.notas.trim(),
    motivo_viaje: "",
    check_in: fechaISO(llegada),
    check_out: fechaISO(salida),
  };
}

function ruta(cabana: string): string {
  const api = process.env.NEXT_PUBLIC_ZENTT_API_URL?.replace(/\/+$/, "");
  const slug = process.env.NEXT_PUBLIC_ZENTT_PUBLIC_SLUG;
  if (!api || !slug) throw new Error("Falta configurar Zentt.");
  return `${api}/public/${encodeURIComponent(slug)}/cabana/${encodeURIComponent(cabana)}`;
}

async function pedir<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, init);
  if (!r.ok) throw new Error(`Zentt respondió ${r.status}`);
  return r.json() as Promise<T>;
}

export const getFechasOcupadas = (cabana: string) =>
  pedir<FechaOcupada[]>(`${ruta(cabana)}/fechas_ocupadas/`);

export const createReserva = (cabana: string, datos: ReservaPayload) =>
  pedir<{ id: number; estado: string }>(`${ruta(cabana)}/reservas/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });

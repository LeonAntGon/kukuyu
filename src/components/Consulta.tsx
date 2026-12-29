"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { DayPicker } from "react-day-picker";
import { es } from "react-day-picker/locale";
import { CABANAS } from "@/data/cabanas";
import { MAX_POR_CABANA } from "@/data/sitio";
import { contarNoches, fechaISO, sumarDias } from "@/lib/fechas";
import { enlaceWhatsApp, mensajeConsulta, MOTIVOS, plural } from "@/lib/whatsapp";
import { createReserva, getNochesOcupadas, ZENTT_ACTIVO, ZenttError, type ReservaPayload } from "@/lib/zentt";
import IconoWhatsApp from "./IconoWhatsApp";

// La lista de países y banderas pesa: se descarga aparte.
const CampoTelefono = dynamic(() => import("./CampoTelefono"), { ssr: false, loading: () => <div className="hueco" /> });

type Form = Omit<ReservaPayload, "check_in" | "check_out">;
type Campo = "fechas" | "nombre" | "telefono" | "email";

const INICIAL: Form = {
  nombre_turista: "", email_turista: "", telefono_turista: "", adultos: 2, ninos: 0,
  mascotas: false, mascotas_detalle: "", motivo_viaje: "", notas: "",
};
const corta = new Intl.DateTimeFormat("es-AR", { weekday: "short", day: "numeric", month: "short" });
const dia = (d: Date) => corta.format(d).replace(",", "");

type ContadorProps = { nombre: string; ayuda: string; valor: number; min: number; max: number; onChange: (n: number) => void };

function Contador({ nombre, ayuda, valor, min, max, onChange }: ContadorProps) {
  // aria-disabled en vez de disabled: al llegar al tope no se pierde el foco del teclado.
  const boton = (paso: number, verbo: string, signo: string) => {
    const tope = paso < 0 ? valor <= min : valor >= max;
    return (
      <button type="button" aria-label={`${verbo} ${nombre.toLowerCase()}`} aria-disabled={tope}
        onClick={() => !tope && onChange(valor + paso)}>{signo}</button>
    );
  };
  return (
    <div className="contador" role="group" aria-label={nombre}>
      <div><strong>{nombre}</strong><small>{ayuda}</small></div>
      {boton(-1, "Restar", "−")}
      <output aria-live="polite">{valor}</output>
      {boton(1, "Sumar", "+")}
    </div>
  );
}

/** Mismos campos que La Norita. Con `cabana` queda fija; sin ella, se elige en el formulario. */
export default function Consulta({ cabana: fija }: { cabana?: string }) {
  const [slug, setSlug] = useState(fija ?? CABANAS[0].slug);
  const cabana = CABANAS.find((c) => c.slug === slug) ?? CABANAS[0];

  const [hoy, setHoy] = useState<Date>();
  // Igual que La Norita, se eligen noches: la salida es la mañana siguiente a la última.
  const [primera, setPrimera] = useState<Date>();
  const [ultima, setUltima] = useState<Date>();
  const [form, setForm] = useState(INICIAL);
  const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({});
  const [ocupadas, setOcupadas] = useState<Set<string>>();
  const [fallo, setFallo] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState<{ tipo: "bien" | "mal"; texto: string; enlace: string }>();
  const formulario = useRef<HTMLFormElement>(null);

  // La página es estática: "hoy" se calcula en el navegador, no al compilar.
  useEffect(() => {
    const d = new Date();
    setHoy(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
  }, []);

  // Si Zentt no responde, el formulario sigue andando por WhatsApp.
  const conectado = ZENTT_ACTIVO && !fallo;
  useEffect(() => {
    if (!ZENTT_ACTIVO) return;
    const corte = new AbortController();
    setOcupadas(undefined);
    setFallo(false);
    getNochesOcupadas(slug, corte.signal).then(setOcupadas, () => !corte.signal.aborted && setFallo(true));
    return () => corte.abort();
  }, [slug]);

  const cambiar = (parche: Partial<Form>, campo?: Campo) => {
    setForm((f) => ({ ...f, ...parche }));
    if (campo) setErrores((e) => ({ ...e, [campo]: undefined }));
  };
  const ocupada = (d: Date) => !!ocupadas?.has(fechaISO(d));
  const cruzaOcupada = (desde: Date, hasta: Date) => {
    for (let d = desde; d <= hasta; d = sumarDias(d, 1)) if (ocupada(d)) return true;
    return false;
  };
  const limpiarFechas = () => {
    setPrimera(undefined);
    setUltima(undefined);
  };

  const elegir = (d: Date) => {
    setErrores((e) => ({ ...e, fechas: undefined }));
    if (primera && !ultima && d > primera && !cruzaOcupada(primera, d)) return setUltima(d);
    setPrimera(d);
    setUltima(undefined);
  };

  const fin = ultima ?? primera;
  const salida = fin && sumarDias(fin, 1);
  const noches = primera && salida ? contarNoches(primera, salida) : 0;
  const personas = form.adultos + form.ninos;

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    setAviso(undefined);
    const nuevos: typeof errores = {
      fechas: primera ? undefined : "Elegí las noches de tu estadía.",
      nombre: form.nombre_turista.trim() ? undefined : "Ingresá tu nombre y apellido.",
      telefono: /^\+[1-9]\d{7,14}$/.test(form.telefono_turista) ? undefined : "Ingresá un WhatsApp válido, con código de área.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email_turista.trim()) ? undefined : "Ingresá un email válido, como nombre@correo.com.",
    };
    setErrores(nuevos);
    const falta = (["fechas", "nombre", "telefono", "email"] as const).find((c) => nuevos[c]);
    if (falta || !primera || !salida) {
      formulario.current?.querySelector<HTMLElement>(falta === "fechas" ? 'td button[tabindex="0"]' : `#${falta}`)?.focus();
      return;
    }
    const datos: ReservaPayload = {
      ...form,
      nombre_turista: form.nombre_turista.trim(),
      email_turista: form.email_turista.trim(),
      mascotas_detalle: form.mascotas ? form.mascotas_detalle.trim() : "",
      notas: form.notas.trim(),
      check_in: fechaISO(primera),
      check_out: fechaISO(salida),
    };
    const enlace = enlaceWhatsApp(mensajeConsulta(datos, cabana.nombre));

    if (!conectado) {
      const ventana = window.open(enlace, "_blank");
      if (ventana) ventana.opener = null;
      else window.location.href = enlace;
      setAviso({ tipo: "bien", texto: "Abrimos WhatsApp con tu consulta: falta que toques enviar.", enlace });
      return;
    }

    setEnviando(true);
    const refrescar = () => getNochesOcupadas(slug).then(setOcupadas, () => {});
    try {
      await createReserva(slug, datos);
      setAviso({ tipo: "bien", texto: "Solicitud enviada. Queda pendiente hasta que te confirmemos la disponibilidad.", enlace });
      limpiarFechas();
      void refrescar();
    } catch (error) {
      const estado = error instanceof ZenttError ? error.status : 0;
      if (estado === 409) {
        limpiarFechas();
        void refrescar();
      }
      setAviso({
        tipo: "mal",
        texto: estado === 409 ? "Esas fechas ya no están disponibles. Elegí otras noches."
          : estado === 400 ? (error as Error).message
          : "No pudimos enviar la solicitud. Probá de nuevo o escribinos.",
        enlace,
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="consulta" onSubmit={enviar} noValidate ref={formulario}>
      <div className="calendario">
        {!fija && (
          <fieldset className="elegir">
            <legend>Cabaña</legend>
            {CABANAS.map((c) => (
              <label key={c.slug}>
                <input type="radio" name="cabana" value={c.slug} checked={slug === c.slug}
                  onChange={() => { setSlug(c.slug); limpiarFechas(); setAviso(undefined); }} />
                <span>{c.nombre}</span>
              </label>
            ))}
          </fieldset>
        )}
        <div className="calendario-caja" role="group" aria-label={`Noches en la ${cabana.nombre}`} aria-describedby="error-fechas">
          {hoy && (!conectado || ocupadas) ? (
            <DayPicker
              mode="range"
              locale={es}
              selected={primera && { from: primera, to: fin }}
              onSelect={(_, tocado) => elegir(tocado)}
              startMonth={hoy}
              disabled={[{ before: hoy }, ocupada]}
              modifiers={{ noche: (d) => !!primera && !!fin && d >= primera && d <= fin, ocupada }}
              modifiersClassNames={{ noche: "noche", ocupada: "ocupada" }}
            />
          ) : (
            <p className="ayuda" role="status">Cargando el calendario…</p>
          )}
        </div>
        <p className="leyenda">
          <span className="punto elegida">Tu selección</span>
          {conectado && <span className="punto tomada">No disponible</span>}
        </p>
        <p className="resumen" aria-live="polite">
          {primera && salida
            ? `${plural(noches, "noche", "noches")}: llegás el ${dia(primera)} y te vas el ${dia(salida)}.`
            : "Tocá la primera y la última noche."}
        </p>
        <p className="error" id="error-fechas" role="alert">{errores.fechas}</p>
        {!conectado && (
          <p className="aviso">
            {fallo
              ? "No pudimos cargar la disponibilidad. Elegí tus noches igual y la confirmamos por WhatsApp."
              : "Este calendario es una demostración: no muestra qué fechas están ocupadas. La disponibilidad se confirma por WhatsApp."}
          </p>
        )}
      </div>

      <div className="datos">
        <Contador nombre="Adultos" ayuda="Mayores" valor={form.adultos} min={1} max={MAX_POR_CABANA - form.ninos} onChange={(adultos) => cambiar({ adultos })} />
        <Contador nombre="Niños" ayuda="Menores" valor={form.ninos} min={0} max={MAX_POR_CABANA - form.adultos} onChange={(ninos) => cambiar({ ninos })} />
        <p className="ayuda" aria-live="polite">
          Máximo {MAX_POR_CABANA} personas en total para la {cabana.nombre}.
          {personas === MAX_POR_CABANA && " Si son más, contanos en las notas y vemos de sumar otra."}
        </p>

        <label htmlFor="nombre">Nombre y apellido</label>
        <input id="nombre" name="name" autoComplete="name" required maxLength={100} value={form.nombre_turista}
          aria-invalid={!!errores.nombre} aria-describedby="error-nombre"
          onChange={(e) => cambiar({ nombre_turista: e.target.value }, "nombre")} />
        <p className="error" id="error-nombre" role="alert">{errores.nombre}</p>

        <label htmlFor="telefono">WhatsApp</label>
        <CampoTelefono value={form.telefono_turista} invalido={!!errores.telefono} onChange={(v) => cambiar({ telefono_turista: v }, "telefono")} />
        <p className="ayuda" id="ayuda-telefono">Elegí el país y escribí el número. El código se agrega solo.</p>
        <p className="error" id="error-telefono" role="alert">{errores.telefono}</p>

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" spellCheck={false} required value={form.email_turista}
          aria-invalid={!!errores.email} aria-describedby="error-email"
          onChange={(e) => cambiar({ email_turista: e.target.value }, "email")} />
        <p className="error" id="error-email" role="alert">{errores.email}</p>

        <label className="casilla">
          <input type="checkbox" name="mascotas" checked={form.mascotas} onChange={(e) => cambiar({ mascotas: e.target.checked })} />
          Viajamos con mascotas
        </label>
        {form.mascotas && (
          <>
            <label htmlFor="mascota">Qué mascota llevás</label>
            <input id="mascota" name="mascota" autoComplete="off" maxLength={150} value={form.mascotas_detalle} onChange={(e) => cambiar({ mascotas_detalle: e.target.value })} />
          </>
        )}

        <label htmlFor="motivo">Motivo del viaje (opcional)</label>
        <select id="motivo" name="motivo" value={form.motivo_viaje} onChange={(e) => cambiar({ motivo_viaje: e.target.value })}>
          <option value="">Elegí una opción</option>
          {MOTIVOS.map(([codigo, texto]) => <option key={codigo} value={codigo}>{texto}</option>)}
        </select>

        <label htmlFor="notas">Notas (opcional)</label>
        <textarea id="notas" name="notas" autoComplete="off" rows={3} maxLength={500} aria-describedby="ayuda-notas" value={form.notas} onChange={(e) => cambiar({ notas: e.target.value })} />
        <p className="ayuda" id="ayuda-notas">Por ejemplo, si en el estar preferís futón o dos camas, o si necesitás desayuno para celíacos.</p>

        <button type="submit" className="boton" disabled={enviando}>
          {conectado ? (enviando ? "Enviando…" : "Enviar solicitud de reserva") : <><IconoWhatsApp />Consultar por WhatsApp</>}
        </button>
        <p className="ayuda">
          {conectado ? "No se cobra nada ahora. Te confirmamos la disponibilidad y la tarifa." : "Se abre WhatsApp con el mensaje escrito y lo enviás vos. Consultá la tarifa para tus fechas."}
        </p>
        <div role="status">
          {aviso && (
            <p className={aviso.tipo === "mal" ? "error" : "resumen"}>
              {aviso.texto} <a href={aviso.enlace} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { DayPicker } from "react-day-picker";
import { es } from "react-day-picker/locale";
import { CANTIDAD_CABANAS, MAX_POR_CABANA } from "@/data/sitio";
import { armarReserva, contarNoches, fechaISO, type FormConsulta } from "@/lib/zentt";
import { enlaceWhatsApp, mensajeConsulta, plural } from "@/lib/whatsapp";
import IconoWhatsApp from "./IconoWhatsApp";

const INICIAL: FormConsulta = {
  nombre_turista: "", adultos: 2, ninos: 0, mascotas: false, mascotas_detalle: "", notas: "",
};
const corta = new Intl.DateTimeFormat("es-AR", { weekday: "short", day: "numeric", month: "short" });
const dia = (d: Date) => corta.format(d).replace(",", "");

type ContadorProps = { nombre: string; ayuda?: string; valor: number; min: number; max: number; onChange: (n: number) => void };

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
      <div><strong>{nombre}</strong>{ayuda && <small>{ayuda}</small>}</div>
      {boton(-1, "Restar", "−")}
      <output aria-live="polite">{valor}</output>
      {boton(1, "Sumar", "+")}
    </div>
  );
}

export default function Consulta() {
  const [hoy, setHoy] = useState<Date>();
  const [llegada, setLlegada] = useState<Date>();
  const [salida, setSalida] = useState<Date>();
  const [cabanas, setCabanas] = useState(1);
  const [form, setForm] = useState(INICIAL);
  const [errores, setErrores] = useState<{ fechas?: string; nombre?: string }>({});
  const calendario = useRef<HTMLDivElement>(null);
  const nombre = useRef<HTMLInputElement>(null);

  // La página es estática: "hoy" se calcula en el navegador, no al compilar.
  useEffect(() => {
    const d = new Date();
    setHoy(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
  }, []);

  const cambiar = (parche: Partial<FormConsulta>) => setForm((f) => ({ ...f, ...parche }));
  const personas = form.adultos + form.ninos;
  const tope = cabanas * MAX_POR_CABANA;
  const noches = llegada && salida ? contarNoches(llegada, salida) : 0;

  const elegir = (tocado: Date) => {
    setErrores((e) => ({ ...e, fechas: undefined }));
    if (!llegada || salida || tocado <= llegada) {
      setLlegada(tocado);
      setSalida(undefined);
    } else {
      setSalida(tocado);
    }
  };

  const resumen = !llegada
    ? "Tocá el día de llegada."
    : !salida
      ? `Llegada: ${dia(llegada)}. Ahora tocá el día de salida.`
      : `Del ${dia(llegada)} al ${dia(salida)}: ${plural(noches, "noche", "noches")}.`;

  const mensaje = llegada && salida && form.nombre_turista.trim()
    ? mensajeConsulta(armarReserva(form, llegada, salida), cabanas)
    : "";

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const nuevos = {
      fechas: llegada && salida ? undefined : "Elegí el día de llegada y el de salida.",
      nombre: form.nombre_turista.trim() ? undefined : "Escribí tu nombre.",
    };
    setErrores(nuevos);
    if (nuevos.fechas) {
      calendario.current?.scrollIntoView({ block: "center" });
      calendario.current?.querySelector<HTMLButtonElement>('td button[tabindex="0"]')?.focus({ preventScroll: true });
      return;
    }
    if (nuevos.nombre) return nombre.current?.focus();
    const url = enlaceWhatsApp(mensaje);
    const ventana = window.open(url, "_blank");
    if (ventana) ventana.opener = null;
    else window.location.href = url;
  };

  return (
    <form className="consulta" onSubmit={enviar} noValidate>
      <div className="calendario" ref={calendario} role="group" aria-label="Fechas de la estadía" aria-describedby="error-fechas">
        <div className="calendario-caja">
          {hoy && (
            <DayPicker
              mode="range"
              locale={es}
              selected={llegada && { from: llegada, to: salida }}
              onSelect={(_, tocado) => elegir(tocado)}
              startMonth={hoy}
              disabled={{ before: hoy }}
              modifiers={{
                noche: (d) => !!llegada && (salida ? d >= llegada && d < salida : fechaISO(d) === fechaISO(llegada)),
                salida: salida ?? [],
              }}
              modifiersClassNames={{ noche: "noche", salida: "salida" }}
            />
          )}
        </div>
        <p className="resumen" aria-live="polite">{resumen}</p>
        <p className="error" id="error-fechas" role="alert">{errores.fechas}</p>
        <p className="aviso">Este calendario es una demostración: no muestra qué fechas están ocupadas. La disponibilidad se confirma por WhatsApp.</p>
      </div>

      <div className="datos">
        <Contador nombre="Adultos" valor={form.adultos} min={1} max={tope - form.ninos} onChange={(adultos) => cambiar({ adultos })} />
        <Contador nombre="Niños" ayuda="También cuentan en el máximo" valor={form.ninos} min={0} max={tope - form.adultos} onChange={(ninos) => cambiar({ ninos })} />
        <Contador nombre="Cabañas" ayuda={`Hasta ${MAX_POR_CABANA} personas en cada una`} valor={cabanas} min={Math.ceil(personas / MAX_POR_CABANA)} max={CANTIDAD_CABANAS} onChange={setCabanas} />
        <p className="tope" aria-live="polite">
          {personas === tope && (cabanas < CANTIDAD_CABANAS
            ? `Llegaste al máximo de ${tope} personas. Si son más, sumá otra cabaña.`
            : `${tope} personas es el máximo del complejo.`)}
        </p>

        <label htmlFor="nombre">Tu nombre</label>
        <input id="nombre" name="name" ref={nombre} autoComplete="name" required value={form.nombre_turista}
          aria-invalid={!!errores.nombre} aria-describedby="error-nombre"
          onChange={(e) => { cambiar({ nombre_turista: e.target.value }); setErrores((x) => ({ ...x, nombre: undefined })); }} />
        <p className="error" id="error-nombre" role="alert">{errores.nombre}</p>

        <label className="casilla">
          <input type="checkbox" name="mascotas" checked={form.mascotas} onChange={(e) => cambiar({ mascotas: e.target.checked })} />
          Viajo con mascota
        </label>
        {form.mascotas && (
          <>
            <label htmlFor="mascota">Qué mascota llevás</label>
            <input id="mascota" name="mascota" autoComplete="off" maxLength={150} value={form.mascotas_detalle} onChange={(e) => cambiar({ mascotas_detalle: e.target.value })} />
          </>
        )}

        <label htmlFor="notas">Notas (opcional)</label>
        <textarea id="notas" name="notas" autoComplete="off" rows={3} maxLength={500} aria-describedby="ayuda-notas" value={form.notas} onChange={(e) => cambiar({ notas: e.target.value })} />
        <p className="ayuda" id="ayuda-notas">Por ejemplo, si en el estar preferís futón o dos camas, o si necesitás desayuno para celíacos.</p>

        {mensaje && (
          <details className="vista">
            <summary>Ver el mensaje antes de abrir WhatsApp</summary>
            <p>{mensaje}</p>
          </details>
        )}
        <button type="submit" className="boton"><IconoWhatsApp />Consultar por WhatsApp</button>
        <p className="ayuda">Se abre WhatsApp con el mensaje escrito y lo enviás vos. Consultá la tarifa para tus fechas.</p>
      </div>
    </form>
  );
}

export function fechaISO(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** "2027-01-28" a fecha local (al mediodía, para que el cambio de hora no la corra). */
export const desdeISO = (iso: string) => new Date(`${iso}T12:00:00`);

export const sumarDias = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export function contarNoches(desde: Date, hasta: Date): number {
  const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((utc(hasta) - utc(desde)) / 86_400_000);
}

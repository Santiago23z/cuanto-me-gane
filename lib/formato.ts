/** "85.000", "$ 85 000" o "85000" → 85000. Vacío → 0. */
export function leerPesos(texto: string): number {
  const digitos = texto.replace(/\D/g, "").slice(0, 9);
  return digitos ? Number(digitos) : 0;
}

/** Horas y kilómetros aceptan coma o punto decimal: "7,5" → 7.5. Vacío o inválido → 0. */
export function leerDecimal(texto: string): number {
  const n = Number(texto.trim().replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** 85000 → "$85.000"; -1200 → "-$1.200". */
export function pesos(n: number): string {
  const abs = Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${Math.round(n) < 0 ? "-" : ""}$${abs}`;
}

/** 2.33 → "2 h 20 min"; 0.5 → "30 min"; 3 → "3 h". */
export function duracion(horas: number): string {
  const total = Math.round(horas * 60);
  const h = Math.floor(total / 60);
  const min = total % 60;
  if (h === 0) return `${min} min`;
  return min === 0 ? `${h} h` : `${h} h ${min} min`;
}

import { leerPesos, pesos } from "./formato.ts";

/** Lo que se ve en un campo de dinero: "95000" → "95.000". Vacío se queda vacío. */
export function textoPesos(texto: string): string {
  return /\d/.test(texto) ? pesos(leerPesos(texto)).slice(1) : "";
}

/** Deja solo un número con coma decimal: "7.5h" → "7,5". Máximo 3 enteros y 2 decimales. */
export function textoDecimal(texto: string): string {
  const [entero, ...resto] = texto.replace(/\./g, ",").replace(/[^\d,]/g, "").split(",");
  const corto = entero.slice(0, 3);
  return resto.length ? `${corto},${resto.join("").slice(0, 2)}` : corto;
}

/** Posición del cursor en un texto ya formateado para que queden `digitos` cifras a su izquierda. */
export function posicionCursor(texto: string, digitos: number): number {
  let i = 0;
  for (let vistos = 0; i < texto.length && vistos < digitos; i++) {
    if (/\d/.test(texto[i])) vistos++;
  }
  return i;
}

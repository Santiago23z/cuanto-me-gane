import { duracion } from "./formato.ts";

/** Une una lista en español: ["a", "b", "c"] → "a, b y c". */
export function enumerar(cosas: string[]): string {
  if (cosas.length < 2) return cosas.join("");
  return `${cosas.slice(0, -1).join(", ")} y ${cosas[cosas.length - 1]}`;
}

/** Qué parte de la jornada se fue en pagar los gastos. */
export function fraseJornada(horasParaGastos: number, neto: number): string {
  if (neto < 0) return "Trabajaste toda la jornada para pagar los gastos, y no alcanzó.";
  if (neto === 0) return "Trabajaste toda la jornada para pagar los gastos.";
  if (horasParaGastos === 0) return "No tuviste gastos: toda la jornada fue para ti.";

  const minutos = Math.round(horasParaGastos * 60);
  const fin = "trabajaste para pagar los gastos.";
  if (minutos <= 1) return `El primer minuto ${fin}`;
  if (minutos < 60) return `Los primeros ${duracion(horasParaGastos)} ${fin}`;
  if (minutos === 60) return `La primera hora ${fin}`;
  if (minutos < 120) return `La primera hora y ${minutos - 60} min ${fin}`;
  return `Las primeras ${duracion(horasParaGastos)} ${fin}`;
}

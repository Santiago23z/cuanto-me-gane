export type Dia = {
  /** Lo que pagó la app más las propinas, en pesos. */
  ingresos: number;
  /** Horas conectado, contando la espera. */
  horas: number;
  km: number;
  /** Comida, parqueadero, datos y otros gastos del día, en pesos. */
  otros: number;
};

export type Ajustes = {
  precioGalon: number;
  kmPorGalon: number;
  /** Aceite y kit de arrastre, en pesos por kilómetro. */
  desgastePorKm: number;
};

/**
 * Valores de partida, todos editables.
 * - Galón: referencia de gasolina corriente en Medellín, diciembre de 2026.
 * - Consumo: estimado para una moto de 125 cc con uso de ciudad.
 * - Desgaste: aceite cada 3.000 km y kit de arrastre cada 15.000 a 20.000 km. No incluye llantas ni arreglos.
 */
export const AJUSTES_INICIALES: Ajustes = {
  precioGalon: 16_251,
  kmPorGalon: 120,
  desgastePorKm: 40,
};

export type Resultado = {
  gasolina: number;
  desgaste: number;
  otros: number;
  gastos: number;
  neto: number;
  netoPorHora: number;
  brutoPorHora: number;
  /** Horas del día que se fueron en pagar los gastos, entre 0 y las horas trabajadas. */
  horasParaGastos: number;
};

const valido = (n: number) => Number.isFinite(n) && n >= 0;

/** Devuelve null si faltan datos o no tienen sentido. */
export function calcular(dia: Dia, ajustes: Ajustes): Resultado | null {
  const { ingresos, horas, km, otros } = dia;
  const { precioGalon, kmPorGalon, desgastePorKm } = ajustes;
  if (![ingresos, horas, km, otros, precioGalon, kmPorGalon, desgastePorKm].every(valido)) return null;
  if (ingresos === 0 || horas === 0 || horas > 24 || kmPorGalon === 0) return null;

  const gasolina = Math.round((km / kmPorGalon) * precioGalon);
  const desgaste = Math.round(km * desgastePorKm);
  const gastos = gasolina + desgaste + Math.round(otros);
  const neto = Math.round(ingresos) - gastos;
  const brutoPorHora = ingresos / horas;

  return {
    gasolina,
    desgaste,
    otros: Math.round(otros),
    gastos,
    neto,
    netoPorHora: Math.round(neto / horas),
    brutoPorHora: Math.round(brutoPorHora),
    horasParaGastos: Math.min(horas, gastos / brutoPorHora),
  };
}

/** Salario mínimo mensual por año. 2027: Decreto 1985 de 2026. */
const MINIMO_MENSUAL: Record<number, number> = { 2026: 1_750_905, 2027: 1_927_746 };
/** Jornada de 42 horas semanales: 42 / 6 × 30. */
const HORAS_MES = 210;

/** Hora ordinaria del salario mínimo, sin prestaciones ni auxilio de transporte. Null si no hay dato del año. */
export function minimoPorHora(anio: number): number | null {
  const mensual = MINIMO_MENSUAL[anio];
  return mensual ? Math.round(mensual / HORAS_MES) : null;
}

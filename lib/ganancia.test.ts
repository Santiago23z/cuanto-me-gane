import assert from "node:assert/strict";
import { test } from "node:test";
import { AJUSTES_INICIALES, calcular, minimoPorHora } from "./ganancia.ts";

const dia = { ingresos: 95_000, horas: 8, km: 90, otros: 12_000 };

test("resta gasolina, desgaste y otros gastos", () => {
  const r = calcular(dia, AJUSTES_INICIALES)!;
  assert.equal(r.gasolina, 12_188); // 90 / 120 × 16.251
  assert.equal(r.desgaste, 3_600);
  assert.equal(r.gastos, 27_788);
  assert.equal(r.neto, 67_212);
  assert.equal(r.netoPorHora, 8_402);
  assert.equal(r.brutoPorHora, 11_875);
});

test("las partes siempre suman lo que entró", () => {
  for (let km = 0; km < 300; km += 7) {
    const r = calcular({ ...dia, km }, AJUSTES_INICIALES)!;
    assert.equal(r.gasolina + r.desgaste + r.otros + r.neto, dia.ingresos);
  }
});

test("traduce los gastos a horas de trabajo", () => {
  const r = calcular(dia, AJUSTES_INICIALES)!;
  assert.ok(Math.abs(r.horasParaGastos - 2.34) < 0.01);
});

test("si los gastos superan lo ganado, el neto es negativo y las horas no pasan del día", () => {
  const r = calcular({ ...dia, ingresos: 20_000 }, AJUSTES_INICIALES)!;
  assert.ok(r.neto < 0);
  assert.equal(r.horasParaGastos, 8);
});

test("sin kilómetros ni gastos queda todo", () => {
  const r = calcular({ ingresos: 50_000, horas: 5, km: 0, otros: 0 }, AJUSTES_INICIALES)!;
  assert.equal(r.neto, 50_000);
  assert.equal(r.netoPorHora, 10_000);
  assert.equal(r.horasParaGastos, 0);
});

test("devuelve null cuando los datos no alcanzan o no tienen sentido", () => {
  assert.equal(calcular({ ...dia, ingresos: 0 }, AJUSTES_INICIALES), null);
  assert.equal(calcular({ ...dia, horas: 0 }, AJUSTES_INICIALES), null);
  assert.equal(calcular({ ...dia, horas: 25 }, AJUSTES_INICIALES), null);
  assert.equal(calcular({ ...dia, km: Number.NaN }, AJUSTES_INICIALES), null);
  assert.equal(calcular(dia, { ...AJUSTES_INICIALES, kmPorGalon: 0 }), null);
});

test("hora del salario mínimo", () => {
  assert.equal(minimoPorHora(2026), 8_338);
  assert.equal(minimoPorHora(2027), 9_180);
  assert.equal(minimoPorHora(2030), null);
});

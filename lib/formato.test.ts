import assert from "node:assert/strict";
import { test } from "node:test";
import { duracion, leerDecimal, leerPesos, pesos } from "./formato.ts";

test("lee pesos escritos de varias formas", () => {
  assert.equal(leerPesos("$ 85.000"), 85_000);
  assert.equal(leerPesos("85000"), 85_000);
  assert.equal(leerPesos(""), 0);
});

test("lee decimales con coma o punto", () => {
  assert.equal(leerDecimal("7,5"), 7.5);
  assert.equal(leerDecimal("7.5"), 7.5);
  assert.equal(leerDecimal("-3"), 0);
  assert.equal(leerDecimal("abc"), 0);
});

test("escribe pesos", () => {
  assert.equal(pesos(1_250_000), "$1.250.000");
  assert.equal(pesos(-1_200), "-$1.200");
  assert.equal(pesos(0), "$0");
});

test("escribe duraciones", () => {
  assert.equal(duracion(2.34), "2 h 20 min");
  assert.equal(duracion(0.5), "30 min");
  assert.equal(duracion(3), "3 h");
  assert.equal(duracion(1.999), "2 h");
});

import assert from "node:assert/strict";
import { test } from "node:test";
import { enumerar, fraseJornada } from "./frases.ts";

test("enumera en español", () => {
  assert.equal(enumerar(["las horas"]), "las horas");
  assert.equal(enumerar(["a", "b", "c"]), "a, b y c");
});

test("la frase de la jornada concuerda con la duración", () => {
  assert.equal(fraseJornada(2.34, 1), "Las primeras 2 h 20 min trabajaste para pagar los gastos.");
  assert.equal(fraseJornada(1, 1), "La primera hora trabajaste para pagar los gastos.");
  assert.equal(fraseJornada(1.5, 1), "La primera hora y 30 min trabajaste para pagar los gastos.");
  assert.equal(fraseJornada(0.5, 1), "Los primeros 30 min trabajaste para pagar los gastos.");
  assert.equal(fraseJornada(0, 1), "No tuviste gastos: toda la jornada fue para ti.");
  assert.match(fraseJornada(8, -1), /no alcanzó/);
});

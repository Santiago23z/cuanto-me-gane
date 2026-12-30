import assert from "node:assert/strict";
import { test } from "node:test";
import { posicionCursor, textoDecimal, textoPesos } from "./entrada.ts";

test("pone puntos de miles mientras se escribe", () => {
  assert.equal(textoPesos("95000"), "95.000");
  assert.equal(textoPesos("1.2500"), "12.500");
  assert.equal(textoPesos("0"), "0");
  assert.equal(textoPesos(""), "");
  assert.equal(textoPesos("abc"), "");
});

test("deja un decimal limpio, con coma", () => {
  assert.equal(textoDecimal("7.5"), "7,5");
  assert.equal(textoDecimal("7,"), "7,");
  assert.equal(textoDecimal("7,5,5"), "7,55");
  assert.equal(textoDecimal("90 km"), "90");
  assert.equal(textoDecimal("-8"), "8");
});

test("el cursor queda después de las mismas cifras", () => {
  assert.equal(posicionCursor("95.000", 2), 2);
  assert.equal(posicionCursor("95.000", 3), 4);
  assert.equal(posicionCursor("95.000", 0), 0);
  assert.equal(posicionCursor("95.000", 9), 6);
});

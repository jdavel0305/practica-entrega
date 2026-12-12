import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("el dataset de incidencias existe y es un arreglo no vacio", () => {
  const raw = fs.readFileSync("datos/incidencias-grande.json", "utf8");
  const data = JSON.parse(raw);
  assert.ok(Array.isArray(data) && data.length > 0);
});

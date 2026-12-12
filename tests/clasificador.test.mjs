import test from "node:test";
import assert from "node:assert/strict";
import { clasificar } from "../src/clasificador.mjs";

test("dos respuestas inválidas → revision_humana con exactamente 2 llamadas", async () => {
  let calls = 0;
  const complete = async (_prompt) => {
    calls++;
    return "esto no es json válido";
  };

  const incidencia = { id: "INC-001", descripcion: "Mi factura es incorrecta" };
  const result = await clasificar(incidencia, { complete });

  assert.equal(calls, 2);
  assert.equal(result.estado, "revision_humana");
  assert.ok(result.error !== undefined);
});

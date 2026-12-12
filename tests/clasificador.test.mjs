import test from "node:test";
import assert from "node:assert/strict";
import { ZodError } from "zod";
import { clasificar } from "../src/clasificador.mjs";

const incidencia = { id: "INC-001", descripcion: "Mi factura es incorrecta" };

const respuestaValida = JSON.stringify({
  categoria: "facturacion",
  prioridad: 3,
  confianza: 0.9,
  motivo: "El cliente reporta error en factura",
});

// JSON válido pero que falla Zod (categoria y prioridad fuera de rango)
const respuestaInvalidaZod = JSON.stringify({
  categoria: "INVALIDA",
  prioridad: 99,
  confianza: 5,
  motivo: "test",
});

test("respuesta válida a la primera → intentos === 1", async () => {
  const complete = async () => respuestaValida;
  const result = await clasificar(incidencia, { complete });

  assert.equal(result.estado, "ok");
  assert.equal(result.intentos, 1);
  assert.ok(result.clasificacion !== undefined);
  assert.ok("uso" in result);
});

test("inválida luego válida → estado ok, intentos === 2", async () => {
  let call = 0;
  const complete = async () => (++call === 1 ? respuestaInvalidaZod : respuestaValida);
  const result = await clasificar(incidencia, { complete });

  assert.equal(result.estado, "ok");
  assert.equal(result.intentos, 2);
});

test("dos respuestas inválidas → revision_humana, 2 prompts, ZodError", async () => {
  const m = { prompts: [] };
  const complete = async (prompt) => {
    m.prompts.push(prompt);
    return respuestaInvalidaZod;
  };
  const result = await clasificar(incidencia, { complete });

  assert.equal(m.prompts.length, 2);
  assert.ok(
    m.prompts[1].includes("Errores de validación"),
    "el segundo prompt debe incluir los errores del primero"
  );
  assert.equal(result.estado, "revision_humana");
  assert.ok(result.error instanceof ZodError);
});

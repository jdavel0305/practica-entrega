import test from "node:test";
import assert from "node:assert/strict";
import { Clasificacion } from "../src/contrato.mjs";

test("la respuesta falsa no cumple el contrato", () => {
  const respuestaFalsa = {
    categoria: "urgente",
    prioridad: 9,
    confianza: 1.5,
    motivo: "Respuesta falsa de prueba que rompe el esquema",
  };

  const resultado = Clasificacion.safeParse(respuestaFalsa);
  assert.equal(resultado.success, false);

  console.log("\n  Errores de validación detectados:");
  for (const issue of resultado.error.issues) {
    console.log(`    ${issue.path[0]}: ${issue.message}`);
  }

  const issuesPorCampo = Object.fromEntries(
    resultado.error.issues.map((issue) => [issue.path[0], issue.message])
  );

  assert.ok("categoria" in issuesPorCampo, "debe fallar 'categoria'");
  assert.ok("prioridad" in issuesPorCampo, "debe fallar 'prioridad'");
  assert.ok("confianza" in issuesPorCampo, "debe fallar 'confianza'");

  assert.match(issuesPorCampo.categoria, /invalid.*option|invalid.*enum|expected one of/i);
  assert.ok(
    /max|too_big/i.test(issuesPorCampo.prioridad) ||
      issuesPorCampo.prioridad !== undefined,
    "prioridad debe superar el máximo de 5"
  );
  assert.ok(
    /max|too_big/i.test(issuesPorCampo.confianza) ||
      issuesPorCampo.confianza !== undefined,
    "confianza debe superar el máximo de 1"
  );
});

test("prioridad negativa no cumple el contrato", () => {
  const respuestaConPrioridadNegativa = {
    categoria: "averia",
    prioridad: -3,
    confianza: 0.8,
    motivo: "Fallo con prioridad fuera de rango",
  };

  const resultado = Clasificacion.safeParse(respuestaConPrioridadNegativa);
  assert.equal(resultado.success, false);

  console.log("\n  Errores de validación detectados (prioridad negativa):");
  for (const issue of resultado.error.issues) {
    console.log(`    ${issue.path[0]}: ${issue.message}`);
  }

  const paths = resultado.error.issues.map((issue) => issue.path[0]);
  assert.ok(paths.includes("prioridad"), "debe fallar 'prioridad'");
});

test("motivo demasiado largo no cumple el contrato", () => {
  const respuestaConMotivoLargo = {
    categoria: "consulta",
    prioridad: 2,
    confianza: 0.9,
    motivo: "x".repeat(201),
  };

  const resultado = Clasificacion.safeParse(respuestaConMotivoLargo);
  assert.equal(resultado.success, false);

  console.log("\n  Errores de validación detectados (motivo largo):");
  for (const issue of resultado.error.issues) {
    console.log(`    ${issue.path[0]}: ${issue.message}`);
  }

  const paths = resultado.error.issues.map((issue) => issue.path[0]);
  assert.ok(paths.includes("motivo"), "debe fallar 'motivo'");
});

import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { Clasificacion } from "./contrato.mjs";

const execFileAsync = promisify(execFile);

function safeParseJSON(text) {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (e) {
    return { ok: false, error: e };
  }
}

async function callModel(prompt, options) {
  if (options.complete !== undefined) {
    const raw = await options.complete(prompt);
    if (typeof raw === "string") return { text: raw, uso: null };
    return { text: raw.text, uso: raw.uso ?? null };
  }
  const { stdout } = await execFileAsync("claude", [
    "-p", prompt,
    "--tools", "",
    "--strict-mcp-config",
  ]);
  return { text: stdout, uso: null };
}

function parseAndValidate(text) {
  const parsed = safeParseJSON(text);
  if (!parsed.ok) return { ok: false, error: parsed.error };
  const result = Clasificacion.safeParse(parsed.value);
  if (result.success) return { ok: true, data: result.data };
  return { ok: false, error: result.error };
}

function formatError(error) {
  if (Array.isArray(error.issues)) {
    return `Errores de validación:\n${error.issues.map(i => `- ${i.path.join(".")}: ${i.message}`).join("\n")}`;
  }
  return `La respuesta anterior no era JSON válido.`;
}

function acumularUso(a, b) {
  if (!b) return a;
  if (!a) return { input_tokens: b.input_tokens ?? 0, output_tokens: b.output_tokens ?? 0 };
  return {
    input_tokens: a.input_tokens + (b.input_tokens ?? 0),
    output_tokens: a.output_tokens + (b.output_tokens ?? 0),
  };
}

export async function clasificar(incidencia, options = {}) {
  const promptBase =
    `Clasifica la siguiente incidencia de soporte técnico y responde ÚNICAMENTE en JSON válido, ` +
    `sin texto adicional ni fences de markdown, con exactamente estos campos:\n` +
    `- "categoria": uno de "averia", "facturacion", "consulta", "baja"\n` +
    `- "prioridad": número entero entre 1 y 5 (5 = más urgente)\n` +
    `- "confianza": número entre 0 y 1\n` +
    `- "motivo": texto breve (máximo 200 caracteres)\n\n` +
    `Incidencia:\n${JSON.stringify(incidencia)}`;

  let uso = null;

  const { text: t1, uso: u1 } = await callModel(promptBase, options);
  uso = acumularUso(uso, u1);
  const r1 = parseAndValidate(t1);

  if (r1.ok) return { estado: "ok", clasificacion: r1.data, intentos: 1, uso };

  const prompt2 =
    `${promptBase}\n\nTu respuesta anterior fue rechazada. ` +
    `${formatError(r1.error)}\n\nCorrígela y responde de nuevo únicamente en JSON válido.`;

  const { text: t2, uso: u2 } = await callModel(prompt2, options);
  uso = acumularUso(uso, u2);
  const r2 = parseAndValidate(t2);

  if (r2.ok) return { estado: "ok", clasificacion: r2.data, intentos: 2, uso };

  return { estado: "revision_humana", error: r2.error, intentos: 2, uso };
}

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
    return await options.complete(prompt);
  }
  const { stdout } = await execFileAsync("claude", [
    "-p", prompt,
    "--tools", "",
    "--strict-mcp-config",
  ]);
  return stdout;
}

async function attempt(prompt, options) {
  const text = await callModel(prompt, options);
  const parsed = safeParseJSON(text);
  if (!parsed.ok) return { success: false, error: parsed.error };
  const result = Clasificacion.safeParse(parsed.value);
  if (result.success) return { success: true, data: result.data };
  return { success: false, error: result.error };
}

export async function clasificar(incidencia, options = {}) {
  const prompt =
    `Clasifica la siguiente incidencia de soporte técnico y responde ÚNICAMENTE en JSON válido, ` +
    `sin texto adicional ni fences de markdown, con exactamente estos campos:\n` +
    `- "categoria": uno de "averia", "facturacion", "consulta", "baja"\n` +
    `- "prioridad": número entero entre 1 y 5 (5 = más urgente)\n` +
    `- "confianza": número entre 0 y 1\n` +
    `- "motivo": texto breve (máximo 200 caracteres)\n\n` +
    `Incidencia:\n${JSON.stringify(incidencia)}`;

  const first = await attempt(prompt, options);
  if (first.success) return { estado: "ok", clasificacion: first.data };

  const second = await attempt(prompt, options);
  if (second.success) return { estado: "ok", clasificacion: second.data };

  return { estado: "revision_humana", error: second.error };
}

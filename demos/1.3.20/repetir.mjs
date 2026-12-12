import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const [, , idArg, vecesArg = "3"] = process.argv;
if (!idArg) {
  console.error("Uso: node demos/1.3.20/repetir.mjs <ID> [veces]");
  process.exit(1);
}

const veces = Number.parseInt(vecesArg, 10) || 3;
const datasetPath = path.resolve("datos/incidencias-grande.json");
const rawData = JSON.parse(fs.readFileSync(datasetPath, "utf8"));
const lista = Array.isArray(rawData) ? rawData : (rawData.incidencias ?? []);

const incidencia = lista.find(
  (item) => String(item.id ?? item.codigo ?? "") === String(idArg)
);

const textoIncidencia = incidencia
  ? JSON.stringify(incidencia, null, 2)
  : `ID de incidencia: ${idArg}`;

const prompt = `Clasifica esta incidencia de soporte. Indica la categoría (avería, facturación, consulta o baja), la prioridad y por qué:\n${textoIncidencia}`;

const outDir = path.resolve("demos/1.3.20");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `resultado-${idArg}.md`);

let md = `# Repeticiones para ${idArg} (n = ${veces})\n\n`;

for (let i = 1; i <= veces; i++) {
  const salida = execFileSync(
    "claude",
    ["-p", prompt, "--tools", "", "--strict-mcp-config"],
    { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 }
  ).trim();

  md += `## Intento ${i}\n\n${salida}\n\n---\n\n`;
  console.log(`=== Intento ${i} ===\n${salida}\n`);
}

fs.writeFileSync(outFile, md, "utf8");
console.log(`Guardado en: ${outFile}`);

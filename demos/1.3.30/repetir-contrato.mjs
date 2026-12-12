import fs from "node:fs";
import { clasificar } from "../../src/clasificador.mjs";

const idArg = process.argv[2] || "INC-0001";
const veces = Number(process.argv[3] || 10);

const raw = JSON.parse(fs.readFileSync("datos/incidencias-grande.json", "utf8"));
const lista = Array.isArray(raw) ? raw : (raw.incidencias || raw.items || []);

const normalizado = idArg.replace(/^([A-Za-z]+-)(\d+)$/, (_, pref, num) => `${pref}${num.padStart(4, "0")}`);
const incidencia = lista.find((x) => String(x.id ?? x.codigo ?? "") === idArg)
  || lista.find((x) => String(x.id ?? x.codigo ?? "") === normalizado);

if (!incidencia) {
  console.error(`No se encontró la incidencia "${idArg}" en datos/incidencias-grande.json`);
  process.exit(1);
}

const idReal = incidencia.id ?? incidencia.codigo ?? idArg;
console.log(`Clasificando ${idReal} ${veces} veces con contrato...\n`);
console.log("#\tcategoria\tprioridad\tconfianza\tvalida\tintentos");

for (let i = 1; i <= veces; i++) {
  const res = await clasificar(incidencia);
  if (res.estado === "ok") {
    const { categoria, prioridad, confianza } = res.clasificacion;
    console.log(`${i}\t${categoria}\t\t${prioridad}\t\t${confianza}\t\tsi\t${res.intentos}`);
  } else {
    console.log(`${i}\trevision_humana\t-\t\t-\t\tno\t${res.intentos}`);
  }
}

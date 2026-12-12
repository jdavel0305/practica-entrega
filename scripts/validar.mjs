import fs from "node:fs";
import { clasificar } from "../src/clasificador.mjs";

const raw = JSON.parse(fs.readFileSync("datos/incidencias-grande.json", "utf8"));
const lista = Array.isArray(raw)
  ? raw
  : (raw.incidencias || raw.items || Object.values(raw).find(Array.isArray) || []);

const muestras = lista.slice(0, 12);
let validas = 0;

for (const item of muestras) {
  const res = await clasificar(item);
  if (res.estado === "ok") {
    validas++;
    console.log(`${item.id}: ok -> ${res.clasificacion.categoria} (p=${res.clasificacion.prioridad}, conf=${res.clasificacion.confianza})`);
  } else {
    console.log(`${item.id}: ${res.estado} (intentos=${res.intentos})`);
  }
}

console.log(`\n${validas} de ${muestras.length} válidas`);

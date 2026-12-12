import { z } from "zod";

export const Clasificacion = z.object({
  categoria: z.enum(["averia", "facturacion", "consulta", "baja"]),
  prioridad: z.number().int().min(1).max(5), // 5 = la más urgente
  confianza: z.number().min(0).max(1),
  motivo: z.string().max(200),
});

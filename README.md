# Visualizador de Incidencias del Buzón de Soporte

Aplicación web sencilla que muestra y filtra incidencias del buzón de soporte de una operadora ficticia.

## Cómo abrir

Abre `incidencias.html` directamente en el navegador (doble clic o `Archivo > Abrir`). No necesita servidor.

## Estructura

| Archivo / Carpeta | Descripción |
| --- | --- |
| `incidencias.html` | Página principal — filtro por estado, contador y orden por prioridad |
| `datos/incidencias-grande.json` | Datos de origen (solo lectura) |
| `INSTRUCCIONES.md` | Enunciado de la práctica |
| `CLAUDE.md` | Reglas para el asistente de IA |
| `.gitignore` | Archivos excluidos del repositorio |

## Cómo se hizo con IA

Pedí a Claude Code crear `incidencias.html` (filtro por estado, contador, prioridad y orden `alta` → `media` → `baja`) y `CLAUDE.md` (sin tocar `datos/`); revisé cada diff y probé la página en el navegador.

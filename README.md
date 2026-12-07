# Tu primera entrega · Página de incidencias del buzón de soporte (IA práctica · Acto 0)

Una página web sencilla, `incidencias.html`, que lista las incidencias del **buzón de soporte** de
una operadora ficticia. Tiene un filtro por estado, un contador y las incidencias ordenadas por
prioridad. La construyes tú **con Claude Code** a lo largo de los vídeos **1.3.01 a 1.3.08** y la
entregas aquí, en **tu fork** de este repositorio.

> **La regla del Acto 0: una entrega no está hecha cuando git dice «hecho», sino cuando VES tus
> ficheros en la web de tu fork, en la rama `main`.**

**Este repo es el punto de llegada, no el de partida.** Solo trae el `.gitignore` y este enunciado.
Tu página la vas construyendo en tu ordenador, en la carpeta `miseia/incidencias`, y en el último
vídeo la copias al clon de tu fork, haces commit y push y la registras en el campus.

> 📦 **Qué ya viene:** `.gitignore` (no lo borres) y este `README.md` con el enunciado.
> 🛠️ **Qué construyes tú:** `incidencias.html`, `datos/`, `CLAUDE.md` y **tu propio `README.md`**,
> que sustituye a este en el paso 8.
>
> ✅ **Práctica de ensayo.** Su objetivo es que hagas tu primera entrega completa y veas cómo te
> corrige el evaluador automático antes de los proyectos grandes.

---

## Tabla de contenidos

- [🎓 Hazlo paso a paso](#-hazlo-paso-a-paso)
  - [Antes de empezar](#antes-de-empezar-prerequisitos)
  - [El método en una frase](#el-método-en-una-frase)
- [🎬 Qué se espera de ti en cada vídeo](#-qué-se-espera-de-ti-en-cada-vídeo)
- [📁 Qué tiene que haber en tu fork al entregar](#-qué-tiene-que-haber-en-tu-fork-al-entregar)
- [Tu entrega (encargo)](#tu-entrega-encargo)
- [🧯 Los tres fallos de entrega más frecuentes](#-los-tres-fallos-de-entrega-más-frecuentes)
- [Comprobación final](#comprobación-final-antes-de-pulsar-enviar)

---

## 🎓 Hazlo paso a paso

### Antes de empezar (prerequisitos)

| Necesitas | Para qué |
|---|---|
| **Una suscripción de Claude que incluya Claude Code** | trabajar con el agente sin pagar por token (1.3.01) |
| **VS Code** | ver tus ficheros y tener la terminal a mano (1.3.02) |
| **Claude Code, Git y Node.js** | el agente y las herramientas que usa (1.3.03) |
| **Tu cuenta de `gitlab.codecrypto.academy`** | hacer el fork y entregar (1.3.07); no es gitlab.com |
| **Un token de acceso de GitLab** | es tu contraseña al clonar y al hacer push por HTTPS (1.3.07) |

En Windows, todo se hace en **PowerShell** (la línea empieza por `PS`), no en CMD ni en WSL.

### El método en una frase

**Tú pides, el modelo propone, Claude Code ejecuta y tú decides.** Cada petición lleva su
«**sabré que está bien si…**», y antes de aceptar un cambio revisas el diff. Lo que quieras que
recuerde va en `CLAUDE.md`, y lo que quieras que haga bien, que te lo enseñe antes en un plan.

---

## 🎬 Qué se espera de ti en cada vídeo

Cada vídeo termina con un **reto**. Los siete primeros son comprobaciones: si ya lo tienes hecho,
pasas al siguiente. El octavo es esta entrega.

### 1.3.01 — Claude Code: qué es, qué cuenta necesitas y cuánto cuesta
Comprueba en los ajustes de tu cuenta que tu plan **incluye Claude Code** y que no has cargado
saldo en ninguna consola de API.

### 1.3.02 — VS Code y la terminal sin miedo → `miseia/incidencias`
Crea desde la terminal la carpeta `miseia/incidencias` y ábrela en VS Code.
✔ Con un terminal nuevo de VS Code, `pwd` termina en `miseia/incidencias` sin ningún `cd` previo.

### 1.3.03 — Instalación paso a paso y primer login
Instala Claude Code, Git y Node.js e inicia sesión **con tu suscripción**, no con una clave de API.
✔ En una terminal nueva responden `claude --version`, `git --version` y `node --version`, y
`claude doctor` no muestra errores.

### 1.3.04 — Tu primera sesión → `incidencias.html`
Pide a Claude Code la página con **cinco incidencias tuyas** (inventadas) y un **filtro por
estado**, y añade un contador **«Mostrando X de 5»** que cambie con el filtro.
✔ Has aceptado un aviso de permiso, has rechazado otro y has deshecho un cambio (Esc o `/rewind`).

### 1.3.05 — Contexto y gasto → `datos/incidencias-grande.json`
Coloca el fichero de 800 incidencias en `datos/`. Descárgalo del enlace del vídeo; no lo generes,
porque gasta y no enseña nada.
✔ Has apuntado tres lecturas de `/context`: al abrir, tras leer el fichero y tras `/clear`.

### 1.3.06 — CLAUDE.md, modo plan y modelo → `CLAUDE.md` y el campo prioridad
Escribe tus reglas en `CLAUDE.md`, entre ellas **«No modifiques nada dentro de la carpeta
datos/»**. En modo plan, añade a cada incidencia el campo **prioridad** (alta, media o baja) y
ordénalas de alta a baja.
✔ En una sesión nueva, el agente cumple tu regla propia sin que se la repitas, y `CLAUDE.md` tiene
menos de 50 líneas.

### 1.3.07 — El GitLab del máster → tu fork y tu clon
Haz **fork** de este repositorio, crea tu token de acceso de GitLab y **clona tu fork** por HTTPS
dentro de `miseia/`.
✔ `git remote -v` muestra **tu usuario**, no `miseia-2027-alumnos`, y el token no está escrito en
ningún fichero ni en ninguna conversación.

### 1.3.08 — Tu primera entrega → esta práctica
Sigue los pasos de [Tu entrega](#tu-entrega-encargo).

---

## 📁 Qué tiene que haber en tu fork al entregar

Todo en la **raíz** y en la rama **`main`**:

```
.gitignore          # el de este repo: no lo borres
README.md           # el TUYO (sustituye a este enunciado)
CLAUDE.md           # tus reglas para Claude Code
incidencias.html    # la página: filtro por estado, contador y orden por prioridad
datos/
  incidencias-grande.json
```

No subas ficheros de sistema (`.DS_Store`, `Thumbs.db`), copias (`*-old`) ni nada que no haga falta.

---

## Tu entrega (encargo)

Los pasos son los del vídeo 1.3.08. Todo lo de git se lo pides a Claude Code y luego **lo compruebas tú**.

1. **Copia tu proyecto al clon de tu fork.** Desde `miseia/incidencias` copia `incidencias.html`,
   `datos/` y `CLAUDE.md` a la carpeta de tu clon y abre esa carpeta en VS Code.
2. **Configura tu identidad de git** (una sola vez por ordenador) con tu nombre y tu correo reales:
   `git config --global user.name "…"` y `git config --global user.email "…"`.
3. **Sustituye este README por el tuyo.** Pídeselo a Claude Code, revisa el diff y completa tú, a
   mano, la sección «Cómo se hizo con IA»:
   ```
   Sustituye el README.md de este proyecto (ahora es el enunciado del curso) por uno nuevo y corto:
   qué es (una página de incidencias del buzón de soporte), cómo se abre, qué hay en cada carpeta
   y una sección «Cómo se hizo con IA» que yo completaré. No modifiques ningún otro fichero.
   Sabré que está bien si el fichero se llama exactamente README.md y tiene menos de 25 líneas.
   ```
4. **Commit.** Pide un commit con un mensaje que diga qué cambia (por ejemplo, «Entrega de ensayo:
   página de incidencias»). Compruébalo con `git status` y `git log --oneline`.
5. **Push.** Pide el push a tu fork y que te diga **a qué rama** lo ha subido.
6. **Comprueba en la web.** Abre tu fork en GitLab y recarga. Tienes que ver `README.md`,
   `incidencias.html`, `datos/` y `CLAUDE.md`, tu mensaje de commit y tu README mostrado debajo,
   con el desplegable de ramas en **`main`**.
7. **Graba el vídeo de entrega**, de dos o tres minutos:
   - enseña tu repositorio en GitLab, con tu usuario en la URL;
   - enseña la página funcionando;
   - cuenta qué le pediste a la IA y cómo lo verificaste.
8. **Regístrala en el campus.** Abre la ficha de la práctica y lee las pautas. El campus muestra tu
   fork solo, así que no hay que pegar ninguna URL. Sube el vídeo y envía.
   ✔ La entrega aparece como **«Entregado · Evaluación en curso»**.

> ⏱️ Puedes reenviar, pero tienes que esperar unas horas entre un envío y el siguiente. Antes de
> pulsar «Enviar», repasa la [comprobación final](#comprobación-final-antes-de-pulsar-enviar).

---

## 🧯 Los tres fallos de entrega más frecuentes

| Lo que ves | Qué ha pasado | Cómo se arregla |
|---|---|---|
| Git dice «Everything up-to-date» y en la web no hay nada | **Push sin commit**: no había nada guardado que subir | Pide el commit, compruébalo con `git log --oneline` y repite el push |
| En la web, con `main`, no está tu cambio | **El cambio está en otra rama** | `git branch --show-current`. Pide llevar el cambio a `main` sin borrar nada y súbela |
| `rejected … fetch first` | **Push rechazado**: en el servidor hay algo que tú no tienes, por ejemplo una edición hecha en la web | Pide traer primero lo del servidor e integrarlo sin perder nada, y repite el push. **Nunca `--force`** |

---

## Comprobación final (antes de pulsar «Enviar»)

- [ ] En la web de **mi** fork, con el desplegable en **`main`**, veo `README.md`, `incidencias.html`, `datos/` y `CLAUDE.md`.
- [ ] El README es **el mío**, no este enunciado, y tiene la sección «Cómo se hizo con IA».
- [ ] `git log --oneline` muestra al menos **dos commits** (el de la plantilla y el mío), con mensajes que se entienden.
- [ ] Ningún fichero contiene mi token ni ninguna contraseña.
- [ ] El vídeo enseña **mi repositorio en GitLab** y la página funcionando.

<!-- BEGIN cc:que-se-valora -->
## 📋 Qué se valora

Lo primero es que la entrega **llegue bien**: tus ficheros en la rama `main` de **tu** fork, no en
el repositorio de la academia ni en otra rama. Lo que más pesa es que tu **README** se entienda
solo: qué es, cómo se abre, qué hay en cada carpeta y cómo lo hiciste con IA y lo verificaste.
También cuenta un historial de commits limpio y honesto, con tu nombre, mensajes claros y ningún
secreto. Y el **vídeo** pesa tanto como la entrega en `main`: si no enseña tu repositorio, esa
parte no puntúa.

El evaluador es un modelo: **lee** tu repositorio y **ve** tu vídeo, pero no ejecuta tu página.
Las pautas completas están en la ficha de la práctica en el campus.
<!-- END cc:que-se-valora -->

import { chromium } from "playwright-core";
import { existsSync } from "node:fs";

/**
 * Abre un navegador para las comprobaciones.
 *
 * `playwright-core` no trae navegador propio: usa uno instalado en el equipo.
 * Antes se pedía `channel: "chrome"` a secas y los scripts se rompieron todos
 * el día que Chrome dejó de estar. Se prueba lo que haya, en orden, y si no
 * hay ninguno el error dice qué instalar en vez de un fallo de ruta.
 */
const CANDIDATOS = [
  { channel: "chrome" },
  { channel: "msedge" },
  { executablePath: "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" },
  { executablePath: "/Applications/Chromium.app/Contents/MacOS/Chromium" },
];

export async function abrirNavegador(opciones = {}) {
  for (const c of CANDIDATOS) {
    if (c.executablePath && !existsSync(c.executablePath)) continue;
    try {
      return await chromium.launch({ ...c, ...opciones });
    } catch {
      // Ese no está: se prueba el siguiente.
    }
  }
  throw new Error(
    "No hay ningún navegador Chromium disponible. Instala Chrome, o ejecuta " +
      "`npx playwright install chromium` para bajar uno.",
  );
}

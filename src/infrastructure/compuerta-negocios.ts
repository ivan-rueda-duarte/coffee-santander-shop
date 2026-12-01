import { readFileSync } from "node:fs";
import { join } from "node:path";
import { decidirNegocios, VARIABLE_DESPLIEGUE, VARIABLE_PREVISUALIZAR_NEGOCIOS, type DecisionNegocios } from "../domain/negocios/publicacion";

// Compuerta de publicación de /negocios/ (LEG-204). La leen next.config.ts (que decide si la ruta existe en el
// build), el build de las páginas y `npm run datos`. Imports relativos: next.config.ts no resuelve el alias «@/».

/**
 * `NEGOCIOS_PREVISUALIZAR=si`: abre `/negocios/` en un build local o de e2e aunque la Política de datos publicada
 * todavía sea anterior a la 1.1. La página sale con `noindex` y el sitemap no la incluye.
 * Prohibido en el despliegue: lanza un error con `GITHUB_PAGES=true` o con `DESPLIEGUE=si` (LEG-221). `deploy.yml` define
 * `DESPLIEGUE=si` en el build, porque con dominio propio `GITHUB_PAGES` vale `false` y no protegería.
 */
export function previsualizarNegocios(entorno: Readonly<Record<string, string | undefined>> = process.env): boolean {
  const activo = entorno[VARIABLE_PREVISUALIZAR_NEGOCIOS] === "si";
  if (activo && (entorno.GITHUB_PAGES === "true" || entorno[VARIABLE_DESPLIEGUE] === "si")) {
    throw new Error(`${VARIABLE_PREVISUALIZAR_NEGOCIOS}=si no se puede usar en el despliegue (${VARIABLE_DESPLIEGUE}=si o GITHUB_PAGES=true): publicaría /negocios/ antes de que la Política de tratamiento de datos 1.1 esté validada y publicada (LEG-204, LEG-221).`);
  }
  return activo;
}

/** Valor de `version_politica_datos` en el texto de data/config.csv (`clave,valor`), o null si no está o está vacío. */
export function versionPoliticaEnConfig(csv: string): string | null {
  for (const linea of csv.split(/\r?\n/)) {
    const coma = linea.indexOf(",");
    if (coma < 0 || linea.slice(0, coma).trim() !== "version_politica_datos") continue;
    const valor = linea.slice(coma + 1).trim().replace(/^"(.*)"$/, "$1").trim();
    return valor || null;
  }
  return null;
}

/**
 * Decisión de publicación leída de data/config.csv, para next.config.ts (que corre antes de cargar los datos validados).
 * Falla cerrado: sin archivo o sin versión, la página no se publica. La validación completa la hace `npm run datos`.
 */
export function decisionNegociosDesdeDisco(entorno: Readonly<Record<string, string | undefined>> = process.env, ruta = join(process.cwd(), "data", "config.csv")): DecisionNegocios {
  let version = "";
  try {
    version = versionPoliticaEnConfig(readFileSync(ruta, "utf8")) ?? "";
  } catch {
    /* sin config.csv: cerrado */
  }
  return decidirNegocios(version, previsualizarNegocios(entorno));
}

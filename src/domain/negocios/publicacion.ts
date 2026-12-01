// Compuerta de publicación de /negocios/ (LEG-204, Bloqueante): la página, sus enlaces y su entrada del sitemap
// no se publican mientras la Política de tratamiento de datos publicada sea anterior a la versión 1.1, que es la que
// declara la finalidad de las solicitudes de cotización. La decisión se toma en el build con `version_politica_datos`
// de data/config.csv, sin tocar los documentos legales.

/** Primera versión de la Política que cubre las solicitudes de cotización de «Para negocios» (revisión legal 2026-12-01 §2). */
export const VERSION_POLITICA_NEGOCIOS = "1.1";

/** Nombre de la variable de entorno de solo desarrollo que abre la página para previsualizarla (nunca en el despliegue). */
export const VARIABLE_PREVISUALIZAR_NEGOCIOS = "NEGOCIOS_PREVISUALIZAR";

/** «1.1» → [1, 1]; «1.10» → [1, 10]; «1» → [1, 0]. null si no es un número de versión (se trata como cerrado). */
function partesVersion(version: string): [number, number] | null {
  const m = /^(\d+)(?:\.(\d+))?$/.exec(version.trim());
  return m ? [Number(m[1]), Number(m[2] ?? 0)] : null;
}

/** Negativo, cero o positivo según `a` < `b`, `a` = `b` o `a` > `b`; null si alguna no es una versión válida. */
export function compararVersiones(a: string, b: string): number | null {
  const pa = partesVersion(a);
  const pb = partesVersion(b);
  if (!pa || !pb) return null;
  return pa[0] !== pb[0] ? pa[0] - pb[0] : pa[1] - pb[1];
}

export type MotivoNegocios = "politica" | "previsualizacion" | "politica-pendiente";

export interface DecisionNegocios {
  /** true = la página, el enlace del encabezado, el del pie, el bloque del inicio y la entrada del sitemap existen en el build. */
  publicado: boolean;
  motivo: MotivoNegocios;
  /** La Política publicada ya es 1.1 o posterior (con o sin previsualización). */
  politicaVigente: boolean;
}

/**
 * Decide si `/negocios/` va en el build. Falla cerrado: con una versión ilegible tampoco se publica.
 * `previsualizar` solo abre la página para verla en local o en e2e; `previsualizarNegocios()` impide usarla en el despliegue.
 */
export function decidirNegocios(versionPoliticaDatos: string, previsualizar: boolean): DecisionNegocios {
  const cmp = compararVersiones(versionPoliticaDatos, VERSION_POLITICA_NEGOCIOS);
  const politicaVigente = cmp !== null && cmp >= 0;
  if (politicaVigente) return { publicado: true, motivo: "politica", politicaVigente };
  if (previsualizar) return { publicado: true, motivo: "previsualizacion", politicaVigente };
  return { publicado: false, motivo: "politica-pendiente", politicaVigente };
}

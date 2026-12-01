import type { BloqueEstructurado } from "../marca/reglas-texto";

// Control de publicación de /negocios/ (LEG-204, LEG-222): la página solo se abre por la Política de datos si el texto público
// de la política trae la finalidad de las solicitudes de cotización. El número de versión solo no basta: una 1.1 o 1.2 publicada
// por otro motivo, sin este bloque, abriría la página sin la finalidad declarada (Ley 1581, arts. 4 lit. b y 12; Decreto 1377, art. 13).

/**
 * Frases de la Política 1.1 validada (con los cambios C10 a C19) que `npm run datos` exige en el texto público. La segunda es la
 * de C13 («de la página «Para negocios»»), no la de la v0.2 de la revisión legal.
 */
export const FRASES_POLITICA_NEGOCIOS = [
  "Solicitudes de cotización de negocios (página «Para negocios»)",
  "Las solicitudes de cotización de la página «Para negocios» que no terminan en compra se conservan",
  "En la página «Para negocios» marcas una casilla de autorización",
] as const;

const normalizar = (t: string): string => t.replace(/\s+/g, " ").trim();

/** Frases de `FRASES_POLITICA_NEGOCIOS` que no aparecen en el texto público de la política (bloques con los valores ya sustituidos). */
export function frasesFaltantesPoliticaNegocios(bloques: readonly BloqueEstructurado[]): string[] {
  const texto = normalizar(bloques.map((b) => b.texto).join("\n"));
  return FRASES_POLITICA_NEGOCIOS.filter((f) => !texto.includes(f));
}

/** Mensaje de error de `npm run datos` si /negocios/ se publica por la política y esta no trae la finalidad (LEG-222). */
export function errorPoliticaSinNegocios(versionPoliticaDatos: string, faltan: readonly string[]): string | null {
  if (faltan.length === 0) return null;
  return `/negocios/ se publica, pero la Política de tratamiento de datos ${versionPoliticaDatos} no trae la finalidad de las solicitudes de cotización (LEG-204, LEG-222). Falta en docs/legal/politica-tratamiento-datos.md: ${faltan.map((f) => `«${f}»`).join("; ")}.`;
}

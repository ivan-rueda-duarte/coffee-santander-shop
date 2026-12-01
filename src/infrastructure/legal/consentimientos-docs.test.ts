import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { avisoPrivacidad, avisoPrivacidadCotizacion, casillaCotizacion, casillaDatos, casillaPromocionesCorreo, casillaPromocionesWhatsapp, casillaTerminos } from "@/domain/legal/consentimientos";
import { sustituirValores, valoresTextoLegal } from "@/domain/legal/texto-legal";
import { lineaConstanciaCotizacion } from "@/domain/negocios/mensaje-cotizacion";
import { TEXTOS_ERRORES } from "@/domain/negocios/textos";
import { formatearWhatsapp } from "@/domain/pedido/mensaje-whatsapp";
import { cargarCatalogoDesdeDisco } from "../csv/repositorio-catalogo-csv";
import { leerDocsLegalesDesdeDisco } from "./legal-md";

// Las casillas y el aviso de privacidad del sitio deben ser, letra por letra, los de docs/legal/politica-tratamiento-datos.md
// («Textos de las casillas» y «Aviso de privacidad»), con los valores de data/config.csv (LEG-145).
const md = leerDocsLegalesDesdeDisco()("politica-tratamiento-datos.md");
const { tienda } = cargarCatalogoDesdeDisco().catalogo;
const valores = valoresTextoLegal(tienda.legal);
/** Citas «> » del documento, sin el símbolo de la casilla y con las llaves sustituidas. */
const citas = md
  .split(/\r?\n/)
  .filter((l) => l.startsWith("> ") && !l.startsWith("> BORRADOR"))
  .map((l) => sustituirValores(l.slice(2).replace(/^☐\s*/, ""), valores));
const unir = (t: readonly [string, string, string]) => t.join("");
const razon = tienda.vendedor.razonSocial!;

describe("casillas y aviso de privacidad = documento de legal (D2, D5 §6.3)", () => {
  it("casilla 1, términos, con versión 1.0 del 17 de noviembre de 2026", () => {
    const t = unir(casillaTerminos(tienda.legal));
    expect(citas).toContain(t);
    expect(t).toBe("Leí y acepto los Términos y condiciones versión 1.0 del 17 de noviembre de 2026.");
  });
  it("casilla 2, datos", () => {
    expect(citas).toContain(unir(casillaDatos(tienda.legal, razon)));
  });
  it("casillas 3 y 4, promociones", () => {
    expect(citas).toContain(casillaPromocionesWhatsapp(razon));
    expect(citas).toContain(casillaPromocionesCorreo(razon, tienda.vendedor.correoContacto!));
  });
  it("aviso de privacidad, con la ruta de la política", () => {
    const aviso = avisoPrivacidad(tienda.vendedor, formatearWhatsapp(tienda.whatsapp));
    expect(aviso).not.toBeNull();
    expect(citas).toContain(unir(aviso!));
    expect(aviso![1]).toBe("/legal/privacidad/");
  });
  it("sin un dato del vendedor, no hay aviso incompleto", () => {
    expect(avisoPrivacidad({ ...tienda.vendedor, nit: null }, "+57 300 112 9874")).toBeNull();
  });
});

// Casilla, aviso de privacidad, error y constancia del formulario de «Para negocios» = la Política de datos 1.1 validada por el
// abogado (cambio C17; manda sobre el microcopy §11.7). Sección «Casilla del formulario de “Para negocios”» y «Aviso de
// privacidad del formulario de “Para negocios”».
//
// FUENTE: el documento público docs/legal/politica-tratamiento-datos.md cuando ya trae esas secciones (después de publicar la 1.1);
// mientras no, el borrador validado en docs/legal/borradores/. No hay nada que cambiar a mano al publicar: en cuanto legal pase las
// dos secciones al documento público, esta prueba pasa a compararse con él. Para forzar una fuente, cambie `RUTA_FUENTE_NEGOCIOS`.
const ENCABEZADO_CASILLA = "# Casilla del formulario de «Para negocios»";
const ENCABEZADO_AVISO = "# Aviso de privacidad del formulario de «Para negocios»";
const RUTA_PUBLICA = join(process.cwd(), "docs/legal/politica-tratamiento-datos.md");
const RUTA_BORRADOR = join(process.cwd(), "docs/legal/borradores/politica-tratamiento-datos-v1.1.md");
const publicaTrae = existsSync(RUTA_PUBLICA) && readFileSync(RUTA_PUBLICA, "utf8").includes(ENCABEZADO_CASILLA);
const RUTA_FUENTE_NEGOCIOS = publicaTrae ? RUTA_PUBLICA : RUTA_BORRADOR;
const mdNegocios = readFileSync(RUTA_FUENTE_NEGOCIOS, "utf8");

/** Líneas de una sección «# …» hasta el siguiente encabezado de primer nivel (o el final). */
function seccionNegocios(encabezado: string): string[] {
  const lineas = mdNegocios.split(/\r?\n/);
  const inicio = lineas.findIndex((l) => l.trim() === encabezado);
  if (inicio === -1) throw new Error(`${RUTA_FUENTE_NEGOCIOS}: no tiene la sección «${encabezado}».`);
  const fin = lineas.findIndex((l, i) => i > inicio && /^# /.test(l));
  return lineas.slice(inicio + 1, fin === -1 ? undefined : fin);
}
/** La primera cita «> » de las líneas, con las llaves sustituidas por los valores de config.csv. */
function citaNegocios(lineas: string[], desde = 0): string {
  const i = lineas.findIndex((l, n) => n >= desde && l.startsWith("> "));
  if (i === -1) throw new Error(`${RUTA_FUENTE_NEGOCIOS}: falta una cita «> » en la sección.`);
  const v = tienda.vendedor;
  const propios: Record<string, string> = { nit: v.nit ?? "", correo_contacto: v.correoContacto ?? "", "whatsapp con formato": formatearWhatsapp(tienda.whatsapp) };
  const con = sustituirValores(lineas[i].slice(2).replace(/^☐\s*/, ""), valores);
  return con.replace(/\{([^}]+)\}/g, (llave, clave: string) => (Object.hasOwn(propios, clave) ? propios[clave] : llave));
}

describe(`formulario de «Para negocios» = Política 1.1 validada (C17; fuente: ${publicaTrae ? "documento público" : "borrador validado"})`, () => {
  const casilla = seccionNegocios(ENCABEZADO_CASILLA);

  it("casilla de autorización", () => {
    expect(unir(casillaCotizacion(tienda.legal, razon))).toBe(citaNegocios(casilla));
  });
  it("aviso de privacidad, con la ruta de la política", () => {
    const aviso = avisoPrivacidadCotizacion(tienda.vendedor, formatearWhatsapp(tienda.whatsapp));
    expect(aviso).not.toBeNull();
    expect(unir(aviso!)).toBe(citaNegocios(seccionNegocios(ENCABEZADO_AVISO)));
    expect(aviso![1]).toBe("/legal/privacidad/");
  });
  it("error de la casilla sin marcar", () => {
    const linea = casilla.find((l) => l.startsWith("**Error:**"));
    expect(linea, "falta la línea «**Error:** …»").toBeDefined();
    expect(TEXTOS_ERRORES.autorizacion).toBe(linea!.replace("**Error:**", "").trim());
  });
  it("constancia: última línea del mensaje de WhatsApp y del correo", () => {
    const marca = casilla.findIndex((l) => l.startsWith("**Constancia"));
    expect(marca, "falta la línea «**Constancia …»").toBeGreaterThan(-1);
    expect(lineaConstanciaCotizacion(tienda.legal)).toBe(citaNegocios(casilla, marca));
  });
});

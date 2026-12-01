import { fechaEnLetras } from "../comun/fecha";
import { formatearCelular } from "../pedido/envio";
import { construirEnlace } from "../pedido/mensaje-whatsapp";
import type { VersionesLegales } from "../pedido/tienda";
import type { DatosCotizacion } from "./cotizacion";
import { ETIQUETA_FRECUENCIA, ETIQUETA_PRESENTACION_MENSAJE, ETIQUETA_SEGMENTO } from "./opciones";
import { LIMITE_CORREO, MAX_CORREO, MAX_NEGOCIO, MAX_NOMBRE, MAX_VOLUMEN } from "./textos";

// Mensaje de WhatsApp y correo de la solicitud de cotización (microcopy §11.8). Funciones puras: lo que se escribe aquí es
// lo único que sale hacia WhatsApp (Meta) o hacia el correo del propio cliente. Una línea por campo, sin emojis y sin
// número de pedido DS: no es un pedido. La comuna no lleva «envío gratis» ni un valor: la cotización lo confirma.

export interface ContextoCotizacion {
  nombreTienda: string;
  /** Versión y fecha de la Política vigentes (data/config.csv), para la constancia. */
  legal: Pick<VersionesLegales, "versionPoliticaDatos" | "fechaPoliticaDatos">;
}

const INTRODUCCION = "Les escribo desde la página Para negocios. Envío una solicitud de cotización; todavía no es un pedido.";

/**
 * Constancia de autorización (última línea del mensaje y del correo): la de la sección «Casilla del formulario de “Para negocios”»
 * de la Política 1.1 validada (C17), con la versión y la fecha en letras de data/config.csv.
 */
export function lineaConstanciaCotizacion(legal: ContextoCotizacion["legal"]): string {
  return `Autorizo el tratamiento de mis datos para responder esta solicitud de cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si compro, atender mi pedido, según la Política de tratamiento de datos v${legal.versionPoliticaDatos} del ${fechaEnLetras(legal.fechaPoliticaDatos)}.`;
}

/** «Cafés de interés: A; B», «… Quiero que me recomienden» o «A; B. También quiero que me recomienden.». */
function lineaCafes(d: DatosCotizacion): string {
  if (d.cafes.length === 0) return "Cafés de interés: Quiero que me recomienden";
  const lista = d.cafes.join("; ");
  return d.recomendar ? `Cafés de interés: ${lista}. También quiero que me recomienden.` : `Cafés de interés: ${lista}`;
}

/** Líneas de los datos, comunes al mensaje de WhatsApp y al correo. */
function lineasDeDatos(d: DatosCotizacion, legal: ContextoCotizacion["legal"]): string[] {
  return [
    `Negocio: ${d.negocio}`,
    `Tipo de negocio: ${ETIQUETA_SEGMENTO[d.segmento]}`,
    `Contacto: ${d.nombre}`,
    `Celular: ${formatearCelular(d.celular)}`,
    ...(d.correo ? [`Correo: ${d.correo}`] : []),
    `Entrega en: ${d.municipio} (${d.departamento})`,
    ...(d.comuna ? [`Comuna: ${d.comuna}`] : []),
    lineaCafes(d),
    `Presentación: ${ETIQUETA_PRESENTACION_MENSAJE[d.presentacion]}`,
    `Volumen estimado: ${d.volumen}`,
    `Frecuencia: ${ETIQUETA_FRECUENCIA[d.frecuencia]}`,
    ...(d.muestra ? ["Muestra: quiero una muestra; espero las condiciones."] : []),
    "",
    lineaConstanciaCotizacion(legal),
  ];
}

/** Texto del mensaje de WhatsApp (§11.8). */
export function construirMensajeCotizacion(d: DatosCotizacion, ctx: ContextoCotizacion): string {
  return [`¡Hola, ${ctx.nombreTienda}! ${INTRODUCCION}`, "", ...lineasDeDatos(d, ctx.legal)].join("\n");
}

/** Enlace `wa.me` con la solicitud escrita. `numero` lleva indicativo de país y solo dígitos. */
export function enlaceWhatsappCotizacion(numero: string, texto: string): string {
  return construirEnlace(numero, texto);
}

export interface CorreoCotizacion {
  asunto: string;
  cuerpo: string;
  /** `mailto:` listo para abrir. Los saltos de línea van como %0D%0A. */
  enlace: string;
  /** El cuerpo pasa de 1.800 caracteres: el botón no recorta en silencio, avisa (§11.8). */
  demasiadoLargo: boolean;
}

/** Correo (§11.8): el mismo mensaje con otro saludo; el asunto nombra el negocio. */
export function construirCorreoCotizacion(d: DatosCotizacion, ctx: ContextoCotizacion, correoTienda: string): CorreoCotizacion {
  const asunto = `Solicitud de cotización para negocios: ${d.negocio}`;
  const cuerpo = [`Hola, ${ctx.nombreTienda}:`, "", INTRODUCCION, "", ...lineasDeDatos(d, ctx.legal)].join("\n");
  const codificado = encodeURIComponent(cuerpo.replace(/\n/g, "\r\n"));
  return {
    asunto,
    cuerpo,
    enlace: `mailto:${correoTienda}?subject=${encodeURIComponent(asunto)}&body=${codificado}`,
    demasiadoLargo: cuerpo.length > LIMITE_CORREO,
  };
}

/**
 * Largo del peor mensaje de WhatsApp posible con estos cafés: todos los campos al máximo, todos los cafés marcados, la comuna
 * más larga y la muestra pedida. El build falla si pasa de 2.000 caracteres (LIMITE_MENSAJE): el límite del mensaje no se
 * puede romper escribiendo en el formulario.
 */
export function largoMaximoMensaje(nombresCafes: readonly string[], ctx: ContextoCotizacion, comunaMasLarga = ""): number {
  const d: DatosCotizacion = {
    negocio: "n".repeat(MAX_NEGOCIO),
    segmento: "empresa",
    nombre: "n".repeat(MAX_NOMBRE),
    celular: "3001234567",
    correo: "c".repeat(MAX_CORREO),
    departamento: "Archipiélago de San Andrés, Providencia y Santa Catalina",
    municipio: "m".repeat(40),
    comuna: comunaMasLarga || undefined,
    cafes: [...nombresCafes],
    recomendar: true,
    presentacion: "ambos",
    volumen: "v".repeat(MAX_VOLUMEN),
    frecuencia: "quincena",
    muestra: true,
  };
  return construirMensajeCotizacion(d, ctx).length;
}

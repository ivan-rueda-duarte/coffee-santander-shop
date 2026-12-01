import { z } from "zod";
import { comunaCubierta } from "../envio/envio-gratis";
import type { PromocionEnvioGratis } from "../envio/tipos";
import { esquemaCelular } from "../pedido/envio";
import type { OpcionCafe } from "./cafes";
import { FRECUENCIAS, PRESENTACIONES_COTIZACION, SEGMENTOS, type Frecuencia, type PresentacionCotizacion, type Segmento } from "./opciones";
import { maximoCaracteres, MAX_CORREO, MAX_NEGOCIO, MAX_NOMBRE, MAX_VOLUMEN, TEXTOS_ERRORES } from "./textos";

// Formulario de cotización de «Para negocios» (microcopy §11.6 y §11.7). Todo vive solo en memoria: ninguno de estos
// valores va a la URL, al almacenamiento del navegador, a la analítica ni a un servicio (D2 §2, LEG-214).

/** Lo que escribe o elige la persona, sin validar. */
export interface ValoresCotizacion {
  negocio: string;
  /** "" (sin elegir) o un `Segmento`. */
  segmento: string;
  nombre: string;
  celular: string;
  correo: string;
  departamento: string;
  municipio: string;
  /** "" (sin elegir), OPCION_OTRA_COMUNA o una comuna de la promoción. */
  comuna: string;
  /** Slugs de los cafés marcados. */
  cafes: readonly string[];
  recomendar: boolean;
  /** "" o una `PresentacionCotizacion`. */
  presentacion: string;
  volumen: string;
  /** "" o una `Frecuencia`. */
  frecuencia: string;
  muestra: boolean;
  autorizacion: boolean;
}

export const COTIZACION_VACIA: ValoresCotizacion = {
  negocio: "",
  segmento: "",
  nombre: "",
  celular: "",
  correo: "",
  departamento: "",
  municipio: "",
  comuna: "",
  cafes: [],
  recomendar: false,
  presentacion: "",
  volumen: "",
  frecuencia: "",
  muestra: false,
  autorizacion: false,
};

/** Lo que sale de una cotización válida: ya normalizado y listo para el mensaje. */
export interface DatosCotizacion {
  negocio: string;
  segmento: Segmento;
  nombre: string;
  /** Diez dígitos. */
  celular: string;
  correo?: string;
  departamento: string;
  municipio: string;
  /** Solo una comuna de la lista de la promoción vigente, con Bucaramanga. */
  comuna?: string;
  /** Nombres de los cafés elegidos, en el orden de la lista. */
  cafes: string[];
  recomendar: boolean;
  presentacion: PresentacionCotizacion;
  volumen: string;
  frecuencia: Frecuencia;
  muestra: boolean;
}

/** Campos con error, en el orden del formulario (el del resumen de errores). */
export const CAMPOS_COTIZACION = ["negocio", "segmento", "nombre", "celular", "correo", "municipio", "cafes", "presentacion", "volumen", "frecuencia", "autorizacion"] as const;
export type CampoCotizacion = (typeof CAMPOS_COTIZACION)[number];
export type ErroresCotizacion = Partial<Record<CampoCotizacion, string>>;

export type ResultadoCotizacion = { ok: true; datos: DatosCotizacion } | { ok: false; errores: ErroresCotizacion };

export interface OpcionesCotizacion {
  /** Cafés de la lista (con NSA); los demás slugs se ignoran. */
  cafes: readonly OpcionCafe[];
  /** Promoción de envío gratis vigente (o null): la comuna solo se conserva si es de su lista y el destino es su municipio. */
  envioGratis: PromocionEnvioGratis | null;
}

/** Una línea por campo: los saltos y espacios repetidos se vuelven un espacio (el mensaje lleva un campo por línea). */
export const unaLinea = (t: string): string => t.replace(/\s+/g, " ").trim();

const esOpcion = <T extends string>(lista: readonly T[], v: string): v is T => (lista as readonly string[]).includes(v);

/** Valida el formulario y arma los datos; devuelve un mensaje por campo (§11.7). La autorización va aparte de los datos. */
export function validarCotizacion(v: ValoresCotizacion, opciones: OpcionesCotizacion): ResultadoCotizacion {
  const errores: ErroresCotizacion = {};
  const negocio = unaLinea(v.negocio);
  const nombre = unaLinea(v.nombre);
  const volumen = unaLinea(v.volumen);
  const correo = unaLinea(v.correo);

  if (!negocio) errores.negocio = TEXTOS_ERRORES.negocio;
  else if (negocio.length > MAX_NEGOCIO) errores.negocio = maximoCaracteres(MAX_NEGOCIO);
  if (!esOpcion(SEGMENTOS, v.segmento)) errores.segmento = TEXTOS_ERRORES.segmento;
  if (!nombre) errores.nombre = TEXTOS_ERRORES.nombre;
  else if (nombre.length > MAX_NOMBRE) errores.nombre = maximoCaracteres(MAX_NOMBRE);
  const celular = esquemaCelular.safeParse(v.celular);
  if (!celular.success) errores.celular = celular.error.issues[0]?.message ?? "Escribe tu celular.";
  if (correo && (correo.length > MAX_CORREO || !z.email().safeParse(correo).success)) errores.correo = TEXTOS_ERRORES.correo;
  if (!v.departamento || !v.municipio) errores.municipio = TEXTOS_ERRORES.municipio;

  const elegidos = opciones.cafes.filter((c) => c.disponible && v.cafes.includes(c.slug));
  if (elegidos.length === 0 && !v.recomendar) errores.cafes = TEXTOS_ERRORES.cafes;
  if (!esOpcion(PRESENTACIONES_COTIZACION, v.presentacion)) errores.presentacion = TEXTOS_ERRORES.presentacion;
  if (!volumen) errores.volumen = TEXTOS_ERRORES.volumen;
  else if (volumen.length > MAX_VOLUMEN) errores.volumen = maximoCaracteres(MAX_VOLUMEN);
  if (!esOpcion(FRECUENCIAS, v.frecuencia)) errores.frecuencia = TEXTOS_ERRORES.frecuencia;
  if (!v.autorizacion) errores.autorizacion = TEXTOS_ERRORES.autorizacion;

  if (Object.keys(errores).length > 0 || !celular.success || !esOpcion(SEGMENTOS, v.segmento) || !esOpcion(PRESENTACIONES_COTIZACION, v.presentacion) || !esOpcion(FRECUENCIAS, v.frecuencia)) {
    return { ok: false, errores };
  }
  return {
    ok: true,
    datos: {
      negocio,
      segmento: v.segmento,
      nombre,
      celular: celular.data,
      correo: correo || undefined,
      departamento: v.departamento,
      municipio: v.municipio,
      comuna: comunaCubierta({ departamento: v.departamento, municipio: v.municipio, comuna: v.comuna }, opciones.envioGratis) ?? undefined,
      cafes: elegidos.map((c) => c.nombre),
      recomendar: v.recomendar,
      presentacion: v.presentacion,
      volumen,
      frecuencia: v.frecuencia,
      muestra: v.muestra,
    },
  };
}

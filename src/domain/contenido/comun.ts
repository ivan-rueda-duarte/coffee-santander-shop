/** Textos y enlaces comunes de /quienes-somos/ y /mundo-cafe/ (docs/diseno/2026-12-01-quienes-somos-mundo-cafe.md §1.5). */

export const RUTA_QUIENES_SOMOS = "/quienes-somos/";
export const RUTA_MUNDO_CAFE = "/mundo-cafe/";

/** Cierre de las dos páginas: CTA principal verde al catálogo y consulta por WhatsApp (no es un pedido ni recoge consentimientos). */
export const TEXTOS_CIERRE = {
  boton: "Ver los cafés",
  hrefBoton: "/#catalogo",
  enlaceWhatsapp: "Escríbenos por WhatsApp",
  aclaracion: "Es para preguntas. Para pedir, arma tu pedido en la tienda.",
} as const;

/** Texto prellenado del enlace de consulta: sin nombre, ciudad ni ningún dato personal. */
export const TEXTO_WHATSAPP = {
  quienesSomos: "Hola, De Santander. Tengo una pregunta sobre la tienda.",
  mundoCafe: "Hola, De Santander. Tengo una pregunta sobre cómo preparar mi café.",
} as const;

/** Enlaces del pie y del inicio. */
export const TEXTOS_NAVEGACION_CONTENIDO = {
  pieTitulo: "La tienda",
  quienesSomos: "Quiénes somos",
  mundoCafe: "Mundo café",
  enlaceHistoriaInicio: "Conoce quiénes somos",
} as const;

import { slugify } from "../comun/slug";
import type { PlazoEnvio } from "../envio/tipos";
import { plazoDeZona } from "../envio/plazos";

// Textos de la página «Para negocios» (docs/legal/microcopy-legal.md §11, v1.14; LEG-204 a LEG-219), letra por letra.
// Trato de «usted» en la página y de «tú» en el bloque del inicio. Las llaves {…} del microcopy son parámetros.
// P43 a P46 = a: sin precios ni PUM, solo cafés con NSA, botón de correo y cierre por el carrito o por el chat.
// Los antetítulos van en minúscula de oración: la hoja de estilos de la marca los pone en mayúsculas (`.overline`).

export const RUTA_NEGOCIOS = "/negocios/";

/**
 * Ancla del numeral 6 de D3 en /envios/ («6. Plazos de entrega»), la misma que usa la ficha. El microcopy dice `#plazos`, pero
 * esa ancla no existe en la página: el id de cada numeral sale de su título (documento-legal.tsx).
 */
export const ANCLA_PLAZOS_ENVIOS = slugify("6. Plazos de entrega");

export const TEXTOS_HERO = {
  antetitulo: "Para negocios",
  titular: "Café santandereano",
  remate: "para su negocio",
  cta: "Pedir cotización",
  enlaceCafes: "Ver los cafés",
  /** Sin nombrar finca, municipio ni caficultor mientras no conste el origen de la foto (LEG-104). */
  altFoto: "Cafetal en una ladera de montaña.",
} as const;

export const bajadaHero = (ciudadDespacho: string): string =>
  `Para hoteles, empresas y oficinas, cafeterías y restaurantes. Vendemos cafés de marcas de Santander, en bolsas cerradas de fábrica, y despachamos desde ${ciudadDespacho}. Pida su cotización por WhatsApp.`;

export const BENEFICIOS = [
  {
    titulo: "Origen a la vista",
    texto: "Cada café dice de qué provincia y municipio de Santander viene. En su ficha están los demás datos que publicamos, con respaldo del rótulo o del fabricante.",
  },
  {
    titulo: "Bolsas cerradas de fábrica",
    texto: "Le entregamos cada café en su bolsa cerrada, tal como la empaca su fabricante, en grano o molido según el café. No reempacamos ni molemos a pedido.",
  },
  {
    titulo: "Cotización por el chat",
    texto: "Le confirmamos por WhatsApp la disponibilidad, el envío y el total antes de que pague. Pedir una cotización no lo compromete a comprar.",
  },
] as const;

/** Títulos de las secciones sin antetítulo ni titular en el microcopy: solo para lectores de pantalla (neutros, sin afirmaciones). */
export const TITULOS_OCULTOS = { beneficios: "Beneficios", segmentos: "Tipos de negocio" } as const;

export type IdSegmentoTarjeta = "hotel" | "empresa" | "cafeteria" | "restaurante";

export const TARJETAS_SEGMENTO: readonly { id: IdSegmentoTarjeta; titulo: string; texto: string; boton: string }[] = [
  {
    id: "hotel",
    titulo: "Hoteles",
    texto: "Para el desayuno, el restaurante del hotel o las habitaciones. Cuéntenos cuánto café usa y le preparamos la cotización.",
    boton: "Cotizar para hoteles",
  },
  {
    id: "empresa",
    titulo: "Empresas y oficinas",
    texto: "Para la cafetera de la oficina, las reuniones o un detalle para su equipo o sus clientes.",
    boton: "Cotizar para empresas",
  },
  {
    id: "cafeteria",
    titulo: "Cafeterías",
    texto: "Para preparar en su barra. El café molido viene molido de fábrica; si muele en su local, elija grano.",
    boton: "Cotizar para cafeterías",
  },
  {
    id: "restaurante",
    titulo: "Restaurantes",
    texto: "Para el café de la carta y la sobremesa.",
    boton: "Cotizar para restaurantes",
  },
];

export const TEXTOS_CAFES = {
  antetitulo: "Los cafés",
  titular: "Los cafés que puede",
  remate: "pedir",
  bajada: "Son los cafés de la tienda, con la marca de su fabricante. Elija en el formulario los que le interesan.",
  verPrecios: "Ver precios en la ficha",
  cotizarEste: "Cotizar este café",
  agotado: "Agotado",
} as const;

/** Nivel 1 de la tarjeta: «Tamaños: 250 g · 500 g» y «Presentación: Grano · Molido». */
export const rotuloTamanos = (tamanos: readonly string[]): string => `Tamaños: ${tamanos.join(" · ")}`;
export const rotuloPresentacion = (presentaciones: readonly string[]): string => `Presentación: ${presentaciones.join(" · ")}`;

export const textoSinCafes = (whatsappFormateado: string): readonly [antes: string, whatsapp: string, despues: string] => [
  "En este momento no hay cafés disponibles. Escríbanos por WhatsApp al ",
  whatsappFormateado,
  " y le contamos.",
];

/** Nota bajo la lista (sujeta a P43; nunca con la palabra «mínimo»). */
export const notaTopeBolsas = (maxPorLinea: number): string =>
  `En la tienda puede pedir hasta ${maxPorLinea} bolsas por café y presentación. Para cantidades mayores, coordinamos el pedido por WhatsApp.`;

/** §11.4 (LEG-209): sin «gratis», tamaño, número de muestras ni envío mientras D-33 esté abierto. */
export const TEXTOS_MUESTRAS = {
  bloque: "¿Quiere probar antes? Pida una muestra en el formulario. Las muestras son bolsas cerradas, tal como las empaca el fabricante. Las condiciones se las confirmamos por el chat antes de enviarla.",
  casilla: "Quiero una muestra",
  ayuda: "Le confirmamos por el chat qué café y qué tamaño podemos enviarle, si tiene costo y quién paga el envío.",
} as const;

export const TEXTOS_ENVIO_NEGOCIOS = {
  antetitulo: "Envío y pago",
  titular: "Así le",
  remate: "llega",
  /** Nota de diseño que legal recomienda. */
  sinCarrito: "Esta página no usa el carrito: su solicitud sale por WhatsApp o por correo. Si prefiere comprar de una vez, agregue los cafés al carrito desde el catálogo.",
  tituloPlazos: "Plazos",
  enlacePlazos: "Ver plazos por zona",
  salvedadVolumen:
    "Si su pedido pesa más de 5 kg o va a un destino de zona 5, el envío y el plazo se cotizan: se los confirmamos por WhatsApp antes de que pague, y el plazo no pasa de 30 días calendario.",
  /** Se agrega a la salvedad solo con la promoción vigente. */
  salvedadEnvioGratis: " Salvo en las siete comunas de Bucaramanga con envío gratis.",
  /**
   * Título de la cifra 3 (microcopy v1.15 §11.5, LEG-220): nunca «Envío gratis» como cifra grande, porque la condición
   * va en letra menor (§8.6, prohibidos) y, con la promoción terminada, contradiría el aviso de terminación.
   */
  tituloEnvioGratis: "Siete comunas",
  tituloEnvioGratisTerminado: "Promoción terminada",
  envioGratis: "Envío gratis en siete comunas de Bucaramanga, con cualquier peso, si verificamos por el chat que la dirección está en una de ellas.",
  verCondiciones: "Ver condiciones",
  pago: "Paga por transferencia bancaria o Bre-B después de aceptar el total en el chat, y despachamos cuando recibimos el pago. No recibimos efectivo ni pagos contraentrega.",
  /** LEG-213: nada más sobre la factura hasta D-35. */
  factura: "En cada compra emitimos factura electrónica.",
  periodicos: "Si necesita café cada cierto tiempo, díganos la frecuencia. Le confirmamos la disponibilidad antes de cada pedido.",
  documentosAntes: "Sus compras se rigen por los ",
  terminos: "Términos y condiciones",
  documentosY: " y por ",
  envios: "Envíos, devoluciones, retracto y garantía",
  documentosDespues: ".",
} as const;

export const textoEnvioCiudad = (ciudadDespacho: string): string =>
  `Despachamos desde ${ciudadDespacho} a todo Colombia. El envío se calcula por zona y peso, como en cualquier pedido.`;

/**
 * Cifra 2: máximos de la zona 1 y de la zona 4 de data/plazos_envio.csv. null si el CSV no los trae
 * (`npm run datos` ya exige las cinco zonas). Si el área de la zona 1 cambia, «y su área metropolitana» se revisa con legal.
 */
export function textoPlazosNegocios(plazos: readonly PlazoEnvio[], ciudadDespacho: string): string | null {
  const z1 = plazoDeZona(plazos, 1);
  const z4 = plazoDeZona(plazos, 4);
  if (!z1 || !z4) return null;
  return `Hasta ${z1.maximo} en ${ciudadDespacho} y su área metropolitana, y hasta ${z4.maximo} en el resto del país, contados desde el día hábil siguiente al pago.`;
}

/** «con IVA del 5 % incluido» o, sin tarifa publicada, «con todos los impuestos incluidos». */
export const leyendaIvaNegocios = (ivaTarifa: number | null): string => (ivaTarifa === null ? "con todos los impuestos incluidos" : `con IVA del ${ivaTarifa} % incluido`);

/** Sin precios en la página (P46 a): solo remite a la ficha. */
export const textoPreciosIva = (ivaTarifa: number | null): string => `Los precios son los publicados en cada ficha, ${leyendaIvaNegocios(ivaTarifa)}.`;

export const TEXTOS_FORMULARIO = {
  antetitulo: "Cotización",
  titular: "Pida su",
  remate: "cotización",
  bajada:
    "Llene sus datos y envíe la solicitud por WhatsApp o por correo. No es un pedido ni lo compromete a comprar. Le respondemos de lunes a viernes, de 7:00 a. m. a 5:00 p. m., con la disponibilidad, el precio y el envío.",
  obligatorios: "Todos los campos son obligatorios, salvo los marcados «opcional».",
  negocio: "Nombre del negocio",
  segmento: "Tipo de negocio",
  nombre: "Su nombre",
  celular: "Celular",
  ayudaCelular: "Le respondemos por WhatsApp a este número.",
  correo: "Correo",
  ayudaCorreo: "Solo si prefiere que le respondamos por correo.",
  departamento: "Departamento",
  municipio: "Municipio de entrega",
  /** Primeras opciones de las listas, en «usted» (microcopy v1.15 §11.6, LEG-223); el paso Envío del pedido sigue en «tú». */
  elijaDepartamento: "Elija el departamento",
  elijaMunicipio: "Elija el municipio",
  cafes: "Cafés de interés",
  ayudaCafes: "Elija uno o varios.",
  recomienden: "Quiero que me recomienden",
  presentacion: "Presentación",
  ayudaPresentacion: "El molido viene molido de fábrica; no molemos a pedido.",
  volumen: "Volumen estimado",
  ayudaVolumen: "Con sus palabras: cuántas bolsas y de qué tamaño, por ejemplo «10 bolsas de 500 g al mes».",
  frecuencia: "Frecuencia",
  botonWhatsapp: "Enviar por WhatsApp",
  botonCorreo: "Enviar por correo",
  /** Sin cafés con NSA solo queda «Quiero que me recomienden»; el aviso lo da la página con el texto de «sin cafés». */
} as const;

export const MAX_NEGOCIO = 80;
export const MAX_NOMBRE = 80;
export const MAX_CORREO = 120;
/** «Texto libre, máximo 300 caracteres» (§11.6). */
export const MAX_VOLUMEN = 300;
/** Tope del cuerpo del correo (§11.8): por encima, el botón de correo no recorta en silencio. */
export const LIMITE_CORREO = 1800;

export const TEXTOS_ERRORES = {
  titulo: "Revise estos datos para enviar su solicitud:",
  negocio: "Escriba el nombre del negocio.",
  segmento: "Elija el tipo de negocio.",
  nombre: "Escriba su nombre.",
  /** Misma regla del paso Envío (con celular vacío también sale este texto), en «usted» (microcopy v1.15 §11.6, LEG-223). */
  celular: "Escriba un celular colombiano de 10 dígitos, por ejemplo 300 123 4567.",
  correo: "Revise el correo o déjelo en blanco.",
  municipio: "Elija el municipio de entrega.",
  cafes: "Elija al menos un café o «Quiero que me recomienden».",
  presentacion: "Elija la presentación.",
  volumen: "Cuéntenos el volumen estimado.",
  frecuencia: "Elija la frecuencia.",
  autorizacion: "Para enviar su solicitud, autorice el tratamiento de sus datos.",
  /** Correo con cuerpo de más de 1.800 caracteres (§11.8). */
  correoLargo: "El mensaje es muy largo para el correo. Acorte el volumen estimado o envíelo por WhatsApp.",
} as const;

export const maximoCaracteres = (max: number): string => `Máximo ${max} caracteres.`;

/** §11.11 «Solicitud lista». */
export const TEXTOS_LISTO = {
  titulo: "Solicitud lista",
  whatsapp: "Se abrió WhatsApp con su solicitud escrita. Nos llega solo cuando usted envía ese mensaje.",
  correo: "Se abrió su correo con la solicitud escrita. Nos llega solo cuando usted envía ese correo.",
  respaldo: "¿No se abrió?",
  volverAbrir: "Volver a abrir",
  copiar: "Copiar mensaje",
  editar: "Editar mis datos",
  empezar: "Empezar de nuevo",
} as const;

/** Si falla el portapapeles (v1.15 §11.11, LEG-224; `role="status"`): el mensaje queda abierto y seleccionado en «Ver el mensaje». */
export const textoCopiadoFallido = (whatsappFormateado: string, correoContacto: string): string =>
  `No pudimos copiar el mensaje. Lo dejamos abierto y seleccionado en «Ver el mensaje»: cópielo y péguelo en un chat con el ${whatsappFormateado} o en un correo a ${correoContacto}.`;

/** Tras copiar (§11.11). */
export const textoCopiado = (whatsappFormateado: string, correoContacto: string): string =>
  `Mensaje copiado. Péguelo en un chat con el ${whatsappFormateado} o en un correo a ${correoContacto}.`;

/** Metadatos (§11.9). Sin JSON-LD propio (LEG-219). */
export const METADATOS_NEGOCIOS = {
  titulo: "Café para negocios | De Santander",
  descripcion: "Cotice café santandereano para su hotel, oficina, cafetería o restaurante. Cafés de marcas de Santander, en grano o molido, con despacho desde Bucaramanga.",
  tituloOg: "Café para negocios",
} as const;

export const TEXTOS_NAVEGACION_NEGOCIOS = {
  encabezado: "Negocios",
  pie: "Para negocios",
  inicioTitular: "¿Compras café para un negocio?",
  inicioTexto: "Pide una cotización para tu hotel, oficina, cafetería o restaurante.",
  inicioEnlace: "Ver Para negocios",
} as const;

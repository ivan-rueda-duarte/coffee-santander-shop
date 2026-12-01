import { formatearMiles } from "../comun/dinero";
import { ETIQUETA_PROCESO, type Cafe } from "../catalogo/tipos";
import { nombresDeVariedades } from "../marca/variedad";

/**
 * Textos y datos de /mundo-cafe/ (diseño 2026-12-01 §2.2, letra por letra; ajustes del dueño del 2026-12-01: cuatro
 * preparaciones, sin la cafetera de goteo eléctrica; «café santandereano» en la descripción).
 */

export const METADATOS_MUNDO_CAFE = {
  titulo: "Mundo café: datos, tips y preparaciones",
  descripcion: "Datos del café santandereano, tips de molienda, agua y conservación, y cuatro formas de prepararlo: V60, prensa francesa, moka (greca) y chorreador.",
} as const;

export const ANCLAS_MUNDO_CAFE = { datos: "datos", tips: "tips", preparaciones: "preparaciones" } as const;

export const TEXTOS_HERO_MUNDO = {
  antetitulo: "Mundo café",
  titular: "Conoce el café,",
  remate: "prepáralo mejor",
  bajada: "Datos de Santander, tips para aprovechar lo que compras y cuatro formas de prepararlo en casa.",
  indice: [
    { ancla: ANCLAS_MUNDO_CAFE.datos, texto: "Datos" },
    { ancla: ANCLAS_MUNDO_CAFE.tips, texto: "Tips" },
    { ancla: ANCLAS_MUNDO_CAFE.preparaciones, texto: "Preparaciones" },
  ],
} as const;

export const TEXTOS_DATOS = {
  antetitulo: "Datos de Santander",
  titular: "El café santandereano",
  remate: "en cifras",
  hoyEnLaTienda: "Hoy en la tienda:",
  glosarioAntetitulo: "Glosario",
  glosarioTitular: "Cómo leer la ficha de un café",
  glosario: [
    { termino: "Provincia", texto: "el grupo de municipios al que pertenece el café, según la Ordenanza 009 de 2019; con ella ordenamos la tienda. Algunos municipios figuran en dos provincias y la tienda los ubica en una." },
    { termino: "Municipio", texto: "el lugar de Santander de donde viene." },
    { termino: "Altitud", texto: "los metros sobre el nivel del mar (msnm) del origen; es un dato, no promete un sabor." },
    { termino: "Variedad", texto: "la planta de café de la que viene el grano." },
    { termino: "Proceso", texto: "lo que se hace con la cereza para sacar el grano; en el «lavado», al grano se le quitan la pulpa y el mucílago y se lava con agua antes de secarlo." },
    { termino: "Tueste", texto: "qué tan oscuro está el grano, de claro a oscuro, con grados intermedios como «medio oscuro»; lo define el fabricante." },
  ],
  /** Nota de fuentes: estas, luego las fuentes con enlace de las cifras publicadas (src/domain/contenido/cifras.ts) y el catálogo. */
  notaFuentesInicio: "Fuentes: Ordenanza 009 de 2019 (Asamblea de Santander); DANE, DIVIPOLA y Marco Geoestadístico Nacional 2018",
  notaFuentesFin: "catálogo de la tienda.",
} as const;

/**
 * «Hoy en la tienda», generado de los CSV: todos los cafés activos (decisión del dueño del 2026-12-01, también Arreboles).
 * Cada dato se omite si falta en el CSV. Ejemplo: «Café Casa Martínez, Pinchote (Guanentá), 1.615 msnm, Castillo®, proceso lavado.»
 */
export function lineasHoyEnLaTienda(cafes: readonly Pick<Cafe, "nombre" | "municipio" | "provincia" | "alturaMsnm" | "variedades" | "proceso">[]): string[] {
  return cafes.map((c) => {
    const lugar = c.municipio ? (c.provincia ? `${c.municipio} (${c.provincia})` : c.municipio) : null;
    const partes = [
      c.nombre,
      lugar,
      c.alturaMsnm ? `${formatearMiles(c.alturaMsnm)} msnm` : null,
      c.variedades.length ? nombresDeVariedades(c.variedades) : null,
      c.proceso ? `proceso ${ETIQUETA_PROCESO[c.proceso].toLowerCase()}` : null,
    ].filter((p): p is string => Boolean(p));
    return `${partes.join(", ")}.`;
  });
}

export const TEXTOS_TIPS = {
  antetitulo: "Tips",
  titular: "Tres cosas que",
  remate: "cambian la taza",
  tips: [
    {
      titulo: "Molienda",
      texto:
        "La molienda decide cuánto tarda el agua en pasar: más fina, más contacto; más gruesa, menos. Si la taza sale seca o muy amarga, muele más grueso; si sale aguada, más fino. Si compras grano, muélelo justo antes de prepararlo. Si compras molido, ya viene molido por su fabricante: mira si la bolsa dice para qué método sirve o escríbenos.",
    },
    {
      titulo: "Agua",
      texto:
        "Usa agua limpia y sin sabor fuerte. Para métodos de filtro, entre ≈ 92 y 96 °C: hierve y espera ≈ 30 segundos. Pesa el café y mide el agua. Como punto de partida, ≈ 1 g de café por cada 16 ml de agua; ajusta a tu gusto.",
    },
    {
      titulo: "Conservación",
      texto:
        "Guarda el café en su bolsa bien cerrada o en un frasco hermético, lejos de la luz, el calor y la humedad. No lo guardes en la nevera. Compra lo que vayas a consumir en unas semanas.",
    },
  ],
} as const;

/** Máximo de pasos por preparación (diseño §1.2: sin acordeón porque son ≤ 6). */
export const MAX_PASOS_PREPARACION = 6;

export interface Preparacion {
  id: string;
  nombre: string;
  /** Nivel 1 de etiqueta: proporción · tiempo · molienda. */
  proporcion: string;
  tiempo: string;
  molienda: string;
  pasos: readonly string[];
  /** Línea final, fuera de la lista de pasos. */
  nota?: string;
}

export const TEXTOS_PREPARACIONES = {
  antetitulo: "Preparaciones",
  titular: "Cuatro formas",
  remate: "de prepararlo",
  nota: "Las medidas son un punto de partida. Cambia una sola cosa a la vez y ajusta a tu gusto. Ten cuidado con el agua caliente y el vapor.",
} as const;

export const PREPARACIONES: readonly Preparacion[] = [
  {
    id: "v60",
    nombre: "V60",
    proporcion: "≈ 15 g de café : 240 ml de agua (≈ 1:16)",
    tiempo: "≈ 3 min",
    molienda: "molienda media-fina",
    pasos: [
      "Pon el filtro en el cono y enjuágalo con agua caliente; descarta esa agua.",
      "Agrega 15 g de café y nivela.",
      "Vierte ≈ 40 ml y espera ≈ 30 segundos.",
      "Sigue vertiendo en círculos hasta 240 ml, sin tocar el papel.",
      "Deja que termine de gotear, cerca de 3 minutos en total.",
      "Revuelve la jarra y sirve.",
    ],
    nota: "Si tardó mucho, muele más grueso; si fue muy rápido, más fino.",
  },
  {
    id: "prensa-francesa",
    nombre: "Prensa francesa",
    proporcion: "30 g : 500 ml (≈ 1:16,7)",
    tiempo: "≈ 5 min",
    molienda: "molienda gruesa",
    pasos: [
      "Calienta la jarra con un poco de agua caliente y desecha.",
      "Agrega 30 g de café.",
      "Vierte 500 ml de agua caliente y moja todo el café; pon la tapa sin bajar el émbolo.",
      "Espera ≈ 4 minutos.",
      "Baja el émbolo despacio hasta el fondo.",
      "Sirve de una vez para que no siga extrayendo.",
    ],
  },
  {
    id: "moka",
    nombre: "Moka (greca)",
    proporcion: "≈ 15 g : ≈ 150 ml (≈ 1:10), en una moka de 3 tazas",
    tiempo: "≈ 5 min",
    molienda: "molienda media-fina, más gruesa que para espresso",
    pasos: [
      "Llena la base con agua caliente hasta debajo de la válvula.",
      "Llena la canasta con café y nivela sin apretar.",
      "Enrosca la parte de arriba con cuidado: la base está caliente.",
      "Pon la moka a fuego bajo con la tapa abierta.",
      "Cuando empiece a salir café y burbujee, retírala del fuego.",
      "Sirve de inmediato.",
    ],
  },
  {
    id: "chorreador",
    nombre: "Chorreador (colador de tela)",
    proporcion: "15 g : 250 ml (≈ 1:16,7)",
    tiempo: "≈ 4 min",
    molienda: "molienda media",
    pasos: [
      "Escalda el colador de tela con agua caliente y escúrrelo.",
      "Pon 15 g de café.",
      "Vierte un poco de agua caliente para humedecer y espera ≈ 30 segundos.",
      "Agrega el resto, poco a poco, hasta 250 ml.",
      "Cuando termine de gotear, retira el colador.",
      "Sirve.",
    ],
    nota: "Lava el colador solo con agua caliente.",
  },
];

export const TEXTOS_CIERRE_MUNDO = { titular: "¿Ya sabes", remate: "qué café llevar", fin: "?" } as const;

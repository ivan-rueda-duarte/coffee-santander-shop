/**
 * Textos de /quienes-somos/ (diseño 2026-12-01 §2.1, letra por letra). Misión, visión, valores y ADN aprobados por el dueño
 * el 2026-12-01; en la misión, «café santandereano» (no «café de Santander», denominación de origen de la FNC).
 * Los párrafos 1 y 2 de la historia salen de `historiaRespaldo` (variante B de microcopy §2, con la ciudad de config.csv).
 */

export const METADATOS_QUIENES_SOMOS = {
  titulo: "Quiénes somos",
  descripcion: "De Santander es una tienda de café de origen santandereano. Conoce nuestra historia, misión, visión y valores.",
} as const;

export const TEXTOS_HERO_QUIENES = {
  antetitulo: "Quiénes somos",
  titular: "Una tienda con",
  remate: "raíces",
  titularFin: "en Santander",
  bajada: "Reunimos cafés de marcas de Santander y te contamos de dónde viene cada uno. Esta es la tienda que está detrás.",
} as const;

export const TEXTOS_HISTORIA_QUIENES = {
  antetitulo: "Nuestra historia",
  titular: "Santander",
  remate: "en cada taza",
  /** Párrafo 3 (modelo C). */
  modeloC: "No cultivamos, tostamos, molemos ni empacamos el café: de eso se encargan las marcas y sus fabricantes. Nosotros lo reunimos, te mostramos su origen y lo enviamos.",
  /** Párrafo 4: dato dado por el dueño el 2026-12-01 (nombre tal como lo escribió). El motivo queda en TODO(dato). */
  fundacion: "De Santander nació en 2026. La fundó Ivan Rueda.",
} as const;

export const MISION_VISION = [
  { id: "mision", antetitulo: "Misión", texto: "Acercar el café santandereano a todo Colombia, mostrando de qué provincia y municipio viene cada uno, para que elijas sabiendo qué vas a encontrar." },
  { id: "vision", antetitulo: "Visión", texto: "Que cualquier persona en Colombia, en su casa o en su negocio, encuentre café santandereano con su origen claro." },
] as const;

export const TEXTOS_VALORES = { antetitulo: "Valores", titular: "Lo que nos", remate: "guía" } as const;

export const VALORES = [
  { titulo: "Origen claro", texto: "Cada café dice su provincia y su municipio. Si no tenemos un dato, no lo publicamos." },
  { titulo: "Honestidad", texto: "Contamos solo lo que podemos demostrar. Somos una tienda, no una finca ni un tostadero: vendemos cada café tal como lo empaca su fabricante." },
  { titulo: "Cercanía", texto: "Te hablamos claro y de tú. Si tienes una duda, escríbenos." },
  { titulo: "Orgullo sin folclor", texto: "Santander tiene mucho que mostrar y lo mostramos con datos, no con adjetivos." },
  { titulo: "Compra sin fricción", texto: "Elegir, pedir y recibir debe ser fácil, también desde el celular y con una mano." },
] as const;

export const TEXTOS_ADN = {
  antetitulo: "ADN de marca",
  titular: "Cómo somos",
  remate: "y cómo hablamos",
  introduccion: "Somos exploradores con raíces: nos mueve conocer las provincias de Santander y contarte de cuál viene cada café.",
  rasgos: [
    { nombre: "Claro y concreto", texto: "nombramos provincia, municipio, altitud, variedad y proceso." },
    { nombre: "Cercano", texto: "te tuteamos; con los negocios hablamos de usted." },
    { nombre: "Didáctico", texto: "explicamos sin complicar." },
    { nombre: "Honesto", texto: "nada que no podamos demostrar." },
  ],
  tituloHacemos: "Lo que hacemos",
  tituloNoHacemos: "Lo que no hacemos",
  noHacemos: ["No cultivamos, tostamos, molemos ni empacamos.", "No publicamos datos que no podamos respaldar."],
} as const;

/** «Lo que hacemos»: la ciudad de despacho sale de `ciudad_despacho` en config.csv (hoy Bucaramanga). */
export const loQueHacemos = (ciudadDespacho: string): string[] => [
  "Reunimos cafés de marcas de Santander.",
  "Mostramos el origen de cada uno.",
  `Despachamos desde ${ciudadDespacho} a todo Colombia.`,
  "Por WhatsApp te confirmamos el total con el envío; la compra queda en firme cuando respondes «ACEPTO».",
];

// Listas cerradas del formulario de cotización (microcopy §11.6). El valor es el identificador interno; el texto del
// formulario y el del mensaje pueden diferir (la presentación «Los dos» dice «Grano entero y molido» en el mensaje).

export const SEGMENTOS = ["hotel", "empresa", "cafeteria", "restaurante", "otro"] as const;
export type Segmento = (typeof SEGMENTOS)[number];
/** «Tipo de negocio» del formulario y del mensaje. «Otro» evita obligar a elegir una categoría falsa. */
export const ETIQUETA_SEGMENTO: Record<Segmento, string> = {
  hotel: "Hotel",
  empresa: "Empresa u oficina",
  cafeteria: "Cafetería",
  restaurante: "Restaurante",
  otro: "Otro",
};

export const PRESENTACIONES_COTIZACION = ["grano", "molido", "ambos", "no-se"] as const;
export type PresentacionCotizacion = (typeof PRESENTACIONES_COTIZACION)[number];
export const ETIQUETA_PRESENTACION: Record<PresentacionCotizacion, string> = {
  grano: "Grano entero",
  molido: "Molido",
  ambos: "Los dos",
  "no-se": "Aún no lo sé",
};
export const ETIQUETA_PRESENTACION_MENSAJE: Record<PresentacionCotizacion, string> = {
  grano: "Grano entero",
  molido: "Molido",
  ambos: "Grano entero y molido",
  "no-se": "Aún no lo sé",
};

export const FRECUENCIAS = ["una-vez", "semana", "quincena", "mes", "no-se"] as const;
export type Frecuencia = (typeof FRECUENCIAS)[number];
export const ETIQUETA_FRECUENCIA: Record<Frecuencia, string> = {
  "una-vez": "Una sola vez",
  semana: "Cada semana",
  quincena: "Cada 15 días",
  mes: "Cada mes",
  "no-se": "Aún no lo sé",
};

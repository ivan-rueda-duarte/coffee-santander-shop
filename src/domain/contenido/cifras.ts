/**
 * Cifras de /mundo-cafe/ («El café santandereano en cifras»). Marca v4.1: toda cifra con fuente y fecha; la que no las tenga
 * no se publica (`cifrasPublicables`). Para agregar, quitar o actualizar una cifra del café, edita CIFRAS_CAFE_SANTANDER.
 * Las del territorio (provincias y municipios) se cuentan de los CSV en `cifrasTerritorio`, nunca se escriben a mano.
 */

export interface FuenteCifra {
  /** Quién publica el dato. */
  autor: string;
  /** Nombre de la página o del documento, que se muestra como cita entre comillas (nunca como titular). */
  pagina?: string;
  url?: string;
  /** Fecha de consulta de una fuente en línea («consultada el …»). */
  consulta?: string;
}

export interface CifraCafe {
  /** Número tal como se muestra (miles con punto: «55.640»; ordinal: «6.º»). */
  valor: string;
  /** Unidad que acompaña al número («hectáreas»). */
  unidad: string;
  /** Línea de contexto bajo el número. */
  etiqueta: string;
  fuente: FuenteCifra;
  /** Fecha o año del dato. */
  fecha: string;
}

/** Fuente del número de municipios: la misma del mapa (src/data/mapa-santander.json, `fuente`). */
export const FUENTE_MUNICIPIOS: FuenteCifra = { autor: "DANE, Marco Geoestadístico Nacional 2018" };
export const FUENTE_PROVINCIAS: FuenteCifra = { autor: "Ordenanza 009 de 2019, Asamblea de Santander" };

/** Comité Departamental de Cafeteros de Santander (FNC). El nombre de su página es una cita: no lo usa la tienda como titular. */
const COMITE_SANTANDER: FuenteCifra = {
  autor: "Comité Departamental de Cafeteros de Santander (FNC)",
  pagina: "Café de Santander",
  url: "https://santander.federaciondecafeteros.org/cafe-de-santander/",
  consulta: "consultada el 1 de diciembre de 2026",
};

/** Cifras del café santandereano (entregadas el 2026-12-01; pendientes del visto bueno final del dueño). */
export const CIFRAS_CAFE_SANTANDER: readonly CifraCafe[] = [
  { valor: "55.640", unidad: "hectáreas", etiqueta: "sembradas en café en 78 de los 87 municipios de Santander", fuente: COMITE_SANTANDER, fecha: "consultada el 1 de diciembre de 2026" },
  { valor: "34.013", unidad: "familias", etiqueta: "cafeteras, en 39.398 fincas", fuente: COMITE_SANTANDER, fecha: "consultada el 1 de diciembre de 2026" },
  { valor: "934.000", unidad: "sacos", etiqueta: "de 60 kg de café tipo exportación producidos en 2024", fuente: COMITE_SANTANDER, fecha: "2024" },
  { valor: "6.º", unidad: "departamento", etiqueta: "en área y en producción de café del país (6,23 % de la producción)", fuente: COMITE_SANTANDER, fecha: "consultada el 1 de diciembre de 2026" },
];

const NUMERALES = ["cero", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"];
const enLetras = (n: number) => NUMERALES[n] ?? String(n);

function unir(items: readonly string[]): string {
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}` : items.join("");
}

/** 7 provincias y 87 municipios, contados de data/provincias.csv y data/municipios.csv. */
export function cifrasTerritorio(provincias: readonly { nombreCorto: string }[], totalMunicipios: number): CifraCafe[] {
  return [
    {
      valor: String(provincias.length),
      unidad: "provincias",
      etiqueta: `La Ordenanza 009 de 2019 organiza Santander en ${enLetras(provincias.length)} provincias: ${unir(provincias.map((p) => p.nombreCorto))}.`,
      fuente: FUENTE_PROVINCIAS,
      fecha: "2019",
    },
    {
      valor: String(totalMunicipios),
      unidad: "municipios",
      etiqueta: "Cada café de la tienda se ubica en su municipio, con su código DIVIPOLA.",
      fuente: FUENTE_MUNICIPIOS,
      fecha: "2018",
    },
  ];
}

/** Solo las cifras con valor, fuente y fecha. */
export const cifrasPublicables = (cifras: readonly CifraCafe[]): CifraCafe[] =>
  cifras.filter((c) => c.valor.trim() && c.valor.trim() !== "0" && c.fuente.autor.trim() && c.fecha.trim());

/** Partes de la línea «Fuente: …» (la UI pone la página entre comillas como cita y la enlaza si hay URL). */
export interface PartesFuente {
  autor: string;
  pagina: string | null;
  url: string | null;
  /** Fecha del dato y consulta, sin repetir lo que ya dice el autor ni la consulta dos veces. Puede ser vacío. */
  cola: string;
}

export function partesFuente(c: CifraCafe): PartesFuente {
  const { autor, pagina, url, consulta } = c.fuente;
  const cola = [autor.includes(c.fecha) ? null : c.fecha, consulta && consulta !== c.fecha ? consulta : null].filter(Boolean).join("; ");
  return { autor, pagina: pagina ?? null, url: url ?? null, cola };
}

/** Texto plano de la línea de fuente (pruebas y lectores): «Fuente: Autor, página “X”, fecha.» */
export function lineaFuente(c: CifraCafe): string {
  const p = partesFuente(c);
  return `Fuente: ${[p.autor, p.pagina && `página “${p.pagina}”`, p.cola || null].filter(Boolean).join(", ")}.`;
}

/** Fuentes en línea (con URL) de las cifras publicadas, sin repetir, para la nota de fuentes de la sección. */
export function fuentesEnLinea(cifras: readonly CifraCafe[]): FuenteCifra[] {
  const vistas = new Map<string, FuenteCifra>();
  for (const c of cifras) if (c.fuente.url && !vistas.has(c.fuente.url)) vistas.set(c.fuente.url, c.fuente);
  return [...vistas.values()];
}

import { unirConO } from "./texto";

// Contenido neto de una bolsa (docs/legal/microcopy-legal.md §10.1, v1.13; LEG-195).
// Por debajo de 1000 g, en gramos («250 g»); desde 1000 g, en kilogramos con coma decimal y sin ceros
// sobrantes («1 kg», «2,5 kg»). Espacio no separable entre cifra y símbolo. Nunca punto de miles en una
// cantidad («2.500 g» es ambiguo) ni toLocaleString. Los valores de máquina (value de radios, claves del
// carrito, columnas precio_<g>g, campos numéricos del JSON-LD) siguen en gramos sin formato.

/** Espacio no separable (U+00A0) entre la cifra y el símbolo. */
export const ESPACIO_NO_SEPARABLE = "\u00A0";

/** «250 g», «500 g», «1 kg», «2,5 kg», «1,25 kg». Solo enteros positivos de gramos. */
export function formatearTamano(gramos: number): string {
  if (!Number.isInteger(gramos) || gramos <= 0) throw new RangeError(`Tamaño de bolsa inválido: ${gramos}`);
  if (gramos < 1000) return `${gramos}${ESPACIO_NO_SEPARABLE}g`;
  // En enteros, para no arrastrar errores de coma flotante: 2500 → "2" + "," + "5".
  const kilos = Math.floor(gramos / 1000);
  const decimales = String(gramos % 1000).padStart(3, "0").replace(/0+$/, "");
  return `${kilos}${decimales ? `,${decimales}` : ""}${ESPACIO_NO_SEPARABLE}kg`;
}

/** Tamaños distintos, de menor a mayor, formateados y unidos con «o»: «250 g, 500 g o 2,5 kg». */
export function listaTamanos(gramos: readonly number[]): string {
  return unirConO([...new Set(gramos)].sort((a, b) => a - b).map(formatearTamano));
}

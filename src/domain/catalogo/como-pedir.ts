import { listaTamanos } from "../comun/contenido-neto";

// «Cómo pedir», paso 1 (microcopy-legal §2 v1.13; revisión legal 2026-11-30, T3; LEG-199).

/**
 * Texto del paso 1 con los tamaños que venden los cafés activos (`gramos`, en cualquier orden y con repetidos):
 * de menor a mayor, con el formateador de contenido neto y «o» antes del último. Sin tamaños, 250 g.
 */
export function textoElegirCafes(gramos: readonly number[]): string {
  const tamanos = listaTamanos(gramos.length ? gramos : [250]);
  return `Los cafés vienen en bolsas de ${tamanos}, en grano o molido, según el café y tal como los empaca su fabricante. Los tamaños, la presentación y el precio de cada café están en su tarjeta y en su ficha.`;
}

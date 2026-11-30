import { formatearMiles } from "./dinero";

// Precio por unidad de medida, PUM (microcopy-legal §10.2 v1.13; revisión 2026-11-30 §3; LEG-194).
// Unidad única para el café: gramo. Valor = precio ÷ gramos, truncado (no redondeado) a dos decimales, con coma
// decimal y punto de miles si llega a 1.000. Se calcula en centavos enteros: floor(precio × 100 / gramos).

/** Centavos por gramo, truncados, con aritmética entera. */
export function centavosPorGramo(precioCop: number, gramos: number): number {
  if (!Number.isSafeInteger(precioCop) || precioCop < 0) throw new RangeError(`Precio inválido para el PUM: ${precioCop}`);
  if (!Number.isSafeInteger(gramos) || gramos <= 0) throw new RangeError(`Gramos inválidos para el PUM: ${gramos}`);
  const centavos = precioCop * 100;
  return (centavos - (centavos % gramos)) / gramos;
}

/** «Gramo a $120,00». Solo junto al precio de una presentación (ficha y tarjeta); nunca en carrito, resumen ni mensaje. */
export function formatearPum(precioCop: number, gramos: number): string {
  const c = centavosPorGramo(precioCop, gramos);
  const pesos = (c - (c % 100)) / 100;
  return `Gramo a $${formatearMiles(pesos)},${String(c % 100).padStart(2, "0")}`;
}

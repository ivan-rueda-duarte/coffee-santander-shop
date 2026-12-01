import { ETIQUETA_MOLIENDA, estaDisponible, type Cafe } from "../catalogo/tipos";
import { formatearTamano } from "../comun/contenido-neto";

/**
 * Cafés que se ofrecen en /negocios/ (P44 a, LEG-208): activos (el catálogo ya solo trae activos) con notificación sanitaria
 * (`nsa` no vacío). Hoteles, restaurantes y cafeterías son establecimientos sujetos a inspección sanitaria: a ellos no se
 * les ofrece por volumen un café sin NSA. En la tienda (/cafes/) la decisión del dueño sobre Arreboles no cambia.
 */
export function cafesParaNegocios(cafes: readonly Cafe[]): Cafe[] {
  return cafes.filter((c) => Boolean(c.nsa?.trim()));
}

/** Opción de las casillas «Cafés de interés». `disponible` false = agotado: la casilla va deshabilitada con su pastilla. */
export interface OpcionCafe {
  slug: string;
  nombre: string;
  disponible: boolean;
}

export const opcionesDeCafes = (cafes: readonly Cafe[]): OpcionCafe[] => cafes.map((c) => ({ slug: c.slug, nombre: c.nombre, disponible: estaDisponible(c) }));

/** Nivel 1 de la tarjeta: tamaños de menor a mayor y presentaciones tal como las entrega el fabricante. */
export const tamanosDeCafe = (c: Pick<Cafe, "presentaciones">): string[] => c.presentaciones.map((p) => formatearTamano(p.gramos));
export const presentacionesDeCafe = (c: Pick<Cafe, "moliendas">): string[] => c.moliendas.map((m) => ETIQUETA_MOLIENDA[m]);

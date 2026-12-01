import type { MetadataRoute } from "next";
import { RUTA_MUNDO_CAFE, RUTA_QUIENES_SOMOS } from "@/domain/contenido/comun";
import { provinciasConCafes } from "@/domain/catalogo/catalogo";
import { cargarCatalogo, decisionNegocios, URL_SITIO } from "./_datos/catalogo";

export const dynamic = "force-static";

// D3 está en /envios/ (LEG-141); /legal/envios-devoluciones/ solo remite allí y no se indexa.
const LEGALES = ["terminos", "privacidad", "vendedor"];

/** Un sitemap exige URLs absolutas: sin NEXT_PUBLIC_SITE_URL queda vacío. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!URL_SITIO) return [];
  const catalogo = await cargarCatalogo();
  // /negocios/ solo cuando existe en el build (LEG-204); en una previsualización tampoco se lista.
  const negocios = decisionNegocios(catalogo.tienda.legal.versionPoliticaDatos);
  const rutas = ["/", "/cafes/", "/envios/", RUTA_QUIENES_SOMOS, RUTA_MUNDO_CAFE, ...(negocios.publicado && negocios.politicaVigente ? ["/negocios/"] : []), ...catalogo.cafes.map((c) => `/cafes/${c.slug}/`), ...provinciasConCafes(catalogo).map((p) => `/provincias/${p.slug}/`), ...LEGALES.map((s) => `/legal/${s}/`)];
  return rutas.map((r) => ({ url: `${URL_SITIO}${r}` }));
}

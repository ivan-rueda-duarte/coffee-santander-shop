import { cache } from "react";
import { obtenerCatalogo, type VistaCatalogo } from "@/application/casos-uso/obtener-catalogo";
import { crearRepositorioContenido } from "@/infrastructure/sanity/contenido-sanity";
import { RepositorioCatalogoCsv } from "@/infrastructure/csv/repositorio-catalogo-csv";
import { finEnvioGratis, promocionActiva } from "@/domain/envio/envio-gratis";
import { fechaDelBuild } from "@/infrastructure/entorno";
import { previsualizarNegocios } from "@/infrastructure/compuerta-negocios";
import { decidirNegocios, type DecisionNegocios } from "@/domain/negocios/publicacion";
import { RUTA_NEGOCIOS, TEXTOS_NAVEGACION_NEGOCIOS } from "@/domain/negocios/textos";
import { cargarLegalDesdeDocs, conLegalDesdeDocs, leerDocsLegalesDesdeDisco } from "@/infrastructure/legal/legal-md";

// Se ejecuta en el build (Server Components). Los repositorios se eligen aquí, en la capa app.
export const repositorioCatalogo = new RepositorioCatalogoCsv();

/**
 * Decisión de publicar /negocios/ (LEG-204) con la versión de la Política ya validada de data/config.csv. next.config.ts decidió
 * lo mismo antes de cargar los datos (para que la ruta exista o no); si no coinciden, el build falla antes de publicar un
 * enlace a una página que no existe, o una página sin enlaces que la declaren.
 */
export const decisionNegocios = cache((versionPoliticaDatos: string): DecisionNegocios => {
  const decision = decidirNegocios(versionPoliticaDatos, previsualizarNegocios());
  const enConfig = process.env.NEGOCIOS_PUBLICADO;
  if (enConfig !== undefined && enConfig !== (decision.publicado ? "si" : "no")) {
    throw new Error(`/negocios/: next.config.ts decidió publicado=${enConfig}, pero data/config.csv (version_politica_datos ${versionPoliticaDatos}) da publicado=${decision.publicado ? "si" : "no"}. Vuelve a ejecutar el build.`);
  }
  return decision;
});

/** Catálogo completo del build. Es lo que reciben los componentes del navegador. */
export const cargarCatalogo = cache(async (): Promise<VistaCatalogo> => {
  const vista = await obtenerCatalogo(repositorioCatalogo);
  // Al navegador solo viaja lo que usa: los municipios que tienen café.
  const conCafe = new Set(vista.cafes.map((c) => c.municipioSlug));
  // Envío gratis por comunas: solo si rige el día del build (envio_gratis_desde ≤ hoy, sin envio_gratis_terminada).
  // Apagada, programada o terminada, la promoción no llega a ninguna página ni a out/ (ni los nombres de las comunas).
  // Terminada (P34 b, §8.6.1), solo llegan sus fechas para el aviso de terminación.
  const hoy = fechaDelBuild();
  const envioGratis = promocionActiva(vista.envios.envioGratis, hoy);
  const fin = finEnvioGratis(vista.envios.envioGratis, hoy);
  return {
    ...vista,
    municipios: vista.municipios.filter((m) => conCafe.has(m.slug)),
    envios: { ...vista.envios, envioGratis, finEnvioGratis: fin },
    ...(decisionNegocios(vista.tienda.legal.versionPoliticaDatos).publicado ? { enlaceNegocios: { href: RUTA_NEGOCIOS, texto: TEXTOS_NAVEGACION_NEGOCIOS.encabezado } } : {}),
  };
});

/**
 * Lo que viaja al navegador (CatalogoProvider). Representante legal, matrícula, área de datos y dirección de notificación solo se publican
 * en /legal/vendedor/ (Server Component): no van en la carga de cada página (minimización, LEG-085).
 */
export const cargarCatalogoNavegador = cache(async (): Promise<VistaCatalogo> => {
  const vista = await cargarCatalogo();
  // P38 = b (2026-11-14): la dirección de notificación judicial solo se publica en /legal/vendedor/.
  return { ...vista, tienda: { ...vista.tienda, vendedor: { ...vista.tienda.vendedor, representanteLegal: null, matriculaMercantil: null, areaDatos: null, direccionNotificacion: null } } };
});

/**
 * Contenido editorial: Sanity si está configurado. Las páginas legales salen SOLO de docs/legal/ (LEG-084, LEG-158),
 * con la versión, la fecha y los valores entre llaves de data/config.csv: Sanity nunca las reemplaza.
 */
export const repositorioContenido = conLegalDesdeDocs(crearRepositorioContenido(), async (seccion) =>
  cargarLegalDesdeDocs(leerDocsLegalesDesdeDisco(), (await cargarCatalogo()).tienda.legal, seccion),
);

export const URL_SITIO = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");

/** Enlace canónico: solo con URL pública configurada (los canónicos relativos no valen para buscadores). */
export const canonica = (ruta: string): string | undefined => (URL_SITIO ? ruta : undefined);

/**
 * Provincias y número de municipios de Santander tal como están en data/provincias.csv y data/municipios.csv (todos, con o sin
 * café). `cargarCatalogo` solo deja los municipios con café; /mundo-cafe/ cuenta el total de los CSV, nunca escrito a mano.
 */
export const cargarTerritorio = cache(async (): Promise<{ provincias: VistaCatalogo["provincias"]; totalMunicipios: number }> => {
  const { provincias, municipios } = await repositorioCatalogo.obtener();
  return { provincias: [...provincias].sort((a, b) => a.orden - b.orden), totalMunicipios: municipios.length };
});

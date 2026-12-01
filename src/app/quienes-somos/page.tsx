import type { Metadata } from "next";
import { TEXTO_WHATSAPP } from "@/domain/contenido/comun";
import { METADATOS_QUIENES_SOMOS } from "@/domain/contenido/quienes-somos";
import { CierreContenido } from "@/ui/componentes/contenido/cierre-contenido";
import { AdnMarca, HeroQuienes, HistoriaQuienes, MisionVision, Valores } from "@/ui/componentes/contenido/secciones-quienes-somos";
import { historiaRespaldo } from "@/ui/componentes/layout/historia-respaldo";
import { canonica, cargarCatalogo } from "../_datos/catalogo";

// docs/diseno/2026-12-01-quienes-somos-mundo-cafe.md §1.1 y §2.1.
export const metadata: Metadata = {
  title: METADATOS_QUIENES_SOMOS.titulo,
  description: METADATOS_QUIENES_SOMOS.descripcion,
  alternates: { canonical: canonica("/quienes-somos/") },
};

export default async function PaginaQuienesSomos() {
  const { cafes, tienda } = await cargarCatalogo();
  return (
    <>
      <HeroQuienes />
      <HistoriaQuienes parrafos={historiaRespaldo(cafes, tienda.ciudadDespacho)} />
      <MisionVision />
      <Valores />
      <AdnMarca ciudadDespacho={tienda.ciudadDespacho} />
      <CierreContenido whatsapp={tienda.whatsapp} textoWhatsapp={TEXTO_WHATSAPP.quienesSomos} />
    </>
  );
}

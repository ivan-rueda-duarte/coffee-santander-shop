import type { Metadata } from "next";
import { TEXTO_WHATSAPP } from "@/domain/contenido/comun";
import { CIFRAS_CAFE_SANTANDER, cifrasPublicables, cifrasTerritorio } from "@/domain/contenido/cifras";
import { lineasHoyEnLaTienda, METADATOS_MUNDO_CAFE, TEXTOS_CIERRE_MUNDO } from "@/domain/contenido/mundo-cafe";
import { CierreContenido } from "@/ui/componentes/contenido/cierre-contenido";
import { DatosSantander, HeroMundo, Preparaciones, Tips } from "@/ui/componentes/contenido/secciones-mundo-cafe";
import { canonica, cargarCatalogo, cargarTerritorio } from "../_datos/catalogo";

// docs/diseno/2026-12-01-quienes-somos-mundo-cafe.md §1.2 y §2.2.
export const metadata: Metadata = {
  title: METADATOS_MUNDO_CAFE.titulo,
  description: METADATOS_MUNDO_CAFE.descripcion,
  alternates: { canonical: canonica("/mundo-cafe/") },
};

export default async function PaginaMundoCafe() {
  const [{ cafes, tienda }, territorio] = await Promise.all([cargarCatalogo(), cargarTerritorio()]);
  // Orden: 7 provincias, 87 municipios (contados de los CSV) y las cifras del café; solo las que tienen fuente y fecha.
  const cifras = cifrasPublicables([...cifrasTerritorio(territorio.provincias, territorio.totalMunicipios), ...CIFRAS_CAFE_SANTANDER]);
  return (
    <>
      <HeroMundo />
      {/* Todos los cafés activos (decisión del dueño del 2026-12-01); sin cafés, el bloque no se muestra. */}
      <DatosSantander cifras={cifras} hoyEnLaTienda={lineasHoyEnLaTienda(cafes)} />
      <Tips />
      <Preparaciones />
      <CierreContenido
        whatsapp={tienda.whatsapp}
        textoWhatsapp={TEXTO_WHATSAPP.mundoCafe}
        titulo={{
          id: "titulo-cierre-mundo",
          nodo: (
            <h2 id="titulo-cierre-mundo" className="display-l text-ink-title max-md:!text-[36px] max-md:!leading-[42px]">
              {TEXTOS_CIERRE_MUNDO.titular} <em className="font-normal">{TEXTOS_CIERRE_MUNDO.remate}</em>
              {TEXTOS_CIERRE_MUNDO.fin}
            </h2>
          ),
        }}
      />
    </>
  );
}

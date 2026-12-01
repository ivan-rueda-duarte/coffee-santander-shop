"use client";

import type { Segmento } from "@/domain/negocios/opciones";
import { Boton } from "../marca/boton";
import { useCotizacion } from "./contexto-cotizacion";

/** Botón de una tarjeta de segmento: preselecciona el tipo de negocio y lleva al formulario (type="button": nada se envía). */
export function BotonSegmento({ segmento, children }: { segmento: Segmento; children: string }) {
  const { elegirSegmento } = useCotizacion();
  return (
    <Boton variante="primario" tamano="sm" className="mt-5 max-sm:w-full" onClick={() => elegirSegmento(segmento)}>
      {children}
    </Boton>
  );
}

/** «Cotizar este café»: marca el café en el formulario y lleva al formulario. */
export function BotonCotizarCafe({ slug, children }: { slug: string; children: string }) {
  const { elegirCafe } = useCotizacion();
  return (
    <Boton variante="primario" tamano="sm" bloque onClick={() => elegirCafe(slug)}>
      {children}
    </Boton>
  );
}

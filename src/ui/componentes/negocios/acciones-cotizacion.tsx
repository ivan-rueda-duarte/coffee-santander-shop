"use client";

import type { Segmento } from "@/domain/negocios/opciones";
import { Boton } from "../marca/boton";
import { useCotizacion } from "./contexto-cotizacion";

// QA-043: sin JavaScript estos botones no hacen nada, así que se ocultan (`noscript:hidden!`; el `!` vence al `display` de `.ds-btn`,
// que no está en una capa). Sin script la página ofrece «Pedir cotización» (ancla a #cotizar) y el bloque <noscript> con
// WhatsApp y correo. No son enlaces a #cotizar porque cambiarían el rol (button → link) que usan las pruebas e2e y el Espacio.

/** Botón de una tarjeta de segmento: preselecciona el tipo de negocio y lleva al formulario (type="button": nada se envía). */
export function BotonSegmento({ segmento, children }: { segmento: Segmento; children: string }) {
  const { elegirSegmento } = useCotizacion();
  return (
    <Boton variante="primario" tamano="sm" className="mt-5 max-sm:w-full noscript:hidden!" onClick={() => elegirSegmento(segmento)}>
      {children}
    </Boton>
  );
}

/** «Cotizar este café»: marca el café en el formulario y lleva al formulario. */
export function BotonCotizarCafe({ slug, children }: { slug: string; children: string }) {
  const { elegirCafe } = useCotizacion();
  return (
    <Boton variante="primario" tamano="sm" bloque className="noscript:hidden!" onClick={() => elegirCafe(slug)}>
      {children}
    </Boton>
  );
}

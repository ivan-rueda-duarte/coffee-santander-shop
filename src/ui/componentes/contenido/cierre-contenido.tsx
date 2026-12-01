import type { ReactNode } from "react";
import { TEXTOS_CIERRE } from "@/domain/contenido/comun";
import { construirEnlace } from "@/domain/pedido/mensaje-whatsapp";
import { BotonEnlace } from "../marca/boton";

/**
 * Cierre de /quienes-somos/ y /mundo-cafe/ (diseño 2026-12-01 §1.5): CTA principal verde al catálogo y, debajo, la consulta
 * por WhatsApp con texto prellenado sin datos personales. El número sale de `whatsapp` en data/config.csv.
 * No es un pedido: el pedido formal sale del carrito con las casillas de términos y datos (LEG-171).
 */
export function CierreContenido({ whatsapp, textoWhatsapp, titulo }: { whatsapp: string; textoWhatsapp: string; titulo?: { id: string; nodo: ReactNode } }) {
  const contenido = (
    <div className="mx-auto max-w-6xl">
      {titulo?.nodo}
      <div className={titulo ? "mt-8" : undefined}>
        <BotonEnlace href={TEXTOS_CIERRE.hrefBoton} variante="primario" tamano="lg" className="max-sm:w-full" data-testid="cta-ver-cafes">
          {TEXTOS_CIERRE.boton}
        </BotonEnlace>
      </div>
      <p className="body mt-6">
        <a
          className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
          href={construirEnlace(whatsapp, textoWhatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="enlace-whatsapp-consulta"
        >
          {TEXTOS_CIERRE.enlaceWhatsapp}
        </a>
      </p>
      <p className="small text-ink-muted">{TEXTOS_CIERRE.aclaracion}</p>
    </div>
  );
  const clases = "border-t border-line bg-surface px-5 py-12 md:px-8 md:py-16";
  return titulo ? (
    <section aria-labelledby={titulo.id} className={clases} data-testid="cierre-contenido">
      {contenido}
    </section>
  ) : (
    <div className={clases} data-testid="cierre-contenido">
      {contenido}
    </div>
  );
}

"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { OpcionCafe } from "@/domain/negocios/cafes";
import { COTIZACION_VACIA, type ValoresCotizacion } from "@/domain/negocios/cotizacion";
import { ETIQUETA_SEGMENTO, type Segmento } from "@/domain/negocios/opciones";

/** Id del titular del formulario: el foco llega ahí desde las tarjetas (diseño §6: no al primer campo, para no abrir el teclado). */
export const ID_TITULO_COTIZACION = "titulo-cotizar";

interface Valor {
  valores: ValoresCotizacion;
  cafes: readonly OpcionCafe[];
  cambiar: (cambios: Partial<ValoresCotizacion>) => void;
  reiniciar: () => void;
  /** Tarjetas de segmento: preselecciona el tipo de negocio y lleva el foco al formulario (opción A, sin URL). */
  elegirSegmento: (segmento: Segmento) => void;
  /** Tarjetas de café: marca el café y lleva el foco al formulario. */
  elegirCafe: (slug: string) => void;
  /** Frase para la región `aria-live` del formulario: lo que acaba de preseleccionarse. */
  anuncio: string;
}

const Contexto = createContext<Valor | null>(null);

function llevarAlFormulario() {
  const titulo = document.getElementById(ID_TITULO_COTIZACION);
  if (!titulo) return;
  // Instantáneo (sin «smooth»): respeta prefers-reduced-motion. El foco va al titular, no al primer campo.
  titulo.scrollIntoView({ block: "start", behavior: "instant" });
  titulo.focus({ preventScroll: true });
}

/**
 * Estado del formulario de cotización, compartido con las tarjetas que lo preseleccionan. Vive solo en memoria: nada va a
 * la URL, a localStorage, a sessionStorage, a history.state ni a la analítica (LEG-214; diseño 2026-12-01 §6, opción A).
 */
export function ProveedorCotizacion({ cafes, children }: { cafes: readonly OpcionCafe[]; children: ReactNode }) {
  const [valores, setValores] = useState<ValoresCotizacion>(COTIZACION_VACIA);
  const [anuncio, setAnuncio] = useState("");

  const cambiar = useCallback((cambios: Partial<ValoresCotizacion>) => setValores((v) => ({ ...v, ...cambios })), []);
  const reiniciar = useCallback(() => {
    setValores(COTIZACION_VACIA);
    setAnuncio("");
  }, []);
  const elegirSegmento = useCallback((segmento: Segmento) => {
    setValores((v) => ({ ...v, segmento }));
    setAnuncio(`Tipo de negocio: ${ETIQUETA_SEGMENTO[segmento]}`);
    llevarAlFormulario();
  }, []);
  const elegirCafe = useCallback(
    (slug: string) => {
      setValores((v) => (v.cafes.includes(slug) ? v : { ...v, cafes: [...v.cafes, slug] }));
      setAnuncio(`Café de interés: ${cafes.find((c) => c.slug === slug)?.nombre ?? slug}`);
      llevarAlFormulario();
    },
    [cafes],
  );

  const valor = useMemo<Valor>(() => ({ valores, cafes, cambiar, reiniciar, elegirSegmento, elegirCafe, anuncio }), [valores, cafes, cambiar, reiniciar, elegirSegmento, elegirCafe, anuncio]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useCotizacion(): Valor {
  const v = useContext(Contexto);
  if (!v) throw new Error("useCotizacion debe usarse dentro de <ProveedorCotizacion>");
  return v;
}

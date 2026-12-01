import { historiaRespaldo } from "./historia-respaldo";
import type { ContenidoHistoria, ContenidoInicio } from "@/application/puertos";
import type { VistaCatalogo } from "@/application/casos-uso/obtener-catalogo";
import Link from "next/link";
import { ANCLA_ENVIO_GRATIS, avisoTerminacion, TEXTOS_ENVIO_GRATIS } from "@/domain/envio/envio-gratis";
import { textoElegirCafes } from "@/domain/catalogo/como-pedir";
import { RUTA_QUIENES_SOMOS, TEXTOS_NAVEGACION_CONTENIDO } from "@/domain/contenido/comun";
import { RUTA_NEGOCIOS, TEXTOS_NAVEGACION_NEGOCIOS } from "@/domain/negocios/textos";
import { BotonEnlace } from "../marca/boton";
import { Antetitulo, BarraAcento } from "../marca/etiquetas";
import { Foto, Franja, Hoja, Textura } from "../marca/superficies";

/** Titular Fraunces con una sola palabra o frase de remate en itálica 400. */
export function Titular({
  nivel: Nivel = "h2",
  id,
  antes,
  remate,
  className,
}: {
  nivel?: "h1" | "h2";
  /** Destino del aria-labelledby de la sección (M5). */
  id?: string;
  antes: string;
  remate?: string | null;
  className?: string;
}) {
  return (
    <Nivel id={id} className={className}>
      {antes}
      {remate && (
        <>
          {" "}
          <em className="font-normal">{remate}</em>
        </>
      )}
    </Nivel>
  );
}

export function Portada({ catalogo, contenido }: { catalogo: VistaCatalogo; contenido: ContenidoInicio | null }) {
  const n = catalogo.cafes.length;
  const bajada =
    contenido?.bajada ??
    // Modelo C (docs/legal/microcopy-legal.md §2): tienda de café de otras marcas; no se presenta como marca.
    (n > 0
      ? "Café de origen de provincias de Santander. Elige tu provincia y pide por WhatsApp."
      : "Por ahora no tenemos café disponible. Escríbenos por WhatsApp y te avisamos cuando haya.");

  return (
    <div data-theme="dark">
      <Textura trama="oscuro" como="section" aria-labelledby="titulo-portada" className="relative overflow-hidden bg-surface text-ink">
        <Hoja className="hoja-portada" />
        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-16 md:px-8 md:pb-32 md:pt-24">
          <Antetitulo>Café de origen · Santander</Antetitulo>
          <Titular
            nivel="h1"
            id="titulo-portada"
            antes={contenido?.titular ?? "El café que crece entre cañones y"}
            remate={contenido ? contenido.remate : "montañas de Santander"}
            className="display-xl mt-4 max-w-3xl text-ink-title max-md:!text-[40px] max-md:!leading-[46px]"
          />
          <p className="body-l mt-5 max-w-xl text-ink-muted">{bajada}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BotonEnlace href="#catalogo" variante="oro" tamano="lg">
              {contenido?.textoBoton ?? "Ver cafés"}
            </BotonEnlace>
          </div>
        </div>
      </Textura>
      <Franja />
    </div>
  );
}

const textoPasos = (catalogo: VistaCatalogo, contenido: ContenidoInicio | null) => {
  if (contenido && contenido.comoPedir.length) return contenido.comoPedir;
  const { tienda } = catalogo;
  // Textos de microcopy §2 («Cómo pedir», pasos 1 a 3), ajustados a D1 §3 y §7 de la 1.0 (LEG-165): sin «grano entero» ni medios del CSV.
  // Paso 1: T3 de la v1.13 (LEG-199), con los tamaños que venden los cafés activos.
  return [
    { titulo: "Elige tus cafés", texto: textoElegirCafes(catalogo.cafes.flatMap((c) => c.presentaciones.map((p) => p.gramos))) },
    { titulo: "Envía el pedido por WhatsApp", texto: "Completas tus datos de envío y se abre WhatsApp con tu solicitud de compra ya escrita. Con ese mensaje nos pides el pedido; queda en firme cuando aceptas el total en el chat." },
    { titulo: "Confirmamos envío y pago", texto: `Despachamos desde ${tienda.ciudadDespacho} a todo Colombia. Ves el envío en tu carrito; si hay que cotizarlo, te lo confirmamos antes de que pagues. Pagas por transferencia bancaria o por Bre-B después de aceptar el total.` },
  ];
};

export function ComoPedir({ catalogo, contenido }: { catalogo: VistaCatalogo; contenido: ContenidoInicio | null }) {
  const pasos = textoPasos(catalogo, contenido);
  return (
    <section id="pedir" aria-labelledby="titulo-pedir" className="scroll-mt-20 border-t border-line bg-surface px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Antetitulo>Tres pasos</Antetitulo>
        <Titular id="titulo-pedir" antes="Cómo" remate="pedir" className="display-l mt-3 text-ink-title max-md:!text-[36px] max-md:!leading-[42px]" />
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {pasos.slice(0, 3).map((p, i) => (
            <li key={p.titulo}>
              <BarraAcento />
              <p className="stat mt-4 text-ink-title" aria-hidden="true">{i + 1}</p>
              <h3 className="h3 mt-2 text-ink-title">{p.titulo}</h3>
              <p className="body mt-2 text-ink-muted">{p.texto}</p>
            </li>
          ))}
        </ol>
        {/* Diseño 2026-11-09 §6 y microcopy §8.6: una línea, sin caja, solo con la promoción vigente. No depende de Sanity. */}
        {/* Terminada (microcopy §8.6.1): el aviso va en el mismo lugar y con el mismo estilo del anuncio, sin caja ni color de alerta. */}
        {(catalogo.envios.envioGratis || catalogo.envios.finEnvioGratis?.avisoVisible) && (
          <p className="small mt-10 max-w-2xl text-ink" data-testid="anuncio-envio-gratis-inicio">
            {catalogo.envios.envioGratis ? TEXTOS_ENVIO_GRATIS.anuncio : avisoTerminacion(catalogo.envios.finEnvioGratis!)}{" "}
            <Link className="inline-block py-1 font-semibold underline underline-offset-4" href={`/envios/#${ANCLA_ENVIO_GRATIS}`}>
              {TEXTOS_ENVIO_GRATIS.enlaceAnuncio}
            </Link>
          </p>
        )}
        <p className="body mt-12 max-w-2xl rounded-lg bg-surface-sunken p-5">
          ¿Compras para tu negocio o necesitas más de {catalogo.tienda.maxCantidad} bolsas de un café?{" "}
          <a className="font-semibold underline underline-offset-4" href={`https://wa.me/${catalogo.tienda.whatsapp}`} target="_blank" rel="noopener noreferrer">
            Escríbenos por WhatsApp
          </a>{" "}
          y armamos el pedido contigo.
        </p>
      </div>
    </section>
  );
}

/**
 * Bloque breve del inicio hacia /negocios/ (microcopy §11.9; diseño 2026-12-01 §7): tinte arcilla, sin foto y sin CTA primario
 * (el CTA primario del inicio sigue siendo el catálogo). La página decide si lo muestra: solo existe con /negocios/ publicada (LEG-204).
 */
export function BloqueNegocios() {
  return (
    <section aria-labelledby="titulo-negocios-inicio" className="border-t border-line bg-arcilla-50 px-5 py-12 md:px-8 md:py-14" data-theme="light" data-testid="bloque-negocios-inicio">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="max-w-2xl">
          <h2 id="titulo-negocios-inicio" className="h3 text-ink-title">{TEXTOS_NAVEGACION_NEGOCIOS.inicioTitular}</h2>
          <p className="body mt-2 text-ink">{TEXTOS_NAVEGACION_NEGOCIOS.inicioTexto}</p>
        </div>
        <BotonEnlace href={RUTA_NEGOCIOS} variante="origen" className="max-sm:w-full">
          {TEXTOS_NAVEGACION_NEGOCIOS.inicioEnlace}
        </BotonEnlace>
      </div>
    </section>
  );
}

export function Historia({ catalogo, contenido }: { catalogo: VistaCatalogo; contenido: ContenidoHistoria | null }) {
  const parrafos = contenido?.texto.length ? contenido.texto : historiaRespaldo(catalogo.cafes, catalogo.tienda.ciudadDespacho);
  // Solo con pasos reales de Sanity (cada uno cierto para todos los cafés): sin ellos no hay bloque «Del cafetal a la taza».
  const proceso = contenido?.proceso ?? [];
  // Foto de respaldo (LEG-104): texto alternativo neutro y sin crédito mientras no conste su origen.
  const foto = contenido?.foto ?? { url: "/assets/fotografia/cafetal-montana.jpg", alt: "Montañas verdes con cultivos en ladera, un camino de tierra y nubes bajas.", credito: "" };
  return (
    <div data-theme="dark">
      <Textura trama="oscuro" como="section" id="historia" aria-labelledby="titulo-historia" className="scroll-mt-20 bg-surface px-5 py-16 text-ink md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2">
          <div>
            <Antetitulo>Nuestra historia</Antetitulo>
            <Titular id="titulo-historia" antes={contenido?.titular ?? "Santander"} remate={contenido ? contenido.remate : "en cada taza"} className="display-l mt-3 text-ink-title max-md:!text-[36px] max-md:!leading-[42px]" />
            <div className="body-l mt-6 max-w-xl space-y-4 text-ink-muted">
              {parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="body mt-6">
              <Link href={RUTA_QUIENES_SOMOS} className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4" data-testid="enlace-quienes-somos-inicio">
                {TEXTOS_NAVEGACION_CONTENIDO.enlaceHistoriaInicio}
              </Link>
            </p>
            {contenido?.cita && (
              <blockquote className="quote mt-8 max-w-xl text-chicamocha-300">
                «{contenido.cita.texto}»
                {(contenido.cita.autor || contenido.cita.lugar) && (
                  <footer className="caption mt-2 not-italic text-ink-muted">{[contenido.cita.autor, contenido.cita.lugar].filter(Boolean).join(" · ")}</footer>
                )}
              </blockquote>
            )}
          </div>
          <div className="space-y-8">
            {/* Columna derecha de max-w-6xl (1152 px) con gap-12 desde lg; una columna con px-5 / md:px-8 por debajo. Fuera del primer pantallazo: diferida. */}
            <Foto
              src={foto.url}
              alt={foto.alt}
              credito={foto.credito}
              ancho={2000}
              alto={1125}
              tamanos="(min-width: 1216px) 552px, (min-width: 1024px) calc(50vw - 56px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
              className="aspect-[16/10]"
            />
            {proceso.length > 0 && (
              <div>
                <h3 className="h3 text-ink-title">Del cafetal a la taza</h3>
                <ol className="mt-4 divide-y divide-line">
                  {proceso.map((p) => (
                    <li key={p.titulo} className="py-3">
                      <strong className="block text-sm font-extrabold uppercase tracking-widest text-eyebrow">{p.titulo}</strong>
                      <span className="body text-ink-muted">{p.texto}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </Textura>
    </div>
  );
}

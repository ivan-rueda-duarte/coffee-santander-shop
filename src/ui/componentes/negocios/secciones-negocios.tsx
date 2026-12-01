import Link from "next/link";
import type { VistaCatalogo } from "@/application/casos-uso/obtener-catalogo";
import { ETIQUETA_PROCESO, ETIQUETA_TUESTE, estaDisponible, type Cafe } from "@/domain/catalogo/tipos";
import { avisoTerminacion, ANCLA_ENVIO_GRATIS } from "@/domain/envio/envio-gratis";
import { formatearMiles } from "@/domain/comun/dinero";
import { nombresDeVariedades } from "@/domain/marca/variedad";
import { presentacionesDeCafe, tamanosDeCafe } from "@/domain/negocios/cafes";
import {
  ANCLA_PLAZOS_ENVIOS, bajadaHero, BENEFICIOS, notaTopeBolsas, rotuloPresentacion, rotuloTamanos, TARJETAS_SEGMENTO, TEXTOS_CAFES, TEXTOS_ENVIO_NEGOCIOS, TEXTOS_HERO,
  TEXTOS_MUESTRAS, TITULOS_OCULTOS, textoEnvioCiudad, textoPlazosNegocios, textoPreciosIva, textoSinCafes,
} from "@/domain/negocios/textos";
import { formatearWhatsapp } from "@/domain/pedido/mensaje-whatsapp";
import { BotonEnlace } from "../marca/boton";
import { Antetitulo, BarraAcento, DatosTecnicos, Pastilla } from "../marca/etiquetas";
import { BolsaIlustrada, Foto, Hoja, Textura } from "../marca/superficies";
import { Titular } from "../layout/secciones-inicio";
import { BotonCotizarCafe, BotonSegmento } from "./acciones-cotizacion";

/** Foto del hero: la misma del inicio. Su texto alternativo es el de legal (§11.1): sin finca, municipio ni caficultor (LEG-104). */
const FOTO_HERO = "/assets/fotografia/cafetal-montana.jpg";

export function HeroNegocios({ ciudadDespacho }: { ciudadDespacho: string }) {
  return (
    <div data-theme="dark">
      <Textura trama="oscuro" como="section" id="inicio-negocios" aria-labelledby="titulo-negocios" className="relative overflow-hidden bg-surface text-ink">
        <Hoja className="hoja-portada" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:px-8 md:pb-20 md:pt-16 lg:grid-cols-12 lg:gap-12">
          {/* El DOM empieza por el texto (el h1 va primero para lectores de pantalla); en celular la foto se ve arriba (diseño §2.1). */}
          <div className="lg:col-span-7">
            <Antetitulo>{TEXTOS_HERO.antetitulo}</Antetitulo>
            <Titular nivel="h1" id="titulo-negocios" antes={TEXTOS_HERO.titular} remate={TEXTOS_HERO.remate} className="display-l mt-4 max-w-3xl text-ink-title max-md:!text-[40px] max-md:!leading-[46px]" />
            <p className="body-l mt-5 max-w-xl text-ink-muted">{bajadaHero(ciudadDespacho)}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BotonEnlace href="#cotizar" variante="oro" tamano="lg" className="max-sm:w-full">
                {TEXTOS_HERO.cta}
              </BotonEnlace>
              <BotonEnlace href="#cafes" variante="enlace" tamano="lg" className="max-sm:w-full !text-ink">
                {TEXTOS_HERO.enlaceCafes}
              </BotonEnlace>
            </div>
          </div>
          <div className="max-lg:order-first lg:col-span-5">
            <Foto
              src={FOTO_HERO}
              alt={TEXTOS_HERO.altFoto}
              ancho={2000}
              alto={1125}
              tamanos="(min-width: 1216px) 460px, (min-width: 1024px) 40vw, calc(100vw - 40px)"
              prioridad
              className="aspect-[4/3]"
            />
          </div>
        </div>
      </Textura>
    </div>
  );
}

export function Beneficios() {
  return (
    <section aria-labelledby="titulo-beneficios" className="bg-surface px-5 py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 id="titulo-beneficios" className="sr-only">{TITULOS_OCULTOS.beneficios}</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {BENEFICIOS.map((b) => (
            <li key={b.titulo} className="rounded-lg bg-surface-raised p-6">
              <BarraAcento />
              <h3 className="h3 mt-4 text-ink-title">{b.titulo}</h3>
              <p className="body mt-2 text-ink-muted">{b.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Un tinte distinto por segmento, sin dar significado de provincia (diseño §2.3). */
const TINTES = ["bg-menta-50", "bg-arcilla-50", "bg-crema-50", "bg-niebla-100"] as const;

export function Segmentos() {
  return (
    // Banda en tono hondo del pergamino: las tarjetas llevan su propio tinte y sobre menta-50 se perderían (desviación del diseño §2).
    <section id="segmentos" aria-labelledby="titulo-segmentos" className="scroll-mt-20 bg-surface-sunken px-5 py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 id="titulo-segmentos" className="sr-only">{TITULOS_OCULTOS.segmentos}</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TARJETAS_SEGMENTO.map((t, i) => (
            <li key={t.id} className={`flex flex-col rounded-lg p-6 ${TINTES[i % TINTES.length]}`}>
              <h3 className="h3 text-ink-title">{t.titulo}</h3>
              <p className="body mt-3 flex-1 text-ink">{t.texto}</p>
              <BotonSegmento segmento={t.id}>{t.boton}</BotonSegmento>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Tarjeta de café sin carrito ni precios (P46 a, LEG-207): origen, datos, tamaños y dos enlaces. */
function TarjetaCafeNegocios({ cafe }: { cafe: Cafe }) {
  const disponible = estaDisponible(cafe);
  return (
    <article className="ds-card h-full" data-testid="tarjeta-cafe-negocios">
      <div className="ds-card__media">
        {cafe.fotos[0] ? (
          <Foto src={cafe.fotos[0]} alt={cafe.fotoDescripcion ?? cafe.nombre} ancho={600} alto={800} tamanos="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw" redondeada={false} className="absolute inset-0 h-full" />
        ) : (
          <BolsaIlustrada tueste="medio" nombre={cafe.nombre} />
        )}
        {cafe.provincia && <Pastilla variante="region">{cafe.provincia}</Pastilla>}
      </div>
      <div className="ds-card__body">
        <p className="ds-card__origin">{[cafe.municipio, cafe.provincia].filter(Boolean).join(" · ")}</p>
        <h3 className="ds-card__title">{cafe.nombre}</h3>
        {cafe.notasCata.length > 0 && <p className="ds-card__notes">{cafe.notasCata.join(", ")}</p>}
        <p className="ds-card__roast">
          <BarraAcento color="terracota" />
          Tueste {ETIQUETA_TUESTE[cafe.tueste].toLowerCase()}
        </p>
        <DatosTecnicos items={[cafe.marca, cafe.alturaMsnm ? `${formatearMiles(cafe.alturaMsnm)} m` : null, nombresDeVariedades(cafe.variedades), ETIQUETA_PROCESO[cafe.proceso]]} />
        <DatosTecnicos items={[rotuloTamanos(tamanosDeCafe(cafe)), rotuloPresentacion(presentacionesDeCafe(cafe))]} />
        <div className="ds-card__acciones">
          <BotonBorde slug={cafe.slug} />
          {disponible ? <BotonCotizarCafe slug={cafe.slug}>{TEXTOS_CAFES.cotizarEste}</BotonCotizarCafe> : <Pastilla variante="agotado">{TEXTOS_CAFES.agotado}</Pastilla>}
        </div>
      </div>
    </article>
  );
}

/** «Ver precios en la ficha»: enlace con borde terracota (origen), nunca relleno. Los precios viven solo en la ficha. */
function BotonBorde({ slug }: { slug: string }) {
  return (
    <BotonEnlace href={`/cafes/${slug}/`} variante="origen" tamano="sm" bloque>
      {TEXTOS_CAFES.verPrecios}
    </BotonEnlace>
  );
}

export function CafesNegocios({ cafes, maxPorLinea, whatsapp }: { cafes: readonly Cafe[]; maxPorLinea: number; whatsapp: string }) {
  const [antes, numero, despues] = textoSinCafes(formatearWhatsapp(whatsapp));
  return (
    <section id="cafes" aria-labelledby="titulo-cafes-negocios" className="scroll-mt-20 bg-surface px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Antetitulo>{TEXTOS_CAFES.antetitulo}</Antetitulo>
        <Titular id="titulo-cafes-negocios" antes={TEXTOS_CAFES.titular} remate={TEXTOS_CAFES.remate} className="display-l mt-3 text-ink-title max-md:!text-[36px] max-md:!leading-[42px]" />
        <p className="body-l mt-3 max-w-2xl text-ink-muted">{TEXTOS_CAFES.bajada}</p>
        {cafes.length > 0 ? (
          <>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {cafes.map((c) => (
                <li key={c.slug}>
                  <TarjetaCafeNegocios cafe={c} />
                </li>
              ))}
            </ul>
            <p className="body mt-8 max-w-2xl text-ink-muted">{notaTopeBolsas(maxPorLinea)}</p>
          </>
        ) : (
          <p className="body mt-10 max-w-2xl rounded-lg bg-surface-sunken p-5" data-testid="sin-cafes-negocios">
            {antes}
            <a className="font-semibold underline underline-offset-4" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
              {numero}
            </a>
            {despues}
          </p>
        )}
      </div>
    </section>
  );
}

/** Logística: despacho, plazos del CSV, envío gratis solo con la promoción vigente, pago, IVA, factura y documentos. */
export function LogisticaNegocios({ catalogo }: { catalogo: VistaCatalogo }) {
  const { tienda, envios } = catalogo;
  const plazos = textoPlazosNegocios(envios.plazos, tienda.ciudadDespacho);
  const promocion = envios.envioGratis;
  const terminada = !promocion && envios.finEnvioGratis?.avisoVisible ? envios.finEnvioGratis : null;
  return (
    <section id="logistica" aria-labelledby="titulo-logistica" className="scroll-mt-20 bg-arcilla-50 px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Antetitulo>{TEXTOS_ENVIO_NEGOCIOS.antetitulo}</Antetitulo>
        <Titular id="titulo-logistica" antes={TEXTOS_ENVIO_NEGOCIOS.titular} remate={TEXTOS_ENVIO_NEGOCIOS.remate} className="display-l mt-3 text-ink-title max-md:!text-[36px] max-md:!leading-[42px]" />
        <p className="body-l mt-3 max-w-2xl text-ink-muted">{TEXTOS_ENVIO_NEGOCIOS.sinCarrito}</p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div className="ds-stat">
            <p className="ds-stat__num text-ink-title">{tienda.ciudadDespacho}</p>
            <p className="ds-stat__label text-ink">{textoEnvioCiudad(tienda.ciudadDespacho)}</p>
          </div>
          {plazos && (
            <div className="ds-stat ds-stat--verde">
              <p className="ds-stat__num text-ink-title">{TEXTOS_ENVIO_NEGOCIOS.tituloPlazos}</p>
              <p className="ds-stat__label text-ink">
                {plazos}{" "}
                <Link className="inline-block py-1 font-semibold underline underline-offset-4" href={`/envios/#${ANCLA_PLAZOS_ENVIOS}`}>
                  {TEXTOS_ENVIO_NEGOCIOS.enlacePlazos}
                </Link>
              </p>
            </div>
          )}
          {(promocion || terminada) && (
            <div className="ds-stat ds-stat--tierra" data-testid="envio-gratis-negocios">
              <p className="ds-stat__num text-ink-title">{promocion ? TEXTOS_ENVIO_NEGOCIOS.tituloEnvioGratis : TEXTOS_ENVIO_NEGOCIOS.tituloEnvioGratisTerminado}</p>
              <p className="ds-stat__label text-ink">
                {promocion ? TEXTOS_ENVIO_NEGOCIOS.envioGratis : avisoTerminacion(terminada!)}{" "}
                <Link className="inline-block py-1 font-semibold underline underline-offset-4" href={`/envios/#${ANCLA_ENVIO_GRATIS}`}>
                  {TEXTOS_ENVIO_NEGOCIOS.verCondiciones}
                </Link>
              </p>
            </div>
          )}
        </div>

        {/* Salvedad de volumen (LEG-211): en el mismo bloque y con la misma letra que «a todo Colombia». */}
        <p className="body mt-8 max-w-3xl text-ink" data-testid="salvedad-volumen">
          {TEXTOS_ENVIO_NEGOCIOS.salvedadVolumen}
          {promocion ? TEXTOS_ENVIO_NEGOCIOS.salvedadEnvioGratis : ""}
        </p>

        <div className="mt-6 max-w-3xl space-y-3 text-ink-muted">
          <p className="body">{TEXTOS_ENVIO_NEGOCIOS.pago}</p>
          <p className="body">{textoPreciosIva(tienda.ivaTarifa)}</p>
          <p className="body">{TEXTOS_ENVIO_NEGOCIOS.factura}</p>
          <p className="body">{TEXTOS_ENVIO_NEGOCIOS.periodicos}</p>
          <p className="body">
            {TEXTOS_ENVIO_NEGOCIOS.documentosAntes}
            <Link className="font-semibold underline underline-offset-4" href="/legal/terminos/">{TEXTOS_ENVIO_NEGOCIOS.terminos}</Link>
            {TEXTOS_ENVIO_NEGOCIOS.documentosY}
            <Link className="font-semibold underline underline-offset-4" href="/envios/">{TEXTOS_ENVIO_NEGOCIOS.envios}</Link>
            {TEXTOS_ENVIO_NEGOCIOS.documentosDespues}
          </p>
        </div>

        {/* Muestras (§11.4): bolsas cerradas de fábrica; sin «gratis», tamaño ni envío mientras D-33 esté abierto. */}
        <p className="body mt-8 max-w-3xl rounded-lg bg-surface-raised p-5 text-ink" data-testid="bloque-muestras">
          {TEXTOS_MUESTRAS.bloque}
        </p>
      </div>
    </section>
  );
}

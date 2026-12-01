import { MISION_VISION, TEXTOS_ADN, TEXTOS_HERO_QUIENES, TEXTOS_HISTORIA_QUIENES, TEXTOS_VALORES, VALORES, loQueHacemos } from "@/domain/contenido/quienes-somos";
import { Migas } from "../layout/migas";
import { Titular } from "../layout/secciones-inicio";
import { Antetitulo, BarraAcento } from "../marca/etiquetas";
import { Hoja, Textura } from "../marca/superficies";

/** Tamaño de los H2 de sección en celular (mismo ajuste que «Cómo pedir» e «Historia» del inicio). */
const H2 = "display-l mt-3 text-ink-title max-md:!text-[36px] max-md:!leading-[42px]";

/** Hero claro sin foto (no hay foto con autoría confirmada): texto a 7 columnas y la hoja de la marca a la derecha. */
export function HeroQuienes() {
  const t = TEXTOS_HERO_QUIENES;
  return (
    <Textura trama="claro" como="section" aria-labelledby="titulo-quienes" data-theme="light" className="relative overflow-hidden bg-surface text-ink">
      <Hoja className="hoja-portada max-lg:hidden" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pb-14 pt-10 md:px-8 md:pb-20 md:pt-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Migas items={[{ texto: "Inicio", href: "/" }, { texto: t.antetitulo }]} />
          <Antetitulo className="mt-8">{t.antetitulo}</Antetitulo>
          <h1 id="titulo-quienes" className="display-xl mt-4 text-ink-title max-md:!text-[40px] max-md:!leading-[46px]">
            {t.titular} <em className="font-normal">{t.remate}</em> {t.titularFin}
          </h1>
          <p className="body-l mt-5 max-w-xl text-ink-muted">{t.bajada}</p>
        </div>
      </div>
    </Textura>
  );
}

/**
 * Historia en tema oscuro (patrón de «Historia» del inicio). Párrafos 1 y 2: `historiaRespaldo` (variante B de microcopy §2).
 * A la derecha, el espacio de la foto queda como superficie decorativa sin texto: TODO(dato) foto con autor, lugar y permiso
 * (docs/PENDIENTES.md). Solo desde lg, para no dejar un bloque vacío en el celular.
 */
export function HistoriaQuienes({ parrafos }: { parrafos: readonly string[] }) {
  const t = TEXTOS_HISTORIA_QUIENES;
  return (
    <div data-theme="dark">
      <Textura trama="oscuro" como="section" aria-labelledby="titulo-historia-quienes" className="bg-surface px-5 py-16 text-ink md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2">
          <div>
            <Antetitulo>{t.antetitulo}</Antetitulo>
            <Titular id="titulo-historia-quienes" antes={t.titular} remate={t.remate} className={H2} />
            <div className="body-l mt-6 max-w-xl space-y-4 text-ink-muted" data-testid="historia-quienes">
              {[...parrafos, t.modeloC, t.fundacion].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="relative aspect-[16/10] overflow-hidden rounded-lg bg-surface-raised max-lg:hidden">
            <Hoja className="hoja-portada" />
          </div>
        </div>
      </Textura>
    </div>
  );
}

/** Misión y visión: dos tarjetas tintadas (menta y arcilla). El antetítulo es el encabezado de cada tarjeta. */
export function MisionVision() {
  const tintes = ["bg-menta-50", "bg-arcilla-50"];
  return (
    <div className="bg-surface px-5 py-12 md:px-8 md:py-16">
      <ul className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
        {MISION_VISION.map((m, i) => (
          <li key={m.id} className={`rounded-lg p-6 md:p-8 ${tintes[i]}`}>
            <h2 className="overline text-eyebrow">{m.antetitulo}</h2>
            <p className="body-l mt-3 text-ink">{m.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Valores: cinco ítems numerados con barra de acento (patrón de «Cómo pedir»); en escritorio, 3 + 2. */
export function Valores() {
  return (
    <section aria-labelledby="titulo-valores" className="border-t border-line bg-surface px-5 py-12 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Antetitulo>{TEXTOS_VALORES.antetitulo}</Antetitulo>
        <Titular id="titulo-valores" antes={TEXTOS_VALORES.titular} remate={TEXTOS_VALORES.remate} className={H2} />
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {VALORES.map((v, i) => (
            <li key={v.titulo}>
              <BarraAcento />
              <p className="stat mt-4 text-ink-title" aria-hidden="true">{i + 1}</p>
              <h3 className="h3 mt-2 text-ink-title">{v.titulo}</h3>
              <p className="body mt-2 text-ink-muted">{v.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** ADN de marca: rasgos y las dos listas del modelo C («Lo que hacemos» / «Lo que no hacemos»). */
export function AdnMarca({ ciudadDespacho }: { ciudadDespacho: string }) {
  const t = TEXTOS_ADN;
  return (
    <section aria-labelledby="titulo-adn" className="bg-surface-sunken px-5 py-12 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Antetitulo>{t.antetitulo}</Antetitulo>
        <Titular id="titulo-adn" antes={t.titular} remate={t.remate} className={H2} />
        <p className="body-l mt-5 max-w-2xl text-ink">{t.introduccion}</p>
        <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {t.rasgos.map((r) => (
            <li key={r.nombre} className="body text-ink-muted">
              <strong className="font-bold text-ink-title">{r.nombre}:</strong> {r.texto}
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-lg bg-surface-raised p-6">
            <h3 className="h3 text-ink-title">{t.tituloHacemos}</h3>
            <ul className="body mt-3 list-disc space-y-2 pl-5 text-ink">
              {loQueHacemos(ciudadDespacho).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-surface-raised p-6">
            <h3 className="h3 text-ink-title">{t.tituloNoHacemos}</h3>
            <ul className="body mt-3 list-disc space-y-2 pl-5 text-ink">
              {t.noHacemos.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

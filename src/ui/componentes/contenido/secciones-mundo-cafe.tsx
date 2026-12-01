import { fuentesEnLinea, partesFuente, type CifraCafe, type FuenteCifra } from "@/domain/contenido/cifras";
import { ANCLAS_MUNDO_CAFE, PREPARACIONES, TEXTOS_DATOS, TEXTOS_HERO_MUNDO, TEXTOS_PREPARACIONES, TEXTOS_TIPS, type Preparacion } from "@/domain/contenido/mundo-cafe";
import { Migas } from "../layout/migas";
import { Titular } from "../layout/secciones-inicio";
import { Antetitulo, BarraAcento, DatosTecnicos } from "../marca/etiquetas";
import { Textura } from "../marca/superficies";

const H2 = "display-l mt-3 text-ink-title max-md:!text-[36px] max-md:!leading-[42px]";

/** Hero claro con índice de anclas (44 px; en celular se desplaza en horizontal, patrón de la tira de navegación). */
export function HeroMundo() {
  const t = TEXTOS_HERO_MUNDO;
  return (
    <Textura trama="claro" como="section" aria-labelledby="titulo-mundo" data-theme="light" className="relative overflow-hidden bg-surface text-ink">
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-10 md:px-8 md:pb-14 md:pt-14">
        <Migas items={[{ texto: "Inicio", href: "/" }, { texto: t.antetitulo }]} />
        <Antetitulo className="mt-8">{t.antetitulo}</Antetitulo>
        <Titular nivel="h1" id="titulo-mundo" antes={t.titular} remate={t.remate} className="display-xl mt-4 max-w-3xl text-ink-title max-md:!text-[40px] max-md:!leading-[46px]" />
        <p className="body-l mt-5 max-w-xl text-ink-muted">{t.bajada}</p>
        <nav aria-label="Índice" className="mt-8 border-y border-line" data-testid="indice-mundo-cafe">
          <ul className="-mx-3 flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {t.indice.map((i) => (
              <li key={i.ancla}>
                <a href={`#${i.ancla}`} className="small inline-flex min-h-11 items-center whitespace-nowrap px-3 font-semibold! text-ink underline-offset-8 hover:underline focus-visible:-outline-offset-2!">
                  {i.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Textura>
  );
}

/** Aviso para lectores de pantalla en los enlaces que abren otra pestaña. */
const NUEVA_PESTANA = " (se abre en una pestaña nueva)";

/** «Autor, página “X”»: la página es una cita (<cite>), enlazada si la fuente tiene URL. */
function NombreFuente({ fuente }: { fuente: Pick<FuenteCifra, "autor" | "pagina" | "url"> }) {
  const nombre = (
    <>
      {fuente.autor}
      {fuente.pagina && (
        <>
          , página <cite className="not-italic">“{fuente.pagina}”</cite>
        </>
      )}
    </>
  );
  if (!fuente.url) return nombre;
  return (
    <a href={fuente.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
      {nombre}
      <span className="sr-only">{NUEVA_PESTANA}</span>
    </a>
  );
}

/** Patrón «Cifra» de la marca: filete de color + número + línea de contexto + fuente y fecha. */
function Cifra({ cifra }: { cifra: CifraCafe }) {
  const f = partesFuente(cifra);
  return (
    <li className="border-t-4 border-monte-900 pt-4" data-testid="cifra">
      <p className="text-ink-title">
        <span className="stat block">{cifra.valor}</span>
        <span className="h3 block">{cifra.unidad}</span>
      </p>
      <p className="body mt-3 text-ink">{cifra.etiqueta}</p>
      <p className="caption mt-2 text-ink-muted">
        Fuente: <NombreFuente fuente={cifra.fuente} />
        {f.cola && `, ${f.cola}`}.
      </p>
    </li>
  );
}

/**
 * Datos del café santandereano: cifras con fuente y fecha (las demás no llegan aquí), «Hoy en la tienda» generado de los CSV
 * (se oculta sin cafés activos), glosario y nota de fuentes.
 */
export function DatosSantander({ cifras, hoyEnLaTienda }: { cifras: readonly CifraCafe[]; hoyEnLaTienda: readonly string[] }) {
  const t = TEXTOS_DATOS;
  return (
    <section id={ANCLAS_MUNDO_CAFE.datos} aria-labelledby="titulo-datos" className="scroll-mt-20 border-t border-line bg-surface px-5 py-12 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Antetitulo>{t.antetitulo}</Antetitulo>
        <Titular id="titulo-datos" antes={t.titular} remate={t.remate} className={H2} />
        {cifras.length > 0 && (
          <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {cifras.map((c) => (
              <Cifra key={`${c.valor} ${c.unidad}`} cifra={c} />
            ))}
          </ul>
        )}
        {hoyEnLaTienda.length > 0 && (
          <p className="body mt-10 max-w-3xl rounded-lg bg-surface-raised p-5 text-ink" data-testid="hoy-en-la-tienda">
            <strong className="font-bold">{t.hoyEnLaTienda}</strong> {hoyEnLaTienda.join(" ")}
          </p>
        )}
        <div className="mt-12 max-w-3xl">
          <Antetitulo>{t.glosarioAntetitulo}</Antetitulo>
          <h3 className="h3 mt-2 text-ink-title">{t.glosarioTitular}</h3>
          <dl className="mt-4 divide-y divide-line">
            {t.glosario.map((g) => (
              <div key={g.termino} className="py-3">
                <dt className="body inline font-bold text-ink-title">{g.termino}:</dt> <dd className="body inline text-ink-muted">{g.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="caption mt-10 text-ink-muted" data-testid="nota-fuentes">
          {t.notaFuentesInicio};{" "}
          {fuentesEnLinea(cifras).map((f) => (
            <span key={f.url}>
              <NombreFuente fuente={f} />
              {f.consulta && `, ${f.consulta}`};{" "}
            </span>
          ))}
          {t.notaFuentesFin}
        </p>
      </div>
    </section>
  );
}

export function Tips() {
  const t = TEXTOS_TIPS;
  const tintes = ["bg-arenisca-200", "bg-crema-50", "bg-arenisca-200"];
  return (
    <section id={ANCLAS_MUNDO_CAFE.tips} aria-labelledby="titulo-tips" className="scroll-mt-20 border-t border-line bg-surface px-5 py-12 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Antetitulo>{t.antetitulo}</Antetitulo>
        <Titular id="titulo-tips" antes={t.titular} remate={t.remate} className={H2} />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {t.tips.map((tip, i) => (
            <li key={tip.titulo} className={`rounded-lg p-6 ${tintes[i % tintes.length]}`}>
              <h3 className="h3 text-ink-title">{tip.titulo}</h3>
              <p className="body mt-3 text-ink">{tip.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TarjetaPreparacion({ p }: { p: Preparacion }) {
  return (
    <li id={`preparacion-${p.id}`} className="min-w-0 rounded-lg bg-surface-raised p-6 md:p-8" data-testid="tarjeta-preparacion">
      <BarraAcento color="terracota" />
      <h3 className="h3 mt-4 text-ink-title">{p.nombre}</h3>
      {/* Las proporciones son largas: se dejan partir en celular (ds-tag no parte por defecto). */}
      <DatosTecnicos items={[p.proporcion, p.tiempo, p.molienda]} className="mt-2 [&>li]:whitespace-normal!" />
      <ol className="body mt-4 list-decimal space-y-2 pl-6 text-ink marker:font-bold marker:text-ink-title">
        {p.pasos.map((paso) => (
          <li key={paso}>{paso}</li>
        ))}
      </ol>
      {p.nota && <p className="body mt-4 text-ink-muted">{p.nota}</p>}
    </li>
  );
}

/** Cuatro preparaciones, todo visible (≤ 6 pasos, sin acordeón): una columna en celular, dos en escritorio. */
export function Preparaciones() {
  const t = TEXTOS_PREPARACIONES;
  return (
    <section id={ANCLAS_MUNDO_CAFE.preparaciones} aria-labelledby="titulo-preparaciones" className="scroll-mt-20 border-t border-line bg-surface-sunken px-5 py-12 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Antetitulo>{t.antetitulo}</Antetitulo>
        <Titular id="titulo-preparaciones" antes={t.titular} remate={t.remate} className={H2} />
        <p className="body-l mt-5 max-w-2xl text-ink">{t.nota}</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {PREPARACIONES.map((p) => (
            <TarjetaPreparacion key={p.id} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}

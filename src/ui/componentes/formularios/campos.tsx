import Link from "next/link";
import { type ReactNode, type SelectHTMLAttributes } from "react";
import { ANCLA_ENVIO_GRATIS, aplicaAlMunicipio, ayudaCampoComuna, ayudaComunaElegida, comunaCubierta, comunasAlfabeticas, OPCION_OTRA_COMUNA, TEXTOS_ENVIO_GRATIS, type Trato } from "@/domain/envio/envio-gratis";
import type { PromocionEnvioGratis } from "@/domain/envio/tipos";
import divipolaCrudo from "@/data/divipola.json";
import { IconoAlerta, IconoChevron } from "../marca/iconos";

// Piezas de formulario compartidas por el paso Envío del pedido y por el formulario de «Para negocios»: el mismo
// campo, el mismo selector de departamento y municipio y el mismo campo «Comuna» (microcopy §8.2 y §11.6).

interface Departamento {
  codigo: string;
  nombre: string;
  municipios: { codigo: string; nombre: string }[];
}
export const DEPARTAMENTOS = (divipolaCrudo as { departamentos: Departamento[] }).departamentos;

/** Nombre del departamento → código DIVIPOLA («Santander» → «68»), para validar el código postal. */
export const CODIGOS_DEPARTAMENTO: Readonly<Record<string, string>> = Object.fromEntries(DEPARTAMENTOS.map((d) => [d.nombre, d.codigo]));

export const entrada = "mt-1 w-full rounded-md border border-line-strong bg-surface-raised px-3 py-3 text-base text-ink placeholder:text-ink-muted/70 aria-[invalid=true]:border-danger aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-inset aria-[invalid=true]:ring-danger";

/** `entrada` sin margen ni color de texto: el texto visible lo pinta un <span> encima (QA-002). */
const entradaSuperpuesta = `${entrada.replace("mt-1 ", "").replace(" text-ink ", " ").replace(" px-3 ", " pl-4 ")} col-start-1 row-start-1 appearance-none pr-10 text-transparent forced-colors:text-[CanvasText] [&>option]:text-ink`;

/**
 * QA-002 / QA-005: un <select> nativo no parte líneas y corta las opciones largas («Permiso por Protección
 * Temporal (PPT)», «Archipiélago de San Andrés, Providencia y Santa Catalina»). El texto visible lo pinta un
 * <span> (aria-hidden) en la misma celda de la rejilla, que sí parte líneas y da la altura; el select conserva
 * el valor, el foco y la lectura para lectores de pantalla. Como la flecha nativa toma el color del texto
 * (transparente), el select va sin apariencia nativa y la flecha es un IconoChevron. Con colores forzados el
 * span se oculta y se ve el texto nativo del select. Los textos de las opciones no cambian.
 */
export function SelectSuperpuesto({ textoVisible, disabled, children, ...rest }: Omit<SelectHTMLAttributes<HTMLSelectElement>, "className"> & { textoVisible: string }) {
  const tinta = disabled ? "text-ink-muted" : "text-ink";
  return (
    <div className="mt-1 grid">
      <select {...rest} disabled={disabled} className={entradaSuperpuesta}>
        {children}
      </select>
      <span aria-hidden="true" className={`pointer-events-none col-start-1 row-start-1 self-center border border-transparent py-3 pl-4 pr-10 text-base forced-colors:hidden ${tinta}`}>
        {textoVisible}
      </span>
      <IconoChevron width={16} height={16} className={`pointer-events-none col-start-1 row-start-1 mr-3 self-center justify-self-end ${tinta}`} />
    </div>
  );
}

/** `ayudaFija`: la ayuda sigue visible junto al error (cuando trae un enlace que sirve para corregirlo). */
export function Campo({ id, etiqueta, error, ayuda, ayudaFija, opcional, children }: { id: string; etiqueta: string; error?: string; ayuda?: ReactNode; ayudaFija?: boolean; opcional?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold">
        {etiqueta}
        {opcional && <span className="font-medium text-ink-muted"> (opcional)</span>}
      </label>
      {children}
      {ayuda && (!error || ayudaFija) && <p id={`${id}-ayuda`} className="caption mt-1 text-ink-muted">{ayuda}</p>}
      {error && (
        // M9: texto en tinta con ícono; la grana solo en el borde del campo y en el ícono.
        <p id={`${id}-error`} className="ds-error mt-1">
          <IconoAlerta className="ds-error__icon" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}


/**
 * Campo «Comuna» (diseño 2026-11-09 §1; microcopy §8.2): solo con el municipio de la promoción vigente, sin error (es opcional y
 * de lista cerrada). Aparece solo con opacidad (150 ms) y sin transición con prefers-reduced-motion. Solo en memoria: ni
 * navegador, ni URL, ni analítica.
 */
export function CampoComuna({
  valor,
  envioGratis,
  departamento,
  municipio,
  alCambiar,
  trato = "tu",
}: {
  valor: string;
  envioGratis: PromocionEnvioGratis | null;
  departamento: string;
  municipio: string;
  alCambiar: (comuna: string) => void;
  /** «usted» solo en /negocios/ (LEG-223): cambia la primera opción, la ayuda y el desplegable «cómo consultar la comuna» (LEG-230); el pedido sigue en «tú». */
  trato?: Trato;
}) {
  if (!aplicaAlMunicipio(envioGratis, departamento, municipio)) return null;
  const primeraOpcion = trato === "usted" ? TEXTOS_ENVIO_GRATIS.primeraOpcionUsted : TEXTOS_ENVIO_GRATIS.primeraOpcion;
  const comunaElegida = comunaCubierta({ departamento, municipio, comuna: valor }, envioGratis);
  return (
    <div className="motion-safe:transition-opacity motion-safe:duration-150 motion-safe:ease-out motion-safe:starting:opacity-0" data-testid="campo-comuna">
      <Campo
        id="comuna"
        etiqueta={TEXTOS_ENVIO_GRATIS.etiquetaCampo}
        opcional
        ayudaFija
        ayuda={
          <>
            {comunaElegida ? ayudaComunaElegida(comunaElegida, trato) : ayudaCampoComuna(envioGratis, trato)}{" "}
            <Link className="underline underline-offset-4" href={`/envios/#${ANCLA_ENVIO_GRATIS}`} target="_blank" rel="noopener noreferrer">
              {TEXTOS_ENVIO_GRATIS.enlaceCondiciones}
            </Link>
          </>
        }
      >
        <SelectSuperpuesto
          id="comuna"
          name="comuna"
          value={valor}
          aria-describedby="comuna-ayuda"
          onChange={(e) => alCambiar(e.target.value)}
          autoComplete="off"
          textoVisible={comunaElegida ?? (valor === OPCION_OTRA_COMUNA ? TEXTOS_ENVIO_GRATIS.otraComuna : primeraOpcion)}
        >
          <option value="">{primeraOpcion}</option>
          {comunasAlfabeticas(envioGratis).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
          <option value={OPCION_OTRA_COMUNA}>{TEXTOS_ENVIO_GRATIS.otraComuna}</option>
        </SelectSuperpuesto>
      </Campo>
      <details className="caption mt-0 text-ink-muted" data-testid="como-consultar-comuna">
        <summary className="cursor-pointer py-3.5 underline underline-offset-4">{trato === "usted" ? TEXTOS_ENVIO_GRATIS.comoConsultarRotuloUsted : TEXTOS_ENVIO_GRATIS.comoConsultarRotulo}</summary>
        <span className="mt-1 block">{trato === "usted" ? TEXTOS_ENVIO_GRATIS.comoConsultarTextoUsted : TEXTOS_ENVIO_GRATIS.comoConsultarTexto}</span>
      </details>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { avisoPrivacidadCotizacion, casillaCotizacion } from "@/domain/legal/consentimientos";
import { CAMPOS_COTIZACION, validarCotizacion, type CampoCotizacion, type ErroresCotizacion, type ValoresCotizacion } from "@/domain/negocios/cotizacion";
import { construirCorreoCotizacion, construirMensajeCotizacion, enlaceWhatsappCotizacion } from "@/domain/negocios/mensaje-cotizacion";
import {
  ETIQUETA_FRECUENCIA, ETIQUETA_PRESENTACION, ETIQUETA_SEGMENTO, FRECUENCIAS, PRESENTACIONES_COTIZACION, SEGMENTOS,
} from "@/domain/negocios/opciones";
import { MAX_CORREO, MAX_NEGOCIO, MAX_NOMBRE, MAX_VOLUMEN, TEXTOS_ERRORES, TEXTOS_FORMULARIO, TEXTOS_LISTO, TEXTOS_MUESTRAS, textoCopiado, textoCopiadoFallido } from "@/domain/negocios/textos";
import { formatearWhatsapp } from "@/domain/pedido/mensaje-whatsapp";
import { useCatalogo } from "@/ui/hooks/use-catalogo";
import { Campo, CampoComuna, DEPARTAMENTOS, entrada, SelectSuperpuesto } from "../formularios/campos";
import { Boton } from "../marca/boton";
import { Antetitulo, Pastilla } from "../marca/etiquetas";
import { IconoAlerta, IconoCheck, IconoCopiar, IconoWhatsapp } from "../marca/iconos";
import { ID_TITULO_COTIZACION, useCotizacion } from "./contexto-cotizacion";

/** Lo que se abrió en el último clic válido. Solo en memoria: se pierde al recargar (D2 §2; microcopy §11.11). */
interface Solicitud {
  canal: "whatsapp" | "correo";
  texto: string;
  enlace: string;
  /** Datos con los que se armó: si el cliente cambia algo, la copia deja de coincidir y el bloque se retira. */
  firma: string;
}

const entradaCotizacion = `${entrada} scroll-mt-28`;
const casilla = "ds-casilla h-5 w-5 shrink-0 accent-monte-900";

/** Abre WhatsApp o el correo en el mismo gesto del clic (nada asíncrono antes: los navegadores bloquean lo contrario). */
function abrir(enlace: string, canal: Solicitud["canal"]) {
  if (canal === "whatsapp") {
    window.open(enlace, "_blank", "noopener,noreferrer");
    return;
  }
  // `mailto:` por un enlace temporal en el mismo gesto: el navegador entrega el borrador al programa de correo del cliente.
  const a = document.createElement("a");
  a.href = enlace;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function MensajeError({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} className="ds-error mt-1">
      <IconoAlerta className="ds-error__icon" />
      <span>{texto}</span>
    </p>
  );
}

/** Grupo de opciones en píldora: un `fieldset` con su `legend`, un radio real por opción y el error debajo. */
function GrupoPildoras<T extends string>({
  id, leyenda, opciones, valor, error, ayuda, alElegir,
}: {
  id: string;
  leyenda: string;
  opciones: readonly { valor: T; etiqueta: string }[];
  valor: string;
  error?: string;
  ayuda?: string;
  alElegir: (v: T) => void;
}) {
  const descripcion = [error ? `${id}-error` : null, ayuda ? `${id}-ayuda` : null].filter(Boolean).join(" ") || undefined;
  return (
    <fieldset aria-describedby={descripcion} className="min-w-0">
      <legend className="text-sm font-bold">{leyenda}</legend>
      <div className="ds-pildoras mt-2" data-invalido={error ? "true" : undefined}>
        {opciones.map((o) => (
          <label key={o.valor} className="ds-pildora">
            <input id={`${id}-${o.valor}`} type="radio" name={id} value={o.valor} checked={valor === o.valor} onChange={() => alElegir(o.valor)} />
            <IconoCheck className="ds-pildora__check" />
            {o.etiqueta}
          </label>
        ))}
      </div>
      {ayuda && !error && <p id={`${id}-ayuda`} className="caption mt-1 text-ink-muted">{ayuda}</p>}
      <MensajeError id={`${id}-error`} texto={error} />
    </fieldset>
  );
}

/** Id del control al que lleva cada enlace del resumen de errores (el primero de su grupo). */
function idDelCampo(campo: CampoCotizacion, v: ValoresCotizacion, primerCafe: string | undefined): string {
  switch (campo) {
    case "segmento": return `segmento-${SEGMENTOS[0]}`;
    case "municipio": return v.departamento ? "municipio" : "departamento";
    case "cafes": return primerCafe ? `cafe-${primerCafe}` : "cafes-recomendar";
    case "presentacion": return `presentacion-${PRESENTACIONES_COTIZACION[0]}`;
    case "frecuencia": return `frecuencia-${FRECUENCIAS[0]}`;
    default: return campo;
  }
}

export function FormularioCotizacion({ noscript }: { noscript: ReactNode }) {
  const { catalogo } = useCatalogo();
  const { valores, cafes, cambiar, reiniciar, anuncio } = useCotizacion();
  const tienda = catalogo.tienda;
  const envioGratis = catalogo.envios.envioGratis;
  const razonSocial = tienda.vendedor.razonSocial ?? tienda.nombre;
  const correoTienda = tienda.vendedor.correoContacto;
  const whatsapp = formatearWhatsapp(tienda.whatsapp);
  const aviso = avisoPrivacidadCotizacion(tienda.vendedor, whatsapp);
  const casillaDatos = casillaCotizacion(tienda.legal, razonSocial);

  const [errores, setErrores] = useState<ErroresCotizacion>({});
  const [solicitud, setSolicitud] = useState<Solicitud | null>(null);
  const [copiadoDe, setCopiadoDe] = useState<string | null>(null);
  const [copiaFallidaDe, setCopiaFallidaDe] = useState<string | null>(null);
  const [correoLargoDe, setCorreoLargoDe] = useState<string | null>(null);
  const resumen = useRef<HTMLDivElement>(null);
  const detalles = useRef<HTMLDetailsElement>(null);

  // Cualquier cambio en los datos retira el bloque «Solicitud lista», el aviso de copiado y el del correo largo.
  const firma = JSON.stringify(valores);
  const listo = solicitud && solicitud.firma === firma ? solicitud : null;
  const copiado = copiadoDe === firma;
  const copiaFallida = copiaFallidaDe === firma;
  const correoLargo = correoLargoDe === firma;

  const camposConError = CAMPOS_COTIZACION.filter((c) => errores[c]);
  const primerCafe = cafes.find((c) => c.disponible)?.slug;

  /** Cambia valores y limpia el error de los campos tocados. */
  const editar = (cambios: Partial<ValoresCotizacion>, campos: readonly CampoCotizacion[]) => {
    cambiar(cambios);
    if (campos.some((c) => errores[c])) {
      setErrores((e) => {
        const resto = { ...e };
        for (const c of campos) delete resto[c];
        return resto;
      });
    }
  };

  const enviar = (canal: Solicitud["canal"]) => {
    const r = validarCotizacion(valores, { cafes, envioGratis });
    if (!r.ok) {
      // Sin datos completos no se abre nada ni se arma ningún mensaje (los botones nunca están deshabilitados).
      setErrores(r.errores);
      setSolicitud(null);
      requestAnimationFrame(() => resumen.current?.focus());
      return;
    }
    setErrores({});
    const contexto = { nombreTienda: tienda.nombre, legal: tienda.legal };
    if (canal === "whatsapp") {
      const texto = construirMensajeCotizacion(r.datos, contexto);
      const enlace = enlaceWhatsappCotizacion(tienda.whatsapp, texto);
      abrir(enlace, canal);
      setSolicitud({ canal, texto, enlace, firma });
      return;
    }
    if (!correoTienda) return;
    const correo = construirCorreoCotizacion(r.datos, contexto, correoTienda);
    if (correo.demasiadoLargo) {
      // El correo no recorta en silencio (§11.8).
      setCorreoLargoDe(firma);
      return;
    }
    setCorreoLargoDe(null);
    abrir(correo.enlace, canal);
    setSolicitud({ canal, texto: correo.cuerpo, enlace: correo.enlace, firma });
  };

  const copiar = async () => {
    if (!listo) return;
    try {
      await navigator.clipboard.writeText(listo.texto);
      setCopiadoDe(firma);
      setCopiaFallidaDe(null);
    } catch {
      // Sin permiso del portapapeles: se abre el mensaje y se selecciona para copiarlo a mano, y se dice (LEG-224).
      setCopiadoDe(null);
      setCopiaFallidaDe(firma);
      if (detalles.current) detalles.current.open = true;
      const pre = document.getElementById("mensaje-cotizacion");
      if (pre) {
        const rango = document.createRange();
        rango.selectNodeContents(pre);
        const seleccion = window.getSelection();
        seleccion?.removeAllRanges();
        seleccion?.addRange(rango);
      }
    }
  };

  const editarDatos = () => {
    setSolicitud(null);
    requestAnimationFrame(() => document.getElementById("negocio")?.focus());
  };

  const empezarDeNuevo = () => {
    reiniciar();
    setErrores({});
    setSolicitud(null);
    setCopiadoDe(null);
    setCopiaFallidaDe(null);
    setCorreoLargoDe(null);
    requestAnimationFrame(() => document.getElementById(ID_TITULO_COTIZACION)?.focus());
  };

  const props = (campo: "negocio" | "nombre" | "celular" | "correo" | "volumen", ayuda?: boolean) => ({
    id: campo,
    name: campo,
    value: valores[campo],
    className: entradaCotizacion,
    "aria-required": campo === "correo" ? undefined : (true as const),
    "aria-invalid": errores[campo] ? (true as const) : undefined,
    "aria-describedby": errores[campo] ? `${campo}-error` : ayuda ? `${campo}-ayuda` : undefined,
    onChange: (e: { target: { value: string } }) => editar({ [campo]: e.target.value }, [campo]),
  });

  const municipios = DEPARTAMENTOS.find((d) => d.nombre === valores.departamento)?.municipios ?? [];
  const alternarCafe = (slug: string, marcado: boolean) =>
    editar({ cafes: marcado ? [...valores.cafes, slug] : valores.cafes.filter((s) => s !== slug) }, ["cafes"]);

  return (
    <section id="cotizar" aria-labelledby={ID_TITULO_COTIZACION} className="scroll-mt-20 bg-monte-900 px-4 py-16 md:px-8 md:py-24" data-theme="dark">
      <div className="mx-auto max-w-[720px]">
        <Antetitulo>{TEXTOS_FORMULARIO.antetitulo}</Antetitulo>
        {/* tabIndex -1: las tarjetas de segmento y de café llevan el foco aquí, no al primer campo (diseño §6). */}
        <h2 id={ID_TITULO_COTIZACION} tabIndex={-1} className="display-l mt-3 scroll-mt-24 text-ink-title outline-none max-md:!text-[36px] max-md:!leading-[42px]">
          {TEXTOS_FORMULARIO.titular} <em className="font-normal">{TEXTOS_FORMULARIO.remate}</em>
        </h2>
        <p className="body-l mt-3 text-ink-muted">{TEXTOS_FORMULARIO.bajada}</p>

        {noscript}

        {/* Ficha pergamino sobre monte. Tema claro propio: los tokens vuelven a los del pergamino dentro de la ficha. */}
        <div data-theme="light" className="noscript:hidden mt-8 rounded-lg bg-surface-raised p-5 text-ink md:p-8" data-testid="formulario-cotizacion">
          {/* Región `aria-live` de lo que preseleccionan las tarjetas (diseño §2.6, estado vacío). */}
          <p role="status" aria-live="polite" aria-atomic="true" className="sr-only" data-testid="anuncio-preseleccion">
            {anuncio}
          </p>

          {camposConError.length > 0 && (
            // Resumen de errores (§11.7): recibe el foco al aparecer y enlaza cada error con su campo. Ícono + texto + borde: nunca solo color.
            <div ref={resumen} role="alert" tabIndex={-1} className="ds-alerta mb-6" data-testid="resumen-errores">
              <IconoAlerta className="ds-alerta__icon" />
              <div>
                <p className="font-semibold">{TEXTOS_ERRORES.titulo}</p>
                <ul className="mt-1 list-disc pl-5">
                  {camposConError.map((c) => {
                    const id = idDelCampo(c, valores, primerCafe);
                    return (
                      <li key={c}>
                        <a
                          href={`#${id}`}
                          className="underline underline-offset-4"
                          onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(id)?.focus();
                          }}
                        >
                          {errores[c]}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          {/* Sin `action` ni `method`, sin botón de envío y con el envío del navegador anulado: lo escrito nunca va a la URL (LEG-214). */}
          <form noValidate onSubmit={(e) => e.preventDefault()} aria-labelledby={ID_TITULO_COTIZACION} className="grid gap-6">
            <p className="caption text-ink-muted">{TEXTOS_FORMULARIO.obligatorios}</p>

            <Campo id="negocio" etiqueta={TEXTOS_FORMULARIO.negocio} error={errores.negocio}>
              <input {...props("negocio")} type="text" autoComplete="organization" maxLength={MAX_NEGOCIO + 20} />
            </Campo>

            <GrupoPildoras
              id="segmento"
              leyenda={TEXTOS_FORMULARIO.segmento}
              opciones={SEGMENTOS.map((s) => ({ valor: s, etiqueta: ETIQUETA_SEGMENTO[s] }))}
              valor={valores.segmento}
              error={errores.segmento}
              alElegir={(segmento) => editar({ segmento }, ["segmento"])}
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <Campo id="nombre" etiqueta={TEXTOS_FORMULARIO.nombre} error={errores.nombre}>
                <input {...props("nombre")} type="text" autoComplete="name" maxLength={MAX_NOMBRE + 20} />
              </Campo>
              <Campo id="celular" etiqueta={TEXTOS_FORMULARIO.celular} error={errores.celular} ayuda={TEXTOS_FORMULARIO.ayudaCelular}>
                <input {...props("celular", true)} type="tel" inputMode="tel" autoComplete="tel-national" />
              </Campo>
            </div>

            <Campo id="correo" etiqueta={TEXTOS_FORMULARIO.correo} opcional error={errores.correo} ayuda={TEXTOS_FORMULARIO.ayudaCorreo}>
              <input {...props("correo", true)} type="email" autoComplete="email" maxLength={MAX_CORREO + 20} />
            </Campo>

            <div className="grid gap-6 sm:grid-cols-2">
              <Campo id="departamento" etiqueta={TEXTOS_FORMULARIO.departamento}>
                <SelectSuperpuesto
                  id="departamento"
                  name="departamento"
                  value={valores.departamento}
                  aria-required="true"
                  aria-invalid={errores.municipio && !valores.departamento ? true : undefined}
                  autoComplete="address-level1"
                  onChange={(e) => editar({ departamento: e.target.value, municipio: "", comuna: "" }, ["municipio"])}
                  textoVisible={valores.departamento || TEXTOS_FORMULARIO.elijaDepartamento}
                >
                  <option value="">{TEXTOS_FORMULARIO.elijaDepartamento}</option>
                  {DEPARTAMENTOS.map((d) => (
                    <option key={d.codigo} value={d.nombre}>{d.nombre}</option>
                  ))}
                </SelectSuperpuesto>
              </Campo>
              <Campo id="municipio" etiqueta={TEXTOS_FORMULARIO.municipio} error={errores.municipio}>
                <SelectSuperpuesto
                  id="municipio"
                  name="municipio"
                  value={valores.municipio}
                  aria-required="true"
                  aria-invalid={errores.municipio ? true : undefined}
                  aria-describedby={errores.municipio ? "municipio-error" : undefined}
                  autoComplete="address-level2"
                  disabled={municipios.length === 0}
                  onChange={(e) => editar({ municipio: e.target.value, comuna: "" }, ["municipio"])}
                  textoVisible={valores.municipio || (municipios.length ? TEXTOS_FORMULARIO.elijaMunicipio : TEXTOS_FORMULARIO.elijaDepartamento)}
                >
                  <option value="">{municipios.length ? TEXTOS_FORMULARIO.elijaMunicipio : TEXTOS_FORMULARIO.elijaDepartamento}</option>
                  {municipios.map((m) => (
                    <option key={m.codigo} value={m.nombre}>{m.nombre}</option>
                  ))}
                </SelectSuperpuesto>
              </Campo>
            </div>

            {/* Comuna (microcopy §11.6 y §8.2): solo con Bucaramanga y la promoción vigente; se vacía al cambiar de municipio. */}
            <CampoComuna valor={valores.comuna} envioGratis={envioGratis} departamento={valores.departamento} municipio={valores.municipio} alCambiar={(comuna) => cambiar({ comuna })} trato="usted" />

            <fieldset aria-describedby={errores.cafes ? "cafes-error" : "cafes-ayuda"} className="min-w-0" data-testid="grupo-cafes">
              <legend className="text-sm font-bold">{TEXTOS_FORMULARIO.cafes}</legend>
              <p id="cafes-ayuda" className="caption text-ink-muted">{TEXTOS_FORMULARIO.ayudaCafes}</p>
              <div className="mt-2 grid gap-1">
                {cafes.map((c) => (
                  <label key={c.slug} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm aria-disabled:cursor-not-allowed" aria-disabled={c.disponible ? undefined : true}>
                    <input
                      id={`cafe-${c.slug}`}
                      type="checkbox"
                      className={casilla}
                      checked={c.disponible && valores.cafes.includes(c.slug)}
                      disabled={!c.disponible}
                      onChange={(e) => alternarCafe(c.slug, e.target.checked)}
                    />
                    <span>{c.nombre}</span>
                    {!c.disponible && <Pastilla variante="agotado">Agotado</Pastilla>}
                  </label>
                ))}
                <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                  <input id="cafes-recomendar" type="checkbox" className={casilla} checked={valores.recomendar} onChange={(e) => editar({ recomendar: e.target.checked }, ["cafes"])} />
                  <span>{TEXTOS_FORMULARIO.recomienden}</span>
                </label>
              </div>
              <MensajeError id="cafes-error" texto={errores.cafes} />
            </fieldset>

            <GrupoPildoras
              id="presentacion"
              leyenda={TEXTOS_FORMULARIO.presentacion}
              opciones={PRESENTACIONES_COTIZACION.map((p) => ({ valor: p, etiqueta: ETIQUETA_PRESENTACION[p] }))}
              valor={valores.presentacion}
              error={errores.presentacion}
              ayuda={TEXTOS_FORMULARIO.ayudaPresentacion}
              alElegir={(presentacion) => editar({ presentacion }, ["presentacion"])}
            />

            <Campo id="volumen" etiqueta={TEXTOS_FORMULARIO.volumen} error={errores.volumen} ayuda={TEXTOS_FORMULARIO.ayudaVolumen}>
              <textarea {...props("volumen", true)} rows={3} maxLength={MAX_VOLUMEN} />
            </Campo>

            <GrupoPildoras
              id="frecuencia"
              leyenda={TEXTOS_FORMULARIO.frecuencia}
              opciones={FRECUENCIAS.map((f) => ({ valor: f, etiqueta: ETIQUETA_FRECUENCIA[f] }))}
              valor={valores.frecuencia}
              error={errores.frecuencia}
              alElegir={(frecuencia) => editar({ frecuencia }, ["frecuencia"])}
            />

            <div>
              <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold">
                <input id="muestra" type="checkbox" className={casilla} checked={valores.muestra} aria-describedby="muestra-ayuda" onChange={(e) => cambiar({ muestra: e.target.checked })} />
                <span>{TEXTOS_MUESTRAS.casilla}</span>
              </label>
              <p id="muestra-ayuda" className="caption ml-8 text-ink-muted">{TEXTOS_MUESTRAS.ayuda}</p>
            </div>

            {/* Autorización de datos: sin marcar, antes del aviso de privacidad (revisión legal, «Para disenador-marca»). */}
            <div>
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <input
                  id="autorizacion"
                  type="checkbox"
                  className={`${casilla} mt-1 scroll-mt-28`}
                  checked={valores.autorizacion}
                  aria-required="true"
                  aria-invalid={errores.autorizacion ? true : undefined}
                  aria-describedby={errores.autorizacion ? "autorizacion-error" : undefined}
                  onChange={(e) => editar({ autorizacion: e.target.checked }, ["autorizacion"])}
                />
                <span>
                  {casillaDatos[0]}
                  <Link className="font-semibold underline underline-offset-4" href="/legal/privacidad/" target="_blank" rel="noopener noreferrer">
                    {casillaDatos[1]}
                  </Link>
                  {casillaDatos[2]}
                </span>
              </label>
              <div className="pl-8">
                <MensajeError id="autorizacion-error" texto={errores.autorizacion} />
              </div>
            </div>

            {aviso && (
              <p className="caption text-ink-muted" data-testid="aviso-privacidad-cotizacion">
                {aviso[0]}
                <Link className="underline underline-offset-4" href={aviso[1]} target="_blank" rel="noopener noreferrer">
                  {aviso[1]}
                </Link>
                {aviso[2]}
              </p>
            )}

            {/* Ambos botones siempre activos y con type="button": con datos incompletos no se abre nada y aparece el resumen. */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Boton tamano="lg" className="max-sm:w-full" onClick={() => enviar("whatsapp")}>
                <IconoWhatsapp className="ds-btn__icon" /> {TEXTOS_FORMULARIO.botonWhatsapp}
              </Boton>
              {correoTienda && (
                <Boton variante="secundario" tamano="lg" className="max-sm:w-full" onClick={() => enviar("correo")}>
                  {TEXTOS_FORMULARIO.botonCorreo}
                </Boton>
              )}
            </div>
            {correoLargo && (
              <p role="alert" className="ds-alerta" data-testid="correo-largo">
                <IconoAlerta className="ds-alerta__icon" />
                <span>{TEXTOS_ERRORES.correoLargo}</span>
              </p>
            )}
          </form>

          {listo && (
            <section aria-labelledby="titulo-listo" className="mt-8 rounded-lg bg-surface-sunken p-5 motion-safe:transition-opacity motion-safe:duration-150 motion-safe:starting:opacity-0" data-testid="solicitud-lista">
              <div role="status">
                <h3 id="titulo-listo" className="h3 text-ink-title">{TEXTOS_LISTO.titulo}</h3>
                <p className="body mt-2">{listo.canal === "whatsapp" ? TEXTOS_LISTO.whatsapp : TEXTOS_LISTO.correo}</p>
              </div>
              <p className="small mt-4 font-semibold!">{TEXTOS_LISTO.respaldo}</p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Boton variante="secundario" className="max-sm:w-full" onClick={() => abrir(listo.enlace, listo.canal)}>
                  {TEXTOS_LISTO.volverAbrir}
                </Boton>
                <Boton variante="secundario" className="max-sm:w-full" onClick={copiar}>
                  <IconoCopiar className="ds-btn__icon" /> {TEXTOS_LISTO.copiar}
                </Boton>
              </div>
              {copiado && (
                <p role="status" className="small mt-3 font-semibold!" data-testid="mensaje-copiado">
                  {textoCopiado(whatsapp, correoTienda ?? "")}
                </p>
              )}
              {copiaFallida && (
                <p role="status" className="small mt-3 font-semibold!" data-testid="copia-fallida">
                  {textoCopiadoFallido(whatsapp, correoTienda ?? "")}
                </p>
              )}
              <details ref={detalles} className="mt-4">
                <summary className="cursor-pointer py-2 text-sm font-bold">Ver el mensaje</summary>
                <pre id="mensaje-cotizacion" className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-surface-raised p-4 text-sm">{listo.texto}</pre>
              </details>
              <div className="mt-4 flex flex-col items-start gap-1 sm:flex-row sm:gap-6">
                <Boton variante="enlace" tamano="sm" onClick={editarDatos}>{TEXTOS_LISTO.editar}</Boton>
                <Boton variante="enlace" tamano="sm" onClick={empezarDeNuevo}>{TEXTOS_LISTO.empezar}</Boton>
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}

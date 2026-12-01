"use client";

import { useMemo } from "react";
import { aplicaAlMunicipio } from "@/domain/envio/envio-gratis";
import type { PromocionEnvioGratis } from "@/domain/envio/tipos";
import { DOCUMENTO_OBLIGATORIO, MAX_DOCUMENTO, MAX_INDICACIONES, TIPOS_DOCUMENTO, type FinalidadDocumento, type TipoDocumento } from "@/domain/pedido/envio";
import { TEXTOS_PAGO } from "@/domain/pedido/tienda";
import { Campo, CampoComuna, DEPARTAMENTOS, entrada, SelectSuperpuesto } from "../formularios/campos";

// El flujo del pedido importa estas dos constantes de aquí desde antes de compartir los campos.
export { CODIGOS_DEPARTAMENTO, DEPARTAMENTOS } from "../formularios/campos";

/** Textos exactos de docs/legal/microcopy-legal.md §4.1 y §4.2. */
const ETIQUETA_TIPO_DOCUMENTO: Record<TipoDocumento, string> = {
  CC: "Cédula de ciudadanía",
  CE: "Cédula de extranjería",
  PPT: "Permiso por Protección Temporal (PPT)",
  PAS: "Pasaporte",
};
const AYUDA_DOCUMENTO: Record<"opcional" | FinalidadDocumento, string> = {
  opcional: "Escríbelo solo si quieres la factura electrónica a tu nombre. Si lo dejas vacío, tu pedido sigue igual.",
  guia: "Lo pide la transportadora para generar la guía de tu envío.",
  factura: "Lo necesitamos para la factura electrónica de tu compra.",
};
const VISOR_CODIGO_POSTAL = "https://visor.codigopostal.gov.co/472/visor/";

/** Lo que escribe la persona, sin validar (todo texto). */
export interface ValoresEnvio {
  nombre: string;
  celular: string;
  tipoDocumento: string;
  numeroDocumento: string;
  correo: string;
  departamento: string;
  municipio: string;
  codigoPostal: string;
  direccion: string;
  barrio: string;
  /** "" (sin elegir), OPCION_OTRA_COMUNA o una comuna de la promoción. Solo en memoria: ni navegador, ni URL, ni analítica. */
  comuna: string;
  indicaciones: string;
}

export const ENVIO_VACIO: ValoresEnvio = {
  nombre: "",
  celular: "",
  tipoDocumento: "",
  numeroDocumento: "",
  correo: "",
  departamento: "",
  municipio: "",
  codigoPostal: "",
  direccion: "",
  barrio: "",
  comuna: "",
  indicaciones: "",
};

export function FormularioEnvio({
  valores,
  errores,
  envioGratis,
  alCambiar,
}: {
  valores: ValoresEnvio;
  errores: Record<string, string>;
  /** Promoción de envío gratis vigente (data/), o null: sin ella el campo «Comuna» no existe. */
  envioGratis: PromocionEnvioGratis | null;
  alCambiar: (cambios: Partial<ValoresEnvio>) => void;
}) {
  const documentoObligatorio = DOCUMENTO_OBLIGATORIO !== false;
  // Campo «Comuna» (diseño 2026-11-09 §1; microcopy §8.2): solo con el municipio de la promoción.
  const conComuna = aplicaAlMunicipio(envioGratis, valores.departamento, valores.municipio);
  const municipios = useMemo(() => DEPARTAMENTOS.find((d) => d.nombre === valores.departamento)?.municipios ?? [], [valores.departamento]);
  /** Campos sin «(opcional)» (decisión 2026-11-04). aria-required y no `required`: la validación es propia y sin globos del navegador. */
  const obligatorios = new Set<keyof ValoresEnvio>(["nombre", "celular", "departamento", "municipio", "direccion", ...(documentoObligatorio ? (["tipoDocumento", "numeroDocumento"] as const) : [])]);
  /** Atributos comunes del campo, sin clase: los usa `SelectSuperpuesto`, que pone la suya. */
  const propsSelect = (campo: keyof ValoresEnvio, ayuda?: boolean) => ({
    id: campo,
    name: campo,
    value: valores[campo],
    "aria-required": obligatorios.has(campo) ? (true as const) : undefined,
    "aria-invalid": errores[campo] ? (true as const) : undefined,
    "aria-describedby": errores[campo] ? `${campo}-error` : ayuda ? `${campo}-ayuda` : undefined,
    onChange: (e: { target: { value: string } }) => alCambiar({ [campo]: e.target.value }),
  });
  const props = (campo: keyof ValoresEnvio, ayuda?: boolean) => ({ ...propsSelect(campo, ayuda), className: entrada });

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Campo id="nombre" etiqueta="Nombre completo" error={errores.nombre}>
          <input {...props("nombre")} type="text" autoComplete="name" />
        </Campo>
      </div>
      <Campo id="celular" etiqueta="Celular" error={errores.celular} ayuda="Para coordinar la entrega. Ejemplo: 300 123 4567.">
        <input {...props("celular", true)} type="tel" inputMode="tel" autoComplete="tel-national" />
      </Campo>
      <Campo id="correo" etiqueta="Correo" opcional error={errores.correo}>
        <input {...props("correo")} type="email" autoComplete="email" />
      </Campo>
      <Campo id="tipoDocumento" etiqueta="Tipo de documento" opcional={!documentoObligatorio} error={errores.tipoDocumento}>
        <SelectSuperpuesto
          {...propsSelect("tipoDocumento")}
          autoComplete="off"
          textoVisible={TIPOS_DOCUMENTO.includes(valores.tipoDocumento as TipoDocumento) ? ETIQUETA_TIPO_DOCUMENTO[valores.tipoDocumento as TipoDocumento] : "Elige el tipo"}
        >
          <option value="">Elige el tipo</option>
          {TIPOS_DOCUMENTO.map((t) => (
            <option key={t} value={t}>
              {ETIQUETA_TIPO_DOCUMENTO[t]}
            </option>
          ))}
        </SelectSuperpuesto>
      </Campo>
      <Campo id="numeroDocumento" etiqueta="Número de documento" opcional={!documentoObligatorio} error={errores.numeroDocumento} ayuda={AYUDA_DOCUMENTO[DOCUMENTO_OBLIGATORIO || "opcional"]}>
        <input {...props("numeroDocumento", true)} type="text" inputMode={valores.tipoDocumento === "CC" ? "numeric" : "text"} autoComplete="off" maxLength={MAX_DOCUMENTO} autoCapitalize="characters" spellCheck={false} />
      </Campo>
      <Campo id="departamento" etiqueta="Departamento" error={errores.departamento}>
        {/* QA-005: «Archipiélago de San Andrés, Providencia y Santa Catalina» (≈452 px) no cabe en ningún viewport. */}
        <SelectSuperpuesto
          {...propsSelect("departamento")}
          autoComplete="address-level1"
          onChange={(e) => alCambiar({ departamento: e.target.value, municipio: "", comuna: "" })}
          textoVisible={valores.departamento || "Elige el departamento"}
        >
          <option value="">Elige el departamento</option>
          {DEPARTAMENTOS.map((d) => (
            <option key={d.codigo} value={d.nombre}>
              {d.nombre}
            </option>
          ))}
        </SelectSuperpuesto>
      </Campo>
      <Campo id="municipio" etiqueta="Municipio" error={errores.municipio}>
        {/* QA-004: «Primero elige el departamento» (≈247 px) no cabía en el select a 320 px (≈224 px útiles). */}
        <SelectSuperpuesto
          {...propsSelect("municipio")}
          onChange={(e) => alCambiar({ municipio: e.target.value, comuna: "" })}
          autoComplete="address-level2"
          disabled={municipios.length === 0}
          textoVisible={valores.municipio || (municipios.length ? "Elige el municipio" : "Elige el departamento")}
        >
          <option value="">{municipios.length ? "Elige el municipio" : "Elige el departamento"}</option>
          {municipios.map((m) => (
            <option key={m.codigo} value={m.nombre}>
              {m.nombre}
            </option>
          ))}
        </SelectSuperpuesto>
      </Campo>
      {/* Campo «Comuna» (diseño 2026-11-09 §1; microcopy §8.2): solo con el municipio de la promoción. */}
      <CampoComuna valor={valores.comuna} envioGratis={envioGratis} departamento={valores.departamento} municipio={valores.municipio} alCambiar={(comuna) => alCambiar({ comuna })} />
      <Campo
        id="codigoPostal"
        etiqueta="Código postal"
        opcional
        error={errores.codigoPostal}
        ayudaFija
        ayuda={
          <>
            Ayuda a la transportadora a ubicar tu dirección. Si no lo sabes, búscalo en el{" "}
            <a className="underline underline-offset-4" href={VISOR_CODIGO_POSTAL} target="_blank" rel="noopener noreferrer">
              visor de 4-72
            </a>
            .
          </>
        }
      >
        <input {...props("codigoPostal", true)} aria-describedby={errores.codigoPostal ? "codigoPostal-error codigoPostal-ayuda" : "codigoPostal-ayuda"} type="text" inputMode="numeric" autoComplete="postal-code" maxLength={6} />
      </Campo>
      {/* Con «Comuna», la fila es Comuna | Código postal y no hace falta el relleno. */}
      {!conComuna && <div className="hidden sm:block" />}
      <div className="sm:col-span-2">
        <Campo id="direccion" etiqueta="Dirección" error={errores.direccion} ayuda="Calle o carrera, número, apartamento o casa.">
          <input {...props("direccion", true)} type="text" autoComplete="street-address" />
        </Campo>
      </div>
      <Campo id="barrio" etiqueta="Barrio" opcional error={errores.barrio}>
        <input {...props("barrio")} type="text" />
      </Campo>
      <div className="hidden sm:block" />
      <div className="sm:col-span-2">
        <Campo id="indicaciones" etiqueta="Indicaciones para la entrega" opcional error={errores.indicaciones} ayuda={`${valores.indicaciones.length} de ${MAX_INDICACIONES} caracteres`}>
          <textarea {...props("indicaciones", true)} rows={3} maxLength={MAX_INDICACIONES + 50} />
        </Campo>
      </div>

      {/* LEG-144: la forma de pago ya no es un campo (solo transferencia o Bre-B). Texto exacto de D5 §6.3. */}
      <div className="sm:col-span-2" data-testid="texto-pago">
        <p className="text-sm font-bold">Pago</p>
        <p className="caption text-ink-muted">{TEXTOS_PAGO.formulario}</p>
      </div>
    </div>
  );
}

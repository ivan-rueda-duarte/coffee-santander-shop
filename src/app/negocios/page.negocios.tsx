import type { Metadata } from "next";
import Link from "next/link";
import { cafesParaNegocios, opcionesDeCafes } from "@/domain/negocios/cafes";
import { largoMaximoMensaje } from "@/domain/negocios/mensaje-cotizacion";
import { METADATOS_NEGOCIOS, TEXTOS_HERO } from "@/domain/negocios/textos";
import { avisoPrivacidadCotizacion } from "@/domain/legal/consentimientos";
import { formatearWhatsapp, LIMITE_MENSAJE } from "@/domain/pedido/mensaje-whatsapp";
import { FormularioCotizacion } from "@/ui/componentes/negocios/formulario-cotizacion";
import { ProveedorCotizacion } from "@/ui/componentes/negocios/contexto-cotizacion";
import { Beneficios, CafesNegocios, HeroNegocios, LogisticaNegocios, Segmentos } from "@/ui/componentes/negocios/secciones-negocios";
import { rutaRespaldo } from "@/ui/fotos-responsivas";
import { MANIFIESTO_FOTOS } from "@/ui/manifiesto-fotos";
import { canonica, cargarCatalogo, decisionNegocios, URL_SITIO } from "../_datos/catalogo";

// /negocios/ solo existe en el build cuando next.config.ts la incluye en pageExtensions: Política de datos 1.1 publicada
// o previsualización local (LEG-204; src/domain/negocios/publicacion.ts). Por eso el archivo se llama page.negocios.tsx.

const FOTO_HERO = "/assets/fotografia/cafetal-montana.jpg";

export async function generateMetadata(): Promise<Metadata> {
  const catalogo = await cargarCatalogo();
  const decision = decisionNegocios(catalogo.tienda.legal.versionPoliticaDatos);
  const imagen = URL_SITIO ? `${URL_SITIO}${rutaRespaldo(FOTO_HERO, MANIFIESTO_FOTOS)}` : undefined;
  const { titulo, descripcion, tituloOg } = METADATOS_NEGOCIOS;
  return {
    // `absolute`: el título de legal ya lleva «| De Santander»; sin la plantilla del layout no se repite el nombre.
    title: { absolute: titulo },
    description: descripcion,
    alternates: { canonical: canonica("/negocios/") },
    // Una previsualización (Política aún en 1.0) nunca se indexa. Sin JSON-LD propio (microcopy §11.9, LEG-219).
    robots: decision.politicaVigente ? undefined : { index: false, follow: false },
    openGraph: { title: tituloOg, description: descripcion, type: "website", images: imagen ? [{ url: imagen, alt: TEXTOS_HERO.altFoto }] : undefined },
  };
}

export default async function PaginaNegocios() {
  const catalogo = await cargarCatalogo();
  if (!catalogo.negociosPublicado) throw new Error("/negocios/ se construyó con la compuerta cerrada (LEG-204): next.config.ts no debió incluirla.");
  const { tienda } = catalogo;
  const cafes = cafesParaNegocios(catalogo.cafes);

  // El mensaje de WhatsApp no puede pasar de 2.000 caracteres escribiendo en el formulario: se mide el peor caso con estos cafés.
  const comunaMasLarga = [...(catalogo.envios.envioGratis?.comunas ?? [])].sort((a, b) => b.length - a.length)[0];
  const largo = largoMaximoMensaje(cafes.map((c) => c.nombre), { nombreTienda: tienda.nombre, legal: tienda.legal }, comunaMasLarga);
  if (largo > LIMITE_MENSAJE) {
    throw new Error(`/negocios/: con ${cafes.length} cafés, el peor mensaje de WhatsApp tendría ${largo} caracteres (máximo ${LIMITE_MENSAJE}). Reduce los campos del formulario o el número de cafés.`);
  }

  const whatsapp = formatearWhatsapp(tienda.whatsapp);
  const aviso = avisoPrivacidadCotizacion(tienda.vendedor, whatsapp);
  // Sin JavaScript no hay formulario: solo los enlaces directos, sin texto precargado, y el aviso de privacidad. Sin <form> (microcopy §11.7; LEG-214).
  const sinJavascript = (
    <noscript>
      <div data-theme="light" className="mt-8 space-y-3 rounded-lg bg-surface-raised p-5 text-ink" data-testid="sin-javascript-negocios">
        <p className="body">
          <a className="font-semibold underline underline-offset-4" href={`https://wa.me/${tienda.whatsapp}`}>
            WhatsApp {whatsapp}
          </a>
        </p>
        {tienda.vendedor.correoContacto && (
          <p className="body">
            <a className="font-semibold underline underline-offset-4" href={`mailto:${tienda.vendedor.correoContacto}`}>
              {tienda.vendedor.correoContacto}
            </a>
          </p>
        )}
        {aviso && (
          <p className="caption text-ink-muted">
            {aviso[0]}
            <Link className="underline underline-offset-4" href={aviso[1]}>{aviso[1]}</Link>
            {aviso[2]}
          </p>
        )}
      </div>
    </noscript>
  );

  return (
    <>
      <HeroNegocios ciudadDespacho={tienda.ciudadDespacho} />
      <Beneficios />
      <ProveedorCotizacion cafes={opcionesDeCafes(cafes)}>
        <Segmentos />
        <CafesNegocios cafes={cafes} maxPorLinea={tienda.maxCantidad} whatsapp={tienda.whatsapp} />
        <LogisticaNegocios catalogo={catalogo} />
        <FormularioCotizacion noscript={sinJavascript} />
      </ProveedorCotizacion>
    </>
  );
}

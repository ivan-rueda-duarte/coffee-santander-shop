import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CIFRAS_CAFE_SANTANDER, cifrasTerritorio } from "@/domain/contenido/cifras";
import { TEXTO_WHATSAPP } from "@/domain/contenido/comun";
import { PREPARACIONES } from "@/domain/contenido/mundo-cafe";
import { CierreContenido } from "./cierre-contenido";
import { DatosSantander, HeroMundo, Preparaciones, Tips } from "./secciones-mundo-cafe";
import { AdnMarca, HeroQuienes, HistoriaQuienes, MisionVision, Valores } from "./secciones-quienes-somos";

const PROVINCIAS = ["Comunera", "García Rovira", "Guanentá", "Metropolitana", "Soto Norte", "Vélez", "Yariguíes"].map((nombreCorto) => ({ nombreCorto }));

function referenciasRotas(html: string): string[] {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  return [...html.matchAll(/aria-labelledby="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)).filter((id) => !ids.has(id));
}

const QUIENES = renderToStaticMarkup(
  <>
    <HeroQuienes />
    <HistoriaQuienes parrafos={["P1", "P2"]} />
    <MisionVision />
    <Valores />
    <AdnMarca ciudadDespacho="Bucaramanga" />
    <CierreContenido whatsapp="573001129874" textoWhatsapp={TEXTO_WHATSAPP.quienesSomos} />
  </>,
);

const cifras = [...cifrasTerritorio(PROVINCIAS, 87), ...CIFRAS_CAFE_SANTANDER];
const MUNDO = renderToStaticMarkup(
  <>
    <HeroMundo />
    <DatosSantander cifras={cifras} hoyEnLaTienda={["Café X, Tona, proceso lavado."]} />
    <Tips />
    <Preparaciones />
  </>,
);

describe("/quienes-somos/", () => {
  it("un solo h1 y aria-labelledby válidos", () => {
    expect(QUIENES.match(/<h1\b/g)).toHaveLength(1);
    expect(referenciasRotas(QUIENES)).toEqual([]);
  });

  it("historia: párrafos de respaldo, modelo C y fundación, en ese orden", () => {
    const i = (t: string) => QUIENES.indexOf(t);
    expect(i("P1")).toBeLessThan(i("P2"));
    expect(i("P2")).toBeLessThan(i("No cultivamos, tostamos"));
    expect(i("No cultivamos, tostamos")).toBeLessThan(i("De Santander nació en 2026. La fundó Ivan Rueda."));
  });

  it("CTA verde al catálogo y WhatsApp con el número recibido y el texto sin datos personales", () => {
    expect(QUIENES).toMatch(/<a class="ds-btn ds-btn--primary[^"]*"[^>]*href="\/#catalogo"[^>]*>Ver los cafés<\/a>/);
    expect(QUIENES).toContain(`href="https://wa.me/573001129874?text=${encodeURIComponent(TEXTO_WHATSAPP.quienesSomos)}"`);
    expect(QUIENES).toContain("Es para preguntas. Para pedir, arma tu pedido en la tienda.");
  });

  it("sin [CONFIRMAR] ni «Café de Santander»", () => {
    expect(QUIENES).not.toMatch(/CONFIRMAR|TODO|Café de Santander/);
  });
});

describe("/mundo-cafe/", () => {
  it("un solo h1, aria-labelledby válidos y anclas del índice que existen", () => {
    expect(MUNDO.match(/<h1\b/g)).toHaveLength(1);
    expect(referenciasRotas(MUNDO)).toEqual([]);
    for (const ancla of ["datos", "tips", "preparaciones"]) {
      expect(MUNDO).toContain(`href="#${ancla}"`);
      expect(MUNDO).toContain(`id="${ancla}"`);
    }
  });

  it("muestra las seis cifras, la página de la fuente como cita y el enlace al Comité con aviso de pestaña nueva", () => {
    expect(MUNDO.match(/data-testid="cifra"/g)).toHaveLength(6);
    expect(MUNDO).toContain("<cite class=\"not-italic\">“Café de Santander”</cite>");
    expect(MUNDO).toMatch(/href="https:\/\/santander\.federaciondecafeteros\.org\/cafe-de-santander\/" target="_blank" rel="noopener noreferrer"/);
    expect(MUNDO).toContain("(se abre en una pestaña nueva)");
    // «Café de Santander» solo como cita del nombre de la página de la fuente.
    expect(MUNDO.replaceAll("“Café de Santander”", "")).not.toMatch(/Café de Santander/);
  });

  it("«Hoy en la tienda» se oculta sin cafés; las cifras sin datos, también", () => {
    const vacio = renderToStaticMarkup(<DatosSantander cifras={[]} hoyEnLaTienda={[]} />);
    expect(vacio).not.toContain("hoy-en-la-tienda");
    expect(vacio).not.toContain('data-testid="cifra"');
    expect(MUNDO).toContain("<strong class=\"font-bold\">Hoy en la tienda:</strong> Café X, Tona, proceso lavado.");
  });

  it("cuatro tarjetas de preparación con sus pasos", () => {
    expect(MUNDO.match(/data-testid="tarjeta-preparacion"/g)).toHaveLength(PREPARACIONES.length);
    expect(MUNDO).toContain("Cuatro formas <em");
  });
});

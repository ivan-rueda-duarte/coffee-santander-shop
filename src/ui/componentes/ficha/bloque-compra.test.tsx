import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { crearCafe } from "@/domain/pruebas/fixtures";
import { BloqueCompra } from "./bloque-compra";

vi.mock("../carrito/carrito-provider", () => ({ useCarrito: () => ({ agregar: () => undefined }) }));
vi.mock("@/ui/hooks/use-catalogo", () => ({ useCatalogo: () => ({ catalogo: { tienda: { maxCantidad: 20, ivaTarifa: 5, whatsapp: "573001129874" } } }) }));

/** Las filas de tamaño (radio name="gramos"), en orden: valor, marcada, deshabilitada, clases y contenido de la fila. */
function filasTamano(html: string) {
  const re = /<label class="([^"]*)"><input ([^>]*name="gramos"[^>]*)\/><span class="([^"]*)">(.*?)<\/label>/g;
  return [...html.matchAll(re)].map((m) => ({
    gramos: Number(/value="(\d+)"/.exec(m[2])?.[1]),
    marcada: /checked=""/.test(m[2]),
    deshabilitada: /disabled=""/.test(m[2]),
    label: m[1],
    span: m[3],
    contenido: m[4],
    /** Texto como lo lee un lector de pantalla (sr-only incluido), sin etiquetas. */
    texto: m[4].replace(/<[^>]+>/g, ""),
  }));
}
const contenedor = (html: string) => /<legend[^>]*>Tamaño<\/legend><div class="([^"]*)">/.exec(html)?.[1];
const pres = (gramos: number, precioCop: number, disponible = true) => ({ gramos, precioCop, disponible });
const N = " ";

describe("BloqueCompra: filas de tamaño agotadas (diseño 2026-11-18, media; 2026-11-30 precio por gramo §2)", () => {
  it("agotado parcial: la primera disponible sale marcada; la agotada, deshabilitada, con borde punteado y sin precio ni PUM", () => {
    const cafe = crearCafe({ slug: "cafe-x", nombre: "Café X", presentaciones: [pres(250, 25000, false), pres(500, 50000)] });
    const [p250, p500] = filasTamano(renderToStaticMarkup(<BloqueCompra cafe={cafe} />));
    expect(p250).toMatchObject({ gramos: 250, marcada: false, deshabilitada: true });
    expect(p500).toMatchObject({ gramos: 500, marcada: true, deshabilitada: false });
    expect(p250.label).toBe("group block cursor-not-allowed");
    expect(p250.span).toContain("peer-disabled:border-dashed");
    expect(p250.span).toContain("peer-disabled:border-line-strong");
    expect(p250.span).toContain("peer-disabled:text-ink-muted");
    expect(p250.texto).toBe(`250${N}g, Agotado`);
    expect(p250.contenido).not.toContain("Gramo a");
    expect(p500.texto).toBe(`500${N}g, $50.000, Gramo a $100,00`);
  });

  it("todo agotado: ninguna fila sale marcada, ninguna lleva opacidad y cada una conserva precio y PUM con «Agotado»", () => {
    const cafe = crearCafe({ slug: "cafe-y", nombre: "Café Y", presentaciones: [pres(250, 25000, false), pres(500, 50000, false)] });
    const html = renderToStaticMarkup(<BloqueCompra cafe={cafe} />);
    const filas = filasTamano(html);
    expect(filas).toHaveLength(2);
    expect(filas.every((p) => p.deshabilitada && !p.marcada)).toBe(true);
    expect(html).not.toContain("opacity-80");
    expect(filas.map((f) => f.texto)).toEqual([`250${N}g, Agotado, $25.000, Gramo a $100,00`, `500${N}g, Agotado, $50.000, Gramo a $100,00`]);
  });

  it("todo agotado (LEG-184 alternativa y LEG-186): precio por tamaño, IVA, presentaciones como texto, sin cantidad ni total y aviso con wa.me", () => {
    const cafe = crearCafe({ slug: "cafe-z", nombre: "Café Z", moliendas: ["grano", "molido"], presentaciones: [pres(250, 25000, false), pres(500, 50000, false)] });
    const html = renderToStaticMarkup(<BloqueCompra cafe={cafe} />);
    expect(html).not.toContain("line-through");
    expect(html).toContain('data-testid="leyenda-iva"');
    // Presentaciones como dato, sin radios de molienda.
    expect(html).not.toContain('name="molienda"');
    expect(html).toMatch(/data-testid="presentaciones-agotado"><span class="ds-tag">Grano<\/span><span class="ds-tag">Molido<\/span>/);
    expect(html).toContain('data-testid="ayuda-molienda"');
    // Sin compra simulada.
    expect(html).not.toContain("Cantidad de bolsas");
    expect(html).not.toMatch(/1 × (<span[^>]*>)?250 g/);
    expect(html).not.toContain("Hasta 20 bolsas");
    expect(html).not.toContain('data-testid="plazo-ficha"');
    // Botón «Agotado» deshabilitado y aviso con enlace wa.me sin texto precargado.
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Agotado<\/button>/);
    expect(html).toContain("Este café está agotado por ahora.");
    expect(html).toContain('href="https://wa.me/573001129874"');
    expect(html).toMatch(/>Escríbenos por WhatsApp<\/a> y te avisamos cuando vuelva\./);
  });

  it("agotado parcial: conserva cantidad, total, nota de máximo y plazo; sin aviso de agotado", () => {
    const cafe = crearCafe({ slug: "cafe-w", nombre: "Café W", presentaciones: [pres(250, 25000, false), pres(500, 50000)] });
    const html = renderToStaticMarkup(<BloqueCompra cafe={cafe} />);
    expect(html).toContain("Cantidad de bolsas");
    expect(html).toContain("Hasta 20 bolsas");
    expect(html).toContain('data-testid="plazo-ficha"');
    expect(html).toContain('name="molienda"');
    expect(html).not.toContain('data-testid="aviso-agotado"');
  });

  it("un solo aria-live: la región oculta dice cantidad, tamaño, presentación y total, sin PUM (LEG-203)", () => {
    const cafe = crearCafe({ slug: "cafe-v", nombre: "Café V", presentaciones: [pres(250, 25000)] });
    const html = renderToStaticMarkup(<BloqueCompra cafe={cafe} />);
    expect(html.match(/aria-live=/g)).toHaveLength(1);
    expect(html).toMatch(/<p class="sr-only" aria-live="polite" data-testid="anuncio-compra">1 bolsa de 250 g, grano: \$\s?25\.000<\/p>/);
  });
});

describe("BloqueCompra: filas de tamaño con PUM (diseño 2026-11-30 precio por gramo §2; LEG-194, LEG-195)", () => {
  const casaMartinez = crearCafe({ slug: "cafe-t", nombre: "Café T", presentaciones: [pres(250, 30000), pres(500, 47000), pres(2500, 210000)] });

  it("una columna en celular y dos desde sm, con 1, 2, 3 o 4 tamaños", () => {
    for (const presentaciones of [[pres(250, 30000)], [pres(250, 30000), pres(500, 47000)], casaMartinez.presentaciones, [pres(250, 30000), pres(500, 47000), pres(1000, 90000), pres(2500, 210000)]]) {
      expect(contenedor(renderToStaticMarkup(<BloqueCompra cafe={crearCafe({ slug: "c", nombre: "C", presentaciones })} />))).toBe("grid gap-2 sm:grid-cols-2");
    }
  });

  it("cada fila: tamaño, precio y «Gramo a $…» truncado; nombre accesible con pausas", () => {
    const filas = filasTamano(renderToStaticMarkup(<BloqueCompra cafe={casaMartinez} />));
    expect(filas.map((f) => f.texto)).toEqual([
      `250${N}g, $30.000, Gramo a $120,00`,
      `500${N}g, $47.000, Gramo a $94,00`,
      `2,5${N}kg, $210.000, Gramo a $84,00`,
    ]);
    expect(filas.map((f) => f.gramos)).toEqual([250, 500, 2500]);
  });

  it("clases de la fila según la especificación: sin .ds-tag, ≥ 44 px, borde de línea y estado marcado en verde bosque", () => {
    for (const f of filasTamano(renderToStaticMarkup(<BloqueCompra cafe={casaMartinez} />))) {
      expect(f.label.split(" ")).toEqual(expect.arrayContaining(["group", "block"]));
      expect(f.span).toBe(
        "flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-line bg-surface-raised px-4 py-2 text-ink tabular-nums peer-checked:border-monte-900 peer-checked:bg-monte-900 peer-checked:text-pergamino-50 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-disabled:border-dashed peer-disabled:border-line-strong peer-disabled:bg-transparent peer-disabled:text-ink-muted",
      );
      // PUM en 12 px (text-xs) junto al precio de 14 px (text-sm): 86 %, ≥ 50 %. Gris y pergamino al marcar; nunca oro ni grana.
      expect(f.contenido).toMatch(/<span class="whitespace-nowrap text-sm font-semibold">\$[\d.]+<\/span><span class="sr-only">, <\/span><span class="whitespace-nowrap text-xs font-medium text-ink-muted group-has-\[:checked\]:text-pergamino-50" data-testid="pum">Gramo a \$/);
      expect(f.contenido).not.toMatch(/oro|grana|ahorra|mayorista/i);
    }
  });

  it("los tamaños se escriben «2,5 kg» y «1 kg» y el value del radio sigue en gramos", () => {
    const html = renderToStaticMarkup(<BloqueCompra cafe={crearCafe({ slug: "c", nombre: "C", presentaciones: [pres(1000, 90000), pres(2500, 210000)] })} />);
    expect(html).toContain('value="2500"');
    expect(html).toContain('value="1000"');
    expect(html).not.toMatch(/2\.?500\s?g|1\.?000\s?g/);
    // Caption bajo el total y anuncio con el primer tamaño disponible (1 kg); ninguno lleva PUM.
    expect(html).toContain('1 × <span class="whitespace-nowrap">1 kg</span> · grano');
    expect(html).toMatch(/data-testid="anuncio-compra">1 bolsa de 1 kg, grano: \$\s?90\.000<\/p>/);
    expect(html.match(/Gramo a/g)).toHaveLength(2);
  });

  it("las píldoras de Presentación no cambian: .ds-tag, !px-3 y min-h 44 px", () => {
    const html = renderToStaticMarkup(<BloqueCompra cafe={casaMartinez} />);
    const molienda = [...html.matchAll(/<input [^>]*name="molienda"[^>]*\/><span class="([^"]*)">/g)].map((m) => m[1]);
    expect(molienda.length).toBeGreaterThan(0);
    for (const c of molienda) expect(c.split(" ")).toEqual(expect.arrayContaining(["ds-tag", "!px-3", "min-h-11"]));
  });
});

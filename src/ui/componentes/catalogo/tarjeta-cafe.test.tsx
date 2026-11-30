import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { crearCafe } from "@/domain/pruebas/fixtures";
import { TarjetaCafe } from "./tarjeta-cafe";

vi.mock("../carrito/boton-agregar", () => ({ BotonAgregar: () => <button type="button">Agregar</button> }));

const pres = (gramos: number, precioCop: number, disponible = true) => ({ gramos, precioCop, disponible });
const precio = (html: string) => /<p class="ds-card__price tabular-nums">(.*?)<\/p>/.exec(html)?.[1] ?? "";

// Tarjeta del catálogo: PUM bajo «desde» (diseño 2026-11-30, precio por gramo §3; LEG-194) y tamaños con §10.1 (LEG-195).
describe("TarjetaCafe: precio «desde» con su PUM", () => {
  it("PUM de la misma presentación de «desde» (la más barata), con «Desde» para lectores de pantalla y el «desde» visible oculto", () => {
    const html = renderToStaticMarkup(<TarjetaCafe cafe={crearCafe({ slug: "cafe-a", nombre: "Café A", presentaciones: [pres(250, 23000), pres(500, 40000)] })} />);
    expect(precio(html)).toBe('<span class="sr-only">Desde </span>$23.000<small aria-hidden="true">desde</small><small class="whitespace-nowrap" data-testid="pum">Gramo a $92,00</small>');
  });
  it("con la bolsa de 2,5 kg, «desde» sigue siendo la de 250 g y su PUM ($120,00), no el menor PUM", () => {
    const html = renderToStaticMarkup(<TarjetaCafe cafe={crearCafe({ slug: "cafe-cm", nombre: "Café CM", presentaciones: [pres(250, 30000), pres(500, 47000), pres(2500, 210000)] })} />);
    expect(precio(html)).toContain("$30.000");
    expect(precio(html)).toContain("Gramo a $120,00");
    expect(html.match(/Gramo a/g)).toHaveLength(1);
    // Fila «Tamaños» con el formateador de contenido neto.
    expect(html).toContain("250 g · 500 g · 2,5 kg");
  });
  it("sin precio: «Consultar», sin PUM ni «desde»", () => {
    const html = renderToStaticMarkup(<TarjetaCafe cafe={crearCafe({ slug: "cafe-s", nombre: "Café S", presentaciones: [] })} />);
    expect(precio(html)).toBe("Consultar");
    expect(html).not.toContain("Gramo a");
  });
});

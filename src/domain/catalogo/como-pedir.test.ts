import { describe, expect, it } from "vitest";
import { textoElegirCafes } from "./como-pedir";

// «Cómo pedir», paso 1: T3 de la revisión legal 2026-11-30 (microcopy §2 v1.13; LEG-199).
const sinNbsp = (t: string) => t.replaceAll(" ", " ");
const COLA = ", en grano o molido, según el café y tal como los empaca su fabricante. Los tamaños, la presentación y el precio de cada café están en su tarjeta y en su ficha.";

describe("textoElegirCafes (T3)", () => {
  it("con la bolsa de 2,5 kg en algún café activo: «250 g, 500 g o 2,5 kg»", () => {
    expect(sinNbsp(textoElegirCafes([250, 500, 250, 500, 2500]))).toBe(`Los cafés vienen en bolsas de 250 g, 500 g o 2,5 kg${COLA}`);
  });
  it("sin la bolsa de 2,5 kg (como hoy): «250 g o 500 g»", () => {
    expect(sinNbsp(textoElegirCafes([500, 250, 250, 500]))).toBe(`Los cafés vienen en bolsas de 250 g o 500 g${COLA}`);
  });
  it("con cuatro tamaños usa kg desde 1000 g, y un solo tamaño va sin «o»", () => {
    expect(sinNbsp(textoElegirCafes([2500, 1000, 500, 250]))).toContain("bolsas de 250 g, 500 g, 1 kg o 2,5 kg,");
    expect(sinNbsp(textoElegirCafes([500]))).toContain("bolsas de 500 g,");
  });
  it("cifra y unidad con espacio no separable; nunca «2500 g» ni «2.500 g»", () => {
    const t = textoElegirCafes([250, 2500]);
    expect(t).toContain("2,5 kg");
    expect(t).not.toMatch(/2\.?500\s?g/);
  });
  it("sin cafés conserva el respaldo de 250 g", () => {
    expect(sinNbsp(textoElegirCafes([]))).toContain("bolsas de 250 g,");
  });
});

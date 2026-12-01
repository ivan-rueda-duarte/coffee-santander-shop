import { describe, expect, it } from "vitest";
import { ESPACIO_NO_SEPARABLE, formatearTamano, listaTamanos } from "./contenido-neto";
import { unirConO } from "./texto";

// Contenido neto (microcopy-legal §10.1 v1.13; LEG-195): g por debajo de 1000, kg con coma decimal desde 1000.
const n = (texto: string) => texto.replace(" ", ESPACIO_NO_SEPARABLE);

describe("formatearTamano", () => {
  it.each([
    [250, "250 g"],
    [500, "500 g"],
    [1000, "1 kg"],
    [1500, "1,5 kg"],
    [2500, "2,5 kg"],
    [5000, "5 kg"],
    [1250, "1,25 kg"],
    [1005, "1,005 kg"],
    [80, "80 g"],
  ])("%i → «%s»", (gramos, texto) => {
    expect(formatearTamano(gramos)).toBe(n(texto));
  });
  it("separa cifra y símbolo con espacio no separable (U+00A0), nunca con espacio normal", () => {
    expect(ESPACIO_NO_SEPARABLE).toBe(" ");
    expect(formatearTamano(2500)).toBe("2,5 kg");
    expect(formatearTamano(250)).not.toContain(" ");
  });
  it("nunca usa punto en una cantidad ni «Kg», «kgs» o «kilos»", () => {
    for (const g of [1000, 2500, 5000, 12500]) expect(formatearTamano(g)).toMatch(/^\d+(,\d+)? kg$/);
  });
  it("rechaza lo que no es un entero positivo de gramos", () => {
    for (const malo of [0, -250, 2.5, Number.NaN, Infinity]) expect(() => formatearTamano(malo)).toThrow(RangeError);
  });
});

describe("listaTamanos y unirConO", () => {
  it("ordena de menor a mayor, quita repetidos y une con «o» antes del último", () => {
    expect(listaTamanos([2500, 250, 500, 250])).toBe(`${n("250 g")}, ${n("500 g")} o ${n("2,5 kg")}`);
    expect(listaTamanos([500, 250])).toBe(`${n("250 g")} o ${n("500 g")}`);
    expect(listaTamanos([1000])).toBe(n("1 kg"));
    expect(listaTamanos([])).toBe("");
  });
  it("unirConO", () => {
    expect(unirConO([])).toBe("");
    expect(unirConO(["a"])).toBe("a");
    expect(unirConO(["a", "b"])).toBe("a o b");
    expect(unirConO(["a", "b", "c"])).toBe("a, b o c");
  });
});

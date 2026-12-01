import { describe, expect, it } from "vitest";
import { centavosPorGramo, formatearPum } from "./precio-unidad";

// PUM: microcopy-legal §10.2 (v1.13), revisión 2026-11-30 §3 (LEG-194).
describe("formatearPum", () => {
  it.each([
    [30000, 250, "Gramo a $120,00"],
    [47000, 500, "Gramo a $94,00"],
    [210000, 2500, "Gramo a $84,00"],
    [23000, 250, "Gramo a $92,00"],
    [40000, 500, "Gramo a $80,00"],
  ])("$%i / %i g → «%s» (valores de la revisión legal)", (precio, gramos, texto) => {
    expect(formatearPum(precio, gramos)).toBe(texto);
  });
  it("trunca, no redondea: 25.000 / 300 g = 83,333… → $83,33; 20.000 / 300 g = 66,666… → $66,66", () => {
    expect(formatearPum(25000, 300)).toBe("Gramo a $83,33");
    expect(formatearPum(20000, 300)).toBe("Gramo a $66,66");
    expect(centavosPorGramo(20000, 300)).toBe(6666);
  });
  it("dos decimales siempre, coma decimal y punto de miles desde 1.000", () => {
    expect(formatearPum(1, 250)).toBe("Gramo a $0,00");
    expect(formatearPum(1001, 100)).toBe("Gramo a $10,01");
    expect(formatearPum(1250000, 1000)).toBe("Gramo a $1.250,00");
  });
  it("sin errores de coma flotante en precios grandes", () => {
    expect(centavosPorGramo(999_999_999, 3)).toBe(33_333_333_300);
  });
  it("rechaza precios o gramos que no son enteros válidos", () => {
    for (const [p, g] of [[-1, 250], [2.5, 250], [30000, 0], [30000, -250], [30000, 2.5], [Number.NaN, 250]]) expect(() => formatearPum(p, g)).toThrow(RangeError);
  });
});

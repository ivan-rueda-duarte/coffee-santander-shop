import { describe, expect, it } from "vitest";
import { crearCafe } from "../pruebas/fixtures";
import { cafesParaNegocios, opcionesDeCafes, presentacionesDeCafe, tamanosDeCafe } from "./cafes";

const CON_NSA = crearCafe({ slug: "cafe-con-nsa", nombre: "Café Con NSA", nsa: "NSA-003219-2017" });
const SIN_NSA = crearCafe({ slug: "cafe-sin-nsa", nombre: "Café Sin NSA", nsa: null });
const NSA_VACIA = crearCafe({ slug: "cafe-nsa-vacia", nombre: "Café NSA Vacía", nsa: "  " });

describe("cafesParaNegocios (P44 a, LEG-208)", () => {
  it("solo los cafés con notificación sanitaria", () => {
    expect(cafesParaNegocios([CON_NSA, SIN_NSA, NSA_VACIA]).map((c) => c.slug)).toEqual(["cafe-con-nsa"]);
  });
  it("sin ningún café con NSA, la lista queda vacía", () => {
    expect(cafesParaNegocios([SIN_NSA])).toEqual([]);
  });
});

describe("opcionesDeCafes", () => {
  it("marca como no disponible el café con todas las presentaciones agotadas", () => {
    const agotado = crearCafe({ slug: "a", nombre: "A", nsa: "x", presentaciones: [{ gramos: 250, precioCop: 1000, disponible: false }] });
    expect(opcionesDeCafes([CON_NSA, agotado])).toEqual([
      { slug: "cafe-con-nsa", nombre: "Café Con NSA", disponible: true },
      { slug: "a", nombre: "A", disponible: false },
    ]);
  });
});

describe("datos de la tarjeta", () => {
  it("tamaños y presentaciones con el formato del sitio, sin precios", () => {
    const c = crearCafe({ slug: "g", nombre: "G", presentaciones: [{ gramos: 250, precioCop: 1, disponible: true }, { gramos: 2500, precioCop: 2, disponible: true }], moliendas: ["grano", "molido"] });
    expect(tamanosDeCafe(c)).toEqual(["250 g", "2,5 kg"]);
    expect(presentacionesDeCafe(c)).toEqual(["Grano", "Molido"]);
  });
});

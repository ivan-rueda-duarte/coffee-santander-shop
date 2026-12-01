import { describe, expect, it } from "vitest";
import { compararVersiones, decidirNegocios, errorSalidaNegocios, VERSION_POLITICA_NEGOCIOS } from "./publicacion";

describe("compararVersiones", () => {
  it("compara por número, no por texto", () => {
    expect(compararVersiones("1.0", "1.1")).toBeLessThan(0);
    expect(compararVersiones("1.1", "1.1")).toBe(0);
    expect(compararVersiones("1.10", "1.2")).toBeGreaterThan(0);
    expect(compararVersiones("2", "1.9")).toBeGreaterThan(0);
    expect(compararVersiones("1", "1.0")).toBe(0);
  });
  it("devuelve null con una versión que no es un número", () => {
    expect(compararVersiones("v1.1", "1.1")).toBeNull();
    expect(compararVersiones("", "1.1")).toBeNull();
    expect(compararVersiones("1.1", "borrador")).toBeNull();
  });
});

describe("decidirNegocios (LEG-204)", () => {
  it("con la Política 1.0 no se publica", () => {
    expect(decidirNegocios("1.0", false)).toEqual({ publicado: false, motivo: "politica-pendiente", politicaVigente: false });
  });
  it("con la Política 1.1 o posterior se publica", () => {
    expect(decidirNegocios(VERSION_POLITICA_NEGOCIOS, false)).toEqual({ publicado: true, motivo: "politica", politicaVigente: true });
    expect(decidirNegocios("1.2", false).publicado).toBe(true);
    expect(decidirNegocios("2.0", false).publicado).toBe(true);
    expect(decidirNegocios("1.10", false).publicado).toBe(true);
  });
  it("la previsualización abre la página con la Política 1.0, y lo dice", () => {
    expect(decidirNegocios("1.0", true)).toEqual({ publicado: true, motivo: "previsualizacion", politicaVigente: false });
  });
  it("con la Política ya vigente, la previsualización no cambia el motivo", () => {
    expect(decidirNegocios("1.1", true).motivo).toBe("politica");
  });
  it("falla cerrado con una versión ilegible", () => {
    expect(decidirNegocios("", false).publicado).toBe(false);
    expect(decidirNegocios("borrador", false).publicado).toBe(false);
  });
});

describe("errorSalidaNegocios (paso posterior al build del despliegue, LEG-221)", () => {
  it("sin out/negocios/ no hay error, con cualquier versión", () => {
    expect(errorSalidaNegocios(false, "1.0")).toBeNull();
    expect(errorSalidaNegocios(false, "")).toBeNull();
  });
  it("con out/negocios/ y la Política 1.1 o posterior no hay error", () => {
    expect(errorSalidaNegocios(true, "1.1")).toBeNull();
    expect(errorSalidaNegocios(true, "1.10")).toBeNull();
    expect(errorSalidaNegocios(true, "2.0")).toBeNull();
  });
  it("con out/negocios/ y la Política anterior a la 1.1 falla, también con una versión ilegible o vacía", () => {
    expect(errorSalidaNegocios(true, "1.0")).toMatch(/LEG-221/);
    expect(errorSalidaNegocios(true, "1.0")).toMatch(/«1\.0»/);
    expect(errorSalidaNegocios(true, "borrador")).not.toBeNull();
    expect(errorSalidaNegocios(true, "")).toMatch(/\(vacía\)/);
  });
});

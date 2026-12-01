import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { decisionNegociosDesdeDisco, previsualizarNegocios, versionPoliticaEnConfig } from "./compuerta-negocios";

describe("previsualizarNegocios", () => {
  it("solo se activa con NEGOCIOS_PREVISUALIZAR=si", () => {
    expect(previsualizarNegocios({})).toBe(false);
    expect(previsualizarNegocios({ NEGOCIOS_PREVISUALIZAR: "1" })).toBe(false);
    expect(previsualizarNegocios({ NEGOCIOS_PREVISUALIZAR: "si" })).toBe(true);
  });
  it("nunca en el despliegue a GitHub Pages (LEG-204)", () => {
    expect(() => previsualizarNegocios({ NEGOCIOS_PREVISUALIZAR: "si", GITHUB_PAGES: "true" })).toThrow(/no se puede usar en el despliegue/);
    expect(previsualizarNegocios({ GITHUB_PAGES: "true" })).toBe(false);
  });
  it("tampoco en un despliegue con dominio propio, donde GITHUB_PAGES vale false (LEG-221)", () => {
    expect(() => previsualizarNegocios({ NEGOCIOS_PREVISUALIZAR: "si", DESPLIEGUE: "si", GITHUB_PAGES: "false" })).toThrow(/DESPLIEGUE=si/);
    expect(() => previsualizarNegocios({ NEGOCIOS_PREVISUALIZAR: "si", DESPLIEGUE: "si" })).toThrow(/no se puede usar en el despliegue/);
    expect(previsualizarNegocios({ DESPLIEGUE: "si", GITHUB_PAGES: "false" })).toBe(false);
    expect(previsualizarNegocios({ NEGOCIOS_PREVISUALIZAR: "si", DESPLIEGUE: "no", GITHUB_PAGES: "false" })).toBe(true);
  });
});

describe("versionPoliticaEnConfig", () => {
  it("lee la versión de la clave", () => {
    expect(versionPoliticaEnConfig("clave,valor\nversion_terminos,1.0\nversion_politica_datos,1.1\n")).toBe("1.1");
    expect(versionPoliticaEnConfig("clave,valor\r\nversion_politica_datos,\"1.0\"\r\n")).toBe("1.0");
  });
  it("no confunde otras claves", () => {
    expect(versionPoliticaEnConfig("clave,valor\nversion_terminos,1.1\n")).toBeNull();
    expect(versionPoliticaEnConfig("clave,valor\nversion_politica_datos,\n")).toBeNull();
  });
});

describe("decisionNegociosDesdeDisco", () => {
  const carpeta = mkdtempSync(join(tmpdir(), "compuerta-negocios-"));
  const configCon = (version: string) => {
    const ruta = join(carpeta, `config-${version}.csv`);
    writeFileSync(ruta, `clave,valor\nversion_politica_datos,${version}\n`);
    return ruta;
  };
  afterAll(() => rmSync(carpeta, { recursive: true, force: true }));

  it("con la Política 1.0 la página queda cerrada y la previsualización la abre", () => {
    expect(decisionNegociosDesdeDisco({}, configCon("1.0")).publicado).toBe(false);
    expect(decisionNegociosDesdeDisco({ NEGOCIOS_PREVISUALIZAR: "si" }, configCon("1.0"))).toMatchObject({ publicado: true, motivo: "previsualizacion" });
  });
  it("con la Política 1.1 se publica sin previsualización", () => {
    expect(decisionNegociosDesdeDisco({}, configCon("1.1"))).toMatchObject({ publicado: true, motivo: "politica" });
  });
  it("sin config.csv falla cerrado", () => {
    expect(decisionNegociosDesdeDisco({}, join(carpeta, "no-existe.csv")).publicado).toBe(false);
  });
});

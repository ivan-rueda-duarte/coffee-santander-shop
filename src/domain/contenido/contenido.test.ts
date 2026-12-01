import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { avisosDeMarca } from "../marca/reglas-texto";
import { CAFES_PRUEBA } from "../pruebas/fixtures";
import * as cifras from "./cifras";
import * as comun from "./comun";
import * as mc from "./mundo-cafe";
import * as qs from "./quienes-somos";

const PROVINCIAS = ["Comunera", "García Rovira", "Guanentá", "Metropolitana", "Soto Norte", "Vélez", "Yariguíes"].map((nombreCorto) => ({ nombreCorto }));

const TODOS = JSON.stringify([
  comun, qs.METADATOS_QUIENES_SOMOS, qs.TEXTOS_HERO_QUIENES, qs.TEXTOS_HISTORIA_QUIENES, qs.MISION_VISION, qs.TEXTOS_VALORES, qs.VALORES,
  qs.TEXTOS_ADN, qs.loQueHacemos("Bucaramanga"), mc.METADATOS_MUNDO_CAFE, mc.TEXTOS_HERO_MUNDO, mc.TEXTOS_DATOS, mc.TEXTOS_TIPS,
  mc.TEXTOS_PREPARACIONES, mc.PREPARACIONES, mc.TEXTOS_CIERRE_MUNDO,
  // Las cifras sin el nombre de la página de la fuente: «Café de Santander» solo puede ir como cita de esa página.
  [...cifras.cifrasTerritorio(PROVINCIAS, 87), ...cifras.CIFRAS_CAFE_SANTANDER].map(({ fuente, ...resto }) => ({ ...resto, fuente: { ...fuente, pagina: undefined } })),
]);

describe("textos de /quienes-somos/ y /mundo-cafe/", () => {
  it("no usan «Café de Santander», ni [CONFIRMAR], ni TODO, ni emojis", () => {
    expect(TODOS).not.toMatch(/caf[eé] de santander/i);
    expect(TODOS).not.toMatch(/CONFIRMAR|TODO/);
    expect(TODOS).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it("pasan las reglas de marca (gourmet, premium, el mejor…)", () => {
    expect(avisosDeMarca(TODOS)).toEqual([]);
  });

  it("las descripciones de metadatos tienen ≤ 160 caracteres", () => {
    expect(qs.METADATOS_QUIENES_SOMOS.descripcion.length).toBeLessThanOrEqual(160);
    expect(mc.METADATOS_MUNDO_CAFE.descripcion.length).toBeLessThanOrEqual(160);
  });

  it("la misión dice «café santandereano» (decisión del dueño)", () => {
    expect(qs.MISION_VISION[0].texto).toMatch(/^Acercar el café santandereano a todo Colombia/);
  });

  it("«Lo que hacemos» usa la ciudad de despacho", () => {
    expect(qs.loQueHacemos("Bucaramanga")).toContain("Despachamos desde Bucaramanga a todo Colombia.");
  });

  it("el texto prellenado de WhatsApp no pide datos personales", () => {
    for (const t of Object.values(comun.TEXTO_WHATSAPP)) expect(t).toMatch(/^Hola, De Santander\. Tengo una pregunta sobre .+\.$/);
  });
});

describe("preparaciones", () => {
  it("son cuatro: V60, prensa francesa, moka (greca) y chorreador", () => {
    expect(mc.PREPARACIONES.map((p) => p.nombre)).toEqual(["V60", "Prensa francesa", "Moka (greca)", "Chorreador (colador de tela)"]);
    expect(mc.TEXTOS_PREPARACIONES.titular).toBe("Cuatro formas");
    expect(mc.METADATOS_MUNDO_CAFE.descripcion).toContain("cuatro formas de prepararlo: V60, prensa francesa, moka (greca) y chorreador.");
  });

  it.each(mc.PREPARACIONES.map((p) => [p.nombre, p] as const))("%s: entre 1 y 6 pasos, con proporción, tiempo y molienda", (_n, p) => {
    expect(p.pasos.length).toBeGreaterThan(0);
    expect(p.pasos.length).toBeLessThanOrEqual(mc.MAX_PASOS_PREPARACION);
    expect(p.proporcion && p.tiempo && p.molienda).toBeTruthy();
  });

  it("ids únicos (se usan como clave y ancla)", () => {
    expect(new Set(mc.PREPARACIONES.map((p) => p.id)).size).toBe(mc.PREPARACIONES.length);
  });
});

describe("cifras", () => {
  it("cuenta las provincias y los municipios que recibe", () => {
    const [prov, mun] = cifras.cifrasTerritorio(PROVINCIAS, 87);
    expect(prov.valor).toBe("7");
    expect(prov.etiqueta).toBe("La Ordenanza 009 de 2019 organiza Santander en siete provincias: Comunera, García Rovira, Guanentá, Metropolitana, Soto Norte, Vélez y Yariguíes.");
    expect(cifras.lineaFuente(prov)).toBe("Fuente: Ordenanza 009 de 2019, Asamblea de Santander.");
    expect(mun.valor).toBe("87");
    expect(cifras.lineaFuente(mun)).toBe("Fuente: DANE, Marco Geoestadístico Nacional 2018.");
  });

  it("con más de diez provincias escribe el número en cifras", () => {
    expect(cifras.cifrasTerritorio(Array.from({ length: 12 }, () => ({ nombreCorto: "X" })), 1)[0].etiqueta).toMatch(/^La Ordenanza 009 de 2019 organiza Santander en 12 provincias/);
  });

  it("solo publica cifras con valor, fuente y fecha", () => {
    const base: cifras.CifraCafe = { valor: "1", unidad: "x", etiqueta: "y", fuente: { autor: "F" }, fecha: "2020" };
    const publicables = cifras.cifrasPublicables([base, { ...base, fuente: { autor: " " } }, { ...base, fecha: "" }, { ...base, valor: "0" }, { ...base, valor: " " }]);
    expect(publicables).toEqual([base]);
  });

  it("todas las cifras del café tienen fuente con URL, fecha y valor", () => {
    expect(cifras.cifrasPublicables(cifras.CIFRAS_CAFE_SANTANDER)).toHaveLength(cifras.CIFRAS_CAFE_SANTANDER.length);
    for (const c of cifras.CIFRAS_CAFE_SANTANDER) expect(c.fuente.url).toMatch(/^https:\/\//);
  });

  it("línea de fuente: página como cita, fecha del dato y consulta sin repetir", () => {
    const [hectareas, , sacos] = cifras.CIFRAS_CAFE_SANTANDER;
    expect(cifras.lineaFuente(hectareas)).toBe("Fuente: Comité Departamental de Cafeteros de Santander (FNC), página “Café de Santander”, consultada el 1 de diciembre de 2026.");
    expect(cifras.lineaFuente(sacos)).toBe("Fuente: Comité Departamental de Cafeteros de Santander (FNC), página “Café de Santander”, 2024; consultada el 1 de diciembre de 2026.");
    expect(cifras.lineaFuente({ valor: "1", unidad: "x", etiqueta: "y", fuente: { autor: "FNC" }, fecha: "2024" })).toBe("Fuente: FNC, 2024.");
  });

  it("fuentes en línea sin repetir, para la nota de fuentes", () => {
    const enLinea = cifras.fuentesEnLinea([...cifras.cifrasTerritorio(PROVINCIAS, 87), ...cifras.CIFRAS_CAFE_SANTANDER]);
    expect(enLinea.map((f) => f.url)).toEqual(["https://santander.federaciondecafeteros.org/cafe-de-santander/"]);
  });

  it("la fuente de los municipios es la misma del mapa", () => {
    const mapa = JSON.parse(readFileSync(new URL("../../data/mapa-santander.json", import.meta.url), "utf8")) as { fuente: string };
    expect(mapa.fuente).toContain(cifras.FUENTE_MUNICIPIOS.autor);
  });
});

describe("Hoy en la tienda", () => {
  it("una línea por café, con los datos que trae", () => {
    const [socorro] = mc.lineasHoyEnLaTienda(CAFES_PRUEBA);
    expect(socorro).toMatch(/^.+, .+ \(.+\), [\d.]+ msnm, .+, proceso [a-z ]+\.$/);
  });

  it("omite lo que falta en el CSV", () => {
    const cafe = { nombre: "Café X", municipio: "Tona", provincia: null, alturaMsnm: null, variedades: [], proceso: "lavado" as const };
    expect(mc.lineasHoyEnLaTienda([cafe])).toEqual(["Café X, Tona, proceso lavado."]);
    expect(mc.lineasHoyEnLaTienda([{ ...cafe, municipio: "", provincia: "Guanentá", alturaMsnm: 1615, variedades: ["Castillo"] }])).toEqual(["Café X, 1.615 msnm, Castillo®, proceso lavado."]);
  });

  it("formato del ejemplo de la especificación", () => {
    const cafe = { nombre: "Café Casa Martínez", municipio: "Pinchote", provincia: "Guanentá", alturaMsnm: 1615, variedades: ["Castillo"], proceso: "lavado" as const };
    expect(mc.lineasHoyEnLaTienda([cafe])).toEqual(["Café Casa Martínez, Pinchote (Guanentá), 1.615 msnm, Castillo®, proceso lavado."]);
  });
});

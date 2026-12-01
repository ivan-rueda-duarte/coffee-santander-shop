import AxeBuilder from "@axe-core/playwright";
import { readdirSync, readFileSync } from "node:fs";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { enviarPorWhatsapp, estadoEnvioGratisE2E, puntoEnProvincia } from "./ayudas";

// Ronda QA 2026-11-30: tamaño de 2500 g con formato único de contenido neto (LEG-195, microcopy §10.1), textos T1/T2
// de /envios/ y T3 de «Cómo pedir» (LEG-196/197/199), y precio por gramo «Gramo a $X,XX» en ficha y tarjeta (LEG-194,
// diseño docs/diseno/2026-11-30-precio-por-gramo.md §5). Informe: docs/qa/2026-11-30-presentacion-2500g-pum.md.
//
// Tres builds:
// - el de out/ (baseURL), con el CSV del repositorio: hoy Casa Martínez sin precio de 2,5 kg (P41 sin decidir);
// - E2E_2500_URL: build con `precio_2500g = 210000` en Casa Martínez (copia fuera del repositorio). Si el CSV del
//   repositorio ya trae ese precio, estas pruebas corren contra out/ sin variable;
// - E2E_4TAMANOS_URL: build de prueba con Casa Martínez en 250/500/1000/2500 (90000 y 210000, 2500 agotado) y
//   Arreboles con todo agotado (`agotados = 250|500`). Valores de prueba, nunca en el repositorio.

const NBSP = " ";
const CM = "cafe-casa-martinez";
const AR = "cafe-arreboles";
const CSV = readFileSync("data/catalogo.csv", "utf8");
const CSV_CON_2500 = /^cafe-casa-martinez,(?:[^,]*,){7}\d+,/m.test(CSV); // 8.º campo tras el slug = precio_2500g
const URL_2500 = process.env.E2E_2500_URL ?? (CSV_CON_2500 ? "" : null);
const URL_4 = process.env.E2E_4TAMANOS_URL ?? null;
const PROMO = estadoEnvioGratisE2E().tipo === "vigente";
const MOTIVO_2500 = "Requiere un build con precio_2500g de Casa Martínez (P41 sin decidir): E2E_2500_URL o el precio en data/catalogo.csv";
const MOTIVO_4 = "Requiere el build de prueba con 4 tamaños y todo agotado (E2E_4TAMANOS_URL)";
const PROHIBIDO_TAMANO = /2\.500\s?g|2500\s?g|1\.000\s?g|1000\s?g/;

const VIEWPORTS = [
  { ancho: 320, alto: 640 },
  { ancho: 360, alto: 800 },
  { ancho: 1280, alto: 900 },
] as const;

type Fila = { texto: string; nombre: string; alto: number; izquierda: number; arriba: number; precio: string | null; pum: string | null; fPrecio: number; fPum: number; desborda: boolean };

/** Filas de tamaño de la ficha con su texto, posición, fuente del precio y del PUM y si su contenido se sale de la caja. */
async function filas(page: Page): Promise<Fila[]> {
  const form = page.locator("main article form").first();
  const datos = await form.locator('input[name="gramos"] + span').evaluateAll((spans) =>
    spans.map((s) => {
      const r = s.getBoundingClientRect();
      const der = s.children[1] as HTMLElement | undefined;
      const precio = der?.querySelector(".text-sm") as HTMLElement | null;
      const pum = der?.querySelector("[data-testid=pum]") as HTMLElement | null;
      const desborda = [...s.querySelectorAll("*")].some((e) => {
        const c = e.getBoundingClientRect();
        return c.width > 1 && !e.classList.contains("sr-only") && (c.left < r.left - 0.5 || c.right > r.right + 0.5);
      });
      return {
        texto: (s.textContent ?? "").replace(/\s+/g, " ").trim(),
        alto: r.height,
        izquierda: Math.round(r.left),
        arriba: Math.round(r.top),
        precio: precio?.textContent ?? null,
        pum: pum?.textContent ?? null,
        fPrecio: precio ? parseFloat(getComputedStyle(precio).fontSize) : 0,
        fPum: pum ? parseFloat(getComputedStyle(pum).fontSize) : 0,
        desborda,
      };
    }),
  );
  const radios = form.locator('input[name="gramos"]');
  const nombres: string[] = [];
  for (let i = 0; i < (await radios.count()); i++) nombres.push(await accesible(radios.nth(i)));
  return datos.map((d, i) => ({ ...d, nombre: nombres[i] }));
}

/** Nombre accesible calculado por Chromium, con los espacios normalizados (los sr-only «, » dan las pausas). */
async function accesible(l: Locator): Promise<string> {
  const snap = await l.ariaSnapshot();
  const m = /radio "([^"]*)"/.exec(snap);
  return (m?.[1] ?? snap).replace(/\s+/g, " ").replace(/\s+,/g, ",").trim();
}

async function sinDesbordeHorizontal(page: Page) {
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  expect(sw, "scrollWidth del documento").toBeLessThanOrEqual(iw);
}

async function axeGraves(page: Page, incluir = "main article form") {
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running"));
  const r = await new AxeBuilder({ page }).include(incluir).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return r.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`);
}

function irA(base: string, ruta: string) {
  return base ? `${base.replace(/\/$/, "")}${ruta}` : ruta;
}

async function ficha(page: Page, base: string, slug: string, ancho: number, alto: number) {
  await page.setViewportSize({ width: ancho, height: alto });
  await page.goto(irA(base, `/cafes/${slug}/`));
  await page.waitForLoadState("networkidle");
}

/** Comprobaciones comunes de las filas (diseño §5): una por tamaño, ≥ 44 px, sin desborde, PUM ≥ 50 % del precio. */
async function comprobarFilas(page: Page, ancho: number, esperadas: { nombre: RegExp | string; pum: string | null }[]) {
  await sinDesbordeHorizontal(page);
  const fs = await filas(page);
  test.info().annotations.push({ type: `filas-${ancho}`, description: JSON.stringify(fs) });
  expect(fs.length).toBe(esperadas.length);
  esperadas.forEach((e, i) => {
    const f = fs[i];
    expect(f.alto, f.texto).toBeGreaterThanOrEqual(44);
    expect(f.desborda, `${f.texto}: contenido fuera de la fila`).toBe(false);
    if (typeof e.nombre === "string") expect(f.nombre).toBe(e.nombre);
    else expect(f.nombre).toMatch(e.nombre);
    expect(f.pum).toBe(e.pum);
    if (e.pum) expect(f.fPum / f.fPrecio, `${f.texto}: PUM ≥ 50 % del precio`).toBeGreaterThanOrEqual(0.5);
  });
  // Una columna por debajo de 640 px; dos desde sm (filas 1 y 2 en la misma línea).
  if (fs.length > 1) {
    if (ancho < 640) expect(new Set(fs.map((f) => f.izquierda)).size, "una sola columna").toBe(1);
    else expect(fs[0].arriba, "dos columnas desde 640 px").toBe(fs[1].arriba);
  }
  return fs;
}

// ---------------------------------------------------------------------------------------------------------------
// 1. Build del repositorio (sin el precio de 2,5 kg)
// ---------------------------------------------------------------------------------------------------------------

test.describe("CSV del repositorio: filas de tamaño con PUM", () => {
  for (const { ancho, alto } of VIEWPORTS) {
    test(`Casa Martínez a ${ancho}: filas, PUM $120,00 / $94,00 y nombres accesibles`, async ({ page }) => {
      test.skip(CSV_CON_2500, "El CSV ya trae 2,5 kg: lo cubre el bloque de 2,5 kg");
      await ficha(page, "", CM, ancho, alto);
      await comprobarFilas(page, ancho, [
        { nombre: `250${NBSP}g, $30.000, Gramo a $120,00`.replace(/\s+/g, " "), pum: "Gramo a $120,00" },
        { nombre: `500${NBSP}g, $47.000, Gramo a $94,00`.replace(/\s+/g, " "), pum: "Gramo a $94,00" },
      ]);
      await expect(page.locator('main article form input[name="gramos"]')).toHaveCount(2);
    });

    test(`Arreboles a ${ancho}: PUM $92,00 / $80,00`, async ({ page }) => {
      await ficha(page, "", AR, ancho, alto);
      await comprobarFilas(page, ancho, [
        { nombre: "250 g, $23.000, Gramo a $92,00", pum: "Gramo a $92,00" },
        { nombre: "500 g, $40.000, Gramo a $80,00", pum: "Gramo a $80,00" },
      ]);
    });
  }

  test("estados normal, marcado y foco: axe sin violaciones graves; el PUM marcado pasa a pergamino", async ({ page }) => {
    await ficha(page, "", CM, 360, 800);
    const form = page.locator("main article form").first();
    expect(await axeGraves(page), "normal (250 g marcado)").toEqual([]);
    const colorPum = (i: number) => form.locator("[data-testid=pum]").nth(i).evaluate((e) => getComputedStyle(e).color);
    expect(await colorPum(0)).toBe("rgb(247, 241, 230)"); // marcado: pergamino-50
    expect(await colorPum(1)).not.toBe("rgb(247, 241, 230)");
    await form.locator('input[name="gramos"]').nth(1).check({ force: true });
    expect(await colorPum(1)).toBe("rgb(247, 241, 230)");
    expect(await axeGraves(page), "marcado (500 g)").toEqual([]);
    // Foco de teclado en el grupo de radios: desde «Molido», Tab entra al radio marcado; flecha arriba vuelve a 250 g.
    await form.locator('input[name="molienda"]').nth(1).focus();
    await page.keyboard.press("Tab");
    await expect(form.locator('input[name="gramos"]').nth(1)).toBeFocused();
    const contorno = await form.locator('input[name="gramos"]:focus + span').evaluate((e) => getComputedStyle(e).outlineStyle);
    expect(contorno).not.toBe("none");
    expect(await axeGraves(page), "foco").toEqual([]);
    await page.keyboard.press("ArrowUp");
    await expect(form.locator('input[name="gramos"]').nth(0)).toBeChecked();
  });

  test("el total, el caption y el anuncio aria-live de la ficha no llevan PUM", async ({ page }) => {
    await ficha(page, "", CM, 360, 800);
    const form = page.locator("main article form").first();
    await page.getByRole("button", { name: "Una bolsa más" }).click();
    await expect(page.getByTestId("anuncio-compra")).toHaveText(`2 bolsas de 250${NBSP}g, grano: $60.000`);
    await expect(page.getByTestId("anuncio-compra")).not.toContainText("Gramo");
    const total = form.locator("p.text-right").first();
    await expect(total).toContainText("$60.000");
    await expect(total).not.toContainText("Gramo");
    await expect(form.locator("[data-testid=pum]")).toHaveCount(await form.locator('input[name="gramos"]').count());
  });

  for (const ruta of ["/", "/cafes/"]) {
    test(`tarjetas en ${ruta}: «Desde $X» + «Gramo a $…» de esa presentación, PUM ≥ 50 %; encabezado de grupo sin precio`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(ruta);
      await page.waitForLoadState("networkidle");
      const esperado: Record<string, [string, string]> = { "Café Casa Martínez": ["$30.000", "Gramo a $120,00"], "Café Arreboles": ["$23.000", "Gramo a $92,00"] };
      for (const [nombre, [desde, pum]] of Object.entries(esperado)) {
        const tarjeta = page.locator("article.ds-card").filter({ has: page.getByRole("link", { name: nombre, exact: true }) });
        const precio = tarjeta.locator(".ds-card__price");
        await expect(precio).toContainText(desde);
        await expect(precio.getByTestId("pum")).toHaveText(pum);
        // Lector de pantalla: «Desde $X» y el PUM, sin «$X desde».
        const snap = (await precio.ariaSnapshot()).replace(/\s+/g, " ");
        expect(snap).toContain(`Desde ${desde}`);
        expect(snap).toContain(pum);
        expect(snap).not.toMatch(/\d desde/);
        const [fP, fPum] = await precio.evaluate((p) => [parseFloat(getComputedStyle(p).fontSize), parseFloat(getComputedStyle(p.querySelector("[data-testid=pum]")!).fontSize)]);
        expect(fPum / fP, `${nombre}: 12/20`).toBeGreaterThanOrEqual(0.5);
        await expect(tarjeta).not.toContainText(/ahorra|mayorista|más barato|%/i);
        await expect(tarjeta.locator("dd").filter({ hasText: /g$/ })).not.toContainText(PROHIBIDO_TAMANO);
      }
      // Decisión del dueño del 2026-11-30: el encabezado de provincia es solo «N cafés», sin precio.
      const encabezados = page.locator("main h3 + p.caption");
      expect(await encabezados.count()).toBeGreaterThan(0);
      for (const t of await encabezados.allTextContents()) expect(t.trim()).toMatch(/^\d+ caf(é|és)$/);
      expect(await axeGraves(page, "main"), "tarjetas").toEqual([]);
    });
  }

  for (const ancho of [320, 360, 640, 1280])
    test(`tarjetas en /cafes/ a ${ancho}: el pie (precio, «desde», PUM y «Agregar») cabe sin desbordar ni partir el PUM`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 800 });
      await page.goto("/cafes/");
      await page.waitForLoadState("networkidle");
      await sinDesbordeHorizontal(page);
      const pies = await page.locator("article.ds-card .ds-card__foot").evaluateAll((fs) =>
        fs.map((f) => {
          const r = f.getBoundingClientRect();
          const pum = f.querySelector("[data-testid=pum]")!.getBoundingClientRect();
          const fuera = [...f.querySelectorAll("*")].some((e) => {
            const c = e.getBoundingClientRect();
            return c.width > 1 && !e.classList.contains("sr-only") && (c.left < r.left - 0.5 || c.right > r.right + 0.5);
          });
          return { fuera, altoPum: pum.height };
        }),
      );
      expect(pies.length).toBe(2);
      for (const p of pies) {
        expect(p.fuera).toBe(false);
        expect(p.altoPum, "PUM en una sola línea (16 px)").toBeLessThanOrEqual(17);
      }
    });

  test("JSON-LD de la ficha: offers[].name con el formateador y sin aggregateRating", async ({ page }) => {
    await page.goto(`/cafes/${CM}/`);
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}");
    const nombres = (ld.offers as { name: string }[]).map((o) => o.name);
    expect(nombres.slice(0, 2)).toEqual([`250${NBSP}g`, `500${NBSP}g`]);
    expect(JSON.stringify(ld)).not.toMatch(/aggregateRating|Gramo a/);
  });

  test("/envios/: T1 sin la frase de 2,5 kg (ningún café la vende), con la salvedad de comunas si la promoción rige; T2 exacto", async ({ page }) => {
    test.skip(CSV_CON_2500, "El CSV ya trae 2,5 kg");
    await page.goto("/envios/");
    const main = page.locator("main");
    const t1 =
      "El peso incluye las bolsas más 80 g de empaque, y el escalón también lo cuenta: hasta 1 kg de café paga el escalón de 1 kg, hasta 2 kg el de 2 kg y hasta 5 kg el de 5 kg. Por ejemplo, una o dos bolsas de 250 g o de 500 g pagan el escalón de 1 kg." +
      (PROMO ? " Salvo en las siete comunas de Bucaramanga con envío gratis." : "");
    const parrafos = (await main.locator("p").allTextContents()).map((t) => t.replace(/\s+/g, " ").trim());
    expect(parrafos).toContain(t1);
    expect(parrafos.join("\n")).not.toContain("2,5");
    expect(parrafos).toContain(
      "Sugerimos pedir al menos 2 bolsas de 250 g o 1 de 500 g: una sola bolsa de 250 g paga el mismo escalón de envío que 1 kg de café. Es solo una recomendación; puedes pedir lo que quieras.",
    );
    await expect(main).not.toContainText("Una bolsa suelta");
    await expect(main).not.toContainText("una bolsa suelta");
  });

  test("portada: «Cómo pedir», paso 1 = T3 con «250 g o 500 g»", async ({ page }) => {
    test.skip(CSV_CON_2500, "El CSV ya trae 2,5 kg");
    await page.goto("/");
    await expect(page.locator("main")).toContainText(
      `Los cafés vienen en bolsas de 250${NBSP}g o 500${NBSP}g, en grano o molido, según el café y tal como los empaca su fabricante. Los tamaños, la presentación y el precio de cada café están en su tarjeta y en su ficha.`,
    );
    await expect(page.locator("main")).not.toContainText("Cada café viene en bolsa de");
  });

  test("sin PUM en cajón, envío, resumen ni mensaje; selector del carrito «250 g · $30.000»", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(`/cafes/${CM}/`);
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: "Agregar al pedido" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Agregaste" })).toContainText(`Agregaste Café Casa Martínez: 250${NBSP}g, grano.`);
    await page.getByRole("button", { name: /^Pedido/ }).click();
    const cajon = page.getByRole("dialog", { name: "Tu pedido" });
    await expect(cajon).toContainText("Café Casa Martínez");
    await expect(cajon).not.toContainText("Gramo");
    const opciones = await cajon.locator("select option").allTextContents();
    expect(opciones.some((o) => o.replace(/\s+/g, " ").trim() === "250 g · $30.000")).toBe(true);
    for (const o of opciones) expect(o).not.toContain("Gramo");
    await cajon.getByRole("link", { name: /Continuar con el envío/ }).click();
    await expect(page.getByRole("heading", { name: "¿A dónde enviamos?" })).toBeVisible();
    await expect(page.locator("body")).not.toContainText("Gramo a");
    await page.getByLabel("Nombre completo").fill("Ana Rueda");
    await page.getByLabel("Celular").fill("300 123 4567");
    await page.getByLabel("Departamento").selectOption("Santander");
    await page.getByLabel("Municipio").selectOption("Bucaramanga");
    await page.getByLabel("Dirección").fill("Calle 45 # 12-30");
    await page.getByRole("button", { name: /Ver el resumen/ }).click();
    await expect(page.getByRole("heading", { name: "Revisa tu pedido" })).toBeVisible();
    await expect(page.locator("body")).not.toContainText("Gramo a");
    for (const t of await page.locator('[role="status"], [aria-live]').allTextContents()) expect(t).not.toContain("Gramo");
    await page.getByRole("checkbox", { name: /Autorizo a .+ a tratar mis datos personales/ }).check();
    await page.getByRole("checkbox", { name: /acepto los Términos y condiciones/ }).check();
    const texto = decodeURIComponent((await enviarPorWhatsapp(page)).split("?text=")[1]);
    expect(texto).toContain(`• Café Casa Martínez (Guanentá) — Grano — 250${NBSP}g × 1 = $30.000`);
    expect(texto).not.toMatch(/Gramo|PUM/);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// 2. Con la presentación de 2,5 kg (E2E_2500_URL o CSV con precio)
// ---------------------------------------------------------------------------------------------------------------

test.describe("2,5 kg de Casa Martínez ($210.000)", () => {
  test.skip(URL_2500 === null, MOTIVO_2500);
  const B = URL_2500 ?? "";
  const lineas = (ls: { gramos: number; molienda: "grano" | "molido"; cantidad: number }[]) => ls.map((l) => ({ cafeSlug: CM, ...l }));

  async function sembrar(page: Page, ls: { gramos: number; molienda: "grano" | "molido"; cantidad: number }[]) {
    await page.goto(irA(B, "/"));
    await page.waitForLoadState("networkidle");
    await page.evaluate((x) => {
      localStorage.clear();
      sessionStorage.clear();
      localStorage.setItem("desantander.carrito.v2", JSON.stringify({ version: 2, lineas: x }));
    }, lineas(ls));
    await page.goto(irA(B, "/pedido/"));
    await expect(page.getByRole("heading", { name: "¿A dónde enviamos?" })).toBeVisible();
    await page.getByLabel("Nombre completo").fill("Ana Rueda");
    await page.getByLabel("Celular").fill("300 123 4567");
    await page.getByLabel("Dirección").fill("Calle 45 # 12-30");
    await page.getByLabel("Departamento").selectOption("Santander");
    await page.getByLabel("Municipio").selectOption("Bucaramanga");
  }

  for (const { ancho, alto } of VIEWPORTS) {
    test(`ficha a ${ancho}: 3 filas, PUM $120,00 / $94,00 / $84,00, «2,5 kg» y value 2500`, async ({ page }) => {
      await ficha(page, B, CM, ancho, alto);
      await comprobarFilas(page, ancho, [
        { nombre: "250 g, $30.000, Gramo a $120,00", pum: "Gramo a $120,00" },
        { nombre: "500 g, $47.000, Gramo a $94,00", pum: "Gramo a $94,00" },
        { nombre: "2,5 kg, $210.000, Gramo a $84,00", pum: "Gramo a $84,00" },
      ]);
      const form = page.locator("main article form").first();
      await expect(form.locator('input[name="gramos"]').nth(2)).toHaveAttribute("value", "2500");
      await expect(form.locator('input[name="gramos"] + span').nth(2)).toContainText(`2,5${NBSP}kg`);
      await expect(page.locator("main")).not.toContainText(PROHIBIDO_TAMANO);
      // Estados con la fila de 2,5 kg marcada y con foco.
      await form.locator('input[name="gramos"]').nth(2).check({ force: true });
      await expect(page.getByTestId("anuncio-compra")).toHaveText(`1 bolsa de 2,5${NBSP}kg, grano: $210.000`);
      await expect(form).toContainText(`1 × 2,5${NBSP}kg · grano`);
      expect(await axeGraves(page), "2,5 kg marcado").toEqual([]);
      await form.locator('input[name="gramos"]').nth(2).focus();
      expect(await axeGraves(page), "2,5 kg con foco").toEqual([]);
    });
  }

  test("tarjeta: «desde $30.000» con «Gramo a $120,00» (la bolsa más barata) y «Tamaños: 250 g · 500 g · 2,5 kg»", async ({ page }) => {
    await page.goto(irA(B, "/cafes/"));
    const tarjeta = page.locator("article.ds-card").filter({ has: page.getByRole("link", { name: "Café Casa Martínez", exact: true }) });
    await expect(tarjeta.locator(".ds-card__price")).toContainText("$30.000");
    await expect(tarjeta.getByTestId("pum")).toHaveText("Gramo a $120,00");
    await expect(tarjeta).toContainText(`250${NBSP}g · 500${NBSP}g · 2,5${NBSP}kg`);
    await expect(tarjeta).not.toContainText(PROHIBIDO_TAMANO);
  });

  test("agregar 2,5 kg grano y molido desde la ficha: aviso, cajón, subtotal $420.000 y escalón de 5 kg (5.080 g)", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(irA(B, `/cafes/${CM}/`));
    await page.waitForLoadState("networkidle");
    await page.getByRole("radio", { name: /^2,5 kg/ }).check({ force: true });
    await page.getByRole("button", { name: "Agregar al pedido" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Agregaste" })).toContainText(`Agregaste Café Casa Martínez: 2,5${NBSP}kg, grano.`);
    await page.getByRole("radio", { name: "Molido" }).check({ force: true });
    await page.getByRole("button", { name: "Agregar al pedido" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Agregaste" })).toContainText(`Agregaste Café Casa Martínez: 2,5${NBSP}kg, molido.`);
    await page.getByRole("button", { name: /^Pedido/ }).click();
    const cajon = page.getByRole("dialog", { name: "Tu pedido" });
    // Cajón editable: cada línea con su selector de tamaño («2,5 kg · $210.000», sin PUM) y su molienda.
    await expect(cajon.getByText(`1 bolsa de 2,5${NBSP}kg`)).toHaveCount(2);
    const selectores = cajon.locator("select");
    const valores = await selectores.evaluateAll((ss) => ss.map((s) => (s as HTMLSelectElement).selectedOptions[0]?.textContent ?? ""));
    expect(valores.map((v) => v.replace(/\s+/g, " "))).toEqual(expect.arrayContaining(["2,5 kg · $210.000", "Grano", "Molido"]));
    await expect(cajon).toContainText("$420.000");
    await expect(cajon).not.toContainText(/Gramo|2\.500|2500/);
    for (const n of await cajon.getByRole("button", { name: /^Quitar / }).evaluateAll((bs) => bs.map((b) => b.getAttribute("aria-label") ?? ""))) expect(n).not.toMatch(PROHIBIDO_TAMANO);
    await cajon.getByRole("link", { name: /Continuar con el envío/ }).click();
    await expect(page.getByTestId("bloque-tu-pedido")).toContainText(`Café Casa Martínez · 2,5${NBSP}kg · grano × 1`);
    await page.getByLabel("Nombre completo").fill("Ana Rueda");
    await page.getByLabel("Celular").fill("300 123 4567");
    await page.getByLabel("Dirección").fill("Calle 45 # 12-30");
    await page.getByLabel("Departamento").selectOption("Santander");
    await page.getByLabel("Municipio").selectOption("Bucaramanga");
    await expect(page.getByTestId("linea-envio")).toContainText("$15.400");
    await expect(page.getByTestId("linea-total")).toHaveText(/^Total\s*\$435\.400$/);
    await page.getByRole("button", { name: /Ver el resumen/ }).click();
    await expect(page.getByRole("heading", { name: "Revisa tu pedido" })).toBeVisible();
    await expect(page.locator("main")).not.toContainText(/Gramo a|2\.500\s?g|2500\s?g/);
    await page.getByRole("checkbox", { name: /Autorizo a .+ a tratar mis datos personales/ }).check();
    await page.getByRole("checkbox", { name: /acepto los Términos y condiciones/ }).check();
    const href = await enviarPorWhatsapp(page);
    const texto = decodeURIComponent(href.split("?text=")[1]);
    test.info().annotations.push({ type: "mensaje-2500", description: texto });
    expect(texto).toContain(`• Café Casa Martínez (Guanentá) — Grano — 2,5${NBSP}kg × 1 = $210.000`);
    expect(texto).toContain(`• Café Casa Martínez (Guanentá) — Molido — 2,5${NBSP}kg × 1 = $210.000`);
    expect(texto).toContain("Subtotal de productos: $420.000");
    expect(texto).toContain("Envío: zona 1, $15.400 (IVA incluido)");
    expect(texto).not.toMatch(/2\.500|2500\s?g|Gramo|PUM/);
    expect(texto.length).toBeLessThan(2000);
    expect(href).toContain(encodeURIComponent(`2,5${NBSP}kg`));
  });

  test("1 bolsa (2.580 g) paga el escalón de 5 kg: $15.400", async ({ page }) => {
    await sembrar(page, [{ gramos: 2500, molienda: "grano", cantidad: 1 }]);
    await expect(page.getByTestId("linea-envio")).toContainText("$15.400");
    await expect(page.getByTestId("linea-total")).toHaveText(/^Total\s*\$225\.400$/);
  });

  test("3 bolsas (7.580 g): por cotizar y «Total sin envío»; con Cabecera del Llano (promoción vigente), $0", async ({ page }) => {
    await sembrar(page, [{ gramos: 2500, molienda: "grano", cantidad: 3 }]);
    await expect(page.getByTestId("linea-envio")).toContainText(/por cotizar/i);
    await expect(page.getByTestId("linea-total")).toHaveText(/^Total sin envío\s*\$630\.000$/);
    if (!PROMO) return;
    await page.getByLabel("Comuna (opcional)").selectOption("Cabecera del Llano");
    await expect(page.getByTestId("etiqueta-envio-gratis")).toHaveText("Envío gratis");
    await expect(page.getByTestId("linea-envio")).toContainText("$0");
    await expect(page.getByTestId("linea-total")).toHaveText(/^Total\s*\$630\.000$/);
    await expect(page.getByTestId("referencia-tarifa")).toContainText("el envío de más de 5 kg se cotiza");
  });

  test("2 bolsas con la comuna: $0 y la referencia del escalón de 5 kg ($15.400)", async ({ page }) => {
    test.skip(!PROMO, "Requiere la promoción de envío gratis vigente");
    await sembrar(page, [{ gramos: 2500, molienda: "grano", cantidad: 2 }]);
    await page.getByLabel("Comuna (opcional)").selectOption("Cabecera del Llano");
    await expect(page.getByTestId("referencia-tarifa")).toContainText("el envío es de $15.400 y el total queda en $435.400");
  });

  test("JSON-LD: offers[].name «250 g», «500 g», «2,5 kg»", async ({ page }) => {
    await page.goto(irA(B, `/cafes/${CM}/`));
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}");
    const offers = ld.offers as { name: string; price: number | string }[];
    expect(offers.map((o) => o.name)).toEqual([`250${NBSP}g`, `500${NBSP}g`, `2,5${NBSP}kg`]);
    expect(String(offers[2].price)).toBe("210000");
  });

  test("/envios/ T1 con la frase de 2,5 kg; portada T3 con «250 g, 500 g o 2,5 kg»", async ({ page }) => {
    await page.goto(irA(B, "/envios/"));
    const parrafos = (await page.locator("main p").allTextContents()).map((t) => t.replace(/\s+/g, " ").trim());
    expect(parrafos).toContain(
      "El peso incluye las bolsas más 80 g de empaque, y el escalón también lo cuenta: hasta 1 kg de café paga el escalón de 1 kg, hasta 2 kg el de 2 kg y hasta 5 kg el de 5 kg. Por ejemplo, una o dos bolsas de 250 g o de 500 g pagan el escalón de 1 kg; una o dos bolsas de 2,5 kg pagan el de 5 kg, y con tres bolsas de 2,5 kg el pedido pasa de 5 kg y el envío se cotiza." +
        (PROMO ? " Salvo en las siete comunas de Bucaramanga con envío gratis." : ""),
    );
    await page.goto(irA(B, "/"));
    await expect(page.locator("main")).toContainText(`Los cafés vienen en bolsas de 250${NBSP}g, 500${NBSP}g o 2,5${NBSP}kg, en grano o molido,`);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// 3. Build de prueba: 4 tamaños (2,5 kg agotado) y un café con todo agotado
// ---------------------------------------------------------------------------------------------------------------

test.describe("4 tamaños y agotados (build de prueba)", () => {
  test.skip(URL_4 === null, MOTIVO_4);
  const B = URL_4 ?? "";

  for (const { ancho, alto } of VIEWPORTS) {
    test(`Casa Martínez con 4 tamaños a ${ancho}: «1 kg» con PUM $90,00; 2,5 kg agotado sin precio ni PUM`, async ({ page }) => {
      await ficha(page, B, CM, ancho, alto);
      await comprobarFilas(page, ancho, [
        { nombre: "250 g, $30.000, Gramo a $120,00", pum: "Gramo a $120,00" },
        { nombre: "500 g, $47.000, Gramo a $94,00", pum: "Gramo a $94,00" },
        { nombre: "1 kg, $90.000, Gramo a $90,00", pum: "Gramo a $90,00" },
        { nombre: "2,5 kg, Agotado", pum: null },
      ]);
      const form = page.locator("main article form").first();
      await expect(form.locator('input[name="gramos"]').nth(3)).toBeDisabled();
      expect(await axeGraves(page), "normal + agotado parcial").toEqual([]);
    });

    test(`Arreboles todo agotado a ${ancho}: cada fila con precio, PUM y «Agotado»`, async ({ page }) => {
      await ficha(page, B, AR, ancho, alto);
      await comprobarFilas(page, ancho, [
        { nombre: "250 g, Agotado, $23.000, Gramo a $92,00", pum: "Gramo a $92,00" },
        { nombre: "500 g, Agotado, $40.000, Gramo a $80,00", pum: "Gramo a $80,00" },
      ]);
      expect(await axeGraves(page), "todo agotado").toEqual([]);
    });
  }

  test("tarjeta de Arreboles agotado: «desde $23.000» con su PUM; 4 tamaños en la tarjeta de Casa Martínez", async ({ page }) => {
    await page.goto(irA(B, "/cafes/"));
    const ar = page.locator("article.ds-card").filter({ has: page.getByRole("link", { name: "Café Arreboles", exact: true }) });
    await expect(ar.getByTestId("pum")).toHaveText("Gramo a $92,00");
    const cm = page.locator("article.ds-card").filter({ has: page.getByRole("link", { name: "Café Casa Martínez", exact: true }) });
    await expect(cm).toContainText(`250${NBSP}g · 500${NBSP}g · 1${NBSP}kg · 2,5${NBSP}kg`);
    expect(await axeGraves(page, "main"), "tarjetas").toEqual([]);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// QA-040 (Baja, anterior a este cambio): «Ordenar» elegido antes de hidratar se pierde. Causa de la falla intermitente
// de catalogo-y-mapa.spec.ts › «ordenar por precio muestra una lista plana» con la máquina cargada. Criterio de cierre.
// ---------------------------------------------------------------------------------------------------------------

test.describe("QA-040: el orden elegido antes de que llegue el JS se conserva", () => {
  // Falla esperada mientras QA-040 (Baja) siga abierto (decisión del dueño del 2026-11-30, opción a del PR #4).
  // Al corregirlo, la prueba pasará y Playwright lo marcará como fallo: quita esta línea y cierra QA-040.
  test.fail(true, "QA-040 abierto");
  for (const ruta of ["/", "/cafes/"])
    test(`${ruta} con el JS retrasado 2 s: «Ordenar: altitud» sigue elegido y la lista queda plana al hidratar`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.route(/\/_next\/static\/chunks\/.*\.js$/, async (r) => {
        await new Promise((s) => setTimeout(s, 2000));
        await r.continue();
      });
      await page.goto(ruta, { waitUntil: "domcontentloaded" });
      const ordenar = page.getByLabel("Ordenar");
      await ordenar.selectOption("altitud");
      await expect(ordenar).toHaveValue("altitud");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(500);
      await expect(ordenar, "el valor elegido no vuelve a «catalogo» al hidratar").toHaveValue("altitud");
      await expect(page.getByRole("heading", { level: 3, name: /^Provincia/ })).toHaveCount(0);
      await expect(page.locator("#catalogo article h3, main article h3").first()).toContainText("Arreboles"); // 1.700 m
    });
});

// Ronda 2 (2026-11-30): decisión del dueño «no hables de precio en las provincias». El encabezado de grupo del
// catálogo lo cubre «tarjetas en / y /cafes/»; aquí, las páginas /provincias/*/ y la tarjeta del mapa. Las tarjetas de
// café sí llevan precio y PUM (control positivo).
const PRECIO = /\$\s?\d|gramo a|desde\s+\$/i;

test.describe("Sin precio en provincias ni en el mapa (decisión del dueño del 2026-11-30)", () => {
  test("/provincias/*/: fuera de las tarjetas de café no hay precio ni PUM, tampoco en title, description ni og", async ({ page }) => {
    // Las rutas salen del build (generateStaticParams solo crea las provincias con cafés).
    const rutas = readdirSync("out/provincias").map((s) => `/provincias/${s}/`);
    expect(rutas.length, "enlaces a páginas de provincia").toBeGreaterThan(0);
    for (const ruta of rutas) {
      await page.goto(ruta);
      const { fuera, conPrecio, tarjetas } = await page.locator("main").evaluate((main) => {
        const copia = main.cloneNode(true) as HTMLElement;
        const lis = [...copia.querySelectorAll("li")].filter((li) => li.querySelector(':scope > article a[href*="/cafes/"]'));
        const conPrecio = lis.filter((li) => /\$\s?\d/.test(li.textContent ?? "")).length;
        lis.forEach((li) => li.remove());
        return { fuera: (copia.textContent ?? "").replace(/\s+/g, " "), conPrecio, tarjetas: lis.length };
      });
      expect(tarjetas, `${ruta}: tarjetas de café`).toBeGreaterThan(0);
      expect(conPrecio, `${ruta}: las tarjetas sí llevan precio`).toBe(tarjetas);
      expect(fuera, `${ruta}: texto fuera de las tarjetas`).not.toMatch(PRECIO);
      const meta = [
        await page.title(),
        (await page.locator('meta[name="description"]').getAttribute("content")) ?? "",
        (await page.locator('meta[property="og:description"]').getAttribute("content")) ?? "",
      ].join(" | ");
      expect(meta, `${ruta}: metadatos`).not.toMatch(PRECIO);
    }
  });

  test.describe("mapa con el dedo (360 px)", () => {
    test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
    test("la tarjeta de cada provincia con cafés y las etiquetas del mapa no llevan precio", async ({ page }) => {
      await page.goto("/");
      await page.locator("#mapa").scrollIntoViewIfNeeded();
      const mapa = page.locator("#mapa");
      expect((await mapa.textContent()) ?? "", "texto del mapa").not.toMatch(PRECIO);
      const etiquetas = await mapa.locator("[aria-label]").evaluateAll((es) => es.map((e) => e.getAttribute("aria-label") ?? "").join(" | "));
      expect(etiquetas, "aria-label del mapa").not.toMatch(PRECIO);
      const slugs = await page.locator('g[data-provincia][role="button"]').evaluateAll((gs) => gs.map((g) => g.getAttribute("data-provincia") ?? ""));
      expect(slugs.length, "provincias con cafés en el mapa").toBeGreaterThan(0);
      for (const slug of slugs) {
        await page.locator("#mapa").scrollIntoViewIfNeeded();
        const { x, y } = await puntoEnProvincia(page, slug);
        await page.touchscreen.tap(x, y);
        const tarjeta = page.getByRole("dialog", { name: /Provincia de/ });
        await expect(tarjeta, `tarjeta de ${slug}`).toBeVisible();
        await expect(tarjeta).toContainText(/\d+ caf(é|és)/);
        expect((await tarjeta.textContent()) ?? "", `tarjeta de ${slug}`).not.toMatch(PRECIO);
        await page.keyboard.press("Escape");
        await expect(tarjeta).toBeHidden();
      }
    });
  });
});

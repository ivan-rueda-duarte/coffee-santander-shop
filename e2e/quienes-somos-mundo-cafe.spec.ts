import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { leerConfig } from "./ayudas";

// /quienes-somos/ y /mundo-cafe/ (docs/diseno/2026-12-01-quienes-somos-mundo-cafe.md).
const RUTAS = [
  { ruta: "/quienes-somos/", h1: "Una tienda con raíces en Santander", texto: "Hola, De Santander. Tengo una pregunta sobre la tienda." },
  { ruta: "/mundo-cafe/", h1: "Conoce el café, prepáralo mejor", texto: "Hola, De Santander. Tengo una pregunta sobre cómo preparar mi café." },
];

const sinDesborde = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

async function violacionesGraves(page: Page) {
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return r.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
}

for (const { ruta, h1, texto } of RUTAS) {
  test.describe(ruta, () => {
    test("carga con un solo h1, CTA al catálogo y WhatsApp de config.csv", async ({ page }) => {
      await page.goto(ruta);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveText(h1);
      await expect(page.getByTestId("cta-ver-cafes")).toHaveAttribute("href", "/#catalogo");
      const whatsapp = page.getByTestId("enlace-whatsapp-consulta");
      await expect(whatsapp).toHaveAttribute("href", `https://wa.me/${leerConfig("whatsapp")}?text=${encodeURIComponent(texto)}`);
      await expect(whatsapp).toHaveAttribute("target", "_blank");
      await expect(page.locator("body")).not.toContainText(/CONFIRMAR|TODO/);
      // «Café de Santander» solo como cita del nombre de la página de la fuente de las cifras.
      expect((await page.locator("main").innerText()).replaceAll("“Café de Santander”", "")).not.toMatch(/Café de Santander/);
    });

    test("sin violaciones graves de axe", async ({ page }) => {
      await page.goto(ruta);
      expect(await violacionesGraves(page)).toEqual([]);
    });

    test("360 px sin desborde horizontal", async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(ruta);
      expect(await sinDesborde(page)).toBe(true);
    });
  });
}

test("el CTA «Ver los cafés» lleva al catálogo del inicio", async ({ page }) => {
  await page.goto("/mundo-cafe/");
  await page.getByTestId("cta-ver-cafes").click();
  await expect(page).toHaveURL(/\/#catalogo$/);
  await expect(page.locator("#catalogo")).toBeVisible();
});

test("/mundo-cafe/: cifras con fuente y enlace al Comité en la nota de fuentes", async ({ page }) => {
  await page.goto("/mundo-cafe/");
  await expect(page.getByTestId("cifra").first()).toContainText("provincias");
  await expect(page.getByTestId("cifra").nth(1)).toContainText("municipios");
  const nota = page.getByTestId("nota-fuentes");
  await expect(nota.locator('a[href="https://santander.federaciondecafeteros.org/cafe-de-santander/"]')).toHaveAttribute("rel", /noopener/);
  await expect(page.getByTestId("tarjeta-preparacion")).toHaveCount(4);
});

test("navegación: «Mundo café» en el encabezado, enlaces en el pie y en la Historia del inicio", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#historia")).toHaveCount(1);
  await expect(page.getByTestId("enlace-quienes-somos-inicio")).toHaveAttribute("href", "/quienes-somos/");
  const pie = page.getByTestId("pie-la-tienda");
  await expect(pie.getByRole("link", { name: "Quiénes somos" })).toHaveAttribute("href", "/quienes-somos/");
  await expect(pie.getByRole("link", { name: "Mundo café" })).toHaveAttribute("href", "/mundo-cafe/");
  await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Mundo café" }).first().click();
  await expect(page).toHaveURL(/\/mundo-cafe\/$/);
});

// Desde lg (1.024 px) la barra de escritorio no se desborda ni parte enlaces en dos líneas, también con «Negocios» (se simula, la compuerta está cerrada).
for (const ancho of [1024, 1280]) {
  for (const conNegocios of [false, true]) {
    test(`encabezado a ${ancho} px${conNegocios ? " con «Negocios»" : ""}: sin desborde ni enlaces partidos`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 800 });
      await page.goto("/mundo-cafe/");
      const nav = page.locator("header nav[aria-label='Principal']");
      if (conNegocios) {
        await nav.evaluate((n) => {
          const a = n.lastElementChild!.cloneNode(true) as HTMLAnchorElement;
          a.textContent = "Negocios";
          n.appendChild(a);
        });
      }
      expect(await sinDesborde(page)).toBe(true);
      const altos = await nav.locator("a").evaluateAll((as) => as.map((a) => a.getBoundingClientRect().height));
      expect(new Set(altos.map(Math.round)).size).toBe(1);
      const cabe = await page.locator("header > div").evaluate((d) => d.scrollWidth <= d.clientWidth);
      expect(cabe).toBe(true);
    });
  }
}

for (const ancho of [360, 768]) {
  test(`a ${ancho} px la tira de navegación incluye «Mundo café» y la página no se desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto("/");
    await expect(page.getByTestId("tira-navegacion")).toBeVisible();
    await expect(page.getByTestId("tira-navegacion").getByRole("link", { name: "Mundo café" })).toHaveCount(1);
    await expect(page.locator("header nav[aria-label='Principal']")).toBeHidden();
    expect(await sinDesborde(page)).toBe(true);
  });
}

import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { leerConfig } from "./ayudas";

// Compuerta de /negocios/ (LEG-204): con la Política de datos anterior a la 1.1 y sin previsualización, el sitio exportado
// no contiene nada de la página. Estas pruebas corren en el build normal (`npm run e2e`) y se saltan en el de previsualización.
const PREVISUALIZACION = process.env.NEGOCIOS_PREVISUALIZAR === "si";
const CERRADA = !PREVISUALIZACION && Number.parseFloat(leerConfig("version_politica_datos")) < 1.1;

test.describe("compuerta de /negocios/ cerrada (LEG-204)", () => {
  test.skip(!CERRADA, "Solo con la Política de datos anterior a la 1.1 y sin NEGOCIOS_PREVISUALIZAR=si");

  test("la ruta no existe en out/ ni responde", async ({ page }) => {
    expect(existsSync("out/negocios")).toBe(false);
    const r = await page.goto("/negocios/");
    expect(r?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /Café santandereano/ })).toHaveCount(0);
  });

  test("ningún enlace del encabezado, del pie ni del inicio la menciona", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href*="negocios"]')).toHaveCount(0);
    await expect(page.getByTestId("bloque-negocios-inicio")).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^Negocios$|Para negocios/ })).toHaveCount(0);
    await page.setViewportSize({ width: 360, height: 800 });
    await expect(page.getByTestId("tira-navegacion").getByRole("link", { name: "Negocios" })).toHaveCount(0);
  });

  test("el sitemap no la lista", async ({ request }) => {
    const r = await request.get("/sitemap.xml");
    expect(r.ok()).toBe(true);
    expect(await r.text()).not.toContain("negocios");
  });
});

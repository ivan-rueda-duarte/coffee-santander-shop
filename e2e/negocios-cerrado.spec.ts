import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { leerConfig } from "./ayudas";

// Compuerta de /negocios/ (LEG-204): con la Política de datos anterior a la 1.1 y sin previsualización, el sitio exportado
// no contiene nada de la página. Estas pruebas corren en el build normal (`npm run e2e`) y se saltan en el de previsualización.
const PREVISUALIZACION = process.env.NEGOCIOS_PREVISUALIZAR === "si";
const CERRADA = !PREVISUALIZACION && Number.parseFloat(leerConfig("version_politica_datos")) < 1.1;

test.describe("compuerta de /negocios/ cerrada (LEG-204)", () => {
  test.skip(!CERRADA, "Solo con la Política de datos anterior a la 1.1 y sin NEGOCIOS_PREVISUALIZAR=si");

  test("ningún archivo de out/ menciona la página (solo queda el nombre de la propiedad opcional `enlaceNegocios` en el código del encabezado)", () => {
    const menciones: string[] = [];
    // Decisión QA 2026-12-01: la frase del ADN de /quienes-somos/ («con los negocios hablamos de usted») usa «negocios» como palabra común,
    // no menciona la página. Se descarta esa frase exacta y, de lo que queda, se busca cualquier «negocios» (ruta /negocios/, «Para negocios»,
    // el enlace, el bloque del inicio): una mención nueva de la página sigue rompiendo la compuerta, una frase nueva con la palabra también
    // y obliga a revisarla aquí.
    const FRASE_ADN = /con los negocios hablamos de usted/gi;
    const recorrer = (dir: string) => {
      for (const nombre of readdirSync(dir)) {
        const ruta = join(dir, nombre);
        if (statSync(ruta).isDirectory()) recorrer(ruta);
        else if (/\.(html|txt|xml|js|json)$/.test(nombre) && /negocios/i.test(readFileSync(ruta, "utf8").replaceAll("enlaceNegocios", "").replace(FRASE_ADN, ""))) menciones.push(ruta);
      }
    };
    recorrer("out");
    expect(menciones).toEqual([]);
  });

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

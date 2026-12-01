import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { leerConfig } from "./ayudas";

// Ronda QA 2026-12-01 de /quienes-somos/ y /mundo-cafe/. Informe: docs/qa/2026-12-01-quienes-somos-mundo-cafe.md.
// Complementa e2e/quienes-somos-mundo-cafe.spec.ts (del desarrollador). Las capturas de página completa se guardan en docs/qa/capturas/.
const RUTAS = ["/quienes-somos/", "/mundo-cafe/"];
const NOMBRE_CAPTURA: Record<string, string> = { "/quienes-somos/": "quienes-somos", "/mundo-cafe/": "mundo-cafe" };

const sinDesborde = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

async function axeGrave(page: Page) {
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  return r.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`);
}

async function tema(page: Page, t: "light" | "dark") {
  await page.evaluate((v) => {
    document.documentElement.setAttribute("data-theme", v);
    document.querySelector("main")?.setAttribute("data-theme", v);
  }, t);
  await page.waitForTimeout(300);
}

for (const ruta of RUTAS) {
  test.describe(`QA ${ruta}`, () => {
    test("todos los href: internos responden 200, las anclas existen, wa.me y externo correctos", async ({ page, request }) => {
      await page.goto(ruta);
      const enlaces = await page.locator("a[href]").evaluateAll((as) => as.map((a) => ({ href: a.getAttribute("href")!, rel: a.getAttribute("rel") ?? "", target: a.getAttribute("target") ?? "" })));
      expect(enlaces.length).toBeGreaterThan(10);
      const vistos = new Set<string>();
      for (const e of enlaces) {
        if (vistos.has(e.href)) continue;
        vistos.add(e.href);
        if (e.href.startsWith("#")) {
          await expect(page.locator(e.href), `ancla ${e.href}`).toHaveCount(1);
        } else if (e.href.startsWith("/") && !e.href.startsWith("/icon")) {
          const ruta404 = e.href.split("#")[0];
          const r = await request.get(ruta404);
          expect(r.status(), e.href).toBe(200);
          if (e.href.includes("#")) {
            const id = e.href.split("#")[1];
            expect(await r.text(), `ancla ${e.href}`).toContain(`id="${id}"`);
          }
        } else if (e.href.startsWith("https://wa.me/")) {
          const u = new URL(e.href);
          expect(u.pathname).toBe(`/${leerConfig("whatsapp")}`);
          const texto = u.searchParams.get("text");
          if (texto) {
            // Texto prellenado fijo, sin datos personales ni de pedido.
            expect(texto).toMatch(/^Hola, De Santander\. Tengo una pregunta sobre /);
            expect(texto).not.toMatch(/\d{7,}|@|DS-\d/);
            expect(texto.length).toBeLessThan(200);
          }
          expect(e.target).toBe("_blank");
          expect(e.rel).toMatch(/noopener/);
        } else if (e.href.startsWith("http")) {
          expect(e.rel, e.href).toMatch(/noopener/);
          expect(e.target, e.href).toBe("_blank");
        } else if (e.href.startsWith("mailto:")) {
          expect(e.href).toBe(`mailto:${leerConfig("correo_contacto")}`);
        }
      }
    });

    test("reglas de contenido: sin CONFIRMAR/TODO, sin «Café de Santander» fuera del <cite>, sin emojis, sin sello SCA ni puntajes", async ({ page, request }) => {
      await page.goto(ruta);
      const html = await (await request.get(ruta)).text();
      expect(html).not.toMatch(/\[CONFIRMAR\]|TODO\(|TODO:/);
      const visible = await page.locator("body").innerText();
      expect(visible).not.toMatch(/CONFIRMAR|TODO/);
      // «Café de Santander» solo dentro de <cite> (nombre de la página fuente del Comité).
      const sinCite = await page.evaluate(() => {
        document.querySelectorAll("cite").forEach((n) => ((n as HTMLElement).style.display = "none"));
        return document.body.innerText;
      });
      expect(sinCite).not.toMatch(/Café de Santander/i);
      // Palabras prohibidas de la marca.
      expect(visible).not.toMatch(/gourmet|premium|exótic|mágic|el mejor/i);
      expect(visible).not.toMatch(/\p{Emoji_Presentation}/u);
      expect(visible).not.toMatch(/\bPTS SCA\b|puntaje SCA/i);
      await expect(page.locator('[data-testid*="sello"], [aria-label*="SCA"]')).toHaveCount(0);
      // Datos del vendedor que faltan no se filtran como marcadores.
      expect(visible).not.toMatch(/undefined|null|NaN|\[object/);
    });

    for (const ancho of [360, 768, 1024, 1280]) {
      test(`a ${ancho} px: sin desborde, un solo h1, foco visible`, async ({ page }) => {
        await page.setViewportSize({ width: ancho, height: 800 });
        await page.goto(ruta);
        await page.waitForLoadState("networkidle");
        expect(await sinDesborde(page)).toBeLessThanOrEqual(0);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("main")).toHaveCount(1);
        // Tab recorre los primeros 25 elementos enfocables: cada uno con contorno visible y ninguno oculto (visibility/zero-size).
        for (let i = 0; i < 25; i++) {
          await page.keyboard.press("Tab");
          const m = await page.evaluate(() => {
            const a = document.activeElement as HTMLElement;
            if (!a || a === document.body) return null;
            const cs = getComputedStyle(a);
            const r = a.getBoundingClientRect();
            const sombra = cs.boxShadow !== "none";
            return { t: (a.textContent || a.getAttribute("aria-label") || a.tagName).trim().slice(0, 30), contorno: cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0, sombra, visible: r.width > 0 && r.height > 0 };
          });
          if (!m) continue;
          expect(m.visible, `Tab ${i + 1} «${m.t}» visible`).toBe(true);
          expect(m.contorno || m.sombra, `Tab ${i + 1} «${m.t}» con foco visible`).toBe(true);
        }
      });
    }

    for (const ancho of [360, 1280]) {
      test(`axe sin serias ni críticas, tema claro, ${ancho} px`, async ({ page }) => {
        await page.setViewportSize({ width: ancho, height: 900 });
        await page.goto(ruta);
        expect(await axeGrave(page)).toEqual([]);
      });
      // La página no tiene modo oscuro global: sus bloques oscuros (`data-theme="dark"`: pie y, en /quienes-somos/, el ADN) se revisan donde
      // están. Forzar el tema oscuro en toda la página es artificial (ver QA-001, observación) y no se usa como criterio.
      test(`axe sin serias ni críticas en los bloques oscuros reales, ${ancho} px`, async ({ page }) => {
        await page.setViewportSize({ width: ancho, height: 900 });
        await page.goto(ruta);
        const n = await page.locator('[data-theme="dark"]').count();
        expect(n).toBeGreaterThan(0);
        const r = await new AxeBuilder({ page }).include('[data-theme="dark"]').withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(r.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
      });
    }

    test("prefers-reduced-motion: sin transiciones ni animaciones en main", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(ruta);
      const m = await page.evaluate(() =>
        [...document.querySelectorAll("main, main *")]
          .map((e) => getComputedStyle(e))
          .filter((cs) => (cs.animationName !== "none" && parseFloat(cs.animationDuration) > 0.01) || (parseFloat(cs.transitionDuration) > 0.01 && cs.transitionProperty !== "none"))
          .length,
      );
      expect(m, "elementos con animación o transición bajo reduced-motion").toBe(0);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).not.toBe("smooth");
    });

    for (const ancho of [360, 1280]) {
      test(`captura de página completa a ${ancho} px (tema claro)`, async ({ page }) => {
        await page.setViewportSize({ width: ancho, height: 900 });
        await page.goto(ruta);
        await page.waitForLoadState("networkidle");
        await tema(page, "light");
        await page.screenshot({ path: `docs/qa/capturas/2026-12-01-${NOMBRE_CAPTURA[ruta]}-${ancho}.png`, fullPage: true });
      });
    }
  });
}

test("el índice de /mundo-cafe/: cada ancla lleva a su sección sin quedar bajo el encabezado fijo", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/mundo-cafe/");
  const indice = page.getByTestId("indice-mundo-cafe");
  const hrefs = await indice.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  expect(hrefs.length).toBeGreaterThan(1);
  for (const h of hrefs) {
    await indice.locator(`a[href="${h}"]`).click();
    await page.waitForTimeout(300);
    await expect(page).toHaveURL(new RegExp(`${h}$`));
    const y = await page.locator(h).evaluate((e) => e.getBoundingClientRect().top);
    const cab = await page.locator("header").first().evaluate((e) => e.getBoundingClientRect().bottom);
    expect(y, `${h} bajo el encabezado`).toBeGreaterThanOrEqual(cab - 2);
  }
});

test("el pie de ambas páginas no incluye razón social vacía ni TODO", async ({ page }) => {
  for (const ruta of RUTAS) {
    await page.goto(ruta);
    await expect(page.locator("footer")).not.toContainText(/TODO|CONFIRMAR/);
    await expect(page.getByTestId("pie-vendedor")).toBeVisible();
  }
});

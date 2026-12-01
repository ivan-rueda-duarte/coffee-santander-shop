import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// Ronda QA 2026-12-01: build de publicación de la Política 1.1 (docs/qa/2026-12-01-negocios-b2b.md, «Build de publicación»).
const SERIAS = ["serious", "critical"];
const RUTAS = ["/", "/negocios/", "/legal/privacidad/"];

async function tema(page: Page, t: "light" | "dark") {
  await page.evaluate((v) => {
    document.documentElement.setAttribute("data-theme", v);
    document.querySelector("main")?.setAttribute("data-theme", v);
  }, t);
  await page.waitForTimeout(400);
}

for (const ancho of [360, 1280]) {
  for (const t of ["light"] as const) {
    for (const ruta of RUTAS) {
      test(`axe sin violaciones serias: ${ruta} a ${ancho} px, tema ${t}`, async ({ page }) => {
        await page.setViewportSize({ width: ancho, height: 800 });
        await page.goto(ruta, { waitUntil: "networkidle" });
        await tema(page, t);
        const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const v = r.violations.filter((x) => SERIAS.includes(x.impact ?? "")).map((x) => `${x.id}: ${x.nodes.map((n) => n.target.join(" ")).join(" | ")}`);
        expect(v).toEqual([]);
      });
    }
  }
}

// El sitio es solo claro: `data-theme="dark"` existe únicamente en bloques (portada, pie, banda del formulario). Forzar el tema oscuro en toda la
// página no es un estado real (las tarjetas de tinte fijo quedarían con tinta clara, razón 1:1); por eso solo se mide el tema claro, que es el de la banda.
for (const t of ["light"] as const) {
  test(`contraste de todo el texto de la banda de segmentos de /negocios/ >= 4,5:1 (${t})`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/negocios/", { waitUntil: "networkidle" });
    await tema(page, t);
    const peores = await page.locator("#segmentos").evaluate((raiz) => {
      const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
      const lum = ([r, g, b]: number[]) => {
        const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const salida: { texto: string; ratio: number; color: string; fondo: string; grande: boolean }[] = [];
      for (const el of raiz.querySelectorAll("*")) {
        const propio = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
        if (!propio) continue;
        let n: Element | null = el;
        let fondo = [255, 255, 255];
        while (n) {
          const c = rgb(getComputedStyle(n).backgroundColor);
          if (c.length >= 3 && (c.length === 3 || c[3] > 0.95)) { fondo = c.slice(0, 3); break; }
          n = n.parentElement;
        }
        const cs = getComputedStyle(el);
        const [a, b] = [lum(rgb(cs.color)), lum(fondo)].sort((x, y) => y - x);
        const px = parseFloat(cs.fontSize);
        const grande = px >= 24 || (px >= 18.66 && parseInt(cs.fontWeight) >= 700);
        salida.push({ texto: (el.textContent ?? "").trim().slice(0, 40), ratio: Math.round(((a + 0.05) / (b + 0.05)) * 100) / 100, color: cs.color, fondo: fondo.join(","), grande });
      }
      return salida;
    });
    test.info().annotations.push({ type: "contraste", description: JSON.stringify(peores.sort((x, y) => x.ratio - y.ratio).slice(0, 4)) });
    expect(peores.length).toBeGreaterThan(0);
    for (const p of peores) expect(p.ratio, JSON.stringify(p)).toBeGreaterThanOrEqual(p.grande ? 3 : 4.5);
  });
}

test("el enlace «Para negocios» del pie mide >= 44 px de alto y de ancho a 360 px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/", { waitUntil: "networkidle" });
  const enlace = page.locator("footer").getByRole("link", { name: "Para negocios" });
  await expect(enlace).toHaveCount(1);
  await enlace.scrollIntoViewIfNeeded();
  const caja = (await enlace.boundingBox())!;
  expect(caja.height).toBeGreaterThanOrEqual(44);
  expect(caja.width).toBeGreaterThanOrEqual(44);
});

import { defineConfig, devices } from "@playwright/test";

// Las pruebas corren contra el sitio estático (out/), igual que lo servirá GitHub Pages.
// E2E_PUERTO permite correr en paralelo con otro árbol de trabajo que ya use el 4173.
const PUERTO = Number(process.env.E2E_PUERTO ?? 4173);

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${PUERTO}`, trace: "retain-on-failure", locale: "es-CO", timezoneId: "America/Bogota" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // E2E_SIN_BUILD=1 sirve el out/ ya construido (CI construye una vez y reparte las pruebas en fragmentos).
  webServer: {
    command: process.env.E2E_SIN_BUILD ? `npx serve out -l ${PUERTO} -n` : `npm run build && npx serve out -l ${PUERTO} -n`,
    url: `http://localhost:${PUERTO}`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});

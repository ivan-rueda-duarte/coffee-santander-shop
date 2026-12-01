import { expect, test, type Page } from "@playwright/test";
import { AVISO_RETRACTO, constanciaMensaje, enviarPorWhatsapp, recuperarPedido, TEXTO_PAGO_FORMULARIO, textosCasillas } from "./ayudas";

async function agregarCasaMartinez(page: Page) {
  await page.goto("/cafes/cafe-casa-martinez/");
  await page.getByRole("radio", { name: "Molido" }).check({ force: true });
  await page.getByRole("radio", { name: /^500 g/ }).check({ force: true });
  await expect(page.getByText("1 × 500 g · molido")).toBeVisible();
  await page.getByRole("button", { name: "Agregar al pedido" }).click();
  await expect(page.getByRole("status")).toContainText("Agregaste Café Casa Martínez: 500 g, molido");
}

async function llenarEnvio(page: Page) {
  await page.getByLabel("Nombre completo").fill("Ana Rueda");
  await page.getByLabel("Celular").fill("300 123 4567");
  await page.getByLabel("Departamento").selectOption("Santander");
  await page.getByLabel("Municipio").selectOption("Bucaramanga");
  await page.getByLabel("Dirección").fill("Calle 45 # 12-30");
  await page.getByLabel("Barrio").fill("Cabecera");
  await page.getByLabel(/Indicaciones/).fill("Dejar en portería");
}

test.describe("pedido", () => {
  test("4. ficha → cajón → envío → resumen → «Enviar por WhatsApp» abre wa.me en el mismo clic (A1, LEG-172)", async ({ page }) => {
    await agregarCasaMartinez(page);

    // Cajón «Tu pedido»
    await page.getByRole("button", { name: /^Pedido/ }).click();
    const cajon = page.getByRole("dialog", { name: "Tu pedido" });
    await expect(cajon).toContainText("Café Casa Martínez");
    await expect(cajon).toContainText("$47.000");
    await cajon.getByRole("link", { name: /Continuar con el envío/ }).click();

    // 2. Envío (A1: sin paso Carrito): indicador «Pedido · Envío · Resumen» y bloque compacto «Tu pedido»
    await expect(page).toHaveURL(/\/pedido\/$/);
    await expect(page.getByRole("heading", { name: "¿A dónde enviamos?" })).toBeFocused();
    const pasos = page.getByRole("list", { name: "Pasos del pedido" });
    await expect(pasos.getByRole("listitem")).toHaveText(["Pedido, hecho", "2Envío", "3Resumen"]);
    await expect(pasos.locator('[aria-current="step"]')).toContainText("Envío");
    await expect(page.getByTestId("bloque-tu-pedido")).toContainText("Café Casa Martínez · 500 g · molido × 1");
    await expect(page.getByTestId("bloque-tu-pedido")).toContainText("1 bolsa");
    await page.getByRole("button", { name: "Editar el pedido" }).click();
    await expect(page.getByRole("dialog", { name: "Tu pedido" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Editar el pedido" })).toBeFocused();
    await page.getByRole("button", { name: /Ver el resumen/ }).click();
    await expect(page.getByRole("alert").filter({ hasText: "datos por corregir" })).toBeVisible();
    await expect(page.getByText("Escribe tu nombre.")).toBeVisible();
    await expect(page.getByLabel("Nombre completo")).toBeFocused();
    await llenarEnvio(page);
    await page.getByLabel("Celular").fill("12345");
    // LEG-144: sin campo de forma de pago; texto fijo de D5 §6.3.
    await expect(page.getByRole("radio", { name: /Bre-B|contraentrega/i })).toHaveCount(0);
    await expect(page.getByTestId("texto-pago")).toContainText(TEXTO_PAGO_FORMULARIO);
    await page.getByRole("button", { name: /Ver el resumen/ }).click();
    await expect(page.getByText(/celular colombiano de 10 dígitos/)).toBeVisible();
    await page.getByLabel("Celular").fill("300 123 4567");
    await page.getByRole("button", { name: /Ver el resumen/ }).click();

    // 3. Resumen: las casillas vienen sin marcar
    await expect(page.getByRole("heading", { name: "Revisa tu pedido" })).toBeVisible();
    await expect(page.getByText("La forma de pago se confirma por WhatsApp antes de que pagues")).toHaveCount(0);
    await expect(page.getByTestId("resumen-pago")).toHaveText("Pago: transferencia o Bre-B");
    // D5 §6.3: el retracto de 5 días hábiles se informa antes de las casillas.
    await expect(page.getByTestId("aviso-retracto")).toHaveText(AVISO_RETRACTO);
    const autorizacion = page.getByRole("checkbox", { name: /Autorizo a .+ a tratar mis datos personales/ });
    const terminos = page.getByRole("checkbox", { name: /acepto los Términos y condiciones/ });
    await expect(autorizacion).not.toBeChecked();
    await expect(terminos).not.toBeChecked();
    // Textos exactos de D2 «Textos de las casillas» (paquete del abogado v1.0); versión y fecha salen de data/config.csv.
    const casillas = textosCasillas();
    await expect(autorizacion).toHaveAccessibleName(casillas.autorizacion);
    await expect(terminos).toHaveAccessibleName(casillas.terminos);
    // El botón queda deshabilitado mientras falte una casilla (§4.3).
    const preparar = page.getByRole("button", { name: "Enviar por WhatsApp" });
    await expect(preparar).toBeDisabled();
    await autorizacion.check();
    await expect(preparar).toBeDisabled();
    await terminos.check();
    await expect(preparar).toBeEnabled();
    await expect(page.getByTestId("respaldo-whatsapp")).toHaveCount(0);

    // 4. Un clic: se abre wa.me en una pestaña nueva, el pedido se vacía y queda «Mensaje listo» con el respaldo
    // (LEG-172, LEG-173; v1.12, LEG-188): el foco va a su h1.
    const href = await enviarPorWhatsapp(page);
    await expect(page.getByRole("heading", { level: 1, name: "Envía el mensaje en WhatsApp" })).toBeFocused();
    expect(href.startsWith("https://wa.me/573001129874?text=")).toBe(true);
    const texto = decodeURIComponent(href.split("?text=")[1]);
    expect(texto).toContain("• Café Casa Martínez (Guanentá) — Molido — 500\u00A0g × 1 = $47.000");
    // D5 §6.4 con número DS generado en el navegador (P39 = a, LEG-150).
    expect(texto).toMatch(/^¡Hola, De Santander! Envío mi solicitud de compra N\.° DS-\d{6}-\d{4}-[A-Z2-9]{4} para que me confirmen el total con el envío\./);
    expect(texto).toContain("Subtotal de productos: $47.000 (IVA del 5 % incluido)");
    expect(texto.endsWith(`\n\n${constanciaMensaje()}`)).toBe(true);
    expect(texto).not.toMatch(/finalizar|promociones/i);
    expect(texto).toContain("Envío: zona 1, $8.800 (IVA incluido)");
    expect(texto).toContain("Nombre: Ana Rueda");
    expect(texto).toContain("Celular: 300 123 4567");
    expect(texto).toContain("Departamento y municipio: Santander, Bucaramanga");
    expect(texto).toContain("Dirección: Calle 45 # 12-30 · Barrio: Cabecera");
    expect(texto).toContain("Indicaciones: Dejar en portería");
    expect(texto).toContain("\nPago: transferencia o Bre-B\n");
    expect(texto).not.toMatch(/contraentrega|Forma de pago/i);
    await expect(page.getByRole("status").filter({ hasText: "¿No se abrió WhatsApp?" })).toHaveText("¿No se abrió WhatsApp? Copia el mensaje y envíalo al +57 300 112 9874.");
    await expect(page.locator("#mensaje-pedido")).toHaveText(texto);
    await expect(page.getByRole("heading", { name: /Tu pedido está listo/ })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Enviar por WhatsApp/ })).toHaveCount(0);

    // Segundo clic sin cambios: mismo enlace, mismo número DS (§4 bis 1)
    expect(await enviarPorWhatsapp(page)).toBe(href);

    // Recuperar el pedido y volver al envío
    await recuperarPedido(page);
    await expect(page.getByRole("heading", { name: "Revisa tu pedido" })).toBeFocused();
    await page.getByRole("button", { name: "Volver al envío" }).click();
    await expect(page.getByRole("heading", { name: "¿A dónde enviamos?" })).toBeVisible();
  });

  test("Vaciar pedido se puede deshacer", async ({ page }) => {
    await agregarCasaMartinez(page);
    await page.getByRole("button", { name: /^Pedido/ }).click();
    const cajon = page.getByRole("dialog", { name: "Tu pedido" });
    await cajon.getByRole("button", { name: "Vaciar pedido" }).click();
    await expect(cajon).toContainText("Tu pedido está vacío");
    await cajon.getByRole("button", { name: "Deshacer" }).click();
    await expect(cajon).toContainText("Café Casa Martínez");
  });

  test("cantidad: máximo de 20 bolsas por línea", async ({ page }) => {
    await page.goto("/cafes/cafe-arreboles/");
    const mas = page.getByRole("button", { name: "Una bolsa más" });
    for (let i = 0; i < 25; i++) if (await mas.isEnabled()) await mas.click();
    await expect(mas).toBeDisabled();
    await expect(page.getByRole("group", { name: "Cantidad de bolsas" })).toContainText("20");
    await page.getByRole("button", { name: "Agregar al pedido" }).click();
    await page.getByRole("button", { name: "Agregar al pedido" }).click();
    await expect(page.getByRole("status")).toContainText("hasta 20 bolsas");
  });

  test("5. recargar conserva el carrito y se sincroniza entre pestañas", async ({ page, context }) => {
    await agregarCasaMartinez(page);
    await page.reload();
    await expect(page.getByRole("button", { name: /^Pedido 1 bolsa/ })).toBeVisible();

    const otra = await context.newPage();
    await otra.goto("/");
    await expect(otra.getByRole("button", { name: /^Pedido 1 bolsa/ })).toBeVisible();
    await otra.getByRole("button", { name: /Agregar Café Arreboles/ }).click();
    await expect(page.getByRole("button", { name: /^Pedido 2 bolsas/ })).toBeVisible();
  });

  test("el carrito guardado por la v1 se migra", async ({ page }) => {
    await page.addInitScript(() => {
      if (!localStorage.getItem("desantander.carrito.v2") && !sessionStorage.getItem("migrado")) {
        localStorage.setItem(
          "desantander.carrito.v1",
          JSON.stringify({ lines: [{ cafeId: 5, gramos: 250, molienda: "Molido", qty: 3 }], ciudad: "Cali", pago: "Efectivo contraentrega", sent: false }),
        );
        sessionStorage.setItem("migrado", "1");
      }
    });
    await page.goto("/pedido/");
    // Los ids de la v1 apuntan a cafés que ya no están en data/catalogo.csv (cafe-oiba): el pedido se muestra vacío.
    await expect(page.getByRole("heading", { name: "Tu pedido está vacío" })).toBeVisible();
    const guardado = await page.evaluate(() => [localStorage.getItem("desantander.carrito.v1"), localStorage.getItem("desantander.carrito.v2")]);
    expect(guardado[0]).toBeNull();
    expect(JSON.parse(guardado[1]!).lineas).toEqual([]); // la línea huérfana se descarta
  });

  test("documento y código postal: opcionales, validados, en el mensaje y nunca en localStorage", async ({ page }) => {
    await agregarCasaMartinez(page);
    await page.goto("/pedido/");
    await llenarEnvio(page);

    // Sin documento ni código postal no hay error; el selector ofrece los cuatro tipos.
    await expect(page.getByLabel("Tipo de documento")).toContainText("Cédula de ciudadanía");
    await expect(page.getByLabel("Tipo de documento")).toContainText("Permiso por Protección Temporal (PPT)");
    const visor = page.getByRole("link", { name: "visor de 4-72" });
    await expect(visor).toHaveAttribute("href", "https://visor.codigopostal.gov.co/472/visor/");
    await expect(visor).toHaveAttribute("target", "_blank");
    await expect(visor).toHaveAttribute("rel", "noopener noreferrer");
    await expect(page.getByLabel("Código postal")).toHaveAttribute("autocomplete", "postal-code");
    await expect(page.getByLabel("Número de documento")).toHaveAttribute("autocomplete", "off");

    // Número sin tipo y código postal de otro departamento.
    await page.getByLabel("Número de documento").fill("1.098.765.432");
    await page.getByLabel("Código postal").fill("110111");
    await page.getByRole("button", { name: /Ver el resumen/ }).click();
    await expect(page.getByText("Elige el tipo de documento.")).toBeVisible();
    await expect(page.getByText("Este código no corresponde a Santander. Revísalo en el visor de 4-72.")).toBeVisible();

    await page.getByLabel("Tipo de documento").selectOption("CC");
    await expect(page.getByLabel("Número de documento")).toHaveAttribute("inputmode", "numeric");
    await page.getByLabel("Código postal").fill("680001");
    await page.getByRole("button", { name: /Ver el resumen/ }).click();

    await expect(page.getByRole("heading", { name: "Revisa tu pedido" })).toBeVisible();
    await expect(page.getByText("Documento: CC 1098765432")).toBeVisible();
    await expect(page.getByText("Código postal: 680001")).toBeVisible();
    await page.getByRole("checkbox", { name: /Autorizo a .+ a tratar mis datos personales/ }).check();
    await page.getByRole("checkbox", { name: /acepto los Términos y condiciones/ }).check();
    const href = await enviarPorWhatsapp(page);
    const texto = decodeURIComponent(href.split("?text=")[1]);
    expect(texto).toContain("Documento: CC 1098765432");
    expect(texto).toContain("Dirección: Calle 45 # 12-30 · Barrio: Cabecera\nCódigo postal: 680001");
    expect(texto).not.toContain("Cédula");

    const almacenado = await page.evaluate(() => Object.keys(localStorage).map((k) => `${k}=${localStorage.getItem(k)}`).join("\n"));
    expect(almacenado).toContain("desantander.carrito.v2");
    for (const dato of ["1098765432", "1.098.765.432", "680001", "110111", "numeroDocumento", "tipoDocumento", "codigoPostal", "formaPago", "municipio", "Bucaramanga", "DS-"]) expect(almacenado).not.toContain(dato);
  });

  test("sin pedido, /pedido/ explica que está vacío y recargar el resumen vuelve al envío", async ({ page }) => {
    await page.goto("/pedido/");
    await expect(page.getByRole("heading", { name: "Tu pedido está vacío" })).toBeVisible();
    await expect(page.getByRole("list", { name: "Pasos del pedido" })).toHaveCount(0);
    await agregarCasaMartinez(page);
    await page.goto("/pedido/?paso=resumen");
    await expect(page.getByRole("heading", { name: "¿A dónde enviamos?" })).toBeVisible();
    await expect(page).toHaveURL(/\/pedido\/$/);
  });

  // A1 y LEG-175: ya no hay pasos Carrito ni Confirmación; ?paso=envio se acepta por compatibilidad.
  for (const viejo of ["envio", "carrito", "confirmacion", "otro"]) {
    test(`?paso=${viejo} se reemplaza por /pedido/ (paso Envío)`, async ({ page }) => {
      await agregarCasaMartinez(page);
      await page.goto(`/pedido/?paso=${viejo}`);
      await expect(page).toHaveURL(/\/pedido\/$/);
      await expect(page.getByRole("heading", { name: "¿A dónde enviamos?" })).toBeVisible();
      await expect(page.getByText(/Confirmación|Carrito/)).toHaveCount(0);
    });
  }
});

# Ronda QA — Presentación de 2,5 kg y precio por gramo (PUM) — 2026-11-30

Rama `main`, HEAD `67f1028` (cambios `584f511` documentos, `a7beb21` tamaño de 2500 g y formato único del contenido neto, `67f1028` precio por gramo). Chromium de Playwright, Linux. El `next dev` del dueño en el puerto 3000 no se tocó.

Documentos contrastados: `docs/diseno/2026-11-30-precio-por-gramo.md` (§5), `docs/diseno/2026-11-30-presentacion-2500g.md`, `docs/legal/revisiones/2026-11-30-presentacion-2500g.md` (v0.2, LEG-192 a LEG-203), `docs/legal/microcopy-legal.md` §10.

## Builds usados

El precio de 2,5 kg de Casa Martínez **no está** en `data/catalogo.csv` (P41 sin decidir). Para probarlo de punta a punta no se tocó el CSV del repositorio: se construyó una **copia** (`git archive HEAD` en el scratchpad, con su propio `node_modules`) con el CSV de la copia modificado. Así el `next dev` del dueño nunca vio el cambio. `git status` no muestra `data/catalogo.csv` en ningún momento de la ronda.

| Puerto | Build | CSV |
|---|---|---|
| 4173 / 4710 | `out/` del repositorio en `67f1028` | el del repositorio (sin 2,5 kg) |
| 4711 | copia de `67f1028` | Casa Martínez con `precio_2500g = 210000` |
| 4712 | copia de `67f1028` (dato de prueba) | Casa Martínez 30000 / 47000 / **90000** / 210000 con `agotados = 2500`; Arreboles `agotados = 250\|500` |
| 4714 | copia de `67f1028` (`E2E_AGOTADO_URL` de rondas anteriores) | Casa Martínez `agotados = 250`; Arreboles `agotados = 250\|500` |
| 4713 | copia de `690d157` (antes del cambio) | el de ese commit |

El 90000 de 1 kg es un valor de prueba para el caso de 4 tamaños (diseño §5); nunca se escribió en el repositorio.

## Comandos ejecutados y resultado

| Comando | Resultado |
|---|---|
| `npm run lint` | pasa |
| `npm run typecheck` | pasa |
| `npm test -- --coverage` (`npx vitest run --coverage`) | pasa: **46 archivos, 687 pruebas**. Cobertura de `src/domain/`: **99,71 % sentencias, 96,61 % ramas, 99,42 % funciones, 99,87 % líneas** |
| `npm run e2e -- --trace off` (estado commiteado, antes de escribir el spec nuevo) | **642 pasan, 6 fallan, 61 omitidas** (4,1 min). Fallan: 3 de QA-038 y 2 de QA-039 (abiertos, a propósito) y 1 intermitente: «catálogo y mapa › ordenar por precio muestra una lista plana» → **QA-040** |
| `npm run e2e -- --trace off` (estado commiteado + spec nuevo + ajustes de pruebas de esta ronda) | **661 pasan, 7 fallan, 78 omitidas** (4,4 min). Fallan solo las esperadas: QA-038 ×3, QA-039 ×2 y QA-040 ×2 (criterio de cierre). «lista plana» y «movimiento reducido» pasaron |
| Suite completa con `E2E_PUERTO=4710 E2E_2500_URL=…4711 E2E_4TAMANOS_URL=…4712 E2E_AGOTADO_URL=…4714` | **683 pasan, 10 fallan, 53 omitidas** (7,5 min, máquina cargada). Fallan: QA-038 ×3, QA-039 ×2, QA-040 ×2 (criterio de cierre, a propósito), «lista plana» (QA-040), «movimiento reducido» (**QA-041**, corregido en la prueba en esta ronda) y una vez «otra pestaña: recibe el pedido vacío…» (`vaciar-pedido-al-enviar.spec.ts`, timeout de 30 s en `fill` con la máquina cargada; no se reprodujo: 55 de 55 con 12 trabajadores, 20 de 20 aislada; ver O-5) |
| Suite completa contra el build con 2,5 kg (`E2E_PUERTO=4711`) | **655 pasan, 11 fallan, 78 omitidas**. Fallan QA-038 ×3, QA-039 ×2 y 6 del bloque «CSV del repositorio» del spec nuevo (esperan el CSV sin 2,5 kg; es lo previsto). **Ninguna prueba anterior se rompe con la presentación de 2,5 kg** |
| `e2e/qa-2026-11-30-presentacion-2500g-pum.spec.ts` con los tres builds, `--repeat-each=5 --workers=10` | **175 de 175** (antes de añadir QA-040) |
| Ídem sin variables (como corre en la suite) | 18 pasan, 17 omitidas con motivo («Requiere un build con precio_2500g…», «Requiere el build de prueba con 4 tamaños…») |
| QA-040 (criterio de cierre), en HEAD y en `690d157` | falla 4 de 4 en HEAD y 2 de 2 en `690d157` (a propósito) |
| «lista plana», `--repeat-each=80 --workers=16` | HEAD: 13 y 31 fallas de 80; `690d157`: 20 de 80. Aislada (`--repeat-each=20`): 20 de 20 |
| «movimiento reducido» (`accesibilidad.spec.ts`) antes del ajuste, `--repeat-each=20 --workers=8` | HEAD: 7 de 20 fallan; `690d157`: 5 de 20. Con 1 trabajador: 10 de 10. Después del ajuste: **40 de 40** con 10 trabajadores; con `reducedMotion: no-preference` la prueba nueva **falla** (detecta la animación) |
| Specs con `E2E_AGOTADO_URL` (`qa-2026-11-18-cierre-media`, `qa-2026-11-18-ux-a2-m9`, `qa-2026-11-18-ux-media`, `qa-2026-11-19-verificacion-qa-029`, filtro «agotad») | antes del ajuste: 8 fallan (miden `<small>` de las píldoras retiradas); después: **8 de 8** |
| `qa-2026-11-19-verificacion-qa-029.spec.ts` contra 4710, 4711 y 4712 | después del ajuste de QA: 17 pasan, 2 omitidas en los tres |
| `grep -rliE "gourmet\|premium\|exótic\|mágic\|el mejor\|Café de Santander" out/ --include=*.html` | 0 archivos |
| `grep -rEil "service_role\|SANITY_API_TOKEN\|sk[A-Za-z0-9]{20,}" out/` | 0 archivos |
| `grep -rl "TODO(dato" out/` | 0 archivos |
| `grep -rnoE "[^0-9$.]2[.]?500[  ]?g\b\|[^0-9$.]1[.]?000[  ]?g\b" out/` (y en el build de 2,5 kg) | 0 coincidencias |
| `grep -rliE "ahorra\|mayorista\|más barato" out/ --include=*.html` | 0 archivos |
| `grep -rl "Gramo a" out/ --include=*.html` | `index.html`, `cafes/index.html`, las 2 fichas y `provincias/guanenta`, `provincias/soto` (tarjetas y filas de la ficha). Ninguna página de pedido, envío ni legal |

**Veredicto: APTO CON OBSERVACIONES.** El cambio cumple la especificación de diseño §5 y los puntos de QA de la revisión legal en todos los anchos y estados probados. No hay defectos Bloqueantes ni Altos abiertos. Se abren **QA-040 (Baja, anterior al cambio)** y **QA-041 (Baja, de la prueba; Cerrado en esta ronda)**. Siguen abiertos QA-038 y QA-039. Recordatorio que no es de QA: la presentación de 2,5 kg **no se publica** mientras sigan abiertos LEG-192 (Bloqueante legal: rótulo y alcance de la NSA, D-31 y D-32) y la decisión P41 del dueño; el CSV del repositorio la tiene vacía, como corresponde.

## 1. Ficha: filas de tamaño con PUM (diseño §2 y §5)

| # | Comprobación | Resultado | Prueba |
|---|---|---|---|
| 1 | Casa Martínez con 2 tamaños (CSV del repo) a 320 × 640, 360 × 800 y 1280 × 900: sin desbordamiento horizontal del documento ni de ninguna fila; una fila por tamaño; una columna por debajo de 640 px y dos desde 640 px; cada fila ≥ 44 px (mide 54 px: 52 + 2 de borde) | ✅ | spec nuevo › «Casa Martínez a {ancho}…» |
| 2 | Con 3 tamaños (build 4711) en los mismos anchos: ídem; a 1.280 quedan 2 + 1 | ✅ | › «ficha a {ancho}: 3 filas…»; capturas `2026-11-30-ficha-2500-{320,360,1280}.png` |
| 3 | Con 4 tamaños (build 4712) en los mismos anchos: 4 filas en una columna a 320 y 360; 2 × 2 a 1.280 | ✅ | › «Casa Martínez con 4 tamaños…»; `2026-11-30-ficha-4tamanos-360.png` |
| 4 | Valores: Casa Martínez **$120,00 / $94,00 / $84,00**; Arreboles **$92,00 / $80,00**; 1 kg de prueba $90,00 | ✅ | ídem y unitarias `precio-unidad.test.ts` |
| 5 | Regla del 50 %: `font-size` calculado del PUM ÷ precio contiguo ≥ 0,5 en cada fila (12/14) | ✅ | `comprobarFilas` |
| 6 | Nombres accesibles (Chromium, `ariaSnapshot`): «250 g, $30.000, Gramo a $120,00» … «2,5 kg, $210.000, Gramo a $84,00»; agotado con otras disponibles: «2,5 kg, Agotado» (sin precio ni PUM); todo agotado: «250 g, Agotado, $23.000, Gramo a $92,00» | ✅ | ídem |
| 7 | Estados con axe (wcag2a/aa, 21a/aa; sin violaciones serias ni críticas) a 360: normal, marcado (500 g y 2,5 kg), foco de teclado (Tab desde «Molido» entra al radio marcado; contorno visible; flecha arriba cambia de tamaño), agotado parcial y todo agotado | ✅ | › «estados normal, marcado y foco…», «…4 tamaños…», «Arreboles todo agotado…» |
| 8 | PUM de la fila marcada en pergamino-50 (`rgb(247, 241, 230)`); en las no marcadas, `ink-muted` | ✅ | › «estados…» |
| 9 | `value` del radio sigue en `2500`; el texto visible es «2,5 kg» con U+00A0; ningún «2.500 g», «2500 g», «1.000 g» ni «1000 g» en la ficha | ✅ | › «ficha a {ancho}: 3 filas…» |
| 10 | Total, caption («1 × 2,5 kg · grano») y anuncio `aria-live` («1 bolsa de 2,5 kg, grano: $210.000») sin PUM | ✅ | › «el total, el caption y el anuncio…» |
| 11 | Píldoras de Presentación (Grano · Molido) sin cambio: 14/600, centradas, ≥ 44 px | ✅ | `qa-2026-11-19-verificacion-qa-029.spec.ts` |

## 2. Tarjeta del catálogo

| # | Comprobación | Resultado |
|---|---|---|
| 1 | En `/` y `/cafes/`: precio «desde» con «Gramo a $…» de **esa misma** presentación: Casa Martínez $30.000 + «Gramo a $120,00» (también con 2,5 kg: la bolsa más barata sigue siendo la de 250 g); Arreboles $23.000 + «Gramo a $92,00»; Arreboles todo agotado (build 4712) también | ✅ |
| 2 | Lector de pantalla: «Desde $30.000» y luego el PUM; nunca «$30.000 desde» (el «desde» visible es `aria-hidden`) | ✅ |
| 3 | PUM ≥ 50 % del precio (12/20); en una sola línea (16 px de alto); el pie no desborda a 320, 360, 640 ni 1.280 | ✅ |
| 4 | Encabezados de grupo «N café(s) · desde $X» sin «Gramo», `∞` ni `NaN` (LEG-202). El caso «ningún café con precio» no es construible con CSV válidos; lo cubren las unitarias de `textoEncabezadoGrupo` | ✅ |
| 5 | «Tamaños: 250 g · 500 g · 2,5 kg» (y «… · 1 kg · 2,5 kg» con 4); `aria-label` de «Agregar»: «Agregar Café Casa Martínez, 250 g, al pedido» | ✅ (O-3: a 320 px el «·» queda al final del renglón) |
| 6 | Sin «ahorra», «mayorista», «más barato» ni «%» en las tarjetas; axe de `main` sin violaciones graves | ✅ |

## 3. Carrito, envío y mensaje con 2,5 kg (build 4711)

| # | Comprobación | Resultado |
|---|---|---|
| 1 | Desde la ficha: 2,5 kg grano y luego molido. Avisos «Agregaste Café Casa Martínez: 2,5 kg, grano.» y «…, molido.»; el cajón tiene dos líneas «1 bolsa de 2,5 kg», selector «2,5 kg · $210.000», subtotal **$420.000**; `aria-label` de «Quitar» con «2,5 kg» | ✅ |
| 2 | «Tu pedido» en Envío: «Café Casa Martínez · 2,5 kg · grano × 1» | ✅ |
| 3 | **1 bolsa** (2.580 g), Bucaramanga: escalón de 5 kg, **$15.400**, total $225.400 | ✅ |
| 4 | **2 bolsas** (5.080 g, límite del escalón de 5 kg): **$15.400**, total **$435.400** | ✅ |
| 5 | **3 bolsas** (7.580 g): «por cotizar» y «Total sin envío $630.000» | ✅ |
| 6 | 3 bolsas con la comuna **Cabecera del Llano** (promoción vigente desde el 17/11): «Envío gratis», $0, «Total $630.000», referencia «el envío de más de 5 kg se cotiza». 2 bolsas con la comuna: referencia «el envío es de $15.400 y el total queda en $435.400» | ✅ |
| 7 | Mensaje de WhatsApp: «• Café Casa Martínez (Guanentá) — Grano — 2,5 kg × 1 = $210.000» y la de Molido (T6), «Subtotal de productos: $420.000», «Envío: zona 1, $15.400 (IVA incluido)»; sin «2500 g», «2.500», «Gramo» ni «PUM»; < 2.000 caracteres; el `href` de `wa.me` lleva «2,5%C2%A0kg» | ✅ |
| 8 | Ningún «Gramo a» en cajón (líneas y `<option>`), Envío, Resumen, regiones `role=status`/`aria-live` ni mensaje (también con el CSV del repo) | ✅ |

## 4. JSON-LD, /envios/ y portada

| # | Comprobación | Resultado |
|---|---|---|
| 1 | `offers[].name`: «250 g», «500 g» (repo) y «250 g», «500 g», «2,5 kg» (4711), con U+00A0; `price` 210000; sin `aggregateRating` ni «Gramo a» | ✅ |
| 2 | `/envios/` con el CSV del repo: T1 **sin** la frase de 2,5 kg, terminado en «… pagan el escalón de 1 kg.» + « Salvo en las siete comunas de Bucaramanga con envío gratis.» (promoción vigente). Sin «una bolsa suelta» | ✅ |
| 3 | `/envios/` con 2,5 kg: T1 **con** «una o dos bolsas de 2,5 kg pagan el de 5 kg, y con tres bolsas de 2,5 kg el pedido pasa de 5 kg y el envío se cotiza.» + la salvedad | ✅ |
| 4 | T2 exacto en `pedido-minimo` | ✅ |
| 5 | Portada, «Cómo pedir» paso 1 (T3): «Los cafés vienen en bolsas de 250 g o 500 g, …» (repo) y «… de 250 g, 500 g o 2,5 kg, …» (4711) | ✅ |

## 5. Ajuste del desarrollador en `e2e/qa-2026-11-19-verificacion-qa-029.spec.ts`

**Aceptado, con una corrección de QA.** El ajuste mide lo que pide el diseño nuevo (tamaño y precio 14/600, PUM 12/500; columnas centradas en vertical, ≥ 44 px, márgenes laterales iguales) y deja igual lo de «Grano · Molido» y los perfiles de taza. Pasa con 2 y con 3 tamaños.

Falla con un dato válido: un tamaño agotado en un café con otros disponibles (build 4712, `agotados = 2500`). Esa fila no tiene columna derecha (diseño §2: sin precio ni PUM) y la prueba exigía precio y PUM en todas las filas y comparaba los márgenes con la columna izquierda como si fuera la derecha (desvío de 191 px). QA la corrigió (archivo de prueba, en su ámbito): las filas sin precio deben tener precio y PUM nulos, se exige al menos una fila con precio, y los márgenes laterales solo se comparan en filas de dos columnas. Pasa en 4710, 4711 y 4712.

El desarrollador no actualizó los specs que solo corren con `E2E_AGOTADO_URL` (omitidos en la suite normal): medían los `<small>` de las píldoras retiradas. QA los adaptó a las filas: `qa-2026-11-18-cierre-media.spec.ts` (todo agotado y agotado parcial; el parcial ahora espera «$47.000» y «Gramo a $94,00» en la fila disponible), `qa-2026-11-18-ux-media.spec.ts` (contraste de «Agotado»), `qa-2026-11-19-verificacion-qa-029.spec.ts` (píldoras agotadas) y `qa-2026-11-18-ux-a2-m9.spec.ts` (acepta cualquier tamaño agotado, porque las copias de rondas anteriores agotaban 250 o 500). Ninguno reveló un defecto del producto.

## Defectos

| ID | Severidad | Área | Título | Responsable | Estado |
|---|---|---|---|---|---|
| QA-039 | Media | Catálogo / accesibilidad (teclado) | Al hidratar, el catálogo reemplaza todas sus tarjetas; el foco de teclado en una tarjeta se pierde | desarrollador-fullstack | Abierto (sin cambio) |
| QA-038 | Baja | Mapa / animación | Un rótulo que se oculta salta ≈ 40 px al centro de su provincia | desarrollador-fullstack | Abierto (sin cambio) |
| QA-040 | Baja | Catálogo / hidratación | «Ordenar» elegido antes de que llegue el JS vuelve a «catalogo» al hidratar; causa de una prueba intermitente | desarrollador-fullstack | Abierto |
| QA-041 | Baja | Pruebas | «movimiento reducido: el mapa cambia de encuadre sin animar» falla de forma intermitente con carga | qa-pruebas | **Cerrado** (prueba corregida en esta ronda) |

### QA-040 — «Ordenar» elegido antes de hidratar se pierde

- Severidad: Baja. **No es regresión**: igual en `690d157`.
- Entorno: Chromium, 1280 × 900, `main` `67f1028` (y `690d157`), builds 4710 y 4713.
- Pasos para reproducir:
  1. Abrir `/` (o `/cafes/`) con el JS lento (en la prueba, cada trozo de `/_next/static/chunks/` se retrasa 2 s).
  2. Antes de que cargue, elegir «Ordenar: Altitud». El `<select>` muestra «Altitud».
  3. Esperar a que cargue el JS.
- Resultado esperado: el orden elegido se conserva (o se aplica al hidratar): lista plana, Arreboles (1.700 m) primero, sin encabezados de provincia.
- Resultado obtenido: el `<select>` vuelve en silencio a «catalogo», la lista sigue agrupada por provincia y la URL no cambia. La persona ve que su elección se deshizo sola.
- Evidencia: `{ antes: 'altitud', despues: 'catalogo', url: 'http://localhost:4710/', encabezadosProvincia: 2 }` (igual en 4713). Es la causa de la falla intermitente de `catalogo-y-mapa.spec.ts › «ordenar por precio muestra una lista plana»`: con la máquina cargada, `selectOption` llega antes que el JS (13 a 31 fallas de 80 con 16 trabajadores en HEAD; 20 de 80 en `690d157`). Misma familia que QA-039: al hidratar, el `<Suspense>` del catálogo cambia el contenido del servidor por nodos nuevos.
- Criterio de cierre: `e2e/qa-2026-11-30-presentacion-2500g-pum.spec.ts › «QA-040: el orden elegido antes de que llegue el JS se conserva»` (`/` y `/cafes/`), que hoy falla 2 de 2, y `catalogo-y-mapa.spec.ts › «lista plana»` sin fallas con `--repeat-each=80 --workers=16`.
- Responsable sugerido: desarrollador-fullstack. Opciones: leer el valor del `<select>` del DOM al hidratar, o no dejarlo operable hasta hidratar (por ejemplo, `disabled` en el HTML del servidor). Lo segundo pide revisar la versión sin JS.

### QA-041 — Prueba intermitente de movimiento reducido del mapa (Cerrado)

- Severidad: Baja (de la prueba, no del producto). No es regresión: igual en `690d157`.
- Entorno: Chromium, viewport por defecto, builds 4710 y 4713, 8 a 10 trabajadores.
- Pasos: `npx playwright test e2e/accesibilidad.spec.ts -g "movimiento reducido" --repeat-each=20 --workers=8`.
- Esperado: pasa siempre. Obtenido: 7 de 20 (HEAD) y 5 de 20 (`690d157`) fallan con `expect.poll(… { timeout: 150 })`. Con 1 trabajador, 10 de 10.
- Causa: el criterio de tiempo (cambio en ≤ 150 ms). Con 10 trabajadores el cambio tarda de 16 a ≈ 150 ms. Además, la prueba no esperaba la hidratación: sin JS, el clic en una provincia no hace nada y se pierde (ver O-4). El producto cumple: con `reduce` el `viewBox` recibe un solo valor nuevo (el final); sin `reduce`, ≈ 50 valores intermedios.
- Corrección (QA, archivo de prueba): espera `networkidle`, registra con un `MutationObserver` todos los valores del `viewBox` y exige un único valor nuevo, el final. **40 de 40** con 10 trabajadores; con `reducedMotion: no-preference` falla, así que detecta la animación.
- Estado: **Cerrado**.

## Observaciones (no son defectos)

- **O-1 (para legal y desarrollador):** `npm run datos` no avisa si se pone precio a `precio_2500g` sin D-31 y D-32. La protección de LEG-192 depende de la nota de `data/LEEME.md`. Si legal lo quiere, un aviso (o un bloqueo) en la validación lo haría explícito.
- **O-2 (P40, decisión del dueño):** con la promoción vigente, 3 bolsas de 2,5 kg a una comuna de la lista dan envío $0, y con 20 bolsas por línea serían 50 kg. El sitio hace lo que dicen los documentos vigentes (envío gratis con cualquier peso); falta decidir P40.
- **O-3 (disenador-marca):** en la tarjeta a 320 px, «Tamaños: 250 g · 500 g · 2,5 kg» parte el renglón dejando el «·» al final (`2026-11-30-tarjeta-pum-320.png`). «2,5 kg» no se separa. Es cosmético.
- **O-4:** sin JS, o antes de hidratar, el clic en una provincia del mapa no hace nada y se pierde; al cargar el JS no se aplica. Como el SVG no cambia, la persona puede volver a pulsar. Se registra por relación con QA-040; no se abre defecto.
- **O-5:** en la corrida con la máquina cargada (7,5 min), «otra pestaña: recibe el pedido vacío…» agotó una vez los 30 s en `fill`. No se reprodujo: 55 de 55 con 12 trabajadores y 20 de 20 aislada. Si vuelve a aparecer, se abre defecto.
- **O-6 (código, cosmético):** en `src/domain/catalogo/filtros.ts` el JSDoc de `textoContador` («"4 cafés", "4 cafés en Guanentá"…») quedó encima del de `textoEncabezadoGrupo`; `textoContador` se quedó sin el suyo.
- **O-7:** la fila mide 54 px; el diseño estimaba 52 px sin contar el borde de 1 px. Cumple el mínimo de 44 px.

## Paridad v1

Sin cambios de paridad. La v1 vendía 250 y 500 g y no mostraba PUM. La v2 agrega el formato único del contenido neto y el PUM (requisito legal nuevo, LEG-194); los tamaños de 250 y 500 g se ven igual, ahora con espacio no separable.

## Cobertura

- Unitarias: 46 archivos, 687 pruebas; `src/domain/` 99,71 % / 96,61 % / 99,42 % / 99,87 %. `contenido-neto.ts`, `precio-unidad.ts`, `como-pedir.ts` y `textos-tarifas.ts` sin líneas descubiertas.
- E2E nuevo: `e2e/qa-2026-11-30-presentacion-2500g-pum.spec.ts`, 37 pruebas: 20 con el CSV del repositorio (2 de ellas, QA-040, fallan a propósito), 10 con `E2E_2500_URL` y 7 con `E2E_4TAMANOS_URL`. Las de 2,5 kg corren solas contra `out/` cuando el CSV del repositorio tenga el precio.
- Pruebas ajustadas por QA: `e2e/qa-2026-11-19-verificacion-qa-029.spec.ts`, `e2e/qa-2026-11-18-cierre-media.spec.ts`, `e2e/qa-2026-11-18-ux-media.spec.ts`, `e2e/qa-2026-11-18-ux-a2-m9.spec.ts`, `e2e/accesibilidad.spec.ts`.
- Capturas: `docs/qa/capturas/2026-11-30-ficha-2500-{320,360,1280}.png`, `2026-11-30-ficha-4tamanos-360.png`, `2026-11-30-ficha-todo-agotado-360.png`, `2026-11-30-tarjeta-pum-{320,360}.png` (builds 4711 y 4712). Las capturas existentes que la suite reescribe se restauraron con `git checkout -- docs/qa/capturas`.

## Corrida final

`npm run e2e -- --trace off` sobre el estado commiteado (CSV sin el precio de 2,5 kg) más el spec nuevo y los ajustes de pruebas de esta ronda: **661 pasan, 7 fallan, 78 omitidas** (4,4 min). Las 7 fallas son las esperadas: QA-038 (3), QA-039 (2) y QA-040 (2, criterio de cierre). `docs/qa/capturas/` restaurado después de la corrida; `data/catalogo.csv` sin cambios.

## Ronda 2 (2026-11-30)

Rama `main`, HEAD `72c1104` (sobre la ronda 1 `ed4cf25`: `0484d9b` decisiones del dueño, `08fd56b` encabezados de provincia sin precio, `72c1104` Casa Martínez con `precio_2500g = 210000`, P41 = b). Chromium de Playwright, Linux. El `next dev` del puerto 3000 no se tocó; `data/catalogo.csv` es el del repositorio (ya trae el precio de 2,5 kg, así que el bloque de 2,5 kg del spec corre contra `out/` sin variables).

### Revisión de los ajustes del desarrollador al spec

- **`CSV_CON_2500` `{8}` → `{7}`: aceptado.** Tras `slug,` vienen `nombre, marca, fabricante, fabricante_expresion, precio_250g, precio_500g, precio_1000g` (7 campos con su coma) y luego `precio_2500g`. Con `{8}` la expresión consumía `precio_2500g` y buscaba un número en `agotados` (vacío): nunca detectaba el precio. Error mío de la ronda 1. Limitación conocida: la expresión supone que `nombre`, `marca` y `fabricante` no llevan comas entre comillas (hoy no las llevan).
- **Encabezado de grupo `main h3 + p.caption` con `/^\d+ caf(é|és)$/`: aceptado.** Es más estricto que la versión anterior (antes solo prohibía PUM; ahora prohíbe cualquier texto además del contador) y exige al menos un encabezado, así que no pasa en vacío.

### Sin precio en provincias ni en el mapa

Revisión de código: `/provincias/[slug]/` (`pagina-provincia.tsx`) solo muestra precio dentro de `TarjetaCafe`; sus metadatos (`title`, `description`, `og`) no usan precio; la tarjeta del mapa (`tarjeta-provincia.tsx`) muestra nombre, descripción, «N cafés» y los nombres de los cafés; los `aria-label` del mapa son «Provincia de X, N cafés». Ningún componente de `src/ui/componentes/mapa/` importa precio ni PUM.

Prueba nueva en el spec (bloque «Sin precio en provincias ni en el mapa»), 2 pruebas:
- `/provincias/*/` (todas las del build: `guanenta`, `soto`): fuera de las tarjetas de café no hay `$\d`, «Gramo a» ni «desde $»; tampoco en `title`, `description` ni `og:description`. Control positivo: cada tarjeta de café sí lleva precio.
- Mapa a 360 px táctil: texto y `aria-label` del mapa sin precio; se toca cada provincia con cafés, su tarjeta dice «N café(s)» y no lleva precio; Esc la cierra.

Resultado: **6 de 6** con `--repeat-each=3`.

### Comandos ejecutados y resultado

| Comando | Resultado |
|---|---|
| `npm test -- --coverage` | pasa: **46 archivos, 687 pruebas**. Cobertura de `src/domain/`: **99,71 % sentencias, 96,6 % ramas, 99,42 % funciones, 99,87 % líneas** |
| `npm run e2e -- --trace off` (HEAD `72c1104`, antes de añadir las 2 pruebas nuevas) | **665 pasan, 8 fallan, 73 omitidas** (4,2 min). Fallan: QA-038 ×3, QA-039 ×2, QA-040 ×2 (criterios de cierre, a propósito) y «catálogo y mapa › ordenar por precio muestra una lista plana» (intermitente conocido, causa QA-040) |
| `npx playwright test e2e/qa-2026-11-30-presentacion-2500g-pum.spec.ts --trace off` (con las 2 nuevas) | **25 pasan, 2 fallan, 12 omitidas**. Fallan solo las 2 de QA-040 (a propósito). Las 12 omitidas son las de `E2E_4TAMANOS_URL` y las que solo aplican sin el precio de 2,5 kg |
| Bloque «Sin precio en provincias ni en el mapa», `--repeat-each=3` | 6 de 6 |
| `npx eslint e2e/`, `npm run typecheck` | pasan |
| `npm run datos` | pasa |
| `grep -rliE "gourmet\|premium\|exótic\|mágic\|el mejor\|Café de Santander" out/ --include=*.html` | 0 archivos |
| `grep -rEil "service_role\|SANITY_API_TOKEN\|sk[A-Za-z0-9]{20,}" out/` | 0 archivos |

`docs/qa/capturas/` se restauró con `git checkout` después de la corrida completa (la suite reescribió 21 PNG).

### Veredicto ronda 2: APTO CON OBSERVACIONES (apto para merge)

- Sin defectos nuevos. Ningún Bloqueante ni Alto abierto de QA.
- Siguen abiertos QA-038 (Baja), QA-039 (Media) y QA-040 (Baja), sin cambio.
- La presentación de 2,5 kg ya está en el CSV: las 10 pruebas de 2,5 kg del spec (ficha, tarjeta, carrito, escalón de 5.080 g, mensaje) pasan contra `out/`.
- Observación que no es de QA: el dueño publica la presentación de 2,5 kg con riesgo aceptado (decisión del 2026-11-30, P41 = b). LEG-192 (Bloqueante legal) sigue abierto, igual que D-31 y D-32. Esto reemplaza el recordatorio del veredicto de la ronda 1 («no se publica mientras…»).

## Nota del 2026-11-30: pruebas de defectos abiertos como falla esperada

Por decisión del dueño (opción a del PR #4), las pruebas de cierre de QA-038 (3), QA-039 (2) y QA-040 (2) llevan `test.fail(true, "QA-0xx abierto")` para que el CI quede en verde sin perder la vigilancia. Cuando se corrija un defecto, su prueba pasará, Playwright lo reportará como fallo («expected to fail») y hay que quitar la marca y cerrar el defecto.

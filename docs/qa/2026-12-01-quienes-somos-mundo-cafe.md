# Ronda QA acotada — Quiénes somos y Mundo café — 2026-12-01

Rama `contenido-quienes-somos`, commits 35387c7..edf7bf3 sobre origin/main. Tamaño: M (la pidió el solicitante como ronda acotada).

## Comandos y resultado
| Comando | Resultado |
|---|---|
| `npm run build` | pasa; existen `out/quienes-somos/` y `out/mundo-cafe/` |
| `GITHUB_PAGES=true npm run build`, copiado a `/coffee-santander-shop/` y servido con `serve` (puerto 4180) + `E2E_BASEPATH_URL=… playwright test e2e/basepath.spec.ts` | 5 pasan (3 existentes + 2 nuevas de estas páginas: prefijo en todo enlace interno, 200, CTA a `/coffee-santander-shop/#catalogo`, sin recursos 4xx) |
| `playwright test e2e/qa-2026-12-01-quienes-somos-mundo-cafe.spec.ts` (nueva) | 28 pasan |
| `playwright test e2e/quienes-somos-mundo-cafe.spec.ts` (del desarrollador) | pasa dentro de la suite |
| `npm run lint` / `npm run typecheck` / `npm test` | 0 errores (1 aviso en mi spec, corregido) / pasa / 826 pruebas en 55 archivos |
| `npm run e2e` completa (primera pasada, antes de actualizar pruebas) | 687 pasan, 8 fallan (las 7 de la navegación + `negocios-cerrado.spec.ts:14`), 119 omitidas |
| `npm run e2e` completa (final, con pruebas actualizadas) | 722 pasan, 1 falla intermitente (QA-044), 121 omitidas; la prueba pasa 3/3 al repetirla sola y pasó en la primera pasada |

## Resultado por punto
1. Build y basePath: APTO. Con `GITHUB_PAGES=true` los enlaces internos llevan `/coffee-santander-shop/`, responden 200 y el CTA resuelve.
2. Enlaces: APTO. Internos 200, anclas del índice (`#datos`, `#tips`, `#preparaciones`) existen y quedan bajo el encabezado fijo, wa.me con el número de `config.csv` y texto fijo sin datos personales, enlace externo del Comité con `rel` noopener y `target=_blank`, mailto con `correo_contacto`.
3. Celular y escritorio: APTO. 360, 768, 1024 y 1280 px sin desborde horizontal, un solo h1 y un solo main, foco visible en los primeros 25 Tab, axe sin serias ni críticas en claro; sin animaciones ni transiciones bajo `prefers-reduced-motion` (las páginas no tienen animación propia). Oscuro: la página no tiene modo oscuro global; los bloques `data-theme="dark"` reales (pie y ADN) pasan axe. Forzar el tema oscuro en toda la página falla por contraste del encabezado y de las tarjetas arenisca/crema, pero lo mismo ocurre en `/` y `/envios/`: es un artefacto de la prueba, no un defecto.
4. Reglas: APTO. Sin «CONFIRMAR»/«TODO», «Café de Santander» solo dentro de `<cite>` (el texto aparece también en la carga RSC del HTML, no visible), sin emojis (solo ©/®), sin sello SCA ni puntajes, sin palabras prohibidas.
5. Pruebas actualizadas: ver abajo.
6. Capturas: `docs/qa/capturas/2026-12-01-quienes-somos-{360,1280}.png` y `2026-12-01-mundo-cafe-{360,1280}.png`. Las demás capturas reescritas por el e2e se restauraron con `git checkout`.
7. Suite completa y lint/typecheck/test: ver tabla.

## Pruebas actualizadas
- `movil.spec.ts:73`, `qa-2026-11-18-ux-media.spec.ts:411`, `:422` (seis vueltas de Tab y captura al sexto), `qa-2026-11-18-cierre-media.spec.ts:61`: seis destinos «Mapa, Cafés, Cómo pedir, Historia, Mundo café, Envíos».
- `qa-2026-11-19-verificacion-qa-029.spec.ts:279`: a 360 px «Envíos» (el sexto) queda fuera de la vista; la prueba exige que el último enlace que empieza dentro de la tira asome bajo el fundido de 24 px, que haya enlaces fuera de la vista y que «Envíos» siga siendo el último.
- `negocios-cerrado.spec.ts:14`: decisión: se descarta únicamente la frase exacta del ADN «con los negocios hablamos de usted» (palabra común, no menciona la página) y de lo que queda se sigue buscando cualquier «negocios» en `out/`. Mantiene la intención de la compuerta LEG-204 (cualquier mención nueva de la página, ruta, enlace o bloque la rompe) y una frase nueva con la palabra obliga a revisar la prueba. Si el abogado o el diseño cambian esa frase, se ajusta la constante `FRASE_ADN`.
- Nuevas: `e2e/qa-2026-12-01-quienes-somos-mundo-cafe.spec.ts` y las dos pruebas de basePath en `e2e/basepath.spec.ts`.

## Veredicto: APTO CON OBSERVACIONES
Sin defectos Bloqueantes ni Altos.

## Defectos
| ID | Severidad | Área | Título | Responsable |
|---|---|---|---|---|
| QA-044 | Baja | Pruebas (intermitencia) | `verificacion-paquete-legal-v1.spec.ts:172` agota el tiempo esperando «Nombre completo» en `/pedido/` bajo carga | desarrollador-fullstack |

### QA-044 — prueba intermitente en `/pedido/` bajo carga
- Severidad: Baja. Entorno: Chromium, 1440 px, suite completa con 6 workers, commit edf7bf3 más las pruebas de esta ronda.
- Pasos: `E2E_SIN_BUILD=1 npx playwright test` (suite completa).
- Esperado: el formulario de envío aparece dentro de 30 s. Obtenido (1 de 2 pasadas completas): `locator.fill: Test timeout… waiting for getByLabel('Nombre completo')` en `irAlResumen` (línea 57). Repetida sola 3/3 pasa, y en la primera pasada completa pasó.
- Evidencia: `test-results/verificacion-paquete-legal-bc5c0-serias-con-errores-visibles-chromium/trace.zip` (puede estar borrada por la siguiente corrida). No relacionada con los cambios de esta ronda (no toca estas páginas); se reporta y no se desactiva. Posible causa: hidratación lenta de `/pedido/` bajo carga o carrito sembrado antes de que cargue.
- Responsable sugerido: desarrollador-fullstack (revisar si la hidratación del formulario depende del carrito en `localStorage`).

## Observaciones (no son defectos)
- `/quienes-somos/` 1280 px: el bloque «Santander en cada taza» muestra a la derecha un panel verde con una hoja y sin foto; coherente con que no hay fotos reales, pero es un hueco visual a validar con diseño.
- `/mundo-cafe/`: las tarjetas de tinte (`bg-arenisca-200`, `bg-crema-50`) usan `text-ink` fijo; si algún día se mueven a un contexto oscuro perderán contraste.

## Cobertura
Rutas: 2. Anchos: 360, 768, 1024, 1280. Axe claro y bloques oscuros reales. Paridad v1: no aplica (páginas nuevas).

## Entrega para desarrollador-fullstack
1. QA-044 (Baja): estabilizar `e2e/verificacion-paquete-legal-v1.spec.ts:172`. No bloquea el merge.

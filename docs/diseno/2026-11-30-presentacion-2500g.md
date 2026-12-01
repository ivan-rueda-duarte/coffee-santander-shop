# Presentación de 2.500 g (Café Casa Martínez)

Fecha: 2026-11-30 · Autor: disenador-marca · Estado: especificación, sin implementar
Pedido del dueño: Casa Martínez en 250, 500 y 2.500 g ($210.000); a futuro un café puede tener 250/500/1.000/2.500 g.
Implementa: desarrollador-fullstack (`TAMANOS_GRAMOS`, CSV y lógica no son de diseño). Verifica: qa-pruebas.

> **Sustituida en parte (2026-11-30).** El §1 (formato `2.500 g`) queda sin efecto por el dictamen de legal (LEG-195, microcopy v1.13 §10.1: `250 g`, `500 g`, `1 kg`, `2,5 kg`). El §2 (cuadrícula de píldoras de tamaño) y el §3 (precio por unidad bajo el total) quedan sustituidos por `2026-11-30-precio-por-gramo.md` (LEG-194). Las píldoras de Presentación no cambian.

> **Sujeto a dictamen de legal-cumplimiento.** La forma de escribir el contenido neto (Res. 5109 de 2005, rotulado; reglas de escritura del SI / metrología legal) la decide legal. Esta especificación propone una forma de marca y deja una sola función como punto de cambio.

## 1. Cómo se escribe el tamaño

### Regla única

Todo tamaño de bolsa visible para una persona (interfaz, lectores de pantalla, mensaje de WhatsApp, `name` del JSON-LD, avisos) sale de **una sola función**:

```ts
// src/domain/comun/dinero.ts (junto a formatearMiles) o src/domain/catalogo/
formatearGramos(gramos: number): string  // => `${formatearMiles(gramos)} g`
```

- Siempre en **gramos**, número entero, **punto de miles** (marca v4.1: «miles con punto»), un espacio, símbolo `g` en minúscula sin punto.
- No pasar a kg. Razón: una sola unidad en la fila de píldoras permite comparar tamaños de un vistazo; mezclar «500 g» y «2,5 kg» obliga a convertir mentalmente y mete la coma decimal junto al punto de miles de los precios («2,5 kg · $210.000»).
- Reutiliza `formatearMiles` (regex). **No usar `Intl.NumberFormat('es-CO')`**: en español, ICU no agrupa los números de cuatro cifras (`2500` → «2500»), así que rompería la regla justo en los tamaños que importan.

| gramos | Texto |
|---|---|
| 250 | `250 g` |
| 500 | `500 g` |
| 1000 | `1.000 g` (cambia: hoy dice «1000 g») |
| 2500 | `2.500 g` |

- **Valores de máquina sin formato:** `value` de los radios, claves del carrito (`slug|gramos|molienda`), `localStorage`, columnas `precio_<g>g`, `agotados` del CSV y cualquier campo numérico del JSON-LD (si algún día se agrega `weight`, va en `value: 2500`, `unitCode: "GRM"`) siguen con el entero crudo.

### Dónde se aplica (sustituir `${x} g` / `{x} g`)

- `src/ui/componentes/ficha/bloque-compra.tsx`: líneas 87, 114 y 121.
- `src/ui/componentes/carrito/carrito-provider.tsx`: 118 (aviso «Agregaste …») y 163 (`aria-label`).
- `src/ui/componentes/carrito/linea-pedido.tsx`: 39, 57, 76 y 110.
- `src/ui/componentes/catalogo/tarjeta-cafe.tsx`: 21 (fila «Tamaños»).
- `src/ui/componentes/layout/secciones-inicio.tsx`: 77 («Cómo pedir», ver nota para legal abajo).
- `src/domain/pedido/mensaje-whatsapp.ts:53`, `src/domain/pedido/flujo.ts:54`, `src/application/casos-uso/preparar-pedido.ts:59-60`.
- `src/app/cafes/[slug]/page.tsx:57` (`name` de la oferta).
- Las pruebas que esperan «1000 g» cambian a «1.000 g» (lo hace el desarrollador o qa, no diseño).

### Alternativas para legal (cambia solo el cuerpo de `formatearGramos`)

| Opción | 1000 | 2500 | Comentario de diseño |
|---|---|---|---|
| **A. Propuesta (marca)** | 1.000 g | 2.500 g | Cumple «miles con punto»; una sola unidad. |
| B. SI estricto | 1000 g | 2500 g | El SI no agrupa los números de cuatro cifras y no usa el punto como separador de miles. Aceptable para diseño si legal lo exige. |
| C. Kilos desde 1.000 g | 1 kg | 2,5 kg | No recomendada: dos unidades en la misma fila y coma decimal entre precios con punto. |

Preguntas para legal: (1) ¿la tienda debe repetir el contenido neto tal como aparece en el rótulo de la bolsa del fabricante, si dice «2,5 kg» o «2500 g»? (2) ¿A, B o C? Mientras no haya dictamen se implementa A.

**Nota para legal (texto suyo, microcopy §2):** «Cómo pedir» arma «Cada café viene en bolsa de 250 g, 500 g, 1.000 g o 2.500 g». Con tamaños que no comparten todos los cafés, la frase puede leerse como si cada café viniera en todos los tamaños. Diseño no la reescribe; pide a legal revisarla.

## 2. Píldoras de tamaño a 360 px

### Medida actual

Ancho útil del bloque a 360 px: 360 − 40 (`px-5` del artículo) − 40 (`p-5` del formulario) − 2 (borde) = **278 px**.
Píldora actual (`!px-4`, borde 1 px): 34 px + el contenido más ancho entre el tamaño (14/600) y el precio (12/500). Estimado con Montserrat: «2.500 g» ≈ 52 px y «$210.000» ≈ 58 px → **≈ 92 px**; «250 g / $25.000» ≈ 84 px.

- 3 tamaños con `flex flex-wrap gap-2`: ≈ 84 + 84 + 92 + 16 = 276 de 278 px. Cabe o salta según el redondeo de la fuente: la tercera píldora puede caer sola a una segunda fila (2 + 1 dentado). No es fiable.
- 4 tamaños: no caben en una fila; con `flex-wrap` quedan 3 + 1 o 2 + 2 según el ancho. Tampoco es fiable.
- Alto: `min-h-11` (44 px); con dos líneas mide ≈ 52 px (8 + 20 + 16 + 8). Cumple el objetivo táctil. `white-space: nowrap` (de `.ds-tag`) impide que «2.500 g» se parta: se mantiene.

### Cambio (solo marcado y clases, `bloque-compra.tsx`)

1. **Contenedor de las píldoras de tamaño** (línea 84, hoy `flex flex-wrap gap-2`), según `cafe.presentaciones.length`:
   - 1 o 2 tamaños: sin cambio, `flex flex-wrap gap-2`.
   - 3 tamaños: `grid grid-cols-2 gap-2 min-[360px]:grid-cols-3`.
   - 4 tamaños: `grid grid-cols-2 gap-2 sm:grid-cols-4`.
   Con 4 tamaños queda una cuadrícula de 2 × 2 en celular (celdas de ≈ 135 px, una sola mano y orden de lectura claro) y una fila desde 640 px (en escritorio la columna del bloque mide ≈ 560 px, celdas de ≈ 134 px). Por debajo de 360 px (reflujo WCAG a 320 px), 3 tamaños pasan a 2 + 1 sin desbordar.
2. **`Pildora` interna** (no exportada; no es una prop pública): agregar una prop opcional de presentación, p. ej. `lleno?: boolean`, que solo usan las píldoras de tamaño dentro de la cuadrícula:
   - `<label>`: añadir `block` cuando `lleno`.
   - `<span>`: añadir `w-full` cuando `lleno` (el `align-items: center` de `.ds-tag` ya centra las dos líneas).
3. **Relleno horizontal de todas las píldoras** (`Pildora`, línea 21): `!px-4` → `!px-3`. A 360 px con 3 columnas, cada celda mide (278 − 16) / 3 ≈ 87 px y el contenido más ancho pide 58 + 24 + 2 = 84 px. Se aplica también a «Grano / Molido» para que las dos filas se vean iguales.
4. Nada más cambia: `min-h-11`, `!rounded-lg`, `!py-2`, tipografía 14/600 y 12/500, estados marcado (monte-900 con texto pergamino-50), foco (`peer-focus-visible:outline-2 outline-offset-2`) y agotado (borde punteado `line-strong`, texto `ink-muted`, «Agotado» debajo).
5. Caption bajo el total (línea 114, «1 × 2.500 g · grano»): envolver el tamaño formateado en `<span className="whitespace-nowrap">` para que «2.500» y «g» no se separen al envolver la línea.

**Teclado y foco:** sin cambios. Es un grupo de radios nativo: Tab entra al marcado y las flechas recorren en orden DOM (de menor a mayor), que coincide con el orden visual de la cuadrícula (filas de izquierda a derecha).

**Estados:** el estado «todo agotado» agrega la línea de precio + «Agotado» (tres líneas, ≈ 68 px de alto). Con `grid` las celdas de una fila igualan su alto: no hay que hacer nada extra.

## 3. Precio por kilo u otro dato junto a la píldora

- **No se muestra ningún dato nuevo mientras legal no lo exija.** No hay texto aprobado y diseño no lo redacta.
- **Gancho previsto (si legal lo exige):** una sola línea bajo el total, después del caption «N × tamaño · presentación» y antes de la leyenda de IVA:
  `<p className="caption text-right text-ink-muted tabular-nums" data-testid="precio-unidad">{texto de legal}</p>`
  Solo para el tamaño elegido. **No va dentro de la píldora**: una tercera línea no cabe en celdas de 87 px a 360 px y repetirla en cada píldora rompe la fila. El cálculo (p. ej. `precioPorKilo(precioCop, gramos)`, con redondeo definido por legal) va en `domain`, no en la interfaz. Si legal lo pide también en el carrito o en el mensaje, se especifica aparte.
- Pregunta para legal: ¿la venta en línea de café empacado exige precio por unidad de medida (por kilo o por 100 g) junto al precio de venta? Si sí: texto exacto, unidad de referencia y redondeo.

## Verificación (qa-pruebas)

- 360 × 800 y 320 × 640: ficha con 3 tamaños (Casa Martínez) y con 4 tamaños (dato de prueba): sin desbordamiento horizontal, cuadrícula 3 / 2 × 2, píldoras ≥ 44 × 44 px, «2.500 g» y «$210.000» en una línea.
- ≥ 640 px y escritorio: 4 tamaños en una fila.
- axe sin violaciones de contraste en los estados normal, marcado, foco y agotado.
- Textos: «1.000 g» y «2.500 g» en la ficha, el aviso «Agregaste …», la línea y el selector del carrito, el resumen, el mensaje de WhatsApp y el `name` del JSON-LD; el `value` del radio sigue siendo `2500`.

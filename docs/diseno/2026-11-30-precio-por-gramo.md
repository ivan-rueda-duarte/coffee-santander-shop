# Precio por gramo (PUM) en la ficha y la tarjeta

Fecha: 2026-11-30 · Autor: disenador-marca · Estado: especificación, sin implementar
Pedido del dueño (2026-11-30): mostrar ya el precio por unidad de medida en todo el catálogo (LEG-194).
Fuentes: `docs/legal/revisiones/2026-11-30-presentacion-2500g.md` §3, LEG-194, T4 y «Para disenador-marca»; `docs/legal/microcopy-legal.md` §10.1 y §10.2 (v1.13).
Sustituye: §1 (formato del tamaño) y §3 (gancho de precio por kilo bajo el total) de `2026-11-30-presentacion-2500g.md`. El §2 de ese archivo (cuadrícula de píldoras) queda sustituido para las píldoras de **tamaño** por el §2 de este; las de presentación (Grano · Molido) no cambian.
Implementa: desarrollador-fullstack. Verifica: qa-pruebas.

## 0. Lo que fija legal (no lo cambia diseño)

| Regla | Fuente |
|---|---|
| Texto exacto `Gramo a ${valor}`; valor = `floor(precio × 100 / gramos)` centavos, coma decimal, dos decimales, punto de miles si llega a 1.000 | Revisión §3; microcopy §10.2 |
| Va **contiguo** a cada precio de presentación de la ficha, también en píldoras agotadas que muestran precio (LEG-184) | Revisión §3 «Dónde va»; microcopy §10.2 |
| Va junto a `desde {$}` de la tarjeta, con el PUM de **esa misma** presentación | Ídem |
| Letra de al menos el 50 % de la altura del precio al que acompaña | Circular Única SIC, Tít. II, 2.3.3.3 d (revisión §3) |
| No va en el total de la ficha, el carrito, el resumen ni el mensaje de WhatsApp | Revisión §3 «Dónde no hace falta»; microcopy §10.2 |
| Nunca con «ahorra», «mayorista», «más barato» ni porcentajes | Revisión §3; Ley 1480, arts. 29 y 30 |
| Dato técnico de nivel 1: gris, sin relleno, nunca oro ni grana, contraste ≥ 4,5:1 | Revisión, «Para disenador-marca» |
| Tamaño: `250 g`, `500 g`, `1 kg`, `2,5 kg`; nunca `2.500 g` ni `2500 g`; espacio no separable | Microcopy §10.1 (LEG-195) |

No hay contradicción entre el encargo y la revisión.

## 1. Lógica que necesita la interfaz (no es de diseño)

- `formatearPum(precioCop: number, gramos: number): string` en `src/domain/comun/` → `"Gramo a $120,00"`. Cálculo entero (revisión §3). Un solo lugar; la interfaz no calcula.
- La tarjeta necesita los gramos de la presentación de «desde»: p. ej. `presentacionDesde(cafe)` en `src/domain/catalogo/tipos.ts`, la misma que hoy da el mínimo de `precioDesde` (sobre todas las presentaciones, disponibles o no, como hoy). Con empate de precio, la primera en el orden del CSV, para que «desde» y su PUM salgan siempre de la misma fila.
- Valores esperados: Casa Martínez 250 g → `Gramo a $120,00`, 500 g → `Gramo a $94,00`, 2,5 kg → `Gramo a $84,00`; Arreboles 250 g → `Gramo a $92,00`, 500 g → `Gramo a $80,00`.

## 2. Ficha: el selector de tamaño pasa de píldoras a filas

### Por qué no cabe una tercera línea en la píldora

- Ancho útil del bloque a 360 px: 360 − 40 (`px-5` del artículo) − 40 (`p-5` del formulario) − 2 = **278 px**; a 320 px, **238 px**.
- «Gramo a $120,00» en Montserrat 500: ≈ 101 px a 12 px y ≈ 93 px a 11 px. Una píldora de la cuadrícula de 3 columnas deja ≈ 61 px de contenido a 360 px; la de 2 columnas, ≈ 109 px a 360 px y ≈ 89 px a 320 px. La tercera línea desborda o se parte en casi todos los casos; partir «Gramo a» de la cifra rompe la lectura y la contigüidad.
- Bajar el PUM a 10 px para meterlo sería legal (≥ 50 % de 12 px) pero ilegible en celular y fuera de la escala de la marca (notas de 12 px).

### Decisión: lista de filas, precio y PUM alineados a la derecha

Cada tamaño es una fila a todo el ancho: tamaño a la izquierda, precio y debajo su PUM a la derecha, en cifras tabulares. Razones:
- **Comparar es el propósito del PUM** (revisión §3: «el cliente compara $120,00 frente a $84,00»). En columna, los PUM quedan alineados uno bajo otro y se comparan de un vistazo.
- **Una mano (principio 4):** objetivos de 238–278 px de ancho en lugar de 87 px.
- **Funciona igual con 1, 2, 3 o 4 tamaños** y a 320 px: no hace falta el mapa `CUADRICULA_TAMANOS`.
- Costo: con 4 tamaños el selector mide ≈ 232 px de alto (antes ≈ 112 px en 2 × 2). Se acepta: el botón «Agregar al pedido» queda más abajo, pero el tamaño es la decisión que el PUM informa.

Las píldoras de «Presentación» (Grano · Molido) **no cambian**.

### Contenedor (`bloque-compra.tsx`, `div` dentro del `fieldset` «Tamaño»)

```
grid gap-2 sm:grid-cols-2
```
Una columna en celular; dos desde 640 px (celdas de ≈ 275 px; en escritorio, ≈ 270 px). Con 1 tamaño la fila ocupa media columna desde `sm`; con 3, queda 2 + 1. El orden DOM (de menor a mayor) es el orden de lectura en filas.

### Fila (variante interna de `Pildora`; no es prop pública)

Propuesta: `Pildora` recibe `variante?: "pildora" | "fila"` (o un componente interno `FilaTamano`). Para «fila» **no se usa `.ds-tag`** (evita los `!` contra un estilo sin capa).

`<label>`:
```
group block cursor-pointer        (cursor-not-allowed si deshabilitado)
```

`<input>`: igual que hoy (`type="radio"`, `peer sr-only`, `value` = gramos crudos, p. ej. `2500`).

`<span>` (la caja visible):
```
flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-line bg-surface-raised px-4 py-2 text-ink tabular-nums
peer-checked:border-monte-900 peer-checked:bg-monte-900 peer-checked:text-pergamino-50
peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2
peer-disabled:border-dashed peer-disabled:border-line-strong peer-disabled:bg-transparent peer-disabled:text-ink-muted
```

Contenido del `<span>`, en este orden DOM:

```tsx
<span className="flex flex-col">
  <span className="whitespace-nowrap text-sm font-semibold">{formatearTamano(p.gramos)}</span>
  {!p.disponible && <span className="text-xs font-medium">Agotado</span>}
</span>
{muestraPrecio && (
  <span className="flex flex-col items-end text-right">
    <span className="sr-only">, </span>
    <span className="whitespace-nowrap text-sm font-semibold">{formatearCOP(p.precioCop)}</span>
    <span className="sr-only">, </span>
    <span className="whitespace-nowrap text-xs font-medium text-ink-muted group-has-[:checked]:text-pergamino-50" data-testid="pum">
      {formatearPum(p.precioCop, p.gramos)}
    </span>
  </span>
)}
```

- `muestraPrecio` = la píldora muestra precio, con la misma regla de hoy: disponible, o **todo el café agotado** (LEG-184). Una presentación agotada dentro de un café con otras disponibles sigue sin precio (hoy dice solo «Agotado»), y entonces **no lleva PUM** (no hay precio al que acompañar).
- «Agotado» pasa siempre a la columna izquierda, bajo el tamaño (antes, en el caso individual, ocupaba el lugar del precio). Así el estado se lee igual en los dos casos y la columna derecha es solo de precios.
- Se retira el `opacity-80` del precio: la opacidad vuelve impredecible el contraste medido por axe. La jerarquía la dan el tamaño de letra y el color del PUM.
- El precio de la fila pasa de 12 px a **14 px** (`text-sm font-semibold`, igual que el tamaño): es la cifra principal de la fila y deja el PUM en un nivel inferior claro.

### Tipografía y regla del 50 %

| Elemento | Clases | Tamaño / alto de línea | Relación con el precio |
|---|---|---|---|
| Tamaño (`250 g`, `2,5 kg`) | `text-sm font-semibold` | 14 / 20 px, 600 | — |
| Precio | `text-sm font-semibold tabular-nums` | 14 / 20 px, 600 | — |
| PUM | `text-xs font-medium tabular-nums` | 12 / 16 px, 500 | 12 / 14 = **86 %** (≥ 50 %) |
| «Agotado» | `text-xs font-medium` | 12 / 16 px, 500 | — |

Montserrat en todo (no se cambia la familia). Sin itálica ni mayúsculas en el PUM.

### Color y contraste (tokens de `marca.css`)

| Estado | Precio y tamaño | PUM | Contraste del PUM |
|---|---|---|---|
| Normal | `ink` #24170f sobre `surface-raised` #fffcf6 (≈ 17:1) | `ink-muted` #5f554c | ≈ 7,0:1 |
| Marcado | `pergamino-50` #f7f1e6 sobre `monte-900` #0a3f25 | `pergamino-50` (por `group-has-[:checked]`) | ≈ 10,7:1 |
| Agotado (deshabilitado) | `ink-muted` sobre `surface-raised` (fondo transparente) | `ink-muted` | ≈ 7,0:1 |

En el estado marcado el PUM no puede quedarse en `ink-muted` (gris oscuro sobre verde bosque, < 2:1): por eso `group-has-[:checked]:text-pergamino-50`. No se usa oro ni grana en ningún estado.

### Medidas

| Ancho | Fila | Contenido más ancho (izq. + gap + der.) | Holgura |
|---|---|---|---|
| 360 px, 1 columna | 278 px; contenido 244 px | «2,5 kg» ≈ 45 + 12 + «Gramo a $120,00» ≈ 101 = 158 px | 86 px |
| 320 px, 1 columna | 238 px; contenido 204 px | 158 px | 46 px |
| 640 px, 2 columnas | ≈ 275 px; contenido ≈ 241 px | 158 px | 83 px |
| Peor caso futuro (`Gramo a $1.000,00`, ≈ 120 px) a 320 px | 204 px | ≈ 177 px | 27 px |

- Alto de la fila: 8 + 20 + 16 + 8 = **52 px** (≥ 44 px; `min-h-11` como piso). Con todo agotado, la columna izquierda también tiene dos líneas: sigue en 52 px.
- 4 tamaños en celular: 4 × 52 + 3 × 8 = 232 px.
- Ninguna fila se parte: `whitespace-nowrap` en tamaño, precio y PUM; `formatearTamano` ya usa espacio no separable.

### Teclado, foco y lector de pantalla

- Sin cambios de teclado: grupo de radios nativo; Tab entra al marcado, las flechas recorren en orden DOM. El foco se dibuja en la fila entera (`peer-focus-visible:outline-2 outline-offset-2`).
- Nombre accesible de cada radio (texto del `<label>`; los `sr-only ", "` dan las pausas):
  - disponible: «250 g, $30.000, Gramo a $120,00», botón de opción, 1 de 3;
  - agotado en un café con otras disponibles: «2,5 kg, Agotado», no disponible;
  - todo agotado: «250 g, Agotado, $30.000, Gramo a $120,00», no disponible.
- El anuncio `aria-live` del total (`data-testid="anuncio-compra"`) **no** incluye el PUM (el total no lo lleva, revisión §3).
- Sin animación nueva: nada que respetar en `prefers-reduced-motion`.

### Lo que no cambia en la ficha

Total grande, caption «N × tamaño · presentación», leyenda de IVA, botón, ayuda de molienda, píldoras de Presentación. El total **no** lleva PUM.

## 3. Tarjeta del catálogo (`tarjeta-cafe.tsx`)

El pie ya tiene el precio (20 / 24 px, 700) y debajo «desde» (`small`: 12 / 16 px, 500, `ink-muted`). El PUM va como **tercera línea, justo debajo de «desde»**, con el mismo estilo de `.ds-card__price small` (no hace falta CSS nuevo).

```tsx
<p className="ds-card__price tabular-nums">
  {desde !== null ? (
    <>
      <span className="sr-only">Desde </span>
      {formatearCOP(desde.precioCop)}
      <small aria-hidden="true">desde</small>
      <small className="whitespace-nowrap" data-testid="pum">{formatearPum(desde.precioCop, desde.gramos)}</small>
    </>
  ) : (
    "Consultar"
  )}
</p>
```

- `desde` = la presentación de §1 (`presentacionDesde`), no solo el número.
- 12 / 20 = **60 %** (≥ 50 %). `ink-muted` sobre `surface-raised`: ≈ 7,0:1.
- Con «Consultar» (sin precio) no hay PUM.
- Lector de pantalla: «Desde $23.000. Gramo a $92,00» (cada `small` es bloque, así que se lee en líneas separadas). El «desde» visible queda `aria-hidden` para que no se lea «$23.000 desde».
- Medidas del pie (`justify-between`, gap 12 px): columna de precio ≈ 101 px (el PUM es la línea más ancha) + 12 + botón «Agregar» ≈ 95 px = ≈ 208 px. Cuerpo de la tarjeta: ≈ 278 px a 360 px, ≈ 238 px a 320 px, ≈ 246 px en 2 columnas a 640 px. Cabe en todos.
- El pie crece 16 px (de 40 a 56 px); como `.ds-card__foot` usa `margin-top: auto`, los pies de una fila de tarjetas siguen alineados. El botón queda centrado en vertical (`items-center`, sin cambio).
- Sin pastilla, sin oro, sin grana, sin «ahorra».

## 4. Dónde no va (y un caso para legal)

- Carrito (`linea-pedido.tsx`, incluido el selector «250 g · $30.000» de la línea 58 y «$X c/u» de la línea 33), cajón, resumen, totales y mensaje de WhatsApp: **sin PUM**, como dice la revisión §3. Diseño lo sigue; si legal quiere que el selector de tamaño del carrito (que sí permite cambiar de presentación) lo lleve, que lo diga y se especifica aparte.
- **Pregunta para legal:** `src/ui/componentes/catalogo/explorador.tsx:159` muestra en el encabezado de cada grupo «N cafés · desde $X» (el mínimo de varios cafés). La revisión no lo menciona. ¿Es un precio de presentación que exige PUM (sería el de la bolsa más barata del grupo) o un resumen de rango que no lo necesita? Diseño no lo toca hasta el dictamen. Si se exige, va igual que en la tarjeta: `small` de 12 px `ink-muted` bajo esa línea.
- JSON-LD: nada nuevo (la revisión no pide `unitPrice`).

## 5. Verificación (qa-pruebas)

- Ficha de Casa Martínez y Arreboles a 360 × 800 y 320 × 640, y con un dato de prueba de 4 tamaños: sin desbordamiento horizontal; una fila por tamaño; dos columnas desde 640 px; cada fila ≥ 44 px de alto.
- PUM en cada fila con precio: $120,00 / $94,00 / $84,00 (Casa Martínez) y $92,00 / $80,00 (Arreboles); en ninguna fila de presentación agotada sin precio; en todas las filas del estado «todo agotado».
- Tarjeta: `Gramo a $…` bajo «desde» de la presentación de menor precio; nada con «Consultar».
- Regla del 50 %: alto de fuente calculado del PUM ≥ 50 % del precio contiguo (12/14 en la ficha, 12/20 en la tarjeta).
- axe sin violaciones de contraste en los estados normal, marcado, foco y agotado de las filas, y en la tarjeta (tema claro).
- Lector de pantalla: nombres accesibles del §2; la tarjeta se lee «Desde $23.000. Gramo a $92,00».
- Ausencia: sin PUM en carrito, cajón, resumen, mensaje de WhatsApp ni en el total o el anuncio `aria-live` de la ficha. Ningún texto con «ahorra», «mayorista» ni «más barato».
- Tamaños: ningún `2.500 g` ni `2500 g` visible ni en `aria-label`; el `value` del radio sigue en `2500`.

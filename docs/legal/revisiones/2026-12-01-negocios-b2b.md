> BORRADOR — Pendiente de revisión y aprobación por el abogado responsable. Versión 0.1 — 2026-12-01.

# Revisión LEG-204 a LEG-219: página «Para negocios» (`/negocios/`)

**Pedido.** Revisión previa y microcopy de la página nueva `/negocios/` (rama `feat/negocios-b2b`; decisión del dueño del 2026-12-01 en `PRODUCT.md`). Público: hoteles, empresas u oficinas, cafeterías y restaurantes. Modelo C. Sin descuentos, mínimos ni planes. Muestras a solicitud (D-33). Envío gratis por comunas igual que en la tienda. Formulario de cotización que sale por WhatsApp (`wa.me`, principal) o por correo (`mailto:` a `correo_contacto`, secundario). Nada se guarda en el navegador, la URL ni en servicios. Sin analítica. Sin NIT.

**Fuentes leídas (solo lectura).** `PRODUCT.md` (decisión del 2026-12-01); `docs/diseno/2026-12-01-negocios-b2b.md` (especificación de diseño, textos «pendiente de legal»); `docs/PENDIENTES.md` (D-6, D-11, D-33 a D-35); `docs/legal/terminos-y-condiciones.md` (D1 1.0), `politica-tratamiento-datos.md` (D2 1.0), `microcopy-legal.md` (v1.13, §8); `data/config.csv`, `data/catalogo.csv`, `data/plazos_envio.csv`. No hay código de la página todavía: esta es una revisión **previa**. La verificación de lo implementado será otra revisión.

**Microcopy.** Los textos exactos están en `microcopy-legal.md` v1.14, **§11**. Esta revisión da el fundamento y los hallazgos.

**Normas consultadas en esta revisión (fuente y estado):**
- Ley 1480 de 2011, art. 2 inc. 1, art. 5 nums. 3 y 10 y art. 33 inc. 1: normograma de la DIAN (texto compilado). Sin notas de modificación en esos apartes; la única adición al art. 5 es el num. 18 (Ley 2439 de 2024, art. 6). La sede de la Secretaría del Senado no respondió.
- Conceptos SIC 12-128862 y 12-135317 sobre «ligada intrínsecamente a su actividad económica»: localizados en la sede electrónica de la SIC; se citan por el resumen del buscador. `VERIFICAR` su texto.
- Decreto 1377 de 2013, arts. 5 (cambios sustanciales de la política y nueva autorización si cambia la finalidad), 11 (limitación temporal) y 13 (contenido de la política): normograma de la DIAN. Compilados en el Decreto 1074 de 2015, arts. 2.2.2.25.2.2, 2.2.2.25.2.8 y 2.2.2.25.3.1.
- Ley 1581 de 2012, arts. 3 lit. c, 4, 12, 17 y 26; Ley 2300 de 2023, art. 3; Código de Comercio, arts. 845, 847 y 851; Res. 2674 de 2013, art. 37; Circular Única SIC, Título II, num. 2.3.3: citados como en revisiones anteriores, sin nueva consulta. `VERIFICAR`.

---

## 1. ¿Una cotización de un negocio es una «solicitud de compra» como el pedido? (pregunta 1)

### 1.1 La cotización no es un pedido

- El mensaje del carrito es una **solicitud de compra**: D1 §6 dice «Tu mensaje de WhatsApp es tu solicitud de compra». Lleva productos, precios, envío y total, y la aceptación de los Términos.
- El mensaje de `/negocios/` es otra cosa: una **solicitud de cotización**. No lleva precios, total ni casilla de términos. El negocio no se obliga a comprar.
- La respuesta de la tienda por el chat, con cafés, cantidades, precios y envío determinados, sí puede ser una **oferta mercantil** que obliga a la tienda (C. Co., art. 845). Si no dice hasta cuándo vale, se rige por los plazos supletivos del Código (art. 851 para el destinatario ausente; `VERIFICAR`). La página, como cualquier anuncio a personas indeterminadas, no obliga como oferta (art. 847; `VERIFICAR`). Pero lo que afirma sí obliga como publicidad (Ley 1480, art. 29).
- **Qué se dice:** la página y el mensaje deben decir que la cotización **no es un pedido** y que la compra queda en firme como en la tienda: cuando el cliente acepta el total en el chat («ACEPTO»). Es el mismo momento que fija D1 §6 (textos en microcopy §11.6 y §11.8).

### 1.2 ¿Se aplica la Ley 1480 a un comprador empresarial?

**Lo que dice la norma.** La Ley 1480 regula las relaciones entre productores, proveedores y consumidores (art. 2). El art. 5 num. 3 define al consumidor como la persona natural o jurídica que, **como destinatario final**, adquiere un producto para una necesidad propia, privada, familiar, doméstica **o empresarial cuando no esté ligada intrínsecamente a su actividad económica**. Según la SIC (conceptos 12-128862 y 12-135317, `VERIFICAR`), hay que analizar cada caso.

Aplicado a los cuatro segmentos (análisis de legal; no lo resuelve la norma de forma expresa):

| Segmento | ¿Consumidor? | Por qué |
|---|---|---|
| Empresa u oficina (café para su personal o sus visitas) | **Probablemente sí** | El café no está ligado a su actividad económica. Se aplica toda la Ley 1480: información, garantía, retracto (art. 47) y comercio electrónico (arts. 49 a 54). |
| Cafetería | **Probablemente no** | El café es el insumo de lo que vende. Rigen el Código de Comercio (compraventa mercantil) y la Ley 527 de 1999. |
| Restaurante | **Probablemente no** | Igual que la cafetería, si el café se vende en la carta. |
| Hotel | **Dudoso** | Depende de si el café es parte del servicio que vende (desayuno incluido, restaurante) o un gasto de su personal. |

**La tienda no puede saber, al vender, en qué caso está cada comprador.** Además, D1 §1 dice que los Términos «se aplican a todas las compras que hagas desde este sitio y cierres por WhatsApp». Ese texto no distingue: la tienda ya se obligó por contrato a dar a **todos** sus compradores el retracto de 5 días hábiles, la garantía y los plazos máximos de D1 y D3, sean o no consumidores.

**Conclusión y recomendación (LEG-206):**
- **Exige la norma:** no presentar a los negocios un régimen con menos derechos que la Ley 1480. A un comprador que sí es consumidor (por ejemplo, una oficina), esos derechos no se le pueden quitar (art. 4; cláusulas abusivas, arts. 42 y 43). Decir «para negocios no aplica el retracto» o «la garantía de negocios es de X días» sería falso para él y abusivo.
- **Se recomienda:** que todas las compras de negocios se rijan por los mismos Términos v1.0, sin una categoría aparte. La página no habla de régimen: remite a los Términos y a «Envíos, devoluciones, retracto y garantía», igual que la tienda.
- Si el dueño quiere condiciones distintas para negocios que no son consumidores (crédito, cambios de producto pactados, volumen comprometido, suministro periódico), hace falta un **documento contractual aparte, redactado por el abogado**, que se firme o acepte expresamente caso por caso. No se publica como condición general de la página (P42).

### 1.3 ¿Qué Términos rigen la compra que sigue a la cotización? (LEG-205)

D1 §1 cubre «las compras que hagas desde este sitio y cierres por WhatsApp». D1 §5 describe el carrito, el resumen y la casilla. Hay dos caminos después de una cotización:

- **Camino A, por el carrito.** El negocio compra en la tienda, hasta 20 bolsas por café y presentación. Pasa por el resumen, marca las casillas y envía el pedido. Queda cubierto por D1 sin cambios.
- **Camino B, solo por el chat** (más de 20 bolsas por café y presentación, o cuando el negocio no quiere usar el carrito). La tienda arma el pedido por el chat y el cliente responde ACEPTO. **No hay casilla de términos.** Discutiblemente no es una compra «desde este sitio». La dificultad ya existía, porque `PRODUCT.md` dice que los pedidos mayores «se coordinan por WhatsApp». La página de negocios la hace más visible.

**Exige la norma:** que el comprador conozca las condiciones generales antes de contratar (Ley 1480, art. 37 num. 1, `VERIFICAR`; art. 50 para comercio electrónico) y que su aceptación por mensaje de datos conste (Ley 527, art. 14).

**Se recomienda:**
1. En el camino B, la tienda manda por el chat un **resumen escrito**: cafés, tamaño, presentación, cantidad, precio unitario, subtotal, envío, total, plazo máximo, forma de pago, enlace a los Términos y a la Política con su versión, y la vigencia de la cotización. El cliente responde ACEPTO. Plantilla en microcopy §11.10.
2. Agregar a D1 §1, en su próxima versión, **una frase validada por el abogado**: «También se aplican a las compras que acordemos por WhatsApp a partir de una solicitud de cotización de este sitio, cuando te enviemos el resumen con el enlace a estos términos y respondas ACEPTO.» Sin esa frase, el camino B se apoya solo en el enlace y en el ACEPTO del chat. Riesgo medio.
3. El cierre se hace **siempre por WhatsApp**, también si la cotización llegó por correo. D1 §1 y §6 hablan del chat de WhatsApp. Si el dueño quiere cerrar ventas por correo, D1 necesita otra frase (P43).

---

## 2. ¿La Política de tratamiento de datos v1.0 cubre la cotización? (pregunta 2)

**No.** Hace falta una **versión 1.1** de la Política, publicada en el mismo build que la página (LEG-204, Bloqueante). Razones:

1. **§2 dice algo que dejaría de ser cierto.** «Tus datos nos llegan solo si tú mandas el mensaje por WhatsApp». Con el botón de correo, también llegan por correo.
2. **§3 no tiene la finalidad.** Las finalidades son del pedido: confirmarlo, cobrarlo, entregarlo, facturarlo, PQR. Responder una cotización, coordinar una muestra y hacer seguimiento de una solicitud no son finalidades declaradas. Tampoco están los datos nuevos: nombre del negocio, tipo de negocio, cafés de interés, volumen, frecuencia y muestra. La política debe informar el tratamiento y su finalidad (Ley 1581, arts. 4 lit. b y 12; Decreto 1377, art. 13 num. 2).
3. **§5 solo prevé la casilla del resumen del pedido.**
4. **§6 no fija cuánto se guarda una solicitud que no termina en compra.** Los 10 años de la Ley 962 son para los soportes del negocio (pedidos, facturas). Una cotización no aceptada no es un soporte contable. Conservarla 10 años excede lo «razonable y necesario» (Decreto 1377, art. 11). Propuesta: 12 meses desde el último contacto (D-6 ampliado, D-36).
5. **Datos de contacto de una empresa.** El nombre, el celular y el correo de la persona de contacto son datos personales: se asocian a una persona natural (Ley 1581, art. 3 lit. c). El nombre del negocio, el tipo, el volumen y la frecuencia no lo son si el negocio es una persona jurídica. **Sí lo son** si es una persona natural comerciante (por ejemplo, una cafetería de un solo dueño). Por eso la política los trata igual.

**¿Hay que pedir nueva autorización a los clientes actuales?** No. El art. 5 del Decreto 1377 exige nueva autorización cuando cambia la finalidad del tratamiento **de los datos de ese titular**. La finalidad nueva se aplica solo a quien llena el formulario de negocios y la autoriza ahí. Los datos de los clientes actuales no se usan para ella. El cambio se comunica publicando la versión 1.1 con su fecha (D2 §12; Decreto 1377, art. 5, comunicación «antes de o a más tardar al momento» de aplicarla).

**Efecto en el pedido.** `version_politica_datos` y `fecha_politica_datos` alimentan la casilla 2 del resumen, el rótulo de la página y la constancia del mensaje. Al pasar a 1.1, esos tres cambian solos y quedan coherentes. **Los Términos no cambian por la política** (siguen en 1.0), salvo que el dueño apruebe la frase de §1.3.

**Validación del abogado: necesaria** antes de publicar la 1.1. D2 es texto del paquete del abogado, que se publica letra por letra. Los añadidos son de legal.

### 2.1 Texto propuesto para la Política v1.1 (para el abogado; no se publica hasta su validación)

Cambios sobre el «Texto para el consumidor» de `politica-tratamiento-datos.md`. Todo lo demás queda igual. Legal **no** edita todavía el texto público del archivo, porque el build lo publicaría con el rótulo 1.0.

- **§2, viñeta 1, segunda frase.** Reemplazar «para armar el mensaje del pedido» por: `para armar el mensaje del pedido o de la solicitud de cotización de la página «Para negocios».`
- **§2, viñeta 2.** Reemplazar por: `Tus datos nos llegan solo si tú mandas el mensaje por WhatsApp o, desde la página «Para negocios», si eliges enviarlo por correo desde tu propia cuenta. De Santander los conserva en la aplicación WhatsApp Business y en su correo electrónico.`
- **§2, viñeta 3, nueva frase al final.** `Lo que escribes en el formulario de «Para negocios» no se guarda en tu navegador.`
- **§3, bloque nuevo, después de la viñeta de quejas y antes de «También usamos tus datos…»:**

  > Solicitudes de cotización de negocios (página «Para negocios»):
  > - Nombre del negocio y tipo de negocio (obligatorios): saber para quién es la cotización.
  > - Nombre de la persona de contacto y celular (obligatorios): responder la solicitud y enviarte la cotización por WhatsApp.
  > - Correo (opcional): responderte por correo si así lo prefieres.
  > - Municipio de entrega y, en Bucaramanga, la comuna (opcional): calcular el envío y el plazo, y saber si aplica el envío gratis.
  > - Cafés de interés, presentación, volumen estimado, frecuencia y si quieres una muestra: preparar la cotización y, si la pides, coordinar la muestra.
  > - Los mensajes que nos mandas sobre la solicitud: responderla y hacerle seguimiento por el mismo canal. Ese seguimiento no es publicidad. Si no autorizas aparte promociones, no te las enviamos.
  > Si después compras, tus datos se tratan como los de cualquier pedido.
  > Si escribes los datos de otra persona, debes contar con su autorización para dárnoslos.

- **§5, viñeta nueva al final.** `En la página «Para negocios» marcas una casilla de autorización, sin marcar, antes de enviar la solicitud. El mensaje o el correo que envías incluye una línea con la versión de esta política.`
- **§6, viñeta nueva después de la primera.** `Las solicitudes de cotización que no terminan en compra se conservan durante {plazo D-36} contados desde el último mensaje sobre ellas. Si terminan en compra, se aplica el plazo de diez (10) años.`
- **§11, viñeta 5.** Reemplazar «El enlace de WhatsApp lleva el texto del pedido» por: `El enlace de WhatsApp lleva el texto del pedido o de la solicitud`.
- **§7: sin cambio.** El correo de la tienda ya figura (Google LLC, Estados Unidos). El proveedor de correo del cliente no es encargado de la tienda: lo elige el cliente. Las muestras se despachan con la transportadora o el mensajero ya informados.
- **§13: sin cambio de texto.** Las llaves toman `1.1` y la fecha de publicación de `config.csv`.

### 2.2 Casilla y aviso de privacidad del formulario

Textos exactos en microcopy §11.7. Exige la norma: autorización previa, expresa e informada, en casilla sin marcar y separada (Ley 1581, arts. 3 lit. a, 9 y 12; Decreto 1377, art. 7 compilado en el Decreto 1074, `VERIFICAR` numeración). También, informar la transferencia a Estados Unidos (art. 26) e incluir en el aviso los elementos del art. 15 del Decreto 1377 (`VERIFICAR`). **Se recomienda:** decir que el correo sale de la cuenta del propio cliente y pedir autorización del tercero cuyos datos se escriben.

**Sin casilla de promociones.** La decisión del dueño no pide promociones a negocios. Agregarla exige finalidad, horarios de la Ley 2300 y lista de autorizados. No se recomienda ahora.

---

## 3. Riesgos de afirmaciones B2B (pregunta 4)

**Lo que exige la norma.** Lo que la página afirma obliga a la tienda (Ley 1480, art. 29). No puede ser engañoso ni insuficiente (arts. 23 y 30). Si se anuncia una promoción, sus condiciones van con ella (art. 33). Un comprador empresarial que no es consumidor también puede reclamar por publicidad engañosa (Ley 256 de 1996, competencia desleal; `VERIFICAR`) y por incumplimiento de la oferta (C. Co., art. 845).

| Afirmación | Dictamen | Por qué | Alternativa permitida |
|---|---|---|---|
| «Suministro constante», «abastecimiento garantizado», «nunca se queda sin café», «stock asegurado» | **Prohibida** | La tienda revende cafés de terceros. No controla la producción ni tiene contrato de suministro con ellos que conste. Hoy hay dos cafés, y uno sin NSA. | «Para pedidos periódicos, nos dice cada cuánto y le confirmamos la disponibilidad antes de cada pedido.» |
| «Factura electrónica» | **Permitida** tal cual | D1 §4 ya dice «En cada compra emitimos factura electrónica». | «En cada compra emitimos factura electrónica.» |
| «Factura a nombre de su empresa», «con NIT», «IVA descontable», «deducible» | **Prohibida hasta D-35** | No consta qué datos pide el contador. D2 no trata el NIT. No se concluye nada tributario. | — |
| «Despacho a todo Colombia» | **Permitida con salvedad cerca** | Es una afirmación publicable (`PRODUCT.md`). Pero los pedidos de un negocio pasan fácilmente de 5 kg: entonces el envío se cotiza y el plazo llega a 30 días calendario (D3 §6). Sin la salvedad, la frase es insuficiente para este público (art. 23). | Microcopy §11.5: «a todo Colombia» con la salvedad de más de 5 kg y zona 5 en el mismo bloque. |
| «Entrega en 24 horas», «mismo día», «despacho inmediato» | **Prohibida** | Los plazos máximos son 3, 6, 6 y 10 días hábiles. Con el envío gratis, el máximo es 1 día hábil. | Remitir a los plazos por zona. |
| «Precio mayorista», «precios especiales», «descuentos por volumen», «planes», «suscripción», «a la medida», «desde X bolsas», «pedido mínimo» | **Prohibida** | No existen (decisión del dueño). Insinuarlos genera expectativas que obligan (art. 29). | «Los precios son los publicados en cada ficha.» |
| «Crédito», «pago a 30 días», «contraentrega», «pago contra factura» | **Prohibida** | Solo transferencia o Bre-B, antes del despacho (D1 §7). | Texto de pago de §11.5. |
| «Molemos para su método», «tueste a pedido», «nuestro café», «café con su marca», «marca blanca» | **Prohibida** | Modelo C: la tienda no tuesta, no muele ni empaca (D1 §2 y §3). | «El café molido viene molido de fábrica; si muele en su local, elija grano.» |
| «Directo del caficultor», «de la finca a su negocio», «comercio justo», «trazabilidad total», «café de especialidad» | **Prohibida** | Sin soporte (LEG-069 a LEG-071). Ningún puntaje SCA está verificado. | «Cada café dice su provincia y su municipio.» |
| «Más de X negocios confían», logos de clientes, testimonios | **Prohibida** hasta D-34 | No existen. | — |
| «Muestra gratis», «muestras sin costo» | **Prohibida** hasta D-33 | Si es gratis, es una promoción con condiciones obligatorias (art. 5 num. 10 y art. 33). | «Las condiciones se las confirmamos por el chat.» |
| «Respuesta en minutos», «atención 24/7» | **Prohibida** | El horario de atención es de lunes a viernes, de 7:00 a. m. a 5:00 p. m. (D4). | «Le respondemos en nuestro horario de atención…» (§11.6). |
| «Café de Santander» como titular, «premium», «gourmet», «el mejor», «exótico», «selecto» | **Prohibida** | Denominación de origen y marca v4.1. | «Café santandereano *para su negocio*» (§11.1). |
| «Ideal para espresso», «rinde X tazas por bolsa» | **Prohibida** sin respaldo escrito del fabricante | No demostrable (art. 23). | — |

**Titular de diseño «Café de provincia *para su mesa*».** No infringe la denominación de origen, pero «de provincia» es ambiguo sin el nombre del departamento. Además, «para su mesa» le habla al consumidor y no al negocio. Legal propone «Café santandereano *para su negocio*», que es la fórmula de la marca v4.1. Diseño decide entre los dos; ambos son conformes.

---

## 4. Otros puntos de la especificación de diseño

- **Precio en la tarjeta de café (diseño §2.4).** Diseño recomienda mostrar solo «Gramo a $X,XX» y la lista de tamaños, sin el precio de la bolsa. **No es conforme.** El PUM acompaña al precio de venta de cada presentación, contiguo a él. No lo reemplaza (Circular Única SIC, Título II, num. 2.3.3; Ley 1480, art. 26). Dos opciones conformes (P46): (a) **sin ningún precio** en `/negocios/`, con el enlace «Ver precios en la ficha» (recomendada: un solo lugar de precios); (b) cada tamaño con su precio, su PUM y la leyenda de IVA, como en la ficha (microcopy §10.2) (LEG-207).
- **Café Arreboles sin NSA en una página para establecimientos (diseño §2.4 y §9.6).** Sí hay una exposición nueva. Hoteles, restaurantes y cafeterías son establecimientos que la autoridad sanitaria inspecciona, y a ellos se les exige usar alimentos con su registro, permiso o notificación (Res. 2674 de 2013, art. 37; `VERIFICAR` con asesor sanitario el alcance para el establecimiento comprador). Vender por volumen un café sin NSA a un establecimiento traslada el riesgo al cliente y lo multiplica. La aceptación del riesgo del dueño (2026-11-06 y 2026-11-14) se dio para la venta en la tienda. **No cubre por sí sola** esta página (LEG-208, P44).
- **Tope de 20 bolsas.** La frase «En la tienda puede pedir hasta 20 bolsas por café y presentación. Para más, coordinamos el pedido por WhatsApp.» es **conforme**: es un dato cierto y no es un mínimo. Queda sujeta a P43 (camino B).
- **Muestras: siempre en bolsa cerrada de fábrica (LEG-209).** Si la tienda porcionara café de una bolsa en otra para hacer muestras, estaría **envasando**. Eso contradice el modelo C y D1 §3 («No la abrimos ni la reempacamos»), y exige requisitos sanitarios de envasador que la tienda no tiene (Res. 2674 de 2013; `VERIFICAR` con asesor sanitario). Por eso, la muestra es una bolsa cerrada del fabricante, de cualquier tamaño que exista, o una muestra que el fabricante empaque y rotule con su NSA. Si el dueño decide que las muestras son gratis (D-33), es una promoción: sus condiciones (quién puede pedirla, cuántas, tamaño, envío, vigencia) se publican en la página antes de ofrecerla como gratis (Ley 1480, art. 5 num. 10 y art. 33).
- **Preselección por URL (diseño §6, B).** `?segmento=…&cafe=…` es **conforme**: no lleva datos personales. Nunca se ponen en la URL datos del formulario (nombre, celular, correo, negocio, volumen).
- **Formulario sin GET.** Un `<form>` HTML enviado sin JavaScript pone los campos en la URL. Requisito: los botones son `type="button"` (o `preventDefault`), el `<form>` no tiene `action` ni `method="get"`, y el `<noscript>` no contiene un formulario (LEG-214).
- **«Mensaje listo» sin vaciar el formulario.** Es conforme: los datos están solo en la memoria de la página y se pierden al recargar (D2 §2). «Empezar de nuevo» vacía todo, también la casilla de autorización.
- **Casilla de autorización y nuevo envío.** Si el usuario edita los datos después de un envío, la casilla puede seguir marcada (es su misma solicitud). Si pulsa «Empezar de nuevo», vuelve sin marcar.
- **Ley 2300 de 2023 (LEG-216).** Responder una solicitud que el propio negocio envió no es un contacto no solicitado. Pero el seguimiento («¿pudo revisar la cotización?») es un contacto comercial. **Se recomienda:** el seguimiento se hace solo sobre esa solicitud, por el canal que usó el cliente, en el horario del art. 3 de la Ley 2300 (`VERIFICAR`) y sin promociones. Si el cliente pide que no le escriban más, se respeta. La Ley 2300 protege al consumidor. Con un negocio que no lo es, la regla es una buena práctica, pero la tienda no puede distinguirlo de antemano.

---

## 5. Metadatos y JSON-LD

- **Metadatos:** textos en microcopy §11.9. Sin «premium», «gourmet», «el mejor» ni «Café de Santander». Sin precios ni promociones en `description` (la promoción no tiene sus condiciones ahí; LEG-116).
- **JSON-LD: no se agrega uno propio de la página.** Nada de `Product`, `Offer`, `AggregateOffer`, `Service` con `priceRange`, `aggregateRating`, `review`, `OfferShippingDetails` ni `areaServed` con promesas. Se admite, sin exigirlo, un `BreadcrumbList` (Inicio › Para negocios). Si el sitio ya emite un `Organization` global, no se le agregan datos nuevos desde esta página (LEG-219).

---

## 6. Hallazgos

| # | Severidad | Ubicación | Texto o práctica | Riesgo y norma | Corrección propuesta |
|---|---|---|---|---|---|
| LEG-204 | **Bloqueante** (para publicar la página) | `politica-tratamiento-datos.md` (D2 1.0) §2, §3, §5, §6 | La política no tiene la finalidad de cotización ni de muestras ni sus datos. Dice que los datos llegan «solo» por WhatsApp. Solo prevé la casilla del resumen del pedido. No fija plazo para solicitudes sin compra. | Tratar datos para una finalidad no informada en la política. Afirmación falsa sobre el canal (Ley 1581, arts. 4 lits. b y e, 12 y 17 lit. k; Decreto 1377, arts. 11 y 13). | Política **v1.1** con los cambios del §2.1, validada por el abogado y publicada **en el mismo build** que `/negocios/`. `config.csv`: `version_politica_datos,1.1` y la fecha real. Sin la 1.1, la página no se publica. |
| LEG-205 | Alta | D1 §1 y §6; cierre de la venta después de la cotización | Las compras cerradas solo por el chat (camino B, más de 20 bolsas) no pasan por la casilla de términos. Discutiblemente no son compras «desde este sitio». | Condiciones generales no conocidas antes de contratar (Ley 1480, arts. 37 y 50, `VERIFICAR`); prueba de la aceptación (Ley 527, art. 14). Ya existía; la página la hace visible. | Plantilla de resumen por el chat con enlace y ACEPTO (microcopy §11.10). Frase nueva en D1 §1 en su próxima versión, validada por el abogado (§1.3). Cierre siempre por WhatsApp (P43). |
| LEG-206 | Alta | Página completa, chat | Riesgo de presentar a los negocios un régimen distinto (sin retracto, otra garantía, «condiciones para empresas»). | A quien sí es consumidor (oficinas, quizá hoteles) no se le pueden recortar derechos (Ley 1480, arts. 4, 5 num. 3, 42 y 43). | Mismos Términos para todos. La página no habla de régimen y remite a los documentos. Un contrato B2B aparte solo con el abogado (P42). |
| LEG-207 | Alta | Tarjetas de café en `/negocios/` (diseño §2.4) | «Gramo a $X,XX» sin el precio de la bolsa. | El PUM va junto al precio de venta y no lo reemplaza. Información de precio incompleta (Circular Única SIC, Título II, num. 2.3.3; Ley 1480, art. 26; `VERIFICAR`). | P46 (a): ningún precio y enlace «Ver precios en la ficha» (recomendada). P46 (b): precio por tamaño, PUM y leyenda de IVA como en la ficha. |
| LEG-208 | **Bloqueante** (riesgo aceptable solo por escrito) | Lista de cafés y casillas «Cafés de interés» | Café Arreboles, sin NSA, ofrecido a hoteles, restaurantes y cafeterías. | Venta de un alimento sin notificación sanitaria a establecimientos sujetos a inspección sanitaria, y por volumen (Res. 2674 de 2013, art. 37; Ley 1480, arts. 6 y 23; `VERIFICAR` con asesor sanitario). La aceptación anterior se dio para la tienda. | P44 (a): `/negocios/` lista solo cafés activos con `nsa` (recomendada). P44 (b): mantenerlo con una nueva aceptación escrita del dueño que mencione la venta a establecimientos. |
| LEG-209 | Alta | Muestras (formulario y bloque de muestras) | Muestras sin condiciones (D-33). Riesgo de porcionar café o de anunciarlas como gratis. | Porcionar es envasar: contradice el modelo C y D1 §3, y exige requisitos de envasador (Res. 2674 de 2013, `VERIFICAR`). Una muestra gratis es una promoción (Ley 1480, art. 5 num. 10 y art. 33). | Muestra = bolsa cerrada de fábrica. Texto sin «gratis» (§11.4). Con D-33, publicar las condiciones antes de anunciarlas como gratis. |
| LEG-210 | Alta | Todo el texto de la página, inicio y pie | Afirmaciones B2B de la tabla del §3. | Publicidad engañosa o insuficiente (Ley 1480, arts. 23, 29 y 30). | Solo los textos de microcopy §11. Lista de prohibidos en §11.12. |
| LEG-211 | Media | Bloque de logística | «Despacho a todo Colombia» sin la salvedad de más de 5 kg y zona 5 (envío cotizado y plazo de hasta 30 días calendario). | Información insuficiente para un público que pide volumen (Ley 1480, arts. 23 y 50). | Texto de §11.5, con la salvedad en el mismo bloque. |
| LEG-212 | Media | Bloque de envío gratis en `/negocios/` | Mención de la promoción. | Condiciones con el anuncio y aviso de terminación en los mismos lugares (Ley 1480, art. 33; microcopy §8.6 y §8.6.1). | Solo con la promoción vigente, con la condición y «Ver condiciones». Con la promoción terminada, el aviso de §8.6.1 durante 30 días. Nunca como «beneficio para negocios». |
| LEG-213 | Media | Factura | Riesgo de prometer factura a nombre del negocio o beneficios tributarios. | D-35 abierto. D2 no trata el NIT. No se concluye nada tributario. | Solo «En cada compra emitimos factura electrónica.» Con D-35 cerrado, frase nueva y viñeta de NIT en la política. |
| LEG-214 | Media | `FormularioCotizacion` | Riesgo de que los datos queden en la URL (envío GET), en almacenamiento o en analítica. | D2 §2 y §11 dicen que el sitio no guarda los datos (Ley 1581, art. 4 lits. e y g). | Requisitos 6 a 9 de la entrega. |
| LEG-215 | Media | Botón «por correo» y aviso de privacidad | El correo sale de la cuenta del cliente y llega a Gmail (Google, Estados Unidos). Quien llena el formulario puede escribir datos de otra persona. | Deber de informar y transferencia internacional (Ley 1581, arts. 12 y 26). Autorización del titular (art. 9). | Aviso de §11.7, que lo dice. Viñeta de §2.1 sobre datos de terceros. |
| LEG-216 | Media | Operación: seguimiento de cotizaciones | Mensajes de seguimiento por WhatsApp o correo. | Ley 2300 de 2023, art. 3 (`VERIFICAR`); finalidad limitada (Ley 1581, art. 4 lit. b). | Regla del §4: solo sobre la solicitud, en horario, sin promociones. |
| LEG-217 | Baja | Respuesta de la tienda por el chat | Cotización sin vigencia. | Si no dice hasta cuándo vale, puede quedar obligando más tiempo del previsto (C. Co., arts. 845 y 851, `VERIFICAR`). | Plantilla de §11.10 con «Esta cotización vale hasta el {fecha}». |
| LEG-218 | Baja | Política §6 | Plazo de conservación de solicitudes sin compra. | Decreto 1377, art. 11 (limitación temporal). | D-36: el dueño fija el plazo. Legal propone 12 meses desde el último mensaje. |
| LEG-219 | Informativa | Metadatos y JSON-LD | — | — | §5: metadatos de §11.9, sin JSON-LD propio salvo `BreadcrumbList`. |

---

## 7. Decisiones que requiere el cliente

- **P42 (LEG-206): ¿condiciones distintas para negocios?**
  - (a) No. Todas las compras se rigen por los Términos v1.0 y los documentos de la tienda. **Recomendada.**
  - (b) Sí, para quienes no son consumidores. Requiere un contrato o anexo B2B redactado por el abogado, aceptado caso por caso. Nunca como condición general de la página.
- **P43 (LEG-205): ¿cómo se cierra la compra que sigue a una cotización?**
  - (a) Hasta 20 bolsas por café y presentación, por el carrito. Para más, por el chat con el resumen de §11.10 y ACEPTO, más la frase nueva de D1 §1 en su próxima versión. Cierre siempre por WhatsApp. **Recomendada.**
  - (b) Todo por el chat con el resumen y ACEPTO, también para pocas bolsas. Requiere la misma frase en D1.
  - (c) Además, permitir el cierre por correo. Requiere otra frase en D1 §1 y §6 y conservar los correos como constancia.
- **P44 (LEG-208): ¿Café Arreboles en `/negocios/`?**
  - (a) No. La página y el formulario muestran solo cafés activos con `nsa`. **Recomendada.**
  - (b) Sí, con una nueva aceptación escrita del dueño que mencione la venta a hoteles, restaurantes y cafeterías.
- **P45 (LEG-204): ¿botón de correo en el lanzamiento?**
  - (a) Sí, con la Política v1.1 tal como la propone el §2.1. **Recomendada:** la 1.1 hace falta de todos modos por la finalidad.
  - (b) No por ahora: solo WhatsApp. La 1.1 se publica igual, sin las frases sobre el correo.
- **P46 (LEG-207): ¿precios en `/negocios/`?**
  - (a) Ninguno, con el enlace «Ver precios en la ficha». **Recomendada.**
  - (b) Precio por tamaño, PUM y leyenda de IVA, como en la ficha.
- **D-33 (muestras), D-35 (factura) y D-36 (plazo de solicitudes sin compra):** ver `docs/PENDIENTES.md`.

## 8. ¿Validación del abogado?

**Sí, necesaria** para:
1. la Política v1.1 (§2.1), porque modifica D2;
2. la frase nueva de D1 §1, si el dueño elige P43 (a), (b) o (c);
3. un contrato B2B, si el dueño elige P42 (b).

**Se le informa** (no bloquea): el análisis del §1.2 sobre quién es consumidor y la plantilla de resumen por el chat (§11.10). El concepto sobre la NSA y el porcionado de muestras es de un **asesor sanitario**, no del abogado de consumo.

## 9. Dictamen

**No conforme** para publicar `/negocios/` mientras sigan abiertos LEG-204 (Política v1.1 sin validar ni publicar) y LEG-208 (Arreboles en la página, sin decidir P44). Con LEG-204 cerrado, P44 decidida y los textos de microcopy §11 implementados: **Conforme con observaciones** (LEG-205, LEG-209 y D-33 pendientes de decisión y de dato). La microcopy §11 es conforme como texto. Siguen abiertos, sin relación con este cambio, LEG-024/066/089/146 (Arreboles sin NSA en la tienda) y LEG-192 (bolsa de 2,5 kg).

## Entrega para desarrollador-fullstack

1. **No publicar `/negocios/`** (ni el enlace del encabezado, el bloque del inicio, el enlace del pie o el sitemap) hasta que la Política v1.1 esté validada. La política y la página se publican en el mismo build, con `version_politica_datos,1.1` y `fecha_politica_datos` del día en `config.csv`. Legal pasa el texto de §2.1 al archivo cuando el abogado lo valide.
2. **Textos:** todos los de `microcopy-legal.md` §11, letra por letra. `{}` = variables de `config.csv` o de los CSV.
3. **Lista de cafés y casillas «Cafés de interés»:** según P44. Con (a), solo cafés con `activo = si` y `nsa` no vacío. La lista se genera del CSV y usa `nombre`.
4. **Precios:** según P46. Con (a), ningún precio ni PUM en la página; enlace `Ver precios en la ficha` a `/cafes/<slug>/`.
5. **Mensaje y correo:** función pura en `src/domain/` (por ejemplo, `src/domain/negocios/mensaje-cotizacion.ts`) con las plantillas de §11.8. Pruebas unitarias: líneas opcionales omitidas, comuna solo con Bucaramanga y comuna de la lista, versión y fecha de la política desde `config.csv`, sin número DS.
6. **Sin datos en la URL:** botones `type="button"`; el `<form>` sin `action` ni `method="get"`; el enlace `wa.me` y el `mailto:` se arman en el clic y se abren con `window.open` (o `location.href` para `mailto:`) en el mismo gesto. La preselección por URL (diseño §6 B) solo admite `segmento` y `cafe`.
7. **Sin almacenamiento:** ningún campo en `localStorage`, `sessionStorage`, `history.state`, cookies ni IndexedDB. La copia del mensaje vive en memoria.
8. **Sin analítica ni peticiones de red** al validar, enviar o copiar.
9. **`<noscript>`:** solo los enlaces `https://wa.me/{whatsapp}` y `mailto:{correo_contacto}` sin texto precargado, más el aviso de privacidad de §11.7. Sin `<form>`.
10. **Validación en el clic** (patrón vigente): sin la casilla de autorización o con un obligatorio vacío, no se abre nada y aparece el resumen de errores de §11.7.
11. **Comuna:** mismo campo, lista y reglas de microcopy §8.2. Se vacía al cambiar de municipio. Solo aparece con la promoción vigente. Si la promoción no está vigente, no se pregunta.
12. **Metadatos** de §11.9. Sin JSON-LD propio, salvo `BreadcrumbList` si se quiere.
13. **Bloque de envío gratis** solo con la promoción vigente. En estado «terminada», el aviso de §8.6.1 en el mismo lugar durante 30 días.

## Para disenador-marca

- Titular: «Café santandereano *para su negocio*» (propuesta de legal) o «Café de provincia *para su mesa*» (diseño). Ambos conformes; decide diseño.
- Tarjetas de café: sin precio ni PUM si el dueño elige P46 (a). Si elige (b), precio por tamaño y PUM contiguos, como en la ficha.
- El bloque de envío gratis no se presenta como ventaja para negocios ni con oro o grana de «oferta». La condición va en la misma letra que el anuncio.
- El aviso de privacidad va encima de los botones, en `caption` con contraste de al menos 4,5:1. La casilla va antes del aviso.

## Puntos para que QA verifique

- `/negocios/` no se publica sin la Política v1.1. `/legal/privacidad/` dice «Versión 1.1». La casilla del resumen del pedido y la constancia del mensaje del pedido dicen «v1.1».
- Ningún texto de la página, del inicio, del pie ni de los metadatos contiene las expresiones prohibidas de §11.12.
- Con la casilla sin marcar o un obligatorio vacío, no se abre `wa.me` ni `mailto:`.
- Tras enviar: la URL de la página no tiene datos del formulario. `localStorage` y `sessionStorage` no tienen campos del formulario. No hay peticiones de red. Al recargar, el formulario está vacío.
- El mensaje y el correo coinciden con las plantillas de §11.8: líneas opcionales omitidas, comuna solo en Bucaramanga, constancia con «v1.1» y la fecha de `config.csv`. Sin «DS-».
- Con P44 (a), Café Arreboles no aparece ni en las tarjetas ni en las casillas.
- Con P46 (a), la página no muestra «$» ni «Gramo a».
- Con la promoción terminada, el bloque muestra el aviso de §8.6.1 y no «Envío gratis…».
- Sin JavaScript, el `<noscript>` no contiene un `<form>`.

## Normas marcadas VERIFICAR

- Conceptos SIC 12-128862 y 12-135317 (texto completo).
- Ley 1480 de 2011, arts. 4, 6, 23, 26, 29, 30, 37, 42, 43, 47 y 50 (sedes oficiales sin respuesta; arts. 2, 5 y 33 sí consultados en el normograma de la DIAN).
- Código de Comercio, arts. 845, 847 y 851.
- Ley 256 de 1996 (publicidad engañosa entre comerciantes).
- Ley 1581 de 2012, arts. 3, 4, 9, 12, 17 y 26; Decreto 1377 de 2013, arts. 7 y 15 (y su numeración compilada).
- Ley 2300 de 2023, art. 3.
- Res. 2674 de 2013, art. 37, y requisitos del envasador; alcance para el establecimiento que compra (asesor sanitario).
- Circular Única SIC, Título II, num. 2.3.3 (texto vigente).

**Fuentes web consultadas:** [Ley 1480 de 2011 (normograma DIAN)](https://normograma.dian.gov.co/dian/compilacion/docs/ley_1480_2011.htm); [Decreto 1377 de 2013 (normograma DIAN)](https://normograma.dian.gov.co/dian/compilacion/docs/decreto_1377_2013.htm); [Concepto SIC 12-128862](https://sedeelectronica.sic.gov.co/sites/default/files/normatividad/Concepto_12-128862.pdf); [Concepto SIC 12-135317](https://sedeelectronica.sic.gov.co/sites/default/files/normatividad/Concepto_12-135317.pdf).

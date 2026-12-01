> BORRADOR — Pendiente de revisión y aprobación por el abogado responsable. Versión 0.4 — 2026-12-01.

**Historial.** v0.1 (2026-12-01): revisión previa, LEG-204 a LEG-219. v0.2 (2026-12-01): verificación de lo implementado en la rama `feat/negocios-b2b` (commits 91af113..332cabc), LEG-220 a LEG-225; ver la sección **«Versión 0.2»** al final. v0.3 (2026-12-01): Política 1.1 validada, textos C17 en la microcopy, muestras sin costo, QA-043 y lista de pasos para publicar, LEG-226 a LEG-233; ver la sección **«Versión 0.3»** al final. v0.4 (2026-12-01): verificación del commit de publicación de la Política 1.1 (f146415) y del de ajustes (f3142c2) en `fix/negocios-correcciones`, LEG-247; dictamen para el despliegue; ver la sección **«Versión 0.4»** al final.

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

---

# Versión 0.2 — Verificación de lo implementado (2026-12-01)

**Alcance.** Rama `feat/negocios-b2b`, commits 91af113..332cabc. Decisiones del dueño: P42 a P46 = a; D-36 = doce (12) meses desde el último mensaje (`PRODUCT.md`, decisión del 2026-12-01 y su actualización; `docs/PENDIENTES.md`).

**Método.** Lectura del código, solo lectura: `src/domain/negocios/` (`textos.ts`, `mensaje-cotizacion.ts`, `cotizacion.ts`, `opciones.ts`, `cafes.ts`, `publicacion.ts` y sus pruebas), `src/domain/legal/consentimientos.ts`, `src/ui/componentes/negocios/` (`secciones-negocios.tsx`, `formulario-cotizacion.tsx`, `contexto-cotizacion.tsx`, `acciones-cotizacion.tsx`), `src/app/negocios/page.negocios.tsx`, `src/app/sitemap.ts`, `src/infrastructure/compuerta-negocios.ts`, `tools/validar-datos.ts`, `src/ui/componentes/layout/` (encabezado, pie, inicio), `src/ui/componentes/formularios/campos.tsx` (campo Comuna), `src/domain/envio/envio-gratis.ts`, `.github/workflows/deploy.yml` y `data/config.csv`. **Legal no tiene terminal:** no construyó `out/` con `NEGOCIOS_PREVISUALIZAR=si`. Lo que depende del HTML exportado (ausencia de «$» y «Gramo a», `noindex`, ausencia en el sitemap, `<noscript>` sin `<form>`, URL y almacenamiento tras el envío) queda para QA en la lista del final.

## V1. Textos contra microcopy §11, letra por letra

| § | Elemento | Resultado |
|---|---|---|
| 11.1 | Antetítulo, titular «Café santandereano *para su negocio*», bajada, «Pedir cotización», «Ver los cafés», texto alternativo | Coincide |
| 11.2 | Tres beneficios | Coincide |
| 11.3 | Cuatro tarjetas de segmento; antetítulo, titular y bajada de cafés; «Tamaños: …», «Presentación: …»; «Ver precios en la ficha»; «Cotizar este café»; «Agotado»; sin cafés; nota del tope de 20 bolsas | Coincide. Lista filtrada por `nsa` (P44 a). Sin precio ni PUM en el código de la tarjeta (P46 a) |
| 11.4 | Bloque, casilla y ayuda de muestras | Coincide. Sin «gratis» |
| 11.5 | Antetítulo, titular, nota sin carrito, cifra 1, cifra 2 (lee `plazos_envio.csv`), salvedad de volumen con la frase del envío gratis solo con la promoción vigente, cifra 3, pago, IVA, factura, pedidos periódicos, documentos | Coincide, salvo el **título de la cifra 3** (LEG-220) y el **ancla** (aprobada, ver V3) |
| 11.6 | Antetítulo, titular, bajada, leyenda de obligatorios, etiquetas, ayudas, opciones (con «Otro»), botones cortos | Coincide. Se agrega la etiqueta «Departamento»: conforme, porque §11.6 pide «el mismo selector del paso Envío», que tiene dos listas |
| 11.7 | Casilla (sin marcar, obligatoria, enlace, versión y fecha en letras de `config.csv`), aviso de privacidad (debajo de la casilla y encima de los botones), doce errores | Coincide. Errores de celular y textos de las listas en «tú» (LEG-223) |
| 11.8 | Mensaje de WhatsApp: saludo, líneas, omisión de correo, comuna y muestra, variante «También quiero que me recomienden», constancia; correo: asunto, saludo, cuerpo, aviso de más de 1.800 caracteres | Coincide. Sin número DS. La comuna solo sale si es de la lista y la promoción rige |
| 11.9 | `title`, `description`, `og:title`, `og:image:alt`, sin JSON-LD propio; «Negocios», «Para negocios», bloque del inicio en «tú» | Coincide |
| 11.11 | «Solicitud lista», textos por canal, «¿No se abrió?», «Volver a abrir», «Copiar mensaje», texto tras copiar, «Editar mis datos», «Empezar de nuevo» | Coincide. «Empezar de nuevo» vuelve a `COTIZACION_VACIA` (casilla sin marcar). Agregados: «Ver el mensaje» y el fallo del portapapeles (V3, LEG-224) |
| 11.12 | Expresiones prohibidas | La prueba `textos.test.ts` las busca en todos los textos. Las únicas coincidencias son negaciones de legal («No reempacamos ni molemos a pedido», «no molemos a pedido», «No recibimos efectivo ni pagos contraentrega») y el NIT de la tienda en el aviso (V3). Conforme |

**Comportamiento verificado en el código:** `<form>` sin `action` ni `method`, con `onSubmit` anulado y botones `type="button"` (LEG-214); estado solo en memoria de React, sin `localStorage`, `sessionStorage`, `history.state`, URL ni analítica; preselección por las tarjetas sin parámetros de URL; `wa.me` con `window.open` y `mailto:` con un enlace temporal en el mismo gesto; sin la casilla o con un obligatorio vacío no se arma ningún mensaje; `<noscript>` solo con los dos enlaces y el aviso; `npm run datos` falla si `/negocios/` se publica sin `razon_social`, `nit` o `correo_contacto`; el build falla si el peor mensaje posible pasa de 2.000 caracteres.

## V2. La compuerta de LEG-204

**Qué hace hoy.** `decidirNegocios` abre `/negocios/` solo si `version_politica_datos` ≥ 1.1. Si no, la ruta no existe (`page.negocios.tsx` fuera de `pageExtensions`), y el encabezado, el pie, el inicio y el sitemap no la nombran. Falla cerrada con una versión ilegible o sin `config.csv`. La previsualización (`NEGOCIOS_PREVISUALIZAR=si`) sale con `noindex`, fuera del sitemap, y lanza error con `GITHUB_PAGES=true`. `npm run datos` ya falla si `config.csv` y `politica-tratamiento-datos.md` declaran versiones distintas.

**¿Basta?** Como control de **no publicar antes de tiempo**: sí, con una salvedad (LEG-221). Como control de **publicar solo con la política correcta**: no del todo (LEG-222). Pido dos cosas más:

1. **LEG-221. El candado de la previsualización depende de `GITHUB_PAGES=true`, y el despliegue no siempre lo pone.** `.github/workflows/deploy.yml` define `GITHUB_PAGES: ${{ vars.DOMINIO_PROPIO == 'true' && 'false' || 'true' }}`. Con dominio propio, el despliegue corre con `GITHUB_PAGES=false` y `previsualizarNegocios()` no lanzaría error si la variable llegara al entorno. Hoy `deploy.yml` no la define, así que no hay una fuga actual. Pero el candado no protege el caso para el que se hizo.
2. **LEG-222. La compuerta mira el número de versión, no el contenido.** Una Política 1.1 (o 1.2) publicada por otro motivo, sin el bloque de cotizaciones, abriría la página. La versión es un buen indicador, pero lo que exige la norma es la finalidad declarada (Ley 1581, arts. 4 lit. b y 12; Decreto 1377, art. 13).

## V3. Desviaciones que reportó el desarrollador

| # | Desviación | Dictamen de legal |
|---|---|---|
| D1 | Ancla `/envios/#6-plazos-de-entrega` en vez de `#plazos` | **Aprobada.** `#plazos` no existe y el enlace quedaría roto. El id sale del título «6. Plazos de entrega» de D3, el mismo que usa la ficha. Microcopy v1.15 §11.5 corrige el ancla. Condición (LEG-225): una prueba que falle si el ancla no existe en `/envios/`, porque una nueva numeración de D3 la rompería sin aviso. |
| D2 | Campo Comuna con la ayuda de §8.2 en «tú» en una página de «usted» | **Conforme con la microcopy v1.14**, que decía «Igual que §8.2». No es un problema legal: la ayuda es veraz y lleva la condición. Es una inconsistencia de trato. Lo mismo pasa con «Elige el departamento», «Elige el municipio» y los errores del celular. La v1.15 §11.6 trae las variantes en «usted» (LEG-223, Baja). Se pueden corregir en este merge o en el siguiente. |
| D3 | Títulos solo para lectores de pantalla «Beneficios» y «Tipos de negocio» | **Aprobados.** Son neutros, no afirman nada y no son publicidad. Se incorporan a la v1.15 §11.2 y §11.3. |
| D4 | Desplegable «Ver el mensaje» (rótulo de §9.4) | **Aprobado.** Muestra exactamente lo que se envió, lo que ayuda a la transparencia. Se incorpora a la v1.15 §11.11. |
| D5 | Sin aviso en «usted» si falla el portapapeles | **Corregir (LEG-224, Baja).** Hoy el desplegable se abre y el texto queda seleccionado sin decir nada. El usuario puede creer que ya copió. Texto en V5. |
| D6 | Cifra con el título «Envío gratis» (de `TEXTOS_ENVIO_GRATIS`) | **No conforme (LEG-220, Alta).** Ver V4. |
| D7 | Columna «Negocios» en el pie | **Aprobada.** Es el rótulo del encabezado (§11.9) y el enlace dice «Para negocios». Se incorpora a la v1.15 §11.9. |
| D8 | Titular del hero y botones tomados de legal y no de diseño | **Confirmado: ambos son conformes para legal** (v0.1 §3 y microcopy §11.1 y §11.6). La microcopy dejaba la elección a diseño. Legal no se opone a lo implementado. `disenador-marca` debe anotar en su especificación que acepta «Café santandereano *para su negocio*», «Enviar por WhatsApp» y «Enviar por correo», o cambiarlos por sus alternativas, también conformes. No bloquea. |
| D9 | El aviso de privacidad menciona NIT | **Aprobado.** Es el NIT **de la tienda**, que identifica al responsable del tratamiento (Ley 1581, art. 12; Decreto 1377, art. 15, contenido del aviso, `VERIFICAR` la numeración compilada). Es el texto de §11.7 y el mismo formato del aviso del pedido. La prohibición de §11.12 se refiere a prometer factura a nombre del NIT del cliente (LEG-213). La v1.15 §11.12 lo aclara. |

## V4. LEG-220: «Envío gratis» como título de la cifra

`LogisticaNegocios` pone `TEXTOS_ENVIO_GRATIS.etiqueta` («Envío gratis») en `ds-stat__num`, en letra de cifra grande. Debajo, en letra pequeña, va la condición. Esto pasa en los dos estados:

- **Promoción vigente** (hoy: `envio_gratis_desde,2026-11-17`, sin `envio_gratis_terminada`). Es un anuncio con la condición en letra más pequeña. La microcopy §8.6 lo prohíbe expresamente: «`Envío gratis` solo» y «cualquier anuncio en el que la condición vaya en letra más pequeña». La v0.1 pedía que la condición fuera en la misma letra que el anuncio y que el envío gratis no se presentara como ventaja para negocios (LEG-212).
- **Promoción terminada.** El título grande seguiría diciendo «Envío gratis» encima del aviso «terminó el…». Es publicidad engañosa por contradicción (Ley 1480, arts. 29, 30 y 33 inc. 3).

**Corrección:** el título de la cifra 3 deja de ser «Envío gratis».
- Con la promoción vigente: `Siete comunas`
- Con la promoción terminada: `Promoción terminada`
- El texto de debajo no cambia. Alternativa igual de conforme: quitar el título y dejar solo el texto, en la letra de `ds-stat__label`.

## V5. Textos exactos a corregir

| ID | Dónde | Hoy | Debe decir |
|---|---|---|---|
| LEG-220 | `secciones-negocios.tsx`, cifra 3, `ds-stat__num`, promoción vigente | `Envío gratis` | `Siete comunas` |
| LEG-220 | Ídem, promoción terminada | `Envío gratis` | `Promoción terminada` |
| LEG-223 | Formulario de cotización, primera opción de Departamento (y `textoVisible`) | `Elige el departamento` | `Elija el departamento` |
| LEG-223 | Ídem, Municipio | `Elige el municipio` / `Elige el departamento` | `Elija el municipio` / `Elija el departamento` |
| LEG-223 | Error de celular vacío (solo en `/negocios/`) | `Escribe tu celular.` | `Escriba su celular.` |
| LEG-223 | Error de celular inválido (solo en `/negocios/`) | `Escribe un celular colombiano de 10 dígitos, por ejemplo 300 123 4567.` | `Escriba un celular colombiano de 10 dígitos, por ejemplo 300 123 4567.` |
| LEG-223 | Campo Comuna en `/negocios/`, primera opción | `Elige tu comuna` | `Elija la comuna` |
| LEG-223 | Campo Comuna en `/negocios/`, ayuda | `Envío gratis si tu dirección está en {comunas}. Si no eliges una de ellas, pagas la tarifa normal. Verificamos tu dirección por el chat antes de que aceptes el total.` | `Envío gratis si la dirección de entrega está en {comunas}. Si no elige una de ellas, se aplica la tarifa normal. Verificamos la dirección por el chat antes de que acepte el total.` |
| LEG-223 | Campo Comuna en `/negocios/`, ayuda con comuna elegida | `Tu envío es gratis si tu dirección está en {comuna}. Lo verificamos por el chat antes de que aceptes el total.` | `El envío es gratis si la dirección de entrega está en {comuna}. Lo verificamos por el chat antes de que acepte el total.` |
| LEG-224 | «Solicitud lista», si falla el portapapeles (`role="status"`) | *(nada)* | `No pudimos copiar el mensaje. Lo dejamos abierto y seleccionado en «Ver el mensaje»: cópielo y péguelo en un chat con el {whatsapp con formato} o en un correo a {correo_contacto}.` |

En el paso Envío del pedido, los textos en «tú» de §8.2 y del celular **no cambian**.

## V6. Estado de los hallazgos de la v0.1

| # | Estado tras la verificación |
|---|---|
| LEG-204 | **Cerrado el 2026-12-01.** La Política 1.1, validada por el abogado, se publicó en `politica-tratamiento-datos.md` con `config.csv` en 1.1 y la fecha 2026-12-01, en un solo commit (§P). La compuerta quedó abierta. El borrador `docs/legal/borradores/politica-tratamiento-datos-v1.1.md` es historial. |
| LEG-205 | **Abierto, Alta.** Plantilla de §11.10 lista (operativa). Falta que el abogado valide la frase de D1 §1 (V7). No bloquea la publicación. Sin la frase, el camino B queda apoyado solo en el resumen con enlace y en el ACEPTO. |
| LEG-206 | **Cerrado** (P42 a). La página no menciona un régimen propio y remite a los Términos y a `/envios/`. |
| LEG-207 | **Cerrado en el código** (P46 a). QA confirma en `out/` que no aparecen «$» ni «Gramo a». |
| LEG-208 | **Cerrado en el código** (P44 a): `cafesParaNegocios` filtra por `nsa`. **Regla operativa nueva para el dueño:** con «Quiero que me recomienden», la cotización por el chat tampoco ofrece Café Arreboles a un negocio mientras no tenga NSA (v1.15 §11.10). |
| LEG-209 | **Cumple el texto.** D-33 sigue abierto. |
| LEG-210 | **Cumple** (prueba de expresiones prohibidas). |
| LEG-211 | **Cumple.** Salvedad en el mismo bloque. |
| LEG-212 | **No cumple** mientras siga LEG-220. |
| LEG-213 | **Cumple.** |
| LEG-214 | **Cumple en el código.** QA lo confirma en el navegador. |
| LEG-215 | **Cumple.** |
| LEG-216 | **Abierto, operativo.** Regla de seguimiento de §11.10. |
| LEG-217 | **Abierto, operativo.** Plantilla con vigencia. |
| LEG-218 | **Cerrado el 2026-12-01** (D-36 = 12 meses, §6 de la Política 1.1 publicada). |
| LEG-219 | **Cumple.** Sin JSON-LD propio. |

## V7. Lo que va al abogado

1. **Política v1.1**: `docs/legal/borradores/politica-tratamiento-datos-v1.1.md`, cambios C1 a C9 y preguntas A1 a A3. Validación **necesaria** antes de publicar `/negocios/`.
2. **Frase nueva de D1 §1 (P43 a)**, al final del primer párrafo: `También se aplican a las compras que acordemos por WhatsApp a partir de una solicitud de cotización de este sitio, cuando te enviemos el resumen con el enlace a estos términos y respondas ACEPTO.` Validación **necesaria** para incluirla.
   - **Efecto técnico:** D1 pasaría a la versión 1.1. Hoy `version_terminos` también rige el rótulo de D3 (`/envios/`) y de D4 (`/legal/vendedor/`) (`legal-md.ts`). Subir la versión de D1 obliga a publicar D3 y D4 con el rótulo 1.1 en el mismo build, aunque su texto no cambie. Cambian solos la casilla 1 y la constancia del mensaje del pedido. Si el abogado prefiere no tocar D1 todavía, la página se puede publicar solo con la Política 1.1: LEG-205 queda abierto como riesgo medio.
3. **Se le informa:** análisis de quién es consumidor (v0.1 §1.2), plantilla de respuesta por el chat (§11.10) y regla de no ofrecer Arreboles por el chat (LEG-208).

## V8. Hallazgos nuevos

| # | Severidad | Ubicación | Texto o práctica | Riesgo y norma | Corrección propuesta |
|---|---|---|---|---|---|
| LEG-220 | **Alta** (condición para publicar) | `secciones-negocios.tsx`, `LogisticaNegocios`, cifra 3 | «Envío gratis» como título grande de la cifra, con la condición en letra menor. Con la promoción terminada, el mismo título sobre el aviso de terminación | Anuncio de promoción sin sus condiciones en la misma letra. Contradicción con el aviso de terminación (Ley 1480, arts. 29, 30 y 33; microcopy §8.6, prohibidos; LEG-212) | `Siete comunas` (vigente) / `Promoción terminada` (terminada), o sin título (V4, V5) |
| LEG-221 | Media (condición para publicar) | `src/infrastructure/compuerta-negocios.ts` y `.github/workflows/deploy.yml` | El error de la previsualización solo salta con `GITHUB_PAGES=true`. Con dominio propio, el despliegue corre con `GITHUB_PAGES=false` | Publicar `/negocios/` sin la finalidad en la política (Ley 1581, arts. 4 lit. b y 12; LEG-204) | Ver la entrega, punto 2 |
| LEG-222 | Media (condición para publicar) | `tools/validar-datos.ts` (compuerta) | La página se abre por el número de versión, sin comprobar que la política publicada contiene la finalidad de cotización y el plazo de conservación | Ídem | Ver la entrega, punto 3 |
| LEG-223 | Baja | Formulario de cotización: listas de Departamento, Municipio y Comuna, ayuda de Comuna, errores de celular | Trato en «tú» en una página de «usted» | Sin riesgo legal propio: los textos son veraces y llevan la condición. Coherencia del tono (marca v4.1) | Textos de V5 (microcopy v1.15 §11.6) |
| LEG-224 | Baja | «Solicitud lista», `copiar()` | Si falla el portapapeles, no se dice nada | Claridad: el usuario puede creer que copió (Ley 1480, art. 23, como buena práctica) | Texto de V5 (microcopy v1.15 §11.11) |
| LEG-225 | Baja | `ANCLA_PLAZOS_ENVIOS` | El ancla depende del título numerado de D3 | Un enlace roto en la información de plazos (art. 23) si D3 cambia de numeración | Prueba que falle si `/envios/` no tiene el id |

## V9. Dictamen

- **Merge de `feat/negocios-b2b`: Conforme con observaciones.** Con `version_politica_datos,1.0` el sitio exportado no contiene nada de `/negocios/`, y `deploy.yml` no define `NEGOCIOS_PREVISUALIZAR`. Los textos coinciden con §11, salvo LEG-220 y los menores LEG-223 a LEG-225. Se recomienda corregir LEG-220 antes del merge, porque es de una línea, pero no lo exijo: la página no se publica.
- **Publicación de `/negocios/`: No conforme** mientras no se cumplan estas condiciones:
  1. LEG-204: Política 1.1 validada por el abogado, pasada a `politica-tratamiento-datos.md` y publicada en el mismo build que `config.csv` con `version_politica_datos,1.1` y la fecha real.
  2. LEG-220 corregido.
  3. LEG-221 y LEG-222 implementados.
  4. Lista de QA verificada en `out/`.
  Con eso, el dictamen pasa a **Conforme con observaciones** (LEG-205 sin la frase de D1, D-33, LEG-216 y LEG-217 operativos).
- Siguen abiertos, sin relación con este cambio: LEG-024/066/089/146 (Arreboles sin NSA en la tienda) y LEG-192 (bolsa de 2,5 kg).

## Entrega para desarrollador-fullstack (v0.2)

1. **LEG-220.** En `LogisticaNegocios`, el `ds-stat__num` de la cifra 3 dice `Siete comunas` con la promoción vigente y `Promoción terminada` con la promoción terminada. No se usa `TEXTOS_ENVIO_GRATIS.etiqueta` en `/negocios/`. Agregar `tituloEnvioGratis` y `tituloEnvioGratisTerminado` a `TEXTOS_ENVIO_NEGOCIOS`. Prueba: con la promoción vigente y con la terminada, la cifra 3 no contiene «Envío gratis» como título.
2. **LEG-221.** Hacer que la previsualización no pueda llegar a un despliegue, con o sin dominio propio. Cualquiera de estas opciones basta:
   - (a) en `deploy.yml`, una variable `DESPLIEGUE: "si"` en el entorno del build, y que `previsualizarNegocios()` lance el error con `DESPLIEGUE=si` además de con `GITHUB_PAGES=true`;
   - (b) un paso en `deploy.yml`, después del build, que falle si existe `out/negocios/` y `version_politica_datos` es menor que 1.1.
   - Se recomiendan las dos. Prueba unitaria del caso `{ NEGOCIOS_PREVISUALIZAR: "si", DESPLIEGUE: "si", GITHUB_PAGES: "false" }`.
3. **LEG-222.** En `npm run datos`, si la decisión es publicar por la política (`motivo = "politica"`), fallar cuando el texto público de `politica-tratamiento-datos.md` no contenga estas tres frases:
   - `Solicitudes de cotización de negocios (página «Para negocios»)`
   - `Las solicitudes de cotización que no terminan en compra se conservan`
   - `En la página «Para negocios» marcas una casilla de autorización`
   - Mensaje: `/negocios/ se publica, pero la Política de tratamiento de datos {versión} no trae la finalidad de las solicitudes de cotización (LEG-204, LEG-222).` Ampliar `consentimientos-docs.test.ts` para que la casilla y el aviso del formulario de negocios se comparen letra por letra con las secciones «Casilla del formulario de “Para negocios”» y «Aviso de privacidad del formulario de “Para negocios”» de la política, cuando legal las pase al archivo.
4. **LEG-223.** Textos de V5 solo en `/negocios/`: el paso Envío del pedido no cambia. Sugerencia: un parámetro de trato en `CampoComuna` y en el selector de departamento y municipio, y errores de celular propios en `cotizacion.ts`.
5. **LEG-224.** En el `catch` de `copiar()`, además de abrir y seleccionar, mostrar con `role="status"` el texto de V5.
6. **LEG-225.** Prueba (unitaria o de `npm run datos`) de que `/envios/` publica un encabezado cuyo id es `ANCLA_PLAZOS_ENVIOS`.
7. **No tocar** `config.csv` ni `politica-tratamiento-datos.md` hasta la validación del abogado. Legal pasa el texto de la 1.1 y avisa.

## Para disenador-marca

- Confirmar en `docs/diseno/2026-12-01-negocios-b2b.md` el titular y los botones implementados (D8), o cambiarlos por sus alternativas conformes.
- Cifra 3 de logística (LEG-220): `Siete comunas` / `Promoción terminada`, o sin título. La condición no puede ir en letra menor que el anuncio.

## Puntos para que QA verifique (v0.2)

- Build normal (`config.csv` en 1.0): `out/` no contiene «negocios» (e2e `negocios-cerrado.spec.ts`); el sitemap no lista `/negocios/`.
- Con `NEGOCIOS_PREVISUALIZAR=si`:
  - `out/negocios/index.html` tiene `noindex`, no contiene «$» ni «Gramo a», ni «Café Arreboles», y su `<noscript>` no tiene `<form>`.
  - Ningún texto de la página contiene las expresiones de §11.12, salvo las negaciones y el NIT del aviso.
- Tras «Enviar por WhatsApp» y «Enviar por correo» válidos: la URL no cambia; `localStorage` y `sessionStorage` no tienen campos del formulario; no hay peticiones de red; al recargar, el formulario está vacío y la casilla sin marcar.
- Mensaje y correo según §11.8: líneas opcionales omitidas, comuna solo con Bucaramanga y una comuna de la lista, constancia con la versión y la fecha de `config.csv`, sin «DS-».
- LEG-220: la cifra 3 no tiene «Envío gratis» como título, ni con la promoción vigente ni con la terminada (`ENVIO_GRATIS_PRUEBA` / `envio_gratis_terminada` de prueba).
- LEG-221: un build con `NEGOCIOS_PREVISUALIZAR=si` y `DESPLIEGUE=si` (o el paso equivalente de `deploy.yml`) falla también con `GITHUB_PAGES=false`.
- LEG-222: con `version_politica_datos,1.1` y un documento 1.1 sin el bloque de cotizaciones, `npm run datos` falla.
- LEG-223 y LEG-224: textos de V5.
- LEG-225: «Ver plazos por zona» lleva a un encabezado que existe en `/envios/`.

## Normas marcadas VERIFICAR (v0.2)

Sin consultas nuevas en esta verificación: las mismas de la v0.1. Además, Decreto 1377 de 2013, art. 15 (contenido del aviso de privacidad) y su numeración en el Decreto 1074 de 2015.

---

# Versión 0.3 — Política 1.1 validada y preparación de la publicación (2026-12-01)

**Alcance.** Rama `fix/negocios-correcciones`. El abogado validó la Política de tratamiento de datos 1.1 el 2026-12-01: A1 a A6, con A4 = b (Gmail gratuito y la frase de la opción b en el §7). El texto está en `docs/legal/borradores/politica-tratamiento-datos-v1.1.md`. El dueño confirmó S1 a S5 (S2: las muestras se envían sin costo, se registran como gasto y llevan guía). La política **todavía no se publica**. Se publica el día en que QA cierre las correcciones, en un commit aparte (§P).

**Método.** Solo lectura de código: `src/domain/legal/consentimientos.ts`, `src/domain/legal/politica-negocios.ts`, `src/domain/negocios/mensaje-cotizacion.ts`, `src/domain/negocios/textos.ts`, `src/domain/pedido/envio.ts`, `src/ui/componentes/formularios/campos.tsx`, `src/domain/legal/texto-legal.ts`, `src/infrastructure/legal/legal-md.ts`, `tools/validar-datos.ts`, las pruebas `legal-md.test.ts` y `consentimientos-docs.test.ts`, y las e2e que leen la versión de la política. También `docs/qa/2026-12-01-negocios-b2b.md` (QA-042 y QA-043). Legal no ejecutó pruebas porque no tiene terminal.

**Norma consultada hoy.** Ley 1480 de 2011, art. 5 num. 10 y art. 33, en el normograma de la DIAN (texto compilado; las notas de vigencia de la página no se pudieron leer, así que se mantiene `VERIFICAR` sobre modificaciones). Art. 5 num. 10: es promoción el «ofrecimiento temporal de productos en condiciones especiales favorables o de manera gratuita como incentivo para el consumidor». Art. 33: «Las condiciones de tiempo, modo, lugar y cualquier otro requisito para acceder a la promoción y oferta, deberán ser informadas al consumidor en la publicidad». Si se omite la fecha final o «la condición de que es válida hasta agotar inventario determinado», la promoción rige hasta que se revoque «por los mismos medios e intensidad» con que se anunció.

## W1. Casilla, aviso, error y constancia: código frente a la política validada (LEG-226)

El desarrollador implementó los cuatro textos de las secciones «Casilla del formulario de “Para negocios”» y «Aviso de privacidad del formulario de “Para negocios”» del borrador validado (C17). Legal los comparó letra por letra:

| Texto | Código | Resultado |
|---|---|---|
| Casilla | `casillaCotizacion` (`consentimientos.ts`) | Idéntica a la política. |
| Aviso de privacidad | `avisoPrivacidadCotizacion` | Idéntico. |
| Error de la casilla | `TEXTOS_ERRORES.autorizacion` | Idéntico. |
| Constancia | `lineaConstanciaCotizacion` (`mensaje-cotizacion.ts`) | Idéntica. |

La prueba `consentimientos-docs.test.ts` las compara con la política (el borrador hasta la publicación; el documento público desde ese día). **Las diferencias que señaló el desarrollador son de la microcopy v1.15, no del código.** Esa microcopy se escribió antes del concepto C17. La v1.16 §11.7 y §11.8 copia la política letra por letra y aclara que, si difieren, manda la política. **Cumple.**

## W2. Frase de LEG-222 tras C13

`FRASES_POLITICA_NEGOCIOS` (`politica-negocios.ts`) usa ahora `Las solicitudes de cotización de la página «Para negocios» que no terminan en compra se conservan`. Es el texto del §6 tras C13. Las otras dos frases no cambian. Las tres están en el texto validado: el §3 (sin la negrita), el §6 y el §5. **Conforme.** Sustituye la segunda frase del punto 3 de la «Entrega para desarrollador-fullstack (v0.2)». La prueba `legal-md.test.ts` › «una política con el bloque de negocios…» ya usa la frase nueva.

## W3. Observaciones al abogado sobre el texto validado (no se cambia nada)

Son textos validados. Legal no los cambia y no condiciona la publicación a ellos. Se proponen para la próxima versión de la política, si el abogado lo considera.

- **LEG-227. «Hacerle seguimiento» en una casilla y una constancia en primera persona.** En la casilla («para responder mi solicitud de cotización, enviarme la cotización, hacerle seguimiento…») y en la constancia («para responder esta solicitud de cotización, hacerle seguimiento…»), el «le» se refiere a la solicitud. Es el uso corriente en Colombia («hacerle seguimiento a algo»), y en el §3 de la política se lee igual («responderla y hacerle seguimiento»). La frase es correcta, pero se presta a una doble lectura: como el cliente habla en primera persona, un lector puede entender que el «le» es «a usted». No cambia el alcance de la autorización, así que no hay riesgo legal. Propuesta para la próxima versión: «hacer seguimiento a mi solicitud» en la casilla y «hacer seguimiento a esta solicitud» en la constancia.
- **LEG-228. La nota «Novedades de la versión 1.1» no nombra el seguimiento.** Dice: «Los datos de esas solicitudes se usan **solo** para responderlas, cotizar, coordinar muestras y, si el negocio compra, atender el pedido». El §3, la casilla y el aviso incluyen además el seguimiento (C11, C17). La nota es un resumen y el §3 manda, pero el «solo» la vuelve incompleta. Propuesta: «…para responderlas, cotizar, hacerles un seguimiento breve, coordinar muestras y, si el negocio compra, atender el pedido…».
- **LEG-229. El aviso dice «Si no hay compra, los borramos a los doce (12) meses».** El §6 conserva diez (10) años la guía y el soporte de una muestra enviada, y cuenta los doce meses desde el último mensaje del solicitante o desde el envío de la cotización (C14). El aviso es una versión corta que remite a la política, y el art. 15 del Decreto 1377 (`VERIFICAR` la numeración compilada) no exige plazos en el aviso. Aun así, la frase es más absoluta que el §6. Propuesta: «Si no hay compra, los borramos a los doce (12) meses, salvo los soportes de una muestra enviada.»

## W4. Desplegable de la comuna (LEG-230)

- **Pedido («tú»).** El texto `Cómo consulto de qué comuna soy` / `Escríbenos tu dirección por WhatsApp y te decimos a qué comuna pertenece.` no figuraba en la microcopy (QA-016, parte del texto). **Legal lo aprueba sin cambios.** Es una ayuda veraz, no promete nada y no pide datos nuevos: la dirección ya es un dato del pedido. Queda en la microcopy v1.16 §8.2. QA puede cerrar la parte de texto de QA-016.
- **`/negocios/` («usted»).** «Cómo consulto de qué comuna soy» no sirve para un negocio, porque la comuna es de la dirección de entrega y no de la persona. Textos en la v1.16 §11.6:
  - Rótulo (`<summary>`): `¿Cómo sé en qué comuna queda la dirección?`
  - Texto: `Escríbanos la dirección de entrega por WhatsApp y le decimos en qué comuna queda.`
- El mensaje que el negocio mande por WhatsApp para preguntar queda cubierto por el §3 de la política («Los mensajes que nos mandas sobre la solicitud»). **Baja.** No es una condición para publicar, pero se recomienda hacerlo en este mismo merge.

## W5. Celular vacío en `/negocios/` (LEG-231)

**Decisión: se mantiene lo de hoy.** Con el celular vacío o inválido, `/negocios/` muestra `Escriba un celular colombiano de 10 dígitos, por ejemplo 300 123 4567.` La fila «Celular vacío: `Escriba su celular.`» de la v1.15 queda sin efecto. Razones:
- En el pedido pasa lo mismo. `esquemaCelular` solo usa «Escribe tu celular.» cuando el valor no es texto, y el formulario siempre manda texto, así que el campo vacío muestra el mensaje largo. Un solo texto mantiene una sola regla para los dos formularios, como pedía §11.7.
- El mensaje largo dice qué hay que escribir. Para un campo obligatorio es igual de claro, o más.
- No hay diferencia legal. **Informativa.** Desarrollo no tiene que cambiar nada.

## W6. Muestras sin costo (S2) y LEG-209 (LEG-232)

**¿Cambia LEG-209?** En parte.
- **No cambia:** la muestra es una bolsa cerrada de fábrica, o una muestra que el fabricante empaca y rotula con su NSA. La tienda no porciona café. Tampoco cambia la regla operativa de no ofrecer Café Arreboles a negocios (LEG-208).
- **Sí cambia:** D-33 ya no está abierto en cuanto al costo, porque las muestras no tienen costo. Pero eso las convierte en una **promoción**: entregar un producto «de manera gratuita como incentivo» (Ley 1480, art. 5 num. 10). La página tampoco puede seguir diciendo indefinidamente que el costo se confirma por el chat (ver la ayuda abajo).

**¿Puede la página decir hoy que las muestras son sin costo?** **No, todavía no.** El art. 33 exige que las condiciones de tiempo, modo y lugar, y cualquier otro requisito para acceder a la promoción, vayan **en la publicidad misma**. No basta con confirmarlas después por el chat. Faltan estas condiciones (TODO(dato) D-33, actualizado en `docs/PENDIENTES.md`):
1. quién puede pedirla (¿todo negocio que pide cotización?);
2. cuántas por negocio;
3. tamaño y café (¿lo elige el negocio o la tienda?);
4. si el envío también es sin costo y a qué destinos;
5. vigencia: fecha de inicio y fecha final, o número de muestras disponibles. Sin ese dato, la promoción rige hasta que se revoque por los mismos medios (art. 33).

Si la página anuncia «sin costo» sin esas condiciones, la promoción obliga en los términos más amplios que entienda el consumidor (art. 33 inc. 1; publicidad engañosa por insuficiente, arts. 29 y 30).

**Qué se publica hoy:** nada nuevo. Los textos de §11.4 siguen igual. La ayuda («Le confirmamos por el chat qué café y qué tamaño podemos enviarle, si tiene costo y quién paga el envío.») ya no es del todo exacta, pero no perjudica al cliente, porque le anuncia una carga que no tendrá. Se cambia el mismo día que se publiquen las condiciones.

**Texto exacto para cuando existan los datos:** microcopy v1.16 §11.4, tabla «Texto para publicar solo cuando existan todos los datos». Va en el bloque de muestras de `/negocios/`, en la misma letra que el anuncio. La ayuda de la casilla cambia ese mismo día. Nunca va en titulares, cifras, metadatos ni pastillas. En el chat, la plantilla de §11.10 ya puede decir «sin costo para usted», porque es un mensaje a una persona determinada que lleva sus condiciones.

**Tributario y contable:** el dueño las registra como gasto. Cómo se tratan para impuestos las muestras entregadas sin costo lo confirma el contador; legal no concluye nada.

**Política:** no cambia. El §6 de la 1.1 ya conserva la guía y el soporte de las muestras (C14) y el §7 nombra a la transportadora para la muestra (C8).

**Severidad: Media** (riesgo si se anuncia sin condiciones). **Estado: Cumple hoy.**

## W7. QA-043: botones de las tarjetas ocultos sin JavaScript (LEG-233)

**Sin objeción legal.** Los cinco botones «Cotizar…» solo preseleccionan el formulario. No dan información que la ley exija. Sin JavaScript siguen visibles:
- el texto de las tarjetas, los datos de los cafés y «Ver precios en la ficha»;
- «Pedir cotización» (ancla a `#cotizar`);
- el bloque `<noscript>` con WhatsApp, el correo y el aviso de privacidad.

Ocultar un control que no funciona es mejor que mostrarlo. Condiciones, que QA verifica:
1. Sin JavaScript, el `<noscript>` lleva el aviso de privacidad de §11.7 en su versión 1.1 (el mismo texto de `avisoPrivacidadCotizacion`).
2. Los enlaces «Ver precios en la ficha» siguen visibles sin JavaScript.

Por el camino sin JavaScript llega un mensaje sin la línea de constancia. Lo cubre el §5 de la Política 1.1 («Si esa línea no llega, antes de cotizar te pedimos que confirmes respondiendo ACEPTO»), con el texto operativo de §11.10. **Informativa.**

## W8. Hallazgos nuevos

| # | Severidad | Ubicación | Texto o práctica | Riesgo y norma | Corrección propuesta |
|---|---|---|---|---|---|
| LEG-226 | Informativa | Microcopy §11.7 y §11.8 frente a la Política 1.1 (C17) | La microcopy v1.15 tenía otra casilla, otro aviso y otra constancia. El código ya sigue la política | Ninguno: el código cumple. Riesgo de confusión documental | Microcopy v1.16: textos de la política letra por letra. **Cerrado** |
| LEG-227 | Baja (para el abogado) | Casilla y constancia de «Para negocios» | «hacerle seguimiento» en un texto en primera persona | Doble lectura. No cambia el alcance de la autorización (Ley 1581, art. 9) | Próxima versión: «hacer seguimiento a mi/esta solicitud». No se cambia ahora |
| LEG-228 | Baja (para el abogado) | Política 1.1, nota «Novedades de la versión 1.1» | «se usan solo para…» sin el seguimiento | Resumen incompleto de la finalidad (Ley 1581, art. 4 lit. b; Decreto 1377, art. 13, `VERIFICAR`) | Próxima versión: agregar «hacerles un seguimiento breve». No se cambia ahora |
| LEG-229 | Baja (para el abogado) | Aviso de privacidad de «Para negocios» | «Si no hay compra, los borramos a los doce (12) meses» | Más absoluto que el §6 (soportes de muestras, diez años) | Próxima versión: «…salvo los soportes de una muestra enviada». No se cambia ahora |
| LEG-230 | Baja | Campo Comuna: desplegable | Texto del pedido sin aprobar (QA-016). En `/negocios/`, en «tú» y en primera persona | Coherencia de trato; ninguno legal | Pedido: aprobado sin cambios. `/negocios/`: textos de W4 |
| LEG-231 | Informativa | Error del celular en `/negocios/` | La microcopy v1.15 pedía «Escriba su celular.»; el código usa el texto del inválido | Ninguno | Se mantiene el código. Microcopy corregida |
| LEG-232 | Media | Muestras (§11.4) | S2: muestras sin costo, sin condiciones definidas | Promoción sin condiciones en la publicidad (Ley 1480, arts. 5 num. 10, 29, 30 y 33) | No decir «sin costo» hasta publicar el bloque de condiciones (microcopy §11.4). D-33 actualizado |
| LEG-233 | Informativa | Tarjetas sin JavaScript (QA-043) | Botones ocultos con `noscript:hidden` | Ninguno | Sin objeción, con las dos condiciones de W7 |

**Estado de hallazgos anteriores:** LEG-204 sigue **abierto** hasta la publicación, porque la política está validada pero no publicada; se cierra con el commit de §P. LEG-218 se cierra con el mismo commit. LEG-209 se actualiza con LEG-232. LEG-216 y LEG-217 siguen como reglas operativas; la 1.1 fija el tope de seguimiento (C11, microcopy §11.10). LEG-220 a LEG-225 los verifica QA (QA-042 y QA-043 están en «Corregido — pendiente verificación»). LEG-205 sigue abierto: la frase de D1 §1 no se ha validado y no entra en este commit.

## P. Pasos del commit de publicación de la Política 1.1

Este commit se hace **solo** cuando QA cierre QA-042 y QA-043 y verifique LEG-220 a LEG-226. Va en **un solo commit y un solo build**. `AAAA-MM-DD` es la fecha real del build y del despliegue, la misma en todos los lugares.

**P1. Legal: `docs/legal/politica-tratamiento-datos.md`**
1. Línea 1: `> BORRADOR — Pendiente de revisión y aprobación por el abogado responsable. Versión 1.1 — AAAA-MM-DD.`
2. Línea 5: rótulo `«Versión 1.1 · vigente desde AAAA-MM-DD»`. Debe ser **la primera** cadena del archivo con esa forma: el parser toma la primera (`ROTULO` en `texto-legal.ts`).
3. Párrafos «Fuente», «Valores entre llaves» y «Versión» (líneas 7 a 11): reescribirlos para la 1.1. Incluir el origen (borrador, C1 a C19), la validación del abogado (2026-12-01, A1 a A6, A4 = b), `version_politica_datos,1.1` y `fecha_politica_datos,AAAA-MM-DD`. No repetir en ellos la forma «Versión N · vigente desde AAAA-MM-DD».
4. Sección `## Texto para el consumidor`: reemplazar todo hasta el `---` por el texto de `# Texto para el consumidor` del borrador. **No cambia ninguna palabra.** Solo se convierte el formato al de la 1.0, el único que entiende el parser (`bloqueDeLinea`: `###`, `- `, `1.` y párrafos):
   - el título `# Texto para el consumidor` pasa a `## Texto para el consumidor`;
   - los numerales `## N. …` pasan a `### N. …`;
   - el párrafo «Novedades de la versión 1.1. …» va primero, antes de `### 1.` (C18);
   - se quitan todos los `**` y `*`: las etiquetas de las viñetas del §3, «Solicitudes de cotización de negocios (página «Para negocios»).», «Novedades y promociones (solo si tú lo autorizas):», «Datos fuera de Colombia.» y la línea «Normas aplicables…». El parser no interpreta Markdown dentro de la línea, y el e2e rechaza `**`;
   - el §10 va con viñetas `- `, como en la 1.0;
   - las llaves `{fecha_politica_datos}` y `{version_politica_datos}` del §13 se dejan tal cual.
5. Después del `---`: «## Aviso de privacidad» y «## Textos de las casillas» del pedido quedan sin cambio de texto. Se agregan «## Aviso de privacidad del formulario de «Para negocios»» y «## Casilla del formulario de «Para negocios»», copiados del borrador con su cita `> `, la línea `**Error:**` y la línea `**Constancia en el mensaje y en el correo (última línea):**`, pero con `##` y no `#`.
6. «Notas para el abogado»: una viñeta con la 1.1 (validación A1 a A6) y las propuestas LEG-227 a LEG-229 para la próxima versión.
7. `borradores/politica-tratamiento-datos-v1.1.md`: en el encabezado, «Publicada el AAAA-MM-DD en `politica-tratamiento-datos.md`; desde entonces este archivo es historial». La prueba deja de leerlo sola (W1).
8. `CAMBIOS.md`: fila «`politica-tratamiento-datos.md` | **1.1** | publicada AAAA-MM-DD». `docs/PENDIENTES.md`: LEG-204 cerrado y la compuerta abierta. Esta revisión: LEG-204 y LEG-218 cerrados. Microcopy §11: estado «publicada».

**P2. Desarrollador, en el mismo commit**
1. `data/config.csv`: `version_politica_datos,1.1` y `fecha_politica_datos,AAAA-MM-DD`. `version_terminos,1.0` y `fecha_terminos,2026-11-17` **no cambian**: D1, D3 y D4 siguen en 1.0.
2. Pruebas unitarias:
   - `src/infrastructure/legal/legal-md.test.ts`. Líneas 31 a 33: esperar `versionPoliticaDatos: "1.1"` y `fechaPoliticaDatos: "AAAA-MM-DD"`, con los términos iguales. Línea 36: `Esta política rige desde el {AAAA-MM-DD en letras} (versión 1.1).` Líneas 135 a 137: «la política 1.1 vigente trae la finalidad», con `toEqual([])`. **Nueva prueba (C18):** el primer bloque de `/legal/privacidad/` empieza por `Novedades de la versión 1.1.`
   - `src/infrastructure/legal/consentimientos-docs.test.ts`. `ENCABEZADO_CASILLA` y `ENCABEZADO_AVISO` pasan de `# ` a `## `, y el fin de sección de `seccionNegocios` pasa a `/^#{1,2} /`. Ojo: `includes("# Casilla…")` también encuentra `## Casilla…`, y sin este cambio `seccionNegocios` lanzaría un error. Comprobar que el título del `describe` dice «fuente: documento público».
3. e2e:
   - `e2e/paquete-legal-v1.spec.ts`. Línea 76: el rótulo «Versión 1.0 · vigente desde el 17 de noviembre de 2026» está fijo en el bucle de los cuatro documentos. Hay que dejarlo solo para los documentos de términos o quitarlo, porque la línea 75 ya compara con `config.csv`. Línea 117: `(versión 1.1)` con la fecha nueva. Línea 212: `Política de tratamiento de datos versión 1.1 del {fecha}`. Línea 307: `…según la Política v1.1 del {fecha}.`
   - `e2e/qa-2026-11-14-paquete-abogado.spec.ts`. Líneas 12 y 21: la casilla de datos y la constancia, con 1.1 y la fecha. Mejor leerlas de `config.csv`, como `e2e/ayudas.ts`.
   - `e2e/negocios.spec.ts` (línea 54) y `e2e/qa-2026-12-01-negocios.spec.ts` (línea 162). Hoy se omiten si no hay previsualización. Deben correr también con la compuerta abierta por la política (`version_politica_datos` ≥ 1.1). Las aserciones de `noindex` y de ausencia en el sitemap quedan solo para la previsualización.
   - `e2e/negocios-cerrado.spec.ts` y el bloque «compuerta cerrada» de `qa-2026-12-01-negocios.spec.ts` se omiten solos. No se tocan.
   - Búsqueda final: `rg -n "datos versión 1\.0|Política v1\.0|\(versión 1\.0\)" src e2e` no debe encontrar nada que se refiera a la política. Los fixtures con `1.0` (`mensaje-whatsapp.test.ts`, `texto-legal.test.ts`) no leen `config.csv` y no cambian.
4. `npm run datos` debe decir `Para negocios: se publica (version_politica_datos 1.1).`, sin error de LEG-222 ni de versión distinta entre `config.csv` y el documento. Después: `npm run lint`, `typecheck`, `test`, `build` y `e2e`.

**P3. QA, sobre el build de publicación (sin `NEGOCIOS_PREVISUALIZAR`)**
- `/legal/privacidad/`: rótulo `Versión 1.1 · vigente desde el {fecha en letras}`. «Novedades de la versión 1.1…» como primer párrafo. Texto igual al `.md`, sin `**`, `{` ni `}`. §7 con la frase de A4 (b).
- Pedido: la casilla 2 dice «versión 1.1 del {fecha}». La constancia del mensaje dice «Política v1.1 del {fecha}». Los Términos siguen en 1.0.
- `/negocios/`: sin `noindex`, en el sitemap, con enlaces en el encabezado, el pie y el inicio. Casilla, aviso y constancia con 1.1 y la fecha. Sin «sin costo» ni «gratis» en las muestras.
- `/envios/` y `/legal/vendedor/` con el rótulo 1.0 sin cambios.
- Lista de la v0.2 (URL, almacenamiento, red, `<noscript>`) en este build.

**P4. Despliegue:** con la confirmación del dueño, el mismo día de `fecha_politica_datos`. Si el despliegue se corre de día, se cambian la fecha de `config.csv` y la del rótulo del `.md` antes de construir.

## W9. Dictamen

- **Textos (microcopy v1.16 §11 y código C17): Conforme.**
- **Publicación de `/negocios/` con la Política 1.1: Conforme con observaciones**, con estas condiciones:
  1. QA cierra QA-042 y QA-043 y verifica LEG-220 a LEG-225, LEG-226 (textos C17) y la frase de LEG-222 tras C13.
  2. La política se publica con el commit de §P, en un solo commit y un solo build, con la fecha real. `npm run datos` pasa sin errores.
  3. QA verifica §P3 en el `out/` de ese build.
  4. El despliegue se hace con la confirmación del dueño.
- **Observaciones que no bloquean:** LEG-205 (la frase de D1 §1 no está validada; el camino B se apoya en el resumen con enlace y en ACEPTO); LEG-216 y LEG-217 (operativos, ahora con el tope de C11); LEG-227 a LEG-229 (para el abogado, próxima versión); LEG-230 (se recomienda en este merge); LEG-232 (las muestras no se anuncian sin costo hasta tener D-33 completo); D-35.
- **Se recomienda conservar la constancia escrita** de la validación del abogado (A1 a A6) junto a la de LEG-171 y LEG-178 (TODO(dato) en `docs/PENDIENTES.md`).
- Siguen abiertos, sin relación con este cambio: LEG-024/066/089/146 (Arreboles sin NSA en la tienda) y LEG-192 (bolsa de 2,5 kg).

## Entrega para desarrollador-fullstack (v0.3)

1. **LEG-230 (`/negocios/`, trato «usted»).** En `CampoComuna`, con `trato = "usted"`, el `<details>` usa:
   - `<summary>`: `¿Cómo sé en qué comuna queda la dirección?`
   - texto: `Escríbanos la dirección de entrega por WhatsApp y le decimos en qué comuna queda.`

   Con `trato = "tu"` (pedido) no cambia nada: `Cómo consulto de qué comuna soy` / `Escríbenos tu dirección por WhatsApp y te decimos a qué comuna pertenece.` Se sugiere llevar los cuatro textos a `TEXTOS_ENVIO_GRATIS`, junto a `primeraOpcionUsted`. Prueba: en `/negocios/` con Bucaramanga, el `summary` dice el texto en «usted», y en el pedido el de «tú».
2. **LEG-231 (celular).** Sin cambios. `TEXTOS_ERRORES.celular` sirve para el celular vacío y para el inválido.
3. **LEG-232 (muestras).** Sin cambios hoy. Los textos de §11.4 siguen igual. Cuando el dueño complete D-33, legal entrega el bloque «Condiciones de las muestras» con los datos y se implementa en un commit propio.
4. **QA-043.** Sin objeción. Mantener el aviso 1.1 en el `<noscript>` y «Ver precios en la ficha» visible sin JavaScript.
5. **Publicación de la 1.1:** §P2, en el commit de publicación y no antes. No tocar ahora `config.csv` ni `politica-tratamiento-datos.md`.

## Para disenador-marca

- El `<summary>` de la comuna en `/negocios/` cambia de texto y queda más largo (W4). Verificar que el área de 44 px y el reflujo a 320 px se mantienen.
- En el pedido, el `<summary>` «Cómo consulto de qué comuna soy» no lleva ¿?, aunque la marca v4.1 los exige. No es un asunto legal. Si diseño lo quiere corregir, legal acepta `¿Cómo consulto de qué comuna soy?`.

## Puntos para que QA verifique (v0.3)

- LEG-226: casilla, aviso, error y constancia de `/negocios/` iguales a la política (prueba `consentimientos-docs.test.ts`; e2e `negocios.spec.ts` y `qa-2026-12-01-negocios.spec.ts`).
- LEG-222: con un documento 1.1 que diga la frase vieja del §6 («Las solicitudes de cotización que no terminan…»), `npm run datos` falla.
- LEG-230: `summary` y texto en «usted» en `/negocios/`, en «tú» en el pedido, y fuera de la descripción accesible del select en los dos.
- LEG-231: con el celular vacío, `/negocios/` muestra «Escriba un celular colombiano de 10 dígitos, por ejemplo 300 123 4567.»
- LEG-232: `/negocios/` no contiene «sin costo», «gratis» ni «de cortesía» en el bloque de muestras, la casilla ni su ayuda.
- LEG-233 (QA-043): sin JavaScript, no hay botones «Cotizar…» visibles, «Ver precios en la ficha» sí se ve, y el `<noscript>` lleva el aviso con la versión de `config.csv`.
- §P3 sobre el build de publicación.

## Normas marcadas VERIFICAR (v0.3)

- Ley 1480 de 2011, art. 5 num. 10 y art. 33: texto consultado hoy en el normograma de la DIAN; las notas de vigencia no se pudieron leer.
- Decreto 1377 de 2013, arts. 13 y 15, y su numeración en el Decreto 1074 de 2015.
- Ley 2300 de 2023, art. 3 (horarios y frecuencia, para el tope de seguimiento de C11).
- Las demás de la v0.1 y la v0.2.

**Fuente web consultada (v0.3):** [Ley 1480 de 2011 (normograma DIAN)](https://normograma.dian.gov.co/dian/compilacion/docs/ley_1480_2011.htm).

---

# Versión 0.4 — Verificación del commit de publicación de la Política 1.1 (2026-12-01)

**Alcance.** Rama `fix/negocios-correcciones`: commit f146415 («publica la Política de datos 1.1 y abre /negocios/», LEG-204) y commit f3142c2 («desplegable de la comuna en “usted” y aviso 1.1 sin JavaScript», LEG-230, LEG-233). Referencia: §P1 a §P4 de la v0.3 y el borrador validado `docs/legal/borradores/politica-tratamiento-datos-v1.1.md`.

**Método.** Lectura del estado actual de los archivos en la rama: `docs/legal/politica-tratamiento-datos.md`, el borrador validado, `data/config.csv`, `docs/legal/CAMBIOS.md`, `docs/PENDIENTES.md`, `docs/legal/microcopy-legal.md` §11, `PRODUCT.md`, `src/domain/legal/consentimientos.ts`, `src/domain/legal/texto-legal.ts`, `src/domain/envio/envio-gratis.ts` (y su prueba), `src/ui/componentes/formularios/campos.tsx`, `src/ui/componentes/negocios/` (`formulario-cotizacion.tsx`, `secciones-negocios.tsx`, `acciones-cotizacion.tsx`), `src/app/negocios/page.negocios.tsx`, `src/ui/componentes/layout/encabezado.tsx`, `src/ui/componentes/layout/secciones-inicio.tsx` y `src/infrastructure/legal/legal-md.test.ts`. **Límite:** legal no tiene terminal. No vio el diff de los commits ni construyó `out/`. Lo que se afirma abajo es sobre el contenido actual de los archivos. Lo que depende del HTML exportado queda en §P3, a cargo de QA.

## X1. `politica-tratamiento-datos.md` frente al borrador validado (§P1)

| Punto de §P1 | Resultado |
|---|---|
| 1. Encabezado `BORRADOR … Versión 1.1 — 2026-12-01.` | **Cumple.** Conserva la marca de borrador, como exige la regla L1: el texto público sale sin ella. |
| 2. Rótulo `«Versión 1.1 · vigente desde 2026-12-01»` como primera cadena de esa forma | **Cumple.** Está en la línea 5. La línea 1 usa «Versión 1.1 — …», que no coincide con el patrón `ROTULO` de `texto-legal.ts` (`«Versión (\S+) · vigente desde (\d{4}-\d{2}-\d{2})»`). |
| 3. Párrafos «Fuente», «Valores entre llaves» y «Versión» | **Cumple.** Nombran el borrador, C1 a C19, la validación del 2026-12-01 (A1 a A6, A4 = b), `version_politica_datos,1.1` y `fecha_politica_datos,2026-12-01`, y que los Términos y sus complementos siguen en 1.0. No repiten la forma del rótulo. «Sustituye la versión 1.0, que queda sin efecto» es correcto. |
| 4. «Texto para el consumidor» | **Idéntico** al borrador, comparado párrafo por párrafo: nota «Novedades de la versión 1.1» primero (C18); §1 a §13; los dos bloques nuevos del §3; la viñeta del §5; las dos frases nuevas del §6 (C13 y C14); el encabezado del §7 (C15), las viñetas de WhatsApp y de la transportadora (C7, C8) y la frase de A4 = b. Las únicas diferencias son las de formato permitidas: `##`→`###`, sin `**` ni `*` (etiquetas del §3, «Solicitudes de cotización de negocios…», «Novedades y promociones…», «Datos fuera de Colombia.» y la línea «Normas aplicables…»), y el §10 con viñetas `- ` en lugar de `1.` a `5.`. Las llaves del §13 se dejaron. |
| 4 bis. Frase A4 = b en el §7 | **Cumple, letra por letra:** «Con las empresas que tratan datos por cuenta nuestra acordamos las condiciones de transmisión que exige el artículo 2.2.2.25.5.2 del Decreto 1074 de 2015, cuando el servicio lo permite; Google presta el correo con sus propias condiciones de privacidad.» |
| 5. Aviso y casilla de «Para negocios» después del `---` | **Cumple.** Con `##`, la cita `> `, la línea **Error** y la línea **Constancia**. Los cuatro textos son idénticos al borrador. El aviso y las casillas del pedido no cambian de texto. |
| 6. «Notas para el abogado» | **Cumple.** Viñeta «Versión 1.1 (2026-12-01)» con la validación A1 a A6 (A4 = b) y las propuestas LEG-227, LEG-228 y LEG-229 para la próxima versión, sin aplicarlas. |
| 7. Encabezado del borrador | **Cumple.** «Publicada el 2026-12-01 en `politica-tratamiento-datos.md`; desde entonces este archivo es historial». |

**Frases de la compuerta (LEG-222).** Las tres frases de `FRASES_POLITICA_NEGOCIOS` están en el texto público: §3 (línea del bloque de negocios, ya sin negrita), §5 y §6 (con C13). **Cumple.**

**Código frente al documento público.** `casillaCotizacion` y `avisoPrivacidadCotizacion` (`consentimientos.ts`) siguen idénticos a las secciones del documento. La versión y la fecha de la casilla salen de `config.csv`. La prueba `legal-md.test.ts` espera la 1.1 del 2026-12-01, los Términos en 1.0 del 2026-11-17, «Esta política rige desde el 1 de diciembre de 2026 (versión 1.1).» y que el primer bloque de `/legal/privacidad/` empiece por «Novedades de la versión 1.1» (C18). **Cumple.**

## X2. `data/config.csv` (§P2.1)

`version_politica_datos,1.1` y `fecha_politica_datos,2026-12-01`. `version_terminos,1.0` y `fecha_terminos,2026-11-17` sin cambio. Las demás claves coinciden con las decisiones vigentes de `PRODUCT.md` (`medios_pago,transferencia|bre-b`, `envio_gratis_desde,2026-11-17`, `envio_gratis_terminada` vacío, datos del vendedor). **Cumple.** Sin terminal, legal no comprobó con el diff que el commit no tocó otras líneas. Ningún valor actual contradice lo documentado.

## X3. Documentos de seguimiento (§P1.8)

| Documento | Resultado |
|---|---|
| `CAMBIOS.md` | **Cumple.** Fila «`politica-tratamiento-datos.md` · **1.1** · Publicada el 2026-12-01». **Observación (LEG-247):** el párrafo inicial («Desde el 2026-11-14…») seguía diciendo que los cuatro documentos están en 1.0 y que `version_politica_datos` es 1.0 del 2026-11-17. **Legal lo corrigió en esta revisión** (es un documento de legal). |
| `PENDIENTES.md` | **Cumple.** «Cerrado 2026-12-01: LEG-204 (y LEG-218)», compuerta abierta, Términos en 1.0, condición de la fecha del despliegue (§P4) y abiertos LEG-205, D-33, D-35 y LEG-227 a LEG-229. Sigue el TODO(dato) de la constancia escrita de la validación del abogado. Las entradas anteriores de la sección (compuerta cerrada, «Se publica en un commit aparte…») quedan como historia; la entrada de cierre manda. |
| Esta revisión, V6 | **Cumple.** LEG-204 y LEG-218 «Cerrado el 2026-12-01». La frase de §W8 «LEG-204 sigue abierto hasta la publicación» queda sustituida por esta versión. |
| `microcopy-legal.md` §11 | **Cumple.** «Estado: publicada el 2026-12-01 con la Política de tratamiento de datos 1.1». La frase siguiente de la v1.16 («Se publica en el mismo commit…») queda como historia. No cambia ningún texto de interfaz, así que la microcopy no sube de versión. |
| `PRODUCT.md`, decisión del 2026-12-01 | **Cumple.** Nueva actualización: la Política 1.1 (A1 a A6, A4 = b, Gmail gratuito) se publica con fecha 2026-12-01 y abre `/negocios/` (LEG-204 cerrado); textos de la microcopy v1.16; las muestras sin costo no se anuncian hasta tener D-33a a D-33e. La frase anterior («No se publica sin la Política de datos v1.1…») sigue escrita, pero ya está cumplida. |

## X4. LEG-230 y LEG-233 en el código (f3142c2)

- **LEG-230. Cumple.** `TEXTOS_ENVIO_GRATIS` (`envio-gratis.ts`) tiene `comoConsultarRotuloUsted` = `¿Cómo sé en qué comuna queda la dirección?` y `comoConsultarTextoUsted` = `Escríbanos la dirección de entrega por WhatsApp y le decimos en qué comuna queda.`, letra por letra de W4. `CampoComuna` (`campos.tsx`) los usa con `trato = "usted"`. El formulario de cotización pasa `trato="usted"` y el pedido mantiene el texto en «tú» (`Cómo consulto de qué comuna soy` / `Escríbenos tu dirección…`). La prueba de `envio-gratis.test.ts` fija los cuatro textos. Queda para QA comprobar en el navegador que el desplegable no entra en la descripción accesible del select.
- **LEG-233. Cumple, con las dos condiciones de W7.**
  1. El `<noscript>` de `page.negocios.tsx` renderiza `avisoPrivacidadCotizacion`, el mismo texto de la sección del documento 1.1, con el enlace a `/legal/privacidad/`. El aviso no lleva número de versión, así que no puede quedar desfasado. Solo contiene dos enlaces (`wa.me` sin texto y `mailto:`) y el aviso. **No hay `<form>`** (LEG-214).
  2. «Ver precios en la ficha» (`BotonBorde`, `secciones-negocios.tsx`) no lleva `noscript:hidden`: sigue visible sin JavaScript. Solo los botones «Cotizar…» (`acciones-cotizacion.tsx`) y el formulario se ocultan.

## X5. Cambios del desarrollador sin especificación

| Cambio | Dictamen de legal |
|---|---|
| Bloque del inicio «¿Compras café para un negocio?» con `data-theme="light"` (`secciones-inicio.tsx`) | **Sin implicación legal.** Solo fija los tokens de color del bloque. Los textos (`TEXTOS_NAVEGACION_NEGOCIOS`) son los de la microcopy §11.9 sin cambio. No agrega promociones, precios ni afirmaciones, y el enlace sigue siendo «origen» y no CTA primario. El contraste de al menos 4,5:1 es un requisito de marca y accesibilidad que verifican diseño y QA con axe, no legal. Lo debe anotar `disenador-marca` en su especificación. |
| `prefetch={false}` en el enlace «Negocios» del encabezado (`encabezado.tsx`) | **Sin implicación legal.** Solo evita que el navegador descargue antes de tiempo el JavaScript de `/negocios/`, desde el mismo sitio. No envía datos personales, no agrega servicios de terceros ni analítica, y no cambia lo que D2 §2 y §11 dicen del sitio. Si algo, reduce peticiones. |

## X6. Hallazgo nuevo

| # | Severidad | Ubicación | Texto o práctica | Riesgo y norma | Corrección propuesta |
|---|---|---|---|---|---|
| LEG-247 | Informativa | `docs/legal/CAMBIOS.md`, párrafo inicial | Decía que `version_politica_datos` es 1.0 del 2026-11-17 | Ninguno: es un documento interno. Confusión sobre la versión vigente | **Corregido por legal en esta revisión:** el párrafo ahora dice que la Política está en 1.1 desde el 2026-12-01 y los otros tres documentos en 1.0 |

**Estado de hallazgos.** Cerrados con el commit de publicación: LEG-204 y LEG-218. LEG-230 y LEG-233: **cumplen** en el código (QA confirma en el navegador). Siguen abiertos, sin bloquear: LEG-205 (frase de D1 §1 sin validar), LEG-216 y LEG-217 (operativos), LEG-227 a LEG-229 (próxima versión de la política), LEG-232 (muestras sin costo no se anuncian hasta D-33a a D-33e) y D-35. Sin relación con este cambio: LEG-024/066/089/146 (Arreboles sin NSA en la tienda) y LEG-192 (bolsa de 2,5 kg).

## X7. Dictamen para el despliegue del 2026-12-01

**Conforme con observaciones.** Los documentos y el código de los dos commits cumplen §P1, §P2.1, LEG-230 y LEG-233. No hay correcciones de código. Condiciones para desplegar hoy:

1. **QA verifica §P3 en el `out/` del build de publicación** (sin `NEGOCIOS_PREVISUALIZAR`): rótulo «Versión 1.1 · vigente desde el 1 de diciembre de 2026» y nota «Novedades…» primero en `/legal/privacidad/`, sin `**`, `{` ni `}`; casilla 2 y constancia del pedido en 1.1; `/negocios/` sin `noindex` y en el sitemap; `/envios/` y `/legal/vendedor/` en 1.0; y la lista de la v0.2 (URL, almacenamiento, red, `<noscript>` sin `<form>`). Además, que `npm run datos` diga `Para negocios: se publica (version_politica_datos 1.1).` sin errores. Esto es parte del trabajo de QA en paralelo; legal no lo repite.
2. **El despliegue se hace hoy, 2026-12-01, con la confirmación del dueño** (§P4). Si se corre a otro día, antes de construir se cambian a la vez `fecha_politica_datos` en `config.csv`, el encabezado y el rótulo de `politica-tratamiento-datos.md`, y las fechas de `CAMBIOS.md`, `PENDIENTES.md` y `legal-md.test.ts`.

Observaciones que no bloquean: las de §W9 de la v0.3 y el TODO(dato) de la constancia escrita de la validación del abogado (A1 a A6).

## Entrega para desarrollador-fullstack (v0.4)

Nada que cambiar. Si el despliegue no se hace el 2026-12-01, aplicar la condición 2 de X7 antes de construir.

## Para disenador-marca

Anotar en `docs/diseno/2026-12-01-negocios-b2b.md` el `data-theme="light"` del bloque del inicio (X5). Sin objeción legal.

## Puntos para que QA verifique (v0.4)

- §P3 completo sobre el build de publicación.
- LEG-230: en `/negocios/`, con Bucaramanga y la promoción vigente, el `summary` dice `¿Cómo sé en qué comuna queda la dirección?`. En el paso Envío del pedido, `Cómo consulto de qué comuna soy`.
- LEG-233: sin JavaScript, «Ver precios en la ficha» se ve, los botones «Cotizar…» no, y el `<noscript>` trae el aviso idéntico a la sección «Aviso de privacidad del formulario de «Para negocios»» del documento 1.1.
- El enlace «Negocios» del encabezado navega bien sin precarga, y el bloque del inicio pasa axe.

## Normas marcadas VERIFICAR (v0.4)

Sin consultas nuevas: la verificación es documental y de código. Siguen las de la v0.1 a la v0.3.

**Nota de numeración (2026-12-01).** La observación informativa de la v0.4 se numeró primero LEG-234, número que ya usaba la revisión de «Quiénes somos» y «Mundo café» (LEG-234 a LEG-246). Se renumeró LEG-247 al integrar main.

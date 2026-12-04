# Fábrica de webs con Andrés · notas (léelas antes de seguir)

Juan habla SIEMPRE en español de España. Encargo completo: `fabrica/PROMPT-FABRICA.md`. Rama `claude/fabrica-webs`.

## Qué es
Una herramienta para crear, para cualquier negocio, una web como Reparo y Herencias: móvil primero, Andrés atendiendo por voz y por escrito, la solicitud que se rellena a la vista y el cierre de la cita o la venta.

## Cómo está hecha
- **Plantilla común** (`fabrica/plantilla/`): `nucleo.css` + `piel.css` (diseño), `nucleo.js` (conversación, voz, micrófono, solicitud, escenario de ordenador, avisos, panel del dueño, llamada LiveKit), `pagina.mjs` (genera la página), `legal.mjs` (aviso legal y privacidad), `instrucciones-base.mjs` (cerebro común con la REGLA DE ORO), `agente/` (agente de voz LiveKit y apuntador comunes), `nueva/` (esqueleto de una web nueva).
- **Cada web** se define solo con: `asistente.json` (nombre, voz, tono: el ÚNICO sitio para cambiar el asistente), `cerebro.mjs` (datos y PENDIENTES), `web.mjs` (textos, situaciones e iconos, campos de la solicitud, lo que preparar, destinos, tarjeta final, legal), `instrucciones.mjs` (oficio del sector), `conocimiento/` (fuentes con fecha; `resumen-para-andres.md` → `saber.mjs`), `contenido.js` (bloque de datos y preguntas), `estilo.css`, `fuentes/`, `media/`.
- **Generado** (no editar a mano): `index.html`, `vista-previa.html`, `aviso-legal.html`, `privacidad.html`, `asistente.mjs`, `saber.mjs`, `base-instrucciones.mjs`, `paises.mjs`, `agente/{instrucciones.txt,saludo.txt,web.json}`.

## Órdenes
- `node fabrica/construir.mjs --todas` (o una web): reconstruye. Una mejora en la plantilla llega a todas así.
- `node fabrica/probar-web.mjs <web> --guion=… --capturas=…`: iPhone, Android y ordenador; sin errores, nada fuera de pantalla, «Hablar con Andrés» visible al abrir y una conversación simulada hasta la tarjeta «¡Listo!».
- `node fabrica/crear.mjs nueva` (pregunta de una en una) · `asistente <web> --nombre= --voz=` (cambia y comprueba 7 sitios) · `voces` · `comprobar <web>` · `lista`.
- Pruebas del cerebro: `node fabrica/pruebas/preparar.mjs <web> <ronda>` → responde Claude Haiku (mismo modelo que producción) con `brief-responder` → corrige otro agente a ciegas con `fabrica/pruebas/hoja-criterios.md` → `node fabrica/pruebas/resumen.mjs <web>/pruebas/<ronda>/evaluacion.json`.
- Agente de voz de una web: `WEB_AGENTE=<web>/agente python fabrica/plantilla/agente/agente.py dev` (o la imagen `fabrica/plantilla/agente/Dockerfile --build-arg WEB=<web>`). Comprobado que carga con livekit-agents 1.8.13 y coge campos, nombre y voz de la web; NO probado en llamada real (faltan las claves de Juan).

## Páginas privadas (claude.ai)
- MODELO DE NEGOCIO (Juan, 30-11-2026): Juan es INTERMEDIARIO. No vende webs: explota él las webs y VENDE LOS CONTACTOS (leads) a profesionales locales; Andrés hace el resto. Precios de contactos por país en `fabrica/mercado/leads-<pais>.json` (analista 30-11-2026). Conclusión del analista (ESTIMADA, NO FIABLE; corregida el 30-11-2026): decía que con anuncios de Google las urgencias del hogar (fontanería, calderas/aire, electrodomésticos) dan margen NEGATIVO en los 6 países. **Es falso para electrodomésticos en España**: dato real de Juan (más de 20 años en el sector): vende unos 5.000 contactos al mes a 35 € y le cuestan unos 20 € → unos 15 € de margen por contacto, unos 75.000 € al mes. Los costes de captar de 20-120 € eran de blogs genéricos. REGLA: ningún precio o coste estimado se presenta como conclusión; se dice que es estimado y se valida con datos de Juan o con una prueba pequeña. Lo demás que decía el analista (tampoco comprobado): salen positivos inmobiliarias (captar vendedores), reformas, dentales (implantes), abogados en EE. UU., y casi todo en Reino Unido. Las urgencias solo salen a cuenta con visitas gratis (Google Maps / SEO). PENDIENTE con OK de Juan: cambiar en todas las webs el «el teléfono no se pasa a nadie» por consentimiento expreso para ceder los datos a un profesional (RGPD / Ley 1581 / UK GDPR / TCPA).
- Panel de la fábrica (29-11-2026, pedido por Juan): https://claude.ai/artifact/GAeFwZbmHzgd3uhWjj3Mb9 · código en `fabrica/panel/index.html`. Juan elige país (España, Colombia, México, EE. UU. hispano, Portugal, Reino Unido), provincias/departamentos/estados (por grupos) y tipos de web (36 sectores con nota; marca los que no convienen y los ya hechos) y los manda a la cola. Colección `encargos`: un documento por web {tipo:"web", pais, paisNombre, idioma, region, sectorId, sector, asistente, voz, vozNombre, genero, tono, fotos, cierre, prioridad (menor = antes), estado: en cola | en marcha | hecha | pausada | descartada, lote, creado, nota, enlace}. También {tipo:"cambiar asistente", web, asistente, voz…}.
- CÓMO TRABAJAR LA COLA («sigue con la cola»): leer `encargos` con ArtifactData, coger la «en cola» de menor prioridad, ponerla «en marcha» (update con if_version), hacer la web completa como calderas/aire (conocimiento con fuentes del país, marca con dominios, crear.mjs, cerebro, fotos, rondas de 8 conversaciones hasta ~7,5), publicar su vista previa privada, y ponerla «hecha» con `enlace` y `nota` (p. ej. «nota 7,6; pendiente precio de la visita»). Al terminar, añadirla a la lista WEBS del panel. Al marcarla «hecha», poner también `notaPruebas` (p. ej. "7,63"); y actualizar FALTAN del panel (pendientes de construir.mjs) cuando Juan dé datos. Ranking por país (30-11-2026, dos analistas con `fabrica/mercado/METODO.md`): `fabrica/mercado/<pais>.json` (espana, portugal, reino-unido, colombia, mexico, eeuu), publicados junto al panel como mercado/*.json; pestaña «Ranking» y notas por país en «Montar webs». Top: ES aire/calderas 7,7, dentales 7,5; UK calefacción 8,1; PT fontanería 7,2; CO y MX dentales 7,3; EE. UU. dentales 7,7. Datos de buscador (no se pudieron abrir páginas: INE, ONS, BCE bloqueados). Panel 30-11-2026: atajos, buscador, cuánto cobrar (PRECIOS del informe), «Le faltan N datos» por web y pestaña Cobertura. Fuera de España, investigar antes precios y leyes del país.
- Vista previa de Reparo (con la plantilla): https://claude.ai/artifact/DYurfeiT5q3jRYcS5p8MBw (la antigua 9QGWbc2JTTN6J12d7L2Am4 es del diseño viejo; no se tocó).
- Vistas previas: reformas https://claude.ai/artifact/5fu2zhpaHtyvJnqHJLv3Lx · placas solares https://claude.ai/artifact/VQ4sYVKEaqDyNaYmLkoN8m · fontanería https://claude.ai/artifact/7GJGrr2KbFtU6VpAMwr4kQ · accidentes de tráfico https://claude.ai/artifact/6DKbh3RuJEES6Va6mdRo6g · calderas https://claude.ai/artifact/Gs5VhNyJUkAKgTbwS9ETqo · aire acondicionado https://claude.ai/artifact/KEZW8f1bDKFpu3xrEJcg55 (28-11-2026)
- Resultados de las pruebas del cerebro: `fabrica/RESULTADOS-PRUEBAS.md`. Datos que caducan: `fabrica/CADUCIDAD.md` (`node fabrica/caducidad.mjs`).

## Decisiones
- Juan: una marca por sector; el asistente se llama Andrés en todas por ahora; primero las webs y luego buscar profesionales (mientras, las solicitudes le llegan a él).
- Voces: lista curada de 13 voces de ElevenLabs en español de España (`fabrica/voces-es.json`, muestras en `fabrica/voces/`). Por defecto, voz de hombre «Pablo» (para agentes de voz).
- Si cambia el nombre o la voz, el audio grabado del aviso del micrófono deja de usarse y lo dice la voz del navegador hasta regrabarlo (cuesta créditos: pedir OK).
- Las páginas legales salen de la plantilla (antes Herencias decía «Reparo» y hablaba de averías: corregido).
- Precios de la web = los del conocimiento con fuente (si el estudio y el conocimiento difieren, manda el conocimiento).
- Reparo YA está en la plantilla (27-11-2026): `reparacion/web.mjs`, `estilo.css` (piel «claro»), `contenido.js` (preguntas). Sus piezas propias son ahora opcionales de la plantilla y las puede usar cualquier web: `manual` (manual.mjs + conocimiento.mjs con fichas y códigos de error), `mapa` (mapa de la visita en la solicitud), `final.<tipo>.ruta` (dibujo de la furgoneta en la tarjeta final), `obligatoriosTipo` (p. ej. venta pide el aparato), `fichaAlias` y `campoOrientacion` (nombres propios en la <ficha>), destinos con valor (`tituloValor`) y que abren un desplegable (`abrir`), `servidor`/`livekit` (metas de la web publicada). Sus páginas legales siguen siendo propias (sin `legal` en web.mjs). Copia de la página hecha a mano: `reparacion/version-a-mano.html`. Comprobado: pruebas-manual (web y agente iguales), probar-web en 3 equipos, cambio de nombre llega a los 7 sitios, y comparación visual con la anterior (igual).
- Respuestas escritas de Andrés: 45 palabras (50 en Herencias y Reparo). Juan probó 60 el 27-11-2026: empeoró (7,05 frente a 7,24 y 2 datos falsos), así que se volvió a 45 con instrucciones por tipo de caso (`casos` en cada instrucciones.mjs): nota 7,43 y 0 datos falsos, también con 16 clientes nuevos. Por voz, menos de 25.

## Pruebas de conversaciones completas
- `fabrica/pruebas/conversar.mjs` + `hoja-conversaciones.md` (ver RESULTADOS-PRUEBAS.md). Vuelta 2: 16/16 en cita, nota 7,00, datos bien tomados 9,4, coherencia 8,8.
- La web lee el aviso aunque falte `</aviso>` (antes se perdían ~1 de cada 3 en la vuelta 2).
- Ojo al lanzar agentes Haiku por lotes: alguna vez escriben la respuesta en la carpeta de otra conversación; el encargo dice «de una en una» y conviene comprobarlo.

## Lo que no se pudo verificar (límites de esta sesión)
- La red solo deja salir a images.pexels.com: ninguna web oficial se abrió directamente; todo lo legal y los precios salen de resultados del buscador con su URL (marcado «verificar» donde hay dudas). El cupo de búsquedas se agotó en la investigación.
- OEPM y EUIPO: sin comprobar en las cuatro marcas (hacerlo a mano en el Localizador de marcas).
- Autores de varias fotos de Pexels: sin apuntar (pexels.com bloqueado).
- Llamada de voz real: sin probar.
- Teléfono (28-11-2026, Juan): Andrés en el móvil de Juan (Orange) con desvío a un número de Zadarma; saludo «Hola, soy Andrés, el técnico virtual. ¿Qué te pasa?»; un número para todos los negocios (recepción que pasa al negocio). Hecho `fabrica/plantilla/agente/telefono.py` + guía `fabrica/TELEFONO.md`; probado sin llamada real (17/17). Falta: claves, número y prueba real (con OK de Juan).
- Colombia (28-11-2026): Juan compró en Zadarma un móvil de Colombia (+57 3, ~23 $/mes) para un negocio que pondrá allí. Configurado por Juan con la extensión de Chrome: número → «Enviar a SIP» (su SIP principal, CallerID activado) y en el SIP desvío «sin respuesta o no disponible» a su móvil de España. Suena gratis en la app de Zadarma; si no contesta en ~20 s o sin internet, salta a su móvil (se paga del saldo de Zadarma). Pendiente: prueba real; Andrés para ese negocio cuando diga de qué es.

## Pendiente (al cerrar el 27-11-2026)
- Juan: datos reales de cada negocio (teléfonos, horarios, precios propios, garantías, años), OEPM de las 4 marcas, revisión de cada `revision-profesional.md` por el profesional del sector.
- Probar una llamada de voz real con el agente común (claves de LiveKit, Deepgram, ElevenLabs y Anthropic).
- Casilla de consentimiento de datos de salud en la solicitud (accidentes) cuando `legal.datosSalud`.
- Grabar el audio del aviso del micrófono con la voz de cada web (cuesta créditos de ElevenLabs: pedir OK).
- Autores de las fotos de Pexels en `media/CREDITOS.md` (pexels.com bloqueado desde aquí).

## Vueltas de una en una (petición de Juan: «da solo vueltas con un tipo de negocio y ajústalo»)
- Accidentes (abogados): c5 6,38 → c6 7,38 → c7 8,00 (cita en 4 respuestas, 0 datos falsos). Clave: lista interna «porDecir» en la ficha.
- Herencias (abogados): Andrés pasado a la plantilla común (instrucciones.mjs con casos, conocimiento/resumen-para-andres.md, pruebas/conversaciones.json). c1 7,25 → c2 7,38 → c3 8,00.
- Ajustes de la base común en estas vueltas (llegan a todas las webs): porDecir, municipio siempre y repetido al confirmar, nunca decir cuándo será la cita, no repetir la misma frase si vuelve a preguntar, campos con opciones vacíos hasta que lo diga, usted desde la primera respuesta si es mayor o formal, la franja se pide con los datos (no al ofrecer la cita), sumar los datos de todos los tipos de caso que encajan.
- Siguiente: el resto de sectores de uno en uno (reformas, placas, fontanería, Reparo).
- 28-11-2026 Juan confirma: presupuesto de reformas gratis; incluye declaración responsable, escombros y limpieza final (licencia con técnico, detallada aparte).
- 28-11-2026 Juan confirma: en placas, el presupuesto lleva el ahorro estimado, tras la visita y si el cliente sigue interesado.

## 28-11-2026 · Juan: dos webs nuevas, calderas y aire acondicionado (Granada), en vez de dejar Reparo para publicar
- En marcha: conocimiento con fuentes (calderas/conocimiento, aire-acondicionado/conocimiento) y estudio de competencia, marca y diseño (*/estudio/). Después: marca con dominios, crear con la fábrica, cerebro (casos), fotos de Pexels, pruebas de conversaciones como las demás.
- Dominios comprobados el 28-11-2026 (Shopify): calderas → «Calor a Punto» calorapunto.es y .com libres (elegida provisional), «Radiador Feliz» .es y .com libres; ocupados: llamaazul.es, buentiro.com, casatemplada.es. Aire → «Grado Justo» gradojusto.es y .com libres (elegida provisional; vale también para las dos), «Aire de Sierra» y «Patio Fresco» .es y .com libres; ocupado buenasombra.es. Falta la OEPM. Decide Juan.
- Precio de la visita de calderas y aire: 60,50 € descontables como en Reparo (PENDIENTE de Juan).
- Juan (28-11-2026): «Por ahora no atiendo urgencias». Puesto en calderas/cerebro.mjs y aire-acondicionado/cerebro.mjs (campo urgencias): visitas en horario laborable; mayores, bebés o enfermos pasan delante; con peligro, 900 750 750 o 112. Andrés no promete llamadas inmediatas.
- Rondas: aire c1 6,13 → c2 6,50 (sin datos falsos); calderas c1 6,88 → c2 6,50 (precio repetido y gas con promesas de urgencia, ya corregido). Resultado final: aire c1 6,13 → c4 7,63; calderas c1 6,88 → c3 7,50 / c4 6,88 / c5 7,00 (media últimas tres 7,13). Sin datos falsos en las últimas rondas de las dos.

## Permiso para pasar los datos al profesional (30-11-2026, OK de Juan)
- Titular de las webs: **Area Internet Business Group, S.L.U.** (`fabrica/plantilla/titular.mjs`). Faltan CIF, domicilio, Registro Mercantil, teléfono y correo: salen como [PENDIENTE] en las páginas legales.
- 7 webs en modo intermediación (`legal.cesion` en su `web.mjs`): accidentes, aire, calderas, fontanería, herencias, placas y reformas. Reparo no (es negocio propio, con sus páginas legales a mano).
- Cómo funciona:
  - Formularios: casilla SIN marcar «Acepto que [marca] pase mis datos a [profesional] para que me llame»; sin marcarla no se envía.
  - Andrés (escrito, voz y teléfono): al repetir los datos pregunta también si le parece bien pasarlos al profesional. Sin su «sí» no sale nada.
  - Cada solicitud guarda la prueba: `consentimiento` {acepta, como, a, texto, fecha}; en el servidor, campo `permiso`. El WhatsApp a Juan dice «✅ Permiso para pasar sus datos: sí».
  - Privacidad: consentimiento (art. 6.1.a), «A quién damos tus datos» (un solo profesional, no se reparte), se guarda 3 años. Aviso legal: «[marca] no hace los trabajos».
- Prueba: `node fabrica/pruebas/prueba-permiso.mjs` (7 de 7 webs bien); teléfono 21 de 21 bien.
- Pendiente:
  - Los textos de venta siguen hablando en «nosotros» (como Habitissimo con «nuestros profesionales»). Lo que no sea cierto cuando haya profesional (años de experiencia, garantías, habilitaciones) se rellena con los datos reales del profesional.
  - Abogados (herencias, accidentes): el Código Deontológico limita pagar por captar clientes; consultarlo con el Colegio antes de cobrar por esos contactos.

## Varios países y primera web de EE. UU. (03-12-2026)
- **Plantilla por país** (`fabrica/plantilla/paises.mjs`; cada web pone `pais` en cerebro.mjs, por defecto "es"):
  - Idioma y trato: España igual; "us" = español latino de usted (celular, lentes, manejar); contesta en inglés si le escriben en inglés.
  - Teléfono (9 o 10 cifras), dólares, voz del navegador y mapa del país.
  - Casilla de permiso con el texto de la TCPA (llamadas y mensajes automáticos; no obligatorio; STOP).
  - Textos fijos de la plantilla localizados.
  - Páginas legales de EE. UU. en `legal.mjs` (términos de uso y privacidad).
  - Agente de voz: cifras y prefijo del país en `web.json` → apuntador.
  - Comprobado: las webs de España no cambian (instrucciones idénticas; pruebas de permiso, de pantalla y de teléfono bien).
- **Web `vision-audicion-arizona`** (encargo del panel: «Ópticas y audífonos · Arizona», español latino):
  - Marca provisional «Oye y Mira» (oyeymira.com libre el 03-12-2026, sin comprar).
  - Voz ElevenLabs «José de Jesús» (latino, acento mexicano neutro).
  - Piel «mediodía en el barrio»: nopal, añil y buganvilla; Libre Franklin + Lexend (Fontsource, OFL).
  - Fotos de Pexels: portada, vista y familia. Falta la de audición: en Pexels solo hay implantes cocleares.
  - Conocimiento con fuentes en `conocimiento/`, pasado a latino de usted (resumen para Andrés).
  - Estudio en `estudio/`: nadie lo hace en español; un solo centro como argumento.
- Pendiente antes de publicar:
  - Marca (USPTO y Arizona Corporation Commission).
  - Teléfono de EE. UU.
  - Centros colaboradores: nombre en el permiso, precios, si la prueba es gratis y si atienden en español.
  - Abogado de EE. UU.: TCPA, datos de salud, entidad (LLC) y ley aplicable.
  - Foto de audición y versión en inglés de las páginas legales.
- Vista previa privada de Arizona (03-12-2026): https://claude.ai/artifact/VUf3kx3upWme4jwxgtvvts · pruebas: c1 7,13 → c2 8,38, sin datos falsos. Encargo del panel marcado «hecha».
- Panel (04-12-2026): botón «▶ Montar ahora» en las webs en cola y en las pausadas (las pausadas salen también en «Pendientes"). Pone la web la primera y manda un comentario a Claude (capacidad `comments`, sendToClaude) que despierta esta sesión. Si no puede avisar, dice que se escriba «sigue con la cola» en el chat. Al recibir ese comentario: hacer esa web siguiendo «CÓMO TRABAJAR LA COLA».
- 04-12-2026: ranking de contactos sin costes inventados. Juan detectó otro dato imposible (placas en California: «4 $» de margen). Causa: el coste de captar de los analistas era inventado (109 de 220 sectores sin fuente) o de blogs genéricos (en electrodomésticos resultó falso). Arreglo general:
  - La nota de contactos pesa lo que paga el profesional por contacto exclusivo (40 %) más volumen, venta y ley.
  - No hay margen salvo con datos reales.
  - El panel calcula con «lo que te cuesta a ti cada contacto» (por defecto 20 €, el dato real de Juan).
  - Placas en EE. UU.: el profesional paga unos 95-150 $ por contacto exclusivo (fuente: leadgen-economy; a confirmar). Nota 6,9.
- Vista previa privada de California («Sol Parejo», placas y baterías para hispanos) (04-12-2026): https://claude.ai/artifact/9oi4nNFdx4R4vtrPHHy1Lz · pruebas: c1 6,6 → c2 7,25 → c3 6,88 → c4 6,75 → c5 6,88. Fallos graves resueltos (envío falso, envío repetido, números mal leídos, suponer el sexo); queda estilo. Encargo «hecha» en el panel; FALTAN: teléfono, instaladores colaboradores, si el estudio es sin costo, horario, marca en la USPTO.
- Arreglos de plantilla (todas las webs) por California: comprobar obligatorios antes de enviar; no decir «enviada» tras NO registrado; no repetir un aviso «(registrado)» y marcar correcciones con «CORRIGE…» (no cobrar el duplicado); código postal cifra a cifra; en intermediación, «le llamará el profesional» y respetar si pide mensaje; confirmación corta (≤50 palabras); no suponer si es hombre o mujer.
- 04-12-2026: en la vista previa de California Andrés contestaba «Se me cortó la conexión» (fallaba la llamada a la IA de claude.ai). Arreglado: California fijada en la versión de plataforma 0.2.99 (estaba en la 0.2.101, recién salida) y la plantilla reintenta hasta 2 veces los cortes sueltos y deja el motivo en la consola. Juan confirma que ya funciona. Al publicar una vista previa nueva, pasar `contract: "0.2.99"` (o la de Arizona) hasta comprobar la nueva.

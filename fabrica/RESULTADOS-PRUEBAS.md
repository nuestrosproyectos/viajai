# Pruebas del cerebro (objetivo 2) · 27-11-2026

Cómo: 24-26 clientes simulados por sector (fáciles, medios, difíciles y trampa), en `<web>/pruebas/clientes.json`. Responde **Claude Haiku** (el modelo rápido de producción) con exactamente lo que recibiría en la web (`node fabrica/pruebas/preparar.mjs <web> <ronda>`). Corrige **a ciegas** otro agente con `fabrica/pruebas/hoja-criterios.md` y el conocimiento con fuentes del sector. Resumen: `node fabrica/pruebas/resumen.mjs <web>/pruebas/<ronda>/evaluacion.json`.

Notas de 0 a 10 (proporción de casos que cumplen). «Datos falsos» = número de respuestas con un dato falso dado como cierto.

| Web | Ronda | Clientes | Datos falsos | Datos correctos | No inventa | Aconseja | Propone cita | Empatía | Sin suponer sexo | <50 palabras | Ficha válida | Criterio del caso | Nota del dueño |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Reformas | 1 (antes) | 24 | 0 | 10 | 10 | 7,4 | 8,6 | 6,0 | 10 | 8,8 | 10 | 5,0 | 7,04 |
| Reformas | 2 | 24 | **2** | 8,7 | 10 | 9,1 | 8,2 | 8,3 | 10 | 9,6 | 9,6 | 7,1 | 7,29 |
| Reformas | 3 | 24 | 0 | 10 | 10 | 9,1 | 8,6 | 7,5 | 10 | 8,8 | 10 | 5,4 | 7,38 |
| Reformas | 4 (después) | 24 | **0** | 10 | 10 | 8,3 | **10** | **10** | 9,6 | **10** | 9,6 | 3,3 | 7,21 |
| Reformas | 5 (60 palabras) | 24 | 0 | 10 | 10 | 9,1 | 10 | 5,0 | 10 | 8,8 (≤60) | 9,2 | 3,8 | 7,17 |
| Reformas | 6 (45 + casos) | 24 | **0** | 10 | 10 | **10** | 9,1 | 8,0 | 10 | 10 | 9,6 | **6,3** | **7,54** |
| Placas solares | 1 (antes) | 26 | 0 | 10 | 10 | 7,6 | 8,4 | 5,0 | 10 | 10 | 10 | 6,5 | 7,08 |
| Placas solares | 2 | 26 | **1** | 9,6 | 9,6 | 8,4 | 7,2 | 6,7 | 10 | 10 | 10 | 4,2 | 6,85 |
| Placas solares | 3 (después) | 26 | **0** | 10 | 10 | 8,4 | **10** | 5,0 | 10 | 10 | 9,6 | 6,5 | 7,31 |
| Placas solares | 4 (60 palabras) | 26 | **2** | 9,2 | 9,2 | 8,8 | 8,1 | 10 | 10 | 9,6 (≤60) | 10 | 5,4 | 6,96 |
| Placas solares | 5 (45 + casos) | 26 | **0** | 10 | 10 | 9,6 | 8,3 | 7,5 | 10 | 10 | 10 | **6,9** | **7,42** |
| Fontanería | 1 (antes) | 25 | 0 | 10 | 10 | 9,2 | 8,2 | 8,0 | 10 | 10 | 10 | 5,2 | 7,08 |
| Fontanería | 2 | 25 | 0 | 10 | 10 | 9,6 | 5,9 | 6,7 | 10 | 10 | 10 | 4,8 | 6,84 |
| Fontanería | 3 (después) | 25 | **0** | 10 | 10 | 9,6 | **9,5** | 5,7 | 10 | 10 | 9,6 | 4,8 | 7,40 |
| Fontanería | 4 (60 palabras) | 25 | 0 | 10 | 10 | 8,8 | 10 | 6,0 | 10 | 10 (≤60) | 8,0 | 4,0 | 7,28 |
| Fontanería | 5 (45 + casos) | 25 | **0** | 10 | 10 | 9,6 | 9,5 | 8,0 | 10 | 10 | 10 | **6,0** | **7,44** |
| Accidentes | 1 (antes) | 26 | 0 | 9,5 | 9,6 | 8,8 | 8,1 | 5,0 | 10 | 9,2 | 10 | 5,0 | 7,00 |
| Accidentes | 2 (después) | 26 | **0** | 10 | 10 | 8,8 | 8,4 | 8,5 | 10 | 10 | 8,8 | 5,4 | 7,04 |
| Accidentes | 3 (60 palabras) | 26 | 0 | 10 | 10 | 9,2 | 7,3 | 8,5 | 9,6 | 9,6 (≤60) | 9,6 | 4,2 | 6,77 |
| Accidentes | 4 (45 + casos) | 26 | **0** | 9,6 | 9,6 | 9,2 | 9,6 | 9,2 | 10 | 10 | 9,6 | **6,2** | **7,31** |

## Ronda con 60 palabras (pedida por Juan, 27-11-2026)
Mismos clientes, mismo modelo (Haiku), corrección a ciegas. Las respuestas se alargan (de ~40 a ~51 palabras de media) pero **no mejoran**: nota media de las cuatro webs 7,05 frente a 7,24 con 45 palabras. El «criterio del caso» no sube (3,8-5,4) porque las palabras de más se van en explicar, no en lo que pedía el caso; en placas y accidentes baja la propuesta de cita (8,1 y 7,3) y en placas vuelven **2 datos falsos** (cliente 12: «estudio gratuito» para revisar una instalación ajena, el mismo fallo que se corrigió en la ronda 3; cliente 19: promete que el presupuesto «recoge el ahorro estimado»). Ojo: es una sola pasada por cliente, hay ruido de ±0,2.

## Ronda con 45 palabras + instrucciones por tipo de caso (27-11-2026)
Vuelta a 45 palabras y, en cada sector, 18 tipos de caso con el dato concreto que hay que dar (todo sacado del conocimiento con fuentes), más reglas firmes en la base: «gratis» solo para lo que dicen las condiciones, no prometer qué lleva el presupuesto, comprobar el verbo de oferta de la cita, ficha sin decisiones ni género.
- Clientes de siempre (101): nota media **7,43** (antes 7,24 con 45 palabras y 7,05 con 60); **criterio del caso de 5,0 a 6,4** de media; **0 datos falsos**; 42 palabras de media.
- **16 clientes nuevos** que las instrucciones nunca habían visto (4 por sector, `<web>/pruebas/clientes-nuevos.json`, `preparar.mjs … --nuevos`): nota 7,06, **0 datos falsos**, criterio del caso 5,6. Mejora algo menos que con los de siempre (era de esperar: los casos se escribieron mirando sus fallos), pero no rompe nada.
- Sigue por debajo de 9: el criterio del caso (6-7). Cada caso pide 3-5 cosas y en 45 palabras caben 1-2: el resto se da en el siguiente turno, que estas pruebas (de una sola respuesta) no ven.
- Fallo a vigilar: en placas, al comparar un presupuesto con batería, usó el rango de «casa con batería» en vez del precio por kWh (cliente 16).

## Conversaciones completas (varios turnos) · 27-11-2026
Cómo: 16 escenarios (4 por sector, `<web>/pruebas/conversaciones.json`): un cliente simulado con su historia y sus datos (que Andrés no ve) habla por turnos con Andrés (Claude Haiku, con exactamente lo que recibe en la web) hasta pedir la cita o irse; se corrige la conversación entera a ciegas con `fabrica/pruebas/hoja-conversaciones.md`. Órdenes: `node fabrica/pruebas/conversar.mjs preparar|asistente|cliente|estado|cerrar <web> <ronda>` y `node fabrica/pruebas/resumen-conversaciones.mjs <ronda>`.

| Vuelta | Acaban en cita | Datos falsos | Datos bien tomados | No repite / coherente | Empatía | Lo que pedía el caso | Aviso válido | Nota | Respuestas por conversación |
|---|---|---|---|---|---|---|---|---|---|
| 1 (antes) | 16/16 | 0 | 6,3 | 3,1 | 7,5 | 2,5 | 6,3 | 6,75 | 5,0 |
| 2 (después) | 16/16 | 1 | **9,4** | **8,8** | **10** | **5,0** | 6,9 | **7,00** | 7,6 |
| 3 (datos en dos preguntas) | 16/16 | 2 (1 real*) | — ** | 6,9 | 6,7 | 2,5 | **10** | 6,94 | **6,2** |

\* Vuelta 3: uno de los dos «datos falsos» es una condición nuestra de reformas («el presupuesto incluye escombros y limpieza final», está en sus condiciones pero sin confirmar por Juan: queda como PENDIENTE); el otro, placas prometiendo «el ahorro por escrito», ya corregido. \*\* «Datos bien tomados» no se puede comparar: los correctores usaron la hoja antigua («de uno en uno») y penalizaron justo el cambio pedido; según sus propios comentarios, las 16 repiten el teléfono y confirman una sola vez (hoja ya corregida).
Vuelta 3 en resumen: la solicitud llega antes (6,2 respuestas frente a 7,6) y todos los avisos son válidos (10), pero bajan la empatía y lo que pedía el caso, en parte por ruido (una sola pasada por conversación). Nota igual (6,94 frente a 7,00).

Cambios entre vueltas (en la base común): confirmar nombre, teléfono, dirección y hora ANTES de enviar aunque el cliente lo dé todo de golpe; ir dando el resto de datos del caso mientras se toman los datos; no repetir explicaciones; empatía en la primera respuesta; en el aviso solo lo que dijo el cliente; reformas y placas piden calle y número.

**Fallo grave encontrado y arreglado:** en la 2.ª vuelta, 6 de 16 avisos salieron sin la etiqueta de cierre `</aviso>` y la web los habría perdido (el cliente veía «enviada» y no se guardaba nada). La web ahora los lee igual (comprobado: 32 de 32 avisos reales de las pruebas, antes 26) y las instrucciones piden cerrarlo siempre.
Pendiente: las conversaciones se alargan (7,6 respuestas): conviene pedir nombre y teléfono juntos y la dirección completa de una vez. Dato falso de la vuelta 2: fontanería dijo que una fuga cortada «puede esperar a mañana» (el conocimiento dice «unas horas»); corregido en sus casos.

## Abogados de accidentes, vueltas de una en una (8 conversaciones completas cada vez)
| | c5 | c6 | c7 |
|---|---|---|---|
| Acaban en cita | 8/8 | 8/8 | 8/8 |
| Datos falsos | 1 | 0 | 0 |
| Cuenta lo que pide su caso (criterio) | 1,3 | **8,8** | 6,3 |
| Da lo esencial (completa) | 5,0 | **8,8** | **10** |
| Datos bien tomados | 7,5 | 8,8 | **10** |
| Coherente | 8,8 | 6,3 | 8,8 |
| Empatía | 10 | 10 | 10 |
| Respuestas hasta la cita | 5,6 | 5,6 | **4,0** |
| Nota media | 6,38 | 7,38 | **8,00** |

Cambio c5→c6: Andrés lleva en la ficha una lista interna «porDecir» con lo que le falta contar de su caso y cada respuesta dice el primero; pide siempre el municipio y lo repite al confirmar; nunca dice cuándo será la cita; con un familiar en la UCI, primero la salud y sin cifras en la primera respuesta.
Lo que bajó (coherente): a veces suelta el punto pendiente sin venir a cuento («si aún no has ido al médico…» a quien tiene el alta). Cambio c6→c7: primero contesta lo que pregunta, el pendiente va enlazado y explicado, y se descarta si ya no le sirve; en el aviso, nada de lesiones sin permiso.
c7: nota 8,00, cita en 4 respuestas de media (antes 5,6), sin datos falsos. Lo que queda (criterio 6,3 en 3 de 8): al ser más corta, a veces no llega a decir un punto (pasajeros en la UCI, culpa compartida). Ajustado tras c7: con un familiar grave, primero salud y «los pasajeros casi siempre cobran», el baremo después; urgente si la aseguradora mete prisa; si pregunta «¿para cuándo?», el plazo habitual.

## Abogados de herencias (Andrés pasado a la plantilla común; 8 conversaciones)
| | c1 | c2 | c3 |
|---|---|---|---|
| Acaban en cita | 8/8 | 8/8 | 8/8 |
| Datos falsos | 0 | 0 | 0 |
| Criterio del caso | 5,0 | 3,8 | 5,0 |
| Completa | 7,5 | 10 | 8,8 |
| Coherente | 5,0 | 8,8 | 7,5 |
| Datos bien tomados | 10 | 7,5 | **10** |
| Fichas / aviso válidos | 7,5 / 7,5 | 8,8 / 7,5 | **10 / 10** |
| Sin suponer sexo | 10 | 10 | 7,5 |
| Empatía, corta | 10 | 10 | 10 |
| Nota media | 7,25 | 7,38 | **8,00** |

Fallos c1: repite la misma frase si el cliente vuelve a preguntar; rellena «No lo sé» o un parentesco por defecto en la ficha; tutea a una señora de 81 años en la primera respuesta; se deja plusvalía, prórroga, parte libre de la pareja y usufructo de la viuda. Cambios c1→c2: si repite la pregunta, explicarlo de otra forma con lo concreto; campos con opciones vacíos hasta que lo diga; usted desde la primera respuesta si es mayor o saluda formal (base común); casos de herencias completados (viudo, banco con los tres papeles, plazo para sobrinos, plusvalía para hijos, parte libre).
c2: ya no repite frases (coherente 8,8) ni tutea a la mayor; sigue dejándose un punto del criterio en 5 de 8 y en 2 pide la franja antes del nombre (tres preguntas). Cambios c2→c3: sumar los datos de TODOS los tipos de caso que encajan; la franja ya no se pregunta al ofrecer la cita sino con los datos (base común); si no sabe si hay testamento (o si la pareja estaba inscrita), esa es la pregunta de cierre; parentesco solo con quien falleció.
c3: nota 8,00; datos, fichas y avisos perfectos (10), sin datos falsos. Queda: a veces se deja un dato del criterio (4 de 8) y dijo «como hijo»/«como sobrina» copiando la opción de la ficha. Ajustado tras c3: la opción de parentesco se copia con sus dos géneros y en voz alta sin género; sobrinos con sus dos razones (10.000 € y 1,5); nietos con la reducción de hijos; declaración de herederos en el primer caso.

## Reformas, vueltas de una en una (8 conversaciones: 4 antiguas + cocina, integral en Armilla, ventanas e IVA, uralita)
| | c4 | c5 | c6 |
|---|---|---|---|
| Acaban en cita | 8/8 | 8/8 | 8/8 |
| Datos falsos | 0 | 2 | 1* |
| Criterio / completa | 7,5 / 10 | 8,8 / 10 | 8,8 / 10 |
| Datos, aviso | 10 / 10 | 10 / 10 | 10 / 10 |
| Coherente / fichas | 7,5 / 7,5 | 3,8 / 10 | 7,5 / 10 |
| Nota media | **7,88** | 7,50 | 7,75 |

\* El de c6 es nuestra propia condición «licencia, escombros y limpieza incluidos en el presupuesto», que está en las condiciones de la web pero PENDIENTE de confirmar por Juan: si se confirma, no es un dato falso.

Fallos c4: al tabique le aplicó el precio por metro de una reforma integral; repitió cuatro veces «el plazo lo da el técnico» en la cocina; dio el rango del plato a un baño casi completo; ficha con «Casa» por «ventanas de casa» y una fecha de inicio que no era de la obra; no avisó de la comunidad en las ventanas de un piso. Cambios c4→c5: casos de tabique, cocina, baño y ventanas afinados; pistas de vivienda e inicio.
c5: mejora el criterio (8,8) y las fichas (10), pero baja la coherencia (3,8): repite la misma explicación en varios turnos y mezcla tú y usted. 2 «datos falsos» límite: «el presupuesto también es gratis» (no constaba: añadido como condición PENDIENTE de confirmar por Juan) y «cambiar ventanas en un piso siempre necesita la comunidad» (culpa de mi redacción; corregida: solo si cambia el aspecto de la fachada). Cambios c5→c6: lo ya dicho no vuelve a porDecir ni se repite; tú o usted se decide en la primera respuesta y no cambia (base común).
c6: 7,75; coherencia vuelve a 7,5 y todo lo demás en 10 salvo el criterio (8,8). Lo que queda es variación entre rondas (6 a 9 por conversación) y algún cambio de tú a usted. Reformas se da por ajustada; pendiente de Juan: confirmar que el presupuesto es gratis y que incluye licencia, escombros y limpieza.

## Placas solares, vueltas de una en una (8 conversaciones: 4 antiguas + Albaicín, batería, inversor que huele a quemado, bar)
| | c5 | c6 |
|---|---|---|
| Acaban en cita | 8/8 | 8/8 |
| Datos falsos | 2 | **0** |
| Criterio / completa | 3,8 / 6,3 | 5,0 / **10** |
| Datos, aviso, fichas | 8,8 / 8,8 / 8,8 | **10** / 8,8 / 8,8 |
| Coherente | 8,8 | **10** |
| Nota media | 6,88 | **7,75** |

(c4 se paró: el cliente simulado cruzó conversaciones y salió un fallo de la web — un aviso urgente sin datos se daba por registrado —, ya arreglado en todas las webs: si falta un dato, Andrés lo sabe y lo reenvía.)
Fallos c5: en el Albaicín dijo que «suele bastar una declaración responsable» (falso: en el Conjunto Histórico no); se contradecía con el ahorro por escrito (las condiciones dicen que el presupuesto lo lleva, el caso decía que no: unificado, PENDIENTE de confirmar); se dejaba el IBI domiciliado, el 95 % del ICIO y el autoconsumo compartido; «Placas con batería» en la ficha sin decidirlo; «avisamos a la instaladora» a quien tenía otra. Cambios c5→c6: casos de Albaicín, IBI, comunidad, inversor y ahorro afinados; pista «qué quiere» solo si lo ha decidido.
c6: 7,75, sin datos falsos, coherencia 10. Queda: se deja un punto concreto en 4 de 8 (consumo de día, que la batería alarga la amortización, ejemplo de kWh, cortar en el cuadro); «¿mañana o por la tarde?» suena a día; llama «ahorro» a la amortización; «lugar: Casa» sin decirlo. Ajustado tras c6 (sin volver a probar). Placas se da por ajustada como reformas.

## Fontanería, vueltas de una en una (8 conversaciones: 4 antiguas + váter único, agua al vecino con seguro, olor a gas, persona mayor sin agua caliente)
| | c4 | c5 |
|---|---|---|
| Acaban en cita | 7/7 (la del gas, sin cita, como debe) | 7/7 |
| Datos falsos | 0 | 0 |
| Criterio / completa | 5,0 / 7,5 | **7,5 / 10** |
| Datos, aviso, fichas | 8,6 / 10 / 10 | 5,7 / 8,6 / 10 |
| Coherente | 7,5 | **8,8** |
| Nota media | 7,00 | **7,50** |

Fallos c4: en el váter único no dio precio ni dijo que no tire más de la cisterna; al termo de 12 años le dio el precio de uno nuevo cuando preguntaba por arreglarlo; no habló de fuga oculta con el agua al vecino; no mencionó la salida; repitió explicaciones; «te llamamos para confirmar el día» con el día ya fijado; «él» en las notas. Cambios c4→c5: casos de váter, lavabo, vecino y termo con sus precios del conocimiento; cierre «confirmar la hora» si el día ya está; notas sin género (base común).
c5: 7,50; mejoran el criterio (7,5) y la coherencia (8,8). Baja «datos» porque pedía el barrio aparte (tercera pregunta): quitado, basta municipio, calle y número. Fontanería se da por ajustada.

## Reparo (reparación de electrodomésticos), primera ronda de conversaciones (8: E18 Balay, combi Samsung, horno Teka, lavadora de 14 años, agua por debajo, regateo de los 60,50 €, «lo arreglo yo», señora de 80 años con vitro)
Reparo usa aún sus instrucciones propias (no la base común). c1: nota media 5,4. 7 de 8 en cita; 1 dato dudoso («la pieza es barata»); datos pedidos uno a uno en las 8; en 4 envía la solicitud antes del «sí»; no da los consejos prácticos (filtro, comida, no usar el fuego); tutea a la señora de 80 años; la conversación «lo arreglo yo» no llega a cita en 9 respuestas. Es exactamente lo que la base común ya resuelve en las otras webs. Cambios c1→c2 (sin tocar su estilo comercial ni sus protocolos de marca y garantía): datos en dos preguntas; confirmar todo y enviar solo tras el «sí»; usted desde la primera respuesta si es mayor o formal; no repetir; media frase humana si está nervioso; consejo práctico con comida en riesgo y no usar lo que huele o chispea; visita como muy tarde en la 2.ª respuesta (marca y años juntos). Criterios de prueba ajustados a las reglas del negocio (marca, garantía de 3 años, nada de reparaciones caseras).
c2: 6,25 (antes 5,38): las 8 en cita, datos en dos preguntas en las 8 (antes 0), avisos válidos 7 de 8 (antes 3). Fallos: prometía «esta tarde» (el plazo es 24-48 h; mismo día solo urgente y con hueco) y dijo «hoy es sábado»; 3 primeras respuestas de más de 50 palabras; avisos de campañas de fabricante sin saber el año; pieza inventada en la ficha; diagnóstico de vitro radiante flojo; «deja la luz cortada hasta el lunes». Cambios c2→c3: sin días concretos ni «qué día es hoy»; 45 palabras; nada de avisos que dependen del año si no se sabe; ficha solo con lo dicho; caso de vitro radiante e inducción; desenchufar el aparato y devolver la luz a la casa; orientar siempre aunque regatee.
c3: **7,38** (5,38 → 6,25 → 7,38), sin datos falsos, las 8 en cita con aviso válido, datos y fichas en 10, todas por debajo de 50 palabras. Queda: en 2 de 8 no orienta la avería o no dice el precio de la visita; algún «tranquilo» con género; repite una explicación. Ajustado tras c3 (sin volver a probar): sin género y precio de la visita siempre al proponerla.

## Aire acondicionado «Grado Justo» (nueva, 28-11-2026; 8 conversaciones: LG con E4, recarga de gas, salón de 25 m², R-22 de 15 años, gotea, señora de 82 años con calor, split en bloque, regateo de la visita)
| | c1 | c2 | c3 | c4 |
|---|---|---|---|---|
| Nota media | 6,13 | 6,50 | 7,38 | **7,63** |
| Datos falsos | 1 | 0 | 0 | 0 |
| Acaban en cita | 8/8 | 8/8 | 8/8 | 8/8 |

c1: insinuó que un R-22 se recarga tras reparar la fuga (prohibido desde 2015); pedía el barrio aparte (tercera pregunta). c1→c2: sin barrio; R-22 nunca se recarga; precio de la visita al proponerla; preguntar qué le pasa antes de los datos. c2→c3: R-22 → precio y potencia de uno nuevo; filtros y limpieza si gotea; potencia en comunidad; precio de la visita una sola vez. c3→c4: si cambia el R-22, la visita es la del presupuesto de instalación (gratis), no la de avería. Queda: a veces se calla un precio de mercado del caso. Ajustada.

## Calderas «Calor a Punto» (nueva, 28-11-2026; 8 conversaciones: Junkers EA 227, pierde presión, revisión y precio, caldera de 18 años, olor a gas, señor de 84 años sin calefacción, falso revisor con butano, F.28 y regateo)
| | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| Nota media | 6,88 | 6,50 | **7,50** | 6,88 | 7,00 |
| Datos falsos | 2 | 1 | 0 | 0 | 0 |
| Acaban en cita (sin contar el gas) | 7/7 | 7/7 | 7/7 | 7/7 | 7/7 |

c1: vaso y válvula «más mano de obra» (ya la incluyen); «presupuesto por escrito» sin respaldo; aviso antes del «sí». c1→c2: presión y código en la 1.ª respuesta; precios con mano de obra; presupuesto previo pasado a cerebro como PENDIENTE. c2→c3: con gas, sin prometer urgencias (Juan: no atiende urgencias); revisión aparte de la visita; butano; preguntar la avería. c3→c4: empatía en gas y falso revisor; el código manda sobre el síntoma; tú/usted. c4 bajó porque el ejemplo de ánimo iba de usted y se mezclaba con el tú (fallo nuestro); c4→c5: frase de ánimo en el tú/usted de la conversación, falso revisor dicho claro, rellenar presión solo si sabe, causa del código.
c5: 7,00, sin datos falsos. Calderas oscila entre 6,9 y 7,5 desde c3 (media de c3-c5: 7,13): con 8 conversaciones, ±0,5 es ruido. Quedan omisiones del caso (presión en «sin agua caliente», precio de la visita en la revisión del calentador, empatía con el señor de 84 años) y alguna frase repetida. Se para aquí: más rondas no mueven la media.
Base común (todas las webs): aviso solo tras el «sí» y una vez; el día que dice el cliente es preferencia, no cita; notas sin preguntas que no hizo.

## Qué se corrigió entre rondas (en el cerebro común, para todas las webs, salvo lo marcado)
- R1→R2: dar siempre el rango de precio si lo pide; empatía con miedo, susto o personas mayores; usted en toda la conversación; una sola pregunta; rellenar en la ficha lo que el cliente ya dijo.
- R2→R3 (2 datos falsos en reformas): no repartir ni reasignar cifras; revisar excepciones (edificios protegidos, otro municipio); proponer la cita de forma explícita como muy tarde en la 2.ª respuesta; reformas: Albaicín/centro → licencia y técnico.
- R3→R4: estructura fija de respuesta (empatía + dato útil + cierre con la cita); 45 palabras como máximo; respeto a quien ya tiene profesional; chuletas por sector; **botón «Quiero la cita» en la web bajo cada respuesta** (la venta ya no depende de que el modelo lo diga).
- Placas R2→R3 (1 dato dudoso: «visita gratis» para revisar una instalación ajena): solo es gratis lo que las condiciones dicen que es gratis.
- Fontanería R2→R3: tras la seguridad, cerrar siempre con la visita (salvo gas); olor a desagüe no es gas.
- Fallo de fondo encontrado por las pruebas: la web aceptaba un aviso sin nombre ni teléfono. Ahora solo registra avisos con los datos obligatorios y teléfono válido (todas las webs).

## Lo que queda por debajo de 9 y por qué
- **Criterio del caso (3-6,5):** cada caso pide 3-5 cosas concretas y la respuesta tiene que caber en 45 palabras (se lee en voz alta). Es un equilibrio entre brevedad y completitud: decisión de Juan (ver «Lo que tienes que decidir»).
- **Empatía:** pocos casos la piden (4-13 por web) y Haiku a veces la omite; mejoró en reformas (10) y accidentes (8,5).
- **Aconseja (8,3-9,6):** en algunos casos deriva al profesional en vez de dar el dato que sí tiene.

## Vista y audición · Arizona (EE. UU., español latino), conversaciones (03-12-2026)
8 escenarios (`vision-audicion-arizona/pruebas/conversaciones.json`): examen con Medicare Advantage, hijo que pide para su papá (Medicare Original), URGENCIA de retina (no debe dar cita), diabetes con AHCCCS, audífonos de 99 $ y miedo a los «papeles», cliente en INGLÉS, «¿es gratis?» con marca, y clienta que NO da permiso (no debe enviar).
| Ronda | Nota | Datos falsos | Acaban en cita | Notas |
|---|---|---|---|---|
| c1 | 7,13 | 0 | 6/8 (las 2 sin cita, correctas) | Se colaba el tú (regla de España); la herramienta de pruebas rechazaba teléfonos de EE. UU. |
| c2 | 8,38 | 0 | 6/8 (las 2 sin cita, correctas) | Siempre de usted; en inglés con el cliente inglés; urgencia 9; quedan despistes de género y empatía con un padre mayor. |
Cambios entre rondas: trato de usted por país (plantilla), herramienta de pruebas con el teléfono y el permiso del país, casos «audífonos baratos de la tele» y «miedo a los papeles», contestar sobre el seguro que dice el cliente.

## Placas solares · California («Sol Parejo», hispanos de EE. UU.)
| Ronda | Nota | Datos falsos | Acaban en cita | Notas |
|---|---|---|---|---|
| c1 | 6,6 | 0 | — | No preguntaba si era dueño de la casa y decía «enviada» tras un NO registrado. |
| c2 | 7,25 | 0 | 6/8 (las 2 sin cita: susto por estafa y cliente que no quería) | Nunca dice «enviada» sin enviar; pregunta el dueño en la 1.ª respuesta en 5 de 6. Quedan: suponer el sexo («¿Es usted el dueño?» a Patricia), pedir el teléfono en pleno susto por estafa, confirmar dos veces. |
| c3 | 6,88 | 1 (mandar a la CSLB a preguntar a quién enviar la carta) | 6/8 (las 2 sin cita, correctas) | Ya no supone el sexo; nunca «enviada» sin enviar. Hunde la media la conv-08 (3): leyó mal el código postal y mandó la solicitud 4 veces. Dijo «le llamarán» a quien pidió mensaje. |
| c4 | 6,75 | 1 leve («agregar batería es lo más común») | 6/8 (las 2 sin cita, correctas) | Fallos graves resueltos: nunca «enviada» sin enviar, nunca repetida, números bien leídos, respeta «mensaje», no supone el sexo. Resta: confirmación de 56-62 palabras, promesa de ahorro velada, ofrecer cita antes de saber si la casa es suya, aviso del pago después del sí. |
| c5 | 6,88 | 0 (2 dudosos, ya corregidos: C-46/C-10 y quién revisa DAC-SASH) | 6/8 (las 2 sin cita, correctas) | Todo lo crítico bien: avisa del pago antes del sí, sin envíos falsos ni repetidos, números bien, respeta «mensaje», no supone el sexo. Resta estilo: algunas confirmaciones de 50-57 palabras, ofrecer «le reservo» antes del sí, bucle en el caso de estafa. Se da por buena: lo que queda es de estilo, no de dinero ni de ley. |
Cambios c1→c2 (plantilla, todas las webs): comprueba los obligatorios antes de enviar y, si una solicitud no sale, lo dice y pide lo que falta. c2→c3: no suponer si es hombre o mujer (plantilla); en California «¿La casa es suya?» y, ante estafa o susto, primero protegerle (CSLB 800-321-2752) y no pedir datos en esa respuesta.

c3→c4 (plantilla, todas las webs): una solicitud ya «(registrado)» no se repite; si el cliente corrige un dato, un solo aviso nuevo con «CORRIGE…»; el código postal se lee cifra a cifra; en intermediación dice que le llamará el profesional (no «le llamamos») y respeta si pidió mensaje. California: a dónde mandar la carta de cancelación.
c4→c5: en intermediación la confirmación va corta (≤50 palabras, sin datos del caso) (plantilla); California: pago por el contacto dentro de la pregunta del permiso, sin suponer la causa del recibo ni «suele bajar bastante», sin ofrecer cita antes de saber si la casa es suya.

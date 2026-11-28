# Andrés por teléfono (desde el móvil de Juan)

Decidido por Juan el 28-11-2026: los clientes llaman al **móvil de Juan (Orange)**; si no lo coge o está comunicando, la llamada salta a Andrés. Un solo móvil para todos los negocios y provincias.

## Cómo funciona
1. El cliente llama al móvil de Juan. En su pantalla sale el móvil de Juan; nunca ve otro número.
2. Si Juan no lo coge o comunica, Orange desvía la llamada a un **número fijo virtual** (Zadarma), que nadie ve.
3. Zadarma pasa la llamada a **LiveKit**, que despierta a Andrés (`fabrica/plantilla/agente/telefono.py`).
4. Andrés saluda: «Hola, soy Andrés, el técnico virtual. ¿Qué te pasa?». Por lo que cuenta el cliente, pasa la llamada al técnico del negocio que toca (calderas, aire…) sin que se note.
5. Andrés orienta, propone la visita, pide los datos (si llega el número de quien llama, le pregunta si le llamamos a ese mismo), los repite y, cuando el cliente dice que sí, guarda la solicitud.

## Llamadas a la vez
- Plan gratis de LiveKit: **5 llamadas a la vez**. Número de Zadarma: 10 líneas por número.
- Si algún día hacen falta más de 5, se pasa a un plan de pago de LiveKit (con OK de Juan).

## Coste aproximado (comprobado en las webs de precios el 28-11-2026; confirmar al crear las cuentas)
- Unos **0,04-0,05 € por minuto** hablado (oído Deepgram + voz ElevenLabs + cerebro Claude Haiku + LiveKit).
- Una llamada de 4 minutos: unos 0,20 €. 100 llamadas al mes: unos 20 €.
- Número de Zadarma: unos 2 € al mes; recibir llamadas, gratis.
- El desvío en Orange: activarlo es gratis; la llamada desviada cuenta como llamada a un fijo nacional (con tarifa ilimitada, normalmente incluida). **Juan lo confirma en Mi Orange.**

## Lo que falta para ponerlo en marcha (todo con OK de Juan antes de gastar)
1. **Cuentas y claves**: LiveKit Cloud, Deepgram, ElevenLabs y Anthropic (van en `fabrica/plantilla/agente/.env`, nunca en GitHub).
2. **Número de Zadarma** (≈2 €/mes): piden DNI o CIF y una dirección.
3. **LiveKit, entrada de llamadas**: crear la «troncal de entrada» con el número de Zadarma y una regla que mande cada llamada al agente `andres-telefono`.
4. **Zadarma**: en «Números virtuales», el engranaje del número → «Servidor externo (SIP URI)»: `+34NÚMERO@PROYECTO.sip.livekit.cloud`. *(Por comprobar en la primera prueba: hay casos de «No trunk found» entre Zadarma y LiveKit que se arreglan creando antes la troncal de entrada en LiveKit con ese número.)*
   - En Granada, Zadarma da números **858** (también de Granada; el 958 no lo ofrece). Piden DNI o CIF (por las dos caras) y una dirección en España.
5. **Arrancar a Andrés**: `TELEFONO_WEBS=calderas,aire-acondicionado python fabrica/plantilla/agente/telefono.py start` (o la imagen `Dockerfile.telefono`).
6. **Juan, en su móvil Orange**, una sola vez:
   - `**61*NÚMERO#` → salta Andrés si no lo coge.
   - `**67*NÚMERO#` → salta Andrés si comunica.
   - (`**62*NÚMERO#` si está apagado o sin cobertura · `##002#` quita todos los desvíos.)
7. **Prueba**: llamar al móvil de Juan desde otro teléfono, no cogerlo y hablar con Andrés. Comprobar: que llega el número de quien llama, que entiende bien por la línea, que pasa al negocio correcto y que la solicitud queda guardada.

## Dónde quedan las solicitudes
- En `avisos-telefono.jsonl` (una por línea, con el negocio, los datos, si es urgente y el número desde el que llamó). **No se sube a GitHub** (datos personales).
- Si se pone `AVISOS_URL` (el `/aviso` del servidor de las webs), salen también en el panel de avisos, igual que las de la web.
- **WhatsApp a Juan con cada solicitud** (hecho el 28-11-2026, `avisar.py` y el servidor de las webs): llega al momento con negocio, nombre, teléfono, avería, dirección, franja, notas y «URGENTE» si lo es. Vale para las del teléfono y las de la web (sin repetir).
  - **Gratis (CallMeBot)**: guardar en el móvil el contacto de CallMeBot (número en callmebot.com), mandarle «I allow callmebot to send me messages», y la clave que contesta va en `WHATSAPP_CLAVE`. Su uso gratis es personal.
  - **Oficial (Meta)**: desde un número de empresa (puede ser el de Zadarma) a unos 0,017 € + IVA por aviso; hace falta cuenta de Meta Business y una plantilla aprobada. Más adelante, si crece.

## Comprobado sin llamada real (28-11-2026)
- `prueba` de las piezas: carga los negocios, lee el número de quien llama (y número oculto), ofrece llamar a ese mismo, no envía sin datos, guarda la solicitud con el número de aviso, la recepción pasa al negocio correcto y rechaza uno que no está. 17 de 17 bien.
- La web sigue igual: el agente de la web carga calderas, aire y Reparo como antes.
- **Sin probar**: una llamada de verdad (faltan las claves y el número).

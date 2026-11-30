# Método común de los analistas de rentabilidad (30-11-2026)

Objetivo: ordenar por rentabilidad, en cada país, los negocios locales donde encaja una web con asistente de voz e IA
(«Andrés»: atiende por voz y por escrito, orienta al cliente, rellena la solicitud y cierra una visita, cita o venta),
que Juan monta y vende a negocios locales (montaje + cuota mensual) o explota él mismo vendiendo los contactos.

## Sectores (los 36 del informe; puedes añadir hasta 6 propios del país si tienen datos y mucho potencial)
1 Reparación de electrodomésticos · 2 Fontanería y desatascos · 3 Cerrajería · 4 Electricistas · 5 Aire acondicionado y calderas ·
6 Reformas · 7 Placas solares · 8 Control de plagas · 9 Talleres mecánicos · 10 Lunas, neumáticos y grúa · 11 Clínicas dentales ·
12 Medicina estética · 13 Fisioterapia · 14 Veterinarios · 15 Psicología · 16 Abogados · 17 Gestorías y asesorías ·
18 Inmobiliarias (captar vendedores) · 19 Hoteles · 20 Restaurantes · 21 Autoescuelas · 22 Academias y oposiciones · 23 Gimnasios ·
24 Corredurías de seguros · 25 Mudanzas · 26 Limpieza · 27 Cuidado de mayores · 28 Móviles y ordenadores · 29 Ventanas, aluminio y toldos ·
30 Piscinas · 31 Concesionarios y compraventa · 32 Ópticas y audífonos · 33 Peluquerías y barberías · 34 Bodas y eventos ·
35 Ayuntamientos · 36 Luz, gas y fibra

## Datos por sector (con FUENTE y fecha; si no hay dato, escribe null y no lo inventes)
- cpc: coste por clic en Google Ads del sector en el país (moneda local y en euros).
- ticket: precio típico de un servicio o venta (moneda local y euros).
- valor_cliente: lo que deja un cliente al negocio (ticket × repetición, o margen si consta).
- coste_contacto: coste por contacto o solicitud si hay dato (o derivado cpc / tasa de conversión, marcado «estimación»).
- negocios: número de empresas del sector en el país si hay estadística oficial (INE, DANE, INEGI, Census, ONS, INE-PT).
- urgencia: alta / media / baja (¿el cliente necesita hablar YA? las urgencias son donde la voz vende).
- competencia_ia: quién vende ya asistentes de IA/recepcionistas a ese sector en el país y a qué precio.
- barreras: leyes o prohibiciones (anuncios prohibidos, datos de salud, colegios profesionales, ley de IA, etc.).
- precio_juan: lo que razonablemente se podría cobrar al negocio (montaje y cuota/mes, en moneda local y euros),
  comparado con lo que ya pagan por marketing o recepcionistas.

## Nota de rentabilidad 1-10 (misma fórmula para todos los países)
- 30 % valor del cliente frente al coste de captarlo (valor_cliente / coste_contacto).
- 20 % capacidad de pago del negocio (ticket y margen; ¿puede pagar la cuota?).
- 20 % urgencia / necesidad de llamar o hablar (donde Andrés marca la diferencia).
- 15 % tamaño del mercado (nº de negocios y búsquedas).
- 15 % facilidad: pocas barreras legales y poca competencia de IA.
Redondea a 1 decimal. Explica en 1 frase por qué esa nota.

## Reglas
- Datos reales con fuente (URL) y fecha. Si un dato es estimación tuya, márcalo "estimacion": true. NO inventes cifras.
- Tipo de cambio: indica el que usas (fecha y fuente).
- No uses servicios de pago (Apify, etc.). Usa búsqueda web; si no puedes abrir una página, usa lo que muestra el buscador y dilo.
- Escribe en español de España.

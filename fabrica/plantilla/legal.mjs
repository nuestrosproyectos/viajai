// =====================================================================
//  PÁGINAS LEGALES de cada web (aviso legal y privacidad), con los datos de la web.
//  Antes se copiaban a mano y Herencias decía «Reparo» y hablaba de averías:
//  ahora salen de aquí para todas. Lo que falta va marcado [PENDIENTE] en naranja.
//  Datos propios de cada web en W.legal: {actividad, independiente, orienta, decide,
//  precios[], datosCaso, datosSalud, conserva}
// =====================================================================
import { TITULAR as T } from "./titular.mjs";
import { paisDe } from "./paises.mjs";
const P = t => `<span class="pend">[PENDIENTE: ${t}]</span>`;
const o = (v, t) => v || P(t);   // el dato del titular, o [PENDIENTE] si aún no está
const estilo = `<style>
:root{--papel:#F4F5F7;--tinta:#16191D;--tinta-2:#3E454E;--tinta-3:#6A717A;--pend:#FBE3C8;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--papel:#111417;--tinta:#ECEDEF;--tinta-2:#BCC1C8;--tinta-3:#8E959E;--pend:#3D2A14;color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;background:var(--papel);color:var(--tinta-2);font:400 17px/1.7 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:760px;margin:0 auto;padding:32px 16px 64px}
a{color:var(--tinta)}
h1{font:800 clamp(32px,5vw,44px)/1.1 ui-sans-serif,system-ui,sans-serif;letter-spacing:-.02em;color:var(--tinta);margin:0 0 8px}
h2{font:700 22px/1.25 ui-sans-serif,system-ui,sans-serif;color:var(--tinta);margin:40px 0 10px}
ul{padding-left:20px}
.fecha{color:var(--tinta-3)}.pend{background:var(--pend);color:var(--tinta);padding:0 4px;border-radius:3px}
.volver{display:inline-block;margin-bottom:28px;color:var(--tinta-3);text-decoration:none}
</style>`;
const cabeza = (titulo, N) => `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo} · ${N.marca}</title><meta name="robots" content="noindex">
${estilo}</head><body><main>
<a class="volver" href="./">← Volver a ${N.marca}</a>`;
const fecha = "30 de noviembre de 2026";

export function avisoLegal(N, W) {
  if (paisDe(N).legal === "us") return terminosUS(N, W);
  const L = W.legal;
  return `${cabeza("Aviso legal", N)}
<h1>Aviso legal</h1>
<p class="fecha">Última actualización: ${fecha}</p>

<h2>1. Titular de la web</h2>
<p>En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI), te informamos de que esta web pertenece a:</p>
<ul>
<li><b>Titular:</b> ${T.razon}</li>
<li><b>NIF:</b> ${o(T.nif, "CIF")}</li>
<li><b>Domicilio:</b> ${o(T.domicilio, "dirección completa")}, ${T.ciudad} (España)</li>
<li><b>Registro Mercantil:</b> ${o(T.registro, "datos registrales")}</li>
${L.colegio && !L.abogacia ? `<li><b>Colegio profesional:</b> ${P(L.colegio)}</li>\n` : ""}<li><b>Contacto:</b> ${[T.telefono, T.correo].filter(Boolean).join(" · ") || P("teléfono y correo")}</li>
</ul>

<h2>2. Qué hacemos</h2>
<p>${N.marca} ${L.actividad}${L.independiente ? " " + L.independiente : ""}</p>
${L.cesion ? `<p><b>${N.marca} no hace los trabajos.</b> Es un servicio de ${T.razon} que pone en contacto a quien lo necesita con ${L.cesion}. Ese profesional es quien te llama, te da el presupuesto, hace el trabajo, te lo factura y responde de él y de su garantía. Nosotros solo le pasamos tu solicitud, y solo si nos das permiso.</p>` : ""}
${L.abogacia ? `<p>Los servicios jurídicos los presta ${P("nombre del abogado o despacho")}, abogado colegiado en el Ilustre Colegio de la Abogacía de ${N.provincia} con el número ${P("nº de colegiado")}, sujeto al Estatuto General de la Abogacía Española (RD 135/2021) y al Código Deontológico de la Abogacía Española. Seguro de responsabilidad civil profesional: ${P("aseguradora")}.</p>` : ""}

<h2>3. ${N.tecnico} es una inteligencia artificial</h2>
<p>«${N.tecnico}», el asistente de la web, es un sistema de inteligencia artificial, no una persona. ${L.orienta} Puede equivocarse: <b>${L.decide}</b>. ${L.emergencia || "Si hay peligro para alguien, llama al 112."}</p>

<h2>4. Precios y condiciones</h2>
<ul>
${L.precios.map(p => `<li>${p}</li>`).join("\n")}
<li>Los precios, plazos y cifras que pueda darte el asistente son <b>orientativos</b>; lo que vale es el presupuesto o la hoja de encargo por escrito${L.cesion ? " del profesional" : ""}.</li>
${L.cesion ? `<li>Usar la web y hablar con ${N.tecnico} es gratis para ti. ${T.razon} puede cobrar al profesional por ponerle en contacto contigo; eso no cambia el precio que él te dé.</li>
` : ""}
<li>Tienes a tu disposición hojas de reclamaciones.</li>
</ul>

<h2>5. Responsabilidad</h2>
<p>Cuidamos que la información de la web sea correcta y que funcione bien, pero no podemos garantizar que esté siempre disponible ni libre de errores. La información de la web y del asistente es general y no sustituye el estudio de cada caso por un profesional.</p>

<h2>6. Fotos y propiedad intelectual</h2>
<p>Los textos, el diseño y el código de esta web son del titular o se usan con licencia. Algunas fotos son de bancos de imágenes con licencia de uso (Pexels): ilustran el servicio y las personas que aparecen no son clientes ni empleados.</p>

<h2>7. Ley aplicable</h2>
<p>Se aplica la legislación española. Como consumidor, puedes acudir a los juzgados de tu domicilio.</p>
</main></body></html>
`;
}

export function privacidad(N, W) {
  if (paisDe(N).legal === "us") return privacidadUS(N, W);
  const L = W.legal;
  return `${cabeza("Política de privacidad", N)}
<h1>Política de privacidad</h1>
<p class="fecha">Última actualización: ${fecha}</p>

<h2>1. Quién trata tus datos</h2>
<p>${T.razon}, NIF ${o(T.nif, "CIF")}, con domicilio en ${o(T.domicilio, "dirección")}, ${T.ciudad}. Contacto para privacidad: ${o(T.correo, "correo")}.</p>

<h2>2. Qué datos tratamos</h2>
<ul>
<li><b>Lo que le cuentas a ${N.tecnico}</b>, por escrito o por voz: ${L.datosCaso}, y las fotos que decidas enviar.</li>
<li><b>Tus datos de contacto</b> cuando pides ${W.legal.cita || "una cita"} o que te llamemos: nombre, teléfono, municipio y cuándo te viene bien.</li>
<li>Si hablas por voz, tu voz se convierte en texto; <b>no guardamos grabaciones de audio</b>.</li>
${L.datosSalud ? `<li><b>Datos de salud:</b> ${L.datosSalud}</li>\n` : ""}</ul>

<h2>3. Para qué y con qué base legal</h2>
<ul>
<li><b>Atender tu consulta y organizar ${W.legal.cita || "la cita"}</b> que nos pides. Base legal: las medidas previas al contrato que solicitas (artículo 6.1.b del RGPD).</li>
${L.cesion ? `<li><b>Pasar tu solicitud a ${L.cesion}</b> para que te llame y te atienda. Base legal: tu consentimiento (artículo 6.1.a del RGPD), que te pedimos antes de enviarla (con una casilla en la web o, si hablas con ${N.tecnico}, preguntándotelo). Sin tu permiso no la pasamos a nadie. Puedes retirarlo cuando quieras, sin que afecte a lo ya enviado.</li>
` : ""}
<li><b>Cumplir obligaciones legales</b> (facturación, garantías). Base legal: obligación legal (artículo 6.1.c del RGPD).</li>
${L.datosSalud ? `<li><b>Datos de salud</b>, solo con tu consentimiento expreso (artículo 9.2.a del RGPD), que puedes retirar cuando quieras.</li>\n` : ""}</ul>
<p>${L.abogacia ? "Lo que nos cuentas queda amparado por el secreto profesional del abogado. " : ""}${L.cesion ? "" : "No usamos tus datos para publicidad ni los vendemos o cedemos a otras empresas. "}No tomamos decisiones automatizadas con efectos jurídicos sobre ti: el asistente solo orienta y organiza la cita.</p>

${L.cesion ? `<h2>4. A quién damos tus datos</h2>
<ul>
<li><b>A un solo profesional</b>: ${L.cesion}, y solo cuando aceptas que te llame. Le pasamos tu nombre, tu teléfono, tu municipio o dirección, cuándo te viene bien y lo que nos has contado de tu caso. <b>No repartimos tu solicitud entre varias empresas</b>.</li>
<li>Desde que la recibe, ese profesional trata tus datos como responsable por su cuenta, para atenderte y, si le contratas, para el trabajo y la factura. Si nos lo pides, te decimos quién es.</li>
<li>No usamos tus datos para publicidad ni se los damos a nadie más, salvo a los proveedores técnicos del punto siguiente o si lo exige la ley.</li>
</ul>

` : ""}<h2>${L.cesion ? 5 : 4}. Inteligencia artificial y proveedores</h2>
<p>El asistente funciona con un modelo de inteligencia artificial de <b>Anthropic</b>, que actúa como encargado del tratamiento: procesa el texto de la conversación para generar las respuestas y no lo usa para entrenar sus modelos. Para hablar por voz usamos ${P("proveedores de voz: p. ej. LiveKit, Deepgram y ElevenLabs")}, y un proveedor de alojamiento web (${P("p. ej. Cloudflare")}). Algunos pueden tratar datos fuera del Espacio Económico Europeo, siempre con las garantías del RGPD (cláusulas contractuales tipo o marco de privacidad UE-EE. UU.).</p>

<h2>${L.cesion ? 6 : 5}. Cuánto tiempo los guardamos</h2>
<p>Las conversaciones que no terminan en una cita, como máximo ${P("p. ej. 90 días")}. ${L.cesion ? "Las solicitudes que pasamos a un profesional, con la prueba de tu permiso, durante tres años, por si hubiera que demostrar qué enviamos y con qué permiso; después se borran." : L.conserva}</p>

<h2>${L.cesion ? 7 : 6}. Tus derechos</h2>
<p>Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos, y retirar tu consentimiento, escribiendo a ${o(T.correo, "correo")}. Si crees que no lo hemos hecho bien, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>

<h2>${L.cesion ? 8 : 7}. Cookies</h2>
<p>Esta web no usa cookies de publicidad ni de analítica. Si en el futuro las añadimos, te pediremos permiso antes.</p>
</main></body></html>
`;
}

// =====================================================================
//  ESTADOS UNIDOS (03-12-2026): términos de uso y privacidad en español latino, de usted.
//  Modelo de intermediación (W.legal.cesion). Lo marcado [PENDIENTE] lo revisa un abogado de EE. UU.
//  Leyes tenidas en cuenta: TCPA (permiso escrito para llamadas y mensajes automáticos), FTC Act y
//  Health Breach Notification Rule (datos de salud del consumidor), COPPA (menores de 13) y, como el
//  titular es una sociedad española, también el RGPD europeo.
// =====================================================================
const cabezaUS = (titulo, N) => cabeza(titulo, N).replace('<html lang="es">', '<html lang="es-US">');

function terminosUS(N, W) {
  const L = W.legal;
  return `${cabezaUS("Términos de uso", N)}
<h1>Términos de uso</h1>
<p class="fecha">Última actualización: 3 de diciembre de 2026 · ${P("versión en inglés")}</p>

<h2>1. Quiénes somos</h2>
<p>${N.marca} es un servicio de ${T.razon} (${o(T.nif, "número fiscal")}), sociedad con domicilio en ${o(T.domicilio, "dirección")}, ${T.ciudad} (España). ${P("entidad o representante en EE. UU., si se crea")}. Contacto: ${[T.telefono, T.correo].filter(Boolean).join(" · ") || P("teléfono y correo")}.</p>

<h2>2. Qué hacemos y qué no</h2>
<p>${N.marca} ${L.actividad}</p>
<p><b>${N.marca} no es una óptica, una clínica ni un proveedor de servicios de salud</b>, y no hace exámenes, diagnósticos, recetas ni ventas de productos médicos. Con su permiso, le pone en contacto con ${L.cesion}, que es quien le atiende, le da el precio, le hace el examen o la prueba, le vende el producto si usted quiere y responde de todo ello. Usar la web es gratis para usted; ${T.razon} puede cobrar al profesional por el contacto, y eso no cambia el precio que él le dé.</p>

<h2>3. ${N.tecnico} es una inteligencia artificial</h2>
<p>«${N.tecnico}», el asistente de la web, es un sistema de inteligencia artificial, no una persona. ${L.orienta} No da consejo médico y puede equivocarse: <b>${L.decide}</b>.</p>
<p><b>${L.emergencia || "Si tiene una emergencia, llame al 911."}</b></p>

<h2>4. Precios</h2>
<ul>
${L.precios.map(p => `<li>${p}</li>`).join("\n")}
<li>Los precios, plazos y coberturas de seguro que le dé el asistente son <b>orientativos</b>. Lo que vale es lo que le confirme por escrito el profesional o su seguro.</li>
</ul>

<h2>5. Responsabilidad</h2>
<p>Cuidamos que la información sea correcta y que la web funcione, pero no podemos garantizar que esté siempre disponible ni libre de errores. Nada de lo que dicen la web o el asistente sustituye la opinión de un profesional que le vea en persona. Nada de estos términos limita los derechos que le dan las leyes de protección del consumidor de su estado.</p>

<h2>6. Fotos y propiedad intelectual</h2>
<p>Los textos, el diseño y el código son del titular o se usan con licencia. Algunas fotos son de bancos de imágenes con licencia de uso (Pexels): ilustran el servicio y las personas que aparecen no son clientes ni empleados.</p>

<h2>7. Ley aplicable</h2>
<p>${P("ley aplicable y tribunales: lo decide un abogado de EE. UU. (Arizona)")}. Como consumidor, conserva siempre los derechos que le dé la ley de su estado.</p>
</main></body></html>
`;
}

function privacidadUS(N, W) {
  const L = W.legal;
  const PA = paisDe(N);
  return `${cabezaUS("Política de privacidad", N)}
<h1>Política de privacidad</h1>
<p class="fecha">Última actualización: 3 de diciembre de 2026 · ${P("versión en inglés")}</p>

<h2>1. Quién trata sus datos</h2>
<p>${T.razon}, ${o(T.nif, "número fiscal")}, ${o(T.domicilio, "dirección")}, ${T.ciudad} (España). Contacto de privacidad: ${o(T.correo, "correo")}.</p>

<h2>2. Qué datos tratamos</h2>
<ul>
<li><b>Lo que le cuenta a ${N.tecnico}</b>, por escrito o por voz: ${L.datosCaso}.</li>
<li><b>Sus datos de contacto</b> cuando pide ${L.cita || "una cita"} o que le llamen: nombre, teléfono, ciudad o código postal y cuándo le viene bien.</li>
<li>Si habla por voz, su voz se convierte en texto; <b>no guardamos grabaciones de audio</b>.</li>
<li><b>Datos de salud.</b> Lo que nos cuenta de su vista o su audición es información de salud del consumidor. La usamos solo para orientarle y para pasar su solicitud, con su permiso, al profesional. <b>No la vendemos para publicidad ni la usamos para mostrarle anuncios.</b></li>
<li>No pedimos su número de seguro social ni datos de su tarjeta. Si tiene seguro, el profesional se lo pedirá directamente.</li>
</ul>

<h2>3. A quién damos sus datos</h2>
<ul>
<li><b>A un solo profesional</b>: ${L.cesion}, y solo si usted lo acepta (con la casilla de la web o diciéndole que sí a ${N.tecnico}). No repartimos su solicitud entre varias empresas.</li>
<li>El texto exacto que acepta es: «${PA.permiso(N.marca, L.cesion)}». Ese permiso <b>no es obligatorio</b> para usar la web.</li>
<li>Desde que lo recibe, el profesional trata sus datos por su cuenta, con sus propias obligaciones (incluida la ley HIPAA si le aplica). Si nos lo pide, le decimos quién es.</li>
<li>Usamos proveedores técnicos que procesan datos por cuenta nuestra: el asistente funciona con un modelo de inteligencia artificial de <b>Anthropic</b>, que no usa la conversación para entrenar sus modelos; para la voz, ${P("proveedores de voz: LiveKit, Deepgram, ElevenLabs")}; y un alojamiento web (${P("p. ej. Cloudflare")}).</li>
<li>No damos sus datos a nadie más, salvo que lo exija la ley.</li>
</ul>

<h2>4. Llamadas y mensajes de texto</h2>
<p>Si da su permiso, el profesional puede llamarle o escribirle por mensaje de texto al número que indicó, también con sistemas automáticos. Pueden aplicarse las tarifas de mensajes de su compañía. Puede retirar el permiso cuando quiera: responda <b>STOP</b> a un mensaje, dígaselo al profesional o escríbanos a ${o(T.correo, "correo")}.</p>

<h2>5. Cuánto tiempo guardamos sus datos</h2>
<p>Las conversaciones que no terminan en una solicitud, como máximo ${P("p. ej. 90 días")}. Las solicitudes que pasamos a un profesional, con la prueba de su permiso, durante tres años; después se borran.</p>

<h2>6. Sus derechos</h2>
<p>Puede pedirnos ver, corregir o borrar sus datos, o retirar su permiso, escribiendo a ${o(T.correo, "correo")}. Le contestamos en un plazo máximo de 30 días. Como el titular es una empresa europea, también le protege el Reglamento General de Protección de Datos (RGPD) y puede reclamar ante la Agencia Española de Protección de Datos (aepd.es). Si hubiera un acceso indebido a sus datos de salud, se lo comunicaríamos como exige la Comisión Federal de Comercio (FTC).</p>

<h2>7. Menores</h2>
<p>La web no está pensada para menores de 13 años. Si pide cita para un niño, la solicitud la hace usted como su padre, madre o tutor.</p>

<h2>8. Cookies</h2>
<p>Esta web no usa cookies de publicidad ni de analítica. Si algún día las añadimos, se lo diremos antes.</p>
</main></body></html>
`;
}

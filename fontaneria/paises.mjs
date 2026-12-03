// GENERADO: copia de fabrica/plantilla/paises.mjs (no editar aquí).
// =====================================================================
//  PAÍSES de la fábrica (03-12-2026): lo que cambia de un país a otro.
//  Cada web dice su país en cerebro.mjs (NEGOCIO.pais = "es" | "us"; por defecto "es").
//  Lo leen la página (textos fijos, teléfono, idioma), Andrés (cómo habla y cómo lee el teléfono),
//  las páginas legales y el agente de voz (idioma del oído y cifras del teléfono).
//  Para un país nuevo: copiar "us", cambiar lo que toque y probar con fabrica/probar-web.mjs.
// =====================================================================

const ES = {
  id: "es", nombre: "España", idioma: "es-ES", locale: "es-ES",
  habla: "Español de España.",
  trato: "tú",
  moneda: { simbolo: "€", detras: true, impuesto: "IVA" },
  telefono: {
    regex: "^(\\+?34)?[6789]\\d{8}$", cifras: 9, prefijo: "34",
    error: "Escribe un teléfono español de 9 cifras",
    errorAndres: "el teléfono no parece un teléfono español de 9 cifras",
    leer: "en grupos de tres («seis cuatro cuatro, cinco cinco cinco…», nunca cifra a cifra)",
    ejemplo: "612345678"
  },
  legal: "es",
  // casilla de permiso para pasar la solicitud al profesional (intermediación)
  permiso: (marca, a) => `Acepto que ${marca} pase mis datos a ${a} para que me llame.`,
  ui: {}   // España es el idioma base de la plantilla: no cambia nada
};

// Hispanos de EE. UU.: español latino neutro, de usted (público mayor), «celular», sin «vosotros».
const US = {
  id: "us", nombre: "Estados Unidos", idioma: "es-US", locale: "es-US",
  habla: "Español latino neutro, para hispanos de Estados Unidos: trata SIEMPRE de usted, nunca uses «vosotros» ni palabras o expresiones de España (di «celular», no «móvil»; «lentes» o «anteojos», no «gafas»; «manejar», no «conducir»; «computadora», no «ordenador»). Precios en dólares («120 dólares»). Si te escriben en inglés, contesta en inglés.",
  trato: "usted",
  moneda: { simbolo: "$", detras: false, impuesto: "sales tax" },
  telefono: {
    regex: "^(\\+?1)?[2-9]\\d{2}[2-9]\\d{6}$", cifras: 10, prefijo: "1",
    error: "Escriba un teléfono de 10 dígitos (código de área y número)",
    errorAndres: "el teléfono no parece un teléfono de EE. UU. de 10 dígitos (código de área y número)",
    leer: "como se dicen en EE. UU.: el código de área y después el número («seis cero dos, cinco cinco cinco, uno dos tres cuatro»), nunca cifra a cifra todo seguido",
    ejemplo: "6025551234"
  },
  legal: "us",
  // TCPA: consentimiento escrito, a quién, por qué medios, y que no es condición para el servicio
  permiso: (marca, a) => `Acepto que ${marca} pase mis datos a ${a} para que me llame o me escriba por mensaje de texto al número que indiqué, también con sistemas automáticos. No es obligatorio para usar la web; puedo retirarlo cuando quiera.`,
  // Textos fijos de la plantilla (de España → latino de usted). Se cambian en la página y en el núcleo.
  ui: {
    "Llámanos: ": "Llámenos: ",
    " te atiende ahora": " le atiende ahora",
    "Tu teléfono": "Su teléfono",
    "Escribe tu móvil": "Escriba su celular",
    ">Aviso legal<": ">Términos de uso<",
    "Solicitudes recibidas (solo lo ves tú)": "Solicitudes recibidas (solo las ve usted)",
    "Así queda tu solicitud": "Así queda su solicitud",
    "¿Algo no está bien? Tócalo y corrígelo, o díselo a ": "¿Algo no está bien? Tóquelo y corríjalo, o dígaselo a ",
    "Tu solicitud · ": "Su solicitud · ",
    "Se rellena sola mientras hablas": "Se llena sola mientras usted habla",
    "Escribe tu mensaje": "Escriba su mensaje",
    "Escribe aquí…": "Escriba aquí…",
    "Tu navegador te pregunta ahora si dejas usar el micrófono. Pulsa ": "Su navegador le pregunta ahora si deja usar el micrófono. Toque ",
    " en el aviso y empezamos. Solo te escuchamos mientras dura la conversación.": " en el aviso y empezamos. Solo le escuchamos mientras dura la conversación.",
    "Esperando a que pulses «Permitir»…": "Esperando a que toque «Permitir»…",
    "No me sale el aviso: probar otra vez": "No me aparece el aviso: probar otra vez",
    "No pasa nada: puedes escribirle a ": "No pasa nada: puede escribirle a ",
    "En iPhone: toca «aA» junto a la dirección → Ajustes del sitio web → Micrófono → Permitir.": "En iPhone: toque «aA» junto a la dirección → Configuración del sitio web → Micrófono → Permitir.",
    "En Android: toca el icono junto a la dirección → Permisos → Micrófono → Permitir.": "En Android: toque el ícono junto a la dirección → Permisos → Micrófono → Permitir.",
    "Ya lo he activado, probar otra vez": "Ya lo activé, probar otra vez",
    "Tu móvil necesita un toque para dejar sonar la voz.": "Su celular necesita un toque para dejar sonar la voz.",
    "Hablando · puedes interrumpirle": "Hablando · puede interrumpirle",
    "Tu navegador te va a pedir permiso para el micrófono. Pulsa «Permitir» y hablamos.": "Su navegador le va a pedir permiso para el micrófono. Toque «Permitir» y hablamos.",
    "Perdona, ¿me lo repites?": "Disculpe, ¿me lo repite?",
    "Ahora mismo tengo muchas consultas. Dame un minuto y vuelve a intentarlo, o llámanos al ": "Ahora mismo tengo muchas consultas. Deme un minuto y vuelva a intentarlo, o llámenos al ",
    "Se me ha cortado la conexión. ¿Me lo repites?": "Se me cortó la conexión. ¿Me lo repite?",
    "\"Tu casa\"": "\"Su casa\"",
    "Añade un comentario o pulsa enviar": "Agregue un comentario o toque enviar",
    "No he podido conectar la llamada. Escríbeme aquí o llámanos al ": "No pude conectar la llamada. Escríbame aquí o llámenos al ",
    "Más información": "Más información"
  }
};

export const PAISES = { es: ES, us: US };
export const paisDe = N => PAISES[N?.pais || "es"] || ES;

/** Cambia los textos fijos de la plantilla al país (en la página y en el núcleo). España no cambia nada. */
export function localizar(texto, pais) {
  for (const [de, a] of Object.entries(pais.ui || {})) texto = texto.split(de).join(a);
  return texto;
}

/** Lo que necesita el navegador del país (va dentro de los datos de la web). */
export const paisNavegador = p => ({ id: p.id, nombre: p.nombre, idioma: p.idioma, locale: p.locale, telefono: { regex: p.telefono.regex, error: p.telefono.error, errorAndres: p.telefono.errorAndres } });

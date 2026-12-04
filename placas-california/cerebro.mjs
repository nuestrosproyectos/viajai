// =====================================================================
//  DATOS DEL NEGOCIO · PANELES SOLARES Y BATERÍAS PARA HISPANOS DE CALIFORNIA
//  Servicio de contacto (intermediación): Andrés orienta con cifras públicas y, con permiso,
//  concierta una CITA DE ESTUDIO con UN instalador colaborador con licencia CSLB. No instala,
//  no vende y no da cotizaciones (eso lo hace el instalador). Lo que más se paga: la cita concertada.
//  Encargo del panel (04-12-2026): EE. UU. (hispano), California, «Placas solares», cita concertada.
//  >>> Lo que hay que revisar antes de publicar está marcado con PENDIENTE (se ve en la vista previa).
//  Precios, incentivos y normas: SOLO conocimiento/resumen-para-andres.md (fuentes en placas-california.md).
// =====================================================================
import { ASISTENTE } from "./asistente.mjs";   // nombre y voz del asistente: se cambian en asistente.json

export const NEGOCIO = {
  pais: "us",                            // español latino de usted, teléfono de 10 dígitos, dólares, legal de EE. UU.
  marca: "Sol Parejo",                   // PENDIENTE: marca provisional (solparejo.com libre el 04-12-2026 según Hostinger; falta la búsqueda oficial en la USPTO)
  tecnico: ASISTENTE.nombre,             // nombre del asistente: se cambia SOLO en asistente.json
  tono: ASISTENTE.tono,
  sector: "paneles solares y baterías",
  ciudad: "Los Ángeles",
  provincia: "California",
  comunidad: "California",
  zona: "el sur de California y el Valle Central: Los Ángeles, el Inland Empire (Riverside y San Bernardino), San Diego, Fresno y Bakersfield",   // PENDIENTE: zonas reales que cubran los instaladores colaboradores
  telefono: "(213) 555-0100",            // PENDIENTE: teléfono real de EE. UU. (p. ej. número de Zadarma de Los Ángeles)
  telefonoEnlace: "+12135550100",        // PENDIENTE: mismo teléfono en formato internacional
  whatsapp: "12135550100",               // PENDIENTE: WhatsApp real (sin + ni espacios)
  horario: "de lunes a viernes de 8:00 a 18:00 y los sábados de 9:00 a 13:00 (hora del Pacífico)",   // PENDIENTE: horario en que se atienden llamadas
  estudio: {
    precio: "",                          // PENDIENTE: si el estudio en casa es sin costo con el instalador colaborador (no se dice «gratis» hasta confirmarlo)
    duracion: "",                        // PENDIENTE: cuánto dura la visita de estudio
    detalle: "un instalador con licencia revisa su techo, su panel eléctrico y sus recibos de luz, y le da una cotización por escrito"
  },
  plazoCita: "el instalador le llama para confirmar el día y la hora que usted prefiere",   // PENDIENTE: plazos reales del colaborador
  idiomaCita: "el instalador le dice si la visita puede ser en español",                    // PENDIENTE: confirmar instaladores que atienden en español
  experiencia: "instaladores con licencia de la Junta de Licencias de Contratistas de California (CSLB)",   // PENDIENTE: datos reales del colaborador (nombre y n.º de licencia)
  garantia: "las garantías (equipos, mano de obra, techo y producción) las da por escrito el instalador en su contrato",
  servicios: [
    "paneles solares para casas",
    "baterías para la tarde, la noche y los apagones",
    "agregar batería o paneles a un sistema que ya tiene",
    "revisar una cotización que ya le dieron",
    "orientación para no caer en estafas de «paneles gratis»"
  ]
};

export const lista = xs => xs.length > 1 ? xs.slice(0, -1).join(", ") + " y " + xs.at(-1) : (xs[0] || "");

export function saludo(n = NEGOCIO) {
  return `Hola, soy ${n.tecnico}, el asistente de ${n.marca}. Dígame cuánto le llega el recibo de luz y qué compañía tiene, y le explico, sin compromiso, si los paneles solares o una batería le convienen y cuánto se paga en California.`;
}

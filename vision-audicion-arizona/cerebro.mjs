// =====================================================================
//  DATOS DEL NEGOCIO · VISTA Y AUDICIÓN PARA HISPANOS DE ARIZONA (Phoenix y Tucson)
//  Servicio de contacto (intermediación): Andrés orienta sobre la vista y el oído y, con permiso,
//  pasa la solicitud a UNA óptica o centro auditivo colaborador de la zona. No es una clínica.
//  Encargo del panel (03-12-2026): EE. UU. (hispano), Arizona, «Ópticas y audífonos», español latino.
//  >>> Lo que hay que revisar antes de publicar está marcado con PENDIENTE (se ve en la vista previa).
//  Precios, seguros y normas: SOLO conocimiento/resumen-para-andres.md (fuentes en vision-audicion-arizona.md).
// =====================================================================
import { ASISTENTE } from "./asistente.mjs";   // nombre y voz del asistente: se cambian en asistente.json

export const NEGOCIO = {
  pais: "us",                            // español latino de usted, teléfono de 10 dígitos, dólares, legal de EE. UU. (fabrica/plantilla/paises.mjs)
  marca: "Oye y Mira",                   // PENDIENTE: marca provisional (oyeymira.com libre el 03-12-2026; falta la búsqueda oficial en la USPTO y en la Arizona Corporation Commission)
  tecnico: ASISTENTE.nombre,             // nombre del asistente: se cambia SOLO en asistente.json
  tono: ASISTENTE.tono,
  sector: "vista y audición",
  ciudad: "Phoenix",
  provincia: "Arizona",
  comunidad: "Arizona",
  zona: "el área de Phoenix (Phoenix, Maryvale, South Phoenix, Glendale, Mesa, Chandler, Tempe, Avondale y alrededores) y Tucson",   // PENDIENTE: zonas reales que cubran las ópticas y centros auditivos colaboradores
  telefono: "(602) 555-0100",            // PENDIENTE: teléfono real de EE. UU. (p. ej. número de Zadarma de Phoenix)
  telefonoEnlace: "+16025550100",        // PENDIENTE: mismo teléfono en formato internacional
  whatsapp: "16025550100",               // PENDIENTE: WhatsApp real (sin + ni espacios)
  horario: "de lunes a viernes de 9:00 a 18:00 y los sábados de 9:00 a 13:00 (hora de Arizona)",   // PENDIENTE: horario en que se atienden llamadas
  examenVista: {
    precio: "",                          // PENDIENTE: precio del examen en la óptica colaboradora (hasta tenerlo, Andrés da el rango de mercado del conocimiento)
    detalle: "examen completo de la vista con un optometrista con licencia en Arizona, y su receta para lentes"
  },
  pruebaAudicion: {
    precio: "",                          // PENDIENTE: si la prueba de audición es gratis en el centro colaborador (muchos lo hacen; no se dice «gratis» hasta confirmarlo)
    detalle: "prueba de audición con un especialista con licencia en Arizona, que le explica el resultado"
  },
  plazoCita: "normalmente en pocos días; el centro le llama para darle día y hora",   // PENDIENTE: plazos reales de los centros colaboradores
  idiomaCita: "el centro le dice si le atienden en español o con intérprete",          // PENDIENTE: confirmar qué centros atienden en español
  experiencia: "ópticas y centros auditivos con profesionales con licencia en Arizona",   // PENDIENTE: datos reales de los centros colaboradores (no se dice ninguna cifra hasta tenerla)
  garantia: "las garantías y el periodo de prueba de los audífonos o los lentes los da por escrito el centro donde los compre",
  servicios: [
    "examen de la vista",
    "lentes (anteojos) y lentes de contacto",
    "revisión de la vista para personas con diabetes",
    "prueba de audición",
    "audífonos (aparatos para oír)",
    "orientación sobre su seguro: Medicare, Medicare Advantage, AHCCCS y planes de visión"
  ]
};

export const lista = xs => xs.length > 1 ? xs.slice(0, -1).join(", ") + " y " + xs.at(-1) : (xs[0] || "");

export function saludo(n = NEGOCIO) {
  return `Hola, soy ${n.tecnico}, el asistente de ${n.marca}. Cuénteme qué le pasa con la vista o con el oído, o qué necesita, y le explico lo más probable, más o menos cuánto cuesta y qué preguntar a su seguro.`;
}

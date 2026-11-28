// =====================================================================
//  DATOS DEL NEGOCIO · AIRE ACONDICIONADO (Granada capital y área metropolitana)
//  Instalación, reparación, mantenimiento y carga de gas (siempre buscando antes la fuga).
//  Las instrucciones del asistente están en instrucciones.mjs (no se descargan en el móvil del cliente).
//  >>> Lo que hay que revisar antes de publicar está marcado con PENDIENTE (se ve en la vista previa).
//  Lo que dice Andrés sale de conocimiento/resumen-para-andres.md (fuentes en aire-granada.md).
// =====================================================================
import { ASISTENTE } from "./asistente.mjs";   // nombre y voz del asistente: se cambian en asistente.json

export const NEGOCIO = {
  marca: "Grado Justo",                  // PENDIENTE: marca provisional (gradojusto.es y .com libres el 28-11-2026; falta mirar la OEPM y la EUIPO, clases 37 y 11)
  tecnico: ASISTENTE.nombre,             // nombre del asistente: se cambia SOLO en asistente.json
  tono: ASISTENTE.tono,
  sector: "aire acondicionado",
  ciudad: "Granada",
  provincia: "Granada",
  comunidad: "Andalucía",
  zona: "Granada capital y su área metropolitana: Armilla, Maracena, Albolote, Atarfe, Peligros, Pulianas, Jun, La Zubia, Ogíjares, Las Gabias, Churriana, Cájar, Huétor Vega y alrededores",   // PENDIENTE: municipios reales que cubre la empresa
  telefono: "958 00 00 00",              // PENDIENTE: teléfono real
  telefonoEnlace: "+34958000000",        // PENDIENTE: mismo teléfono en formato internacional
  whatsapp: "34600000000",               // PENDIENTE: WhatsApp real (sin + ni espacios)
  horario: "de lunes a viernes de 8:30 a 14:00 y de 16:00 a 19:30, y los sábados de verano por la mañana",   // PENDIENTE: horario real (y si hay guardia en julio y agosto)
  registroFluorados: "",                 // PENDIENTE: n.º de empresa habilitada en gases fluorados (Junta de Andalucía); cuando esté, se enseña en la web
  visita: {
    precio: "60,50 €",                   // PENDIENTE: precio de la visita por avería o mantenimiento que confirme la empresa
    sinIva: "50 € más IVA",
    detalle: "desplazamiento y diagnóstico en tu casa, que se descuentan si reparamos"
  },
  limpieza: "",                          // PENDIENTE: precio propio de la limpieza y revisión de un split (hasta tenerlo, Andrés da el de mercado, unos 100 €, y dice que el precio exacto se lo confirman al llamarle)
  presupuesto: {
    precio: "Gratis",                    // PENDIENTE: confirmar con la empresa que la visita para presupuesto de instalación no se cobra
    detalle: "un técnico mira la habitación, dónde iría la máquina de fuera y por dónde van los tubos, y te da el precio cerrado por escrito"
  },
  urgencias: "por ahora no atendemos urgencias de noche, en fin de semana ni festivos: las visitas van en horario laborable, y los casos con personas mayores, bebés o enfermos con calor pasan delante en la agenda",   // Confirmado por Juan (28-11-2026): por ahora no atiende urgencias
  plazoVisita: "normalmente en dos o tres días laborables; en julio y agosto puede tardar algo más, y si hay personas mayores, bebés o enfermos en casa con calor, antes",   // PENDIENTE: plazos reales de la empresa (y en temporada alta)
  plazoPresupuesto: "en unos dos días laborables después de la visita",   // PENDIENTE: plazo del presupuesto de instalación
  experiencia: "experiencia instalando y reparando aire acondicionado en Granada",   // PENDIENTE: años reales de la empresa (no se dice ninguna cifra hasta tenerla)
  garantia: "garantía de la reparación y de la instalación por escrito, además de la del fabricante del aparato",   // PENDIENTE: años de garantía de la mano de obra que da la empresa
  servicios: [
    "instalación de split, multisplit y conductos",
    "reparación de averías de cualquier marca (no somos servicio oficial de ningún fabricante)",
    "limpieza y mantenimiento",
    "búsqueda y reparación de fugas y carga de gas",
    "cambio de equipos viejos (R-22 incluidos)",
    "bomba de calor para el invierno"
  ]
};

export const lista = xs => xs.length > 1 ? xs.slice(0, -1).join(", ") + " y " + xs.at(-1) : (xs[0] || "");

export function saludo(n = NEGOCIO) {
  return `Hola, soy ${n.tecnico}, el asistente de ${n.marca}. Cuéntame qué le pasa a tu aire o qué habitación quieres enfriar y te digo lo más probable, lo que suele costar y te reservo la visita del técnico.`;
}

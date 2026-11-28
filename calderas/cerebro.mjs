// =====================================================================
//  DATOS DEL NEGOCIO · CALDERAS Y CALEFACCIÓN (Granada capital y área metropolitana)
//  Las instrucciones del asistente están en instrucciones.mjs (no se descargan en el móvil del cliente).
//  >>> Lo que hay que revisar antes de publicar está marcado con PENDIENTE (se ve en la vista previa).
//  Lo que dice Andrés sale de conocimiento/resumen-para-andres.md (fuentes en calderas-granada.md).
//  Preguntas abiertas para el instalador: revision-profesional.md
// =====================================================================
import { ASISTENTE } from "./asistente.mjs";   // nombre y voz del asistente: se cambian en asistente.json

export const NEGOCIO = {
  marca: "Calor a Punto",                // PENDIENTE: marca provisional (calorapunto.es y .com libres el 28-11-2026; falta mirar la OEPM y la EUIPO, clases 37 y 11)
  tecnico: ASISTENTE.nombre,             // nombre del asistente: se cambia SOLO en asistente.json
  tono: ASISTENTE.tono,
  sector: "calderas y calefacción",
  ciudad: "Granada",
  provincia: "Granada",
  comunidad: "Andalucía",
  zona: "Granada capital y su área metropolitana (Armilla, Maracena, Albolote, Atarfe, Peligros, Pulianas, Huétor Vega, La Zubia, Ogíjares, Las Gabias, Churriana de la Vega, Santa Fe y alrededores)",   // PENDIENTE: lista real de municipios que cubre la empresa
  telefono: "958 00 00 00",              // PENDIENTE: teléfono real
  telefonoEnlace: "+34958000000",        // PENDIENTE: mismo teléfono en formato internacional
  whatsapp: "34600000000",               // PENDIENTE: WhatsApp real (sin + ni espacios)
  horario: "de lunes a viernes de 8:30 a 14:00 y de 16:00 a 19:30",   // PENDIENTE: horario real de la empresa (y si atiende sábados o urgencias)
  registroEmpresa: "",                   // PENDIENTE: n.º de empresa instaladora habilitada de gas y de instalaciones térmicas (RITE) en la Junta de Andalucía (cuando esté, se enseña en la web)
  // Visita del técnico: lo que cierra Andrés. Igual que en Reparo: 50 € más IVA, descontables si se repara.
  visita: {
    precio: "60,50 €",                   // PENDIENTE: precio de la visita (50 € más IVA) propuesto; lo confirma Juan
    detalle: "desplazamiento del técnico y diagnóstico de la caldera (son 50 € más IVA, 60,50 € en total); si reparamos, esos 60,50 € se descuentan de la factura"
  },
  plazoVisita: "normalmente en 24 a 48 horas laborables; antes si hay personas mayores, bebés o enfermos sin calefacción",   // PENDIENTE: plazo real de la visita
  urgencias: "por ahora no atendemos urgencias de noche, en fin de semana ni festivos: todas las visitas van en horario laborable, y los casos con personas mayores, bebés o enfermos sin calefacción pasan delante en la agenda",   // Confirmado por Juan (28-11-2026): por ahora no atiende urgencias
  // Precios propios de la empresa. Mientras estén vacíos, Andrés da los rangos de mercado de resumen-para-andres.md como orientativos.
  tarifas: {
    revision: "",                        // PENDIENTE: precio propio de la revisión de caldera de gas con certificado (¿con IVA?)
    mantenimiento: "",                   // PENDIENTE: ¿ofrece contrato de mantenimiento anual? Precio, qué incluye y cómo se da de baja (sin permanencia)
    hora: ""                             // PENDIENTE: precio de la hora de trabajo y si hay mínimo
  },
  presupuestoPrevio: "el precio de la reparación se da antes de hacerla, y por escrito si hay que cambiar piezas",   // PENDIENTE: confirmar con el dueño (en Andalucía el cliente puede pedir presupuesto previo por escrito)
  garantia: "garantía de la reparación por escrito en la factura",   // PENDIENTE: meses de garantía en reparaciones y en instalaciones (Andrés no da plazos hasta tenerlos)
  experiencia: "técnicos de calderas que trabajan a diario en Granada",   // PENDIENTE: años reales de la empresa (no se dice ninguna cifra hasta tenerla)
  servicios: [
    "averías de calderas de gas natural, propano, butano y gasóleo, de todas las marcas",
    "revisión obligatoria de la caldera con certificado",
    "mantenimiento de la calefacción",
    "cambio de caldera por una de condensación",            // PENDIENTE: confirmar que la empresa instala calderas nuevas y si financia
    "calentadores de gas",
    "radiadores, purgado y válvulas termostáticas",
    "termostatos"
  ]
};

export const lista = xs => xs.length > 1 ? xs.slice(0, -1).join(", ") + " y " + xs.at(-1) : (xs[0] || "");

export function saludo(n = NEGOCIO) {
  return `Hola, soy ${n.tecnico}, el asistente de ${n.marca}. Si huele a gas, sal de casa y llama desde fuera al 900 750 750 o al 112. Si no, cuéntame qué hace tu caldera y te mando al técnico.`;
}

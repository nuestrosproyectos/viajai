// =====================================================================
//  WEB DE VISTA Y AUDICIÓN · Arizona (Phoenix y Tucson), para hispanos, en español latino de usted.
//  Lo que la hace distinta (textos, situaciones, solicitud, lo que hay que llevar, fotos, letras y
//  destinos). El resto sale de fabrica/plantilla/ (con el país "us": teléfono, idioma y legal de EE. UU.).
//  Después de cambiar algo:  node fabrica/construir.mjs vision-audicion-arizona
//  Textos: estudio/estudio-marca-diseno.md. Precios, seguros y normas: SOLO
//  conocimiento/resumen-para-andres.md (si el estudio dice otra cosa, manda el conocimiento).
//  Servicio de contacto: nunca «nuestro equipo», «nuestra clínica» ni «nuestros doctores».
// =====================================================================
import { lista } from "./cerebro.mjs";
const may = t => t.charAt(0).toUpperCase() + t.slice(1);

export default function web(N) {
  const EV = N.examenVista, PA = N.pruebaAudicion;
  const precioVista = EV.precio || "según el centro";
  const precioOido = PA.precio || "según el centro";
  return {
    id: "vision-audicion-arizona",
    tituloPagina: `Examen de la vista y prueba de audición en español en Phoenix y Tucson · ${N.marca}`,
    descripcion: `¿Le cuesta ver de cerca o seguir la plática? Hable en español con ${N.tecnico}, nuestro asistente: le orienta, le dice más o menos cuánto cuesta y qué preguntar a su seguro, y le pone en contacto con una óptica o un centro auditivo cerca de usted.`,
    og: { titulo: `${N.marca} · Vista y audición en español en Arizona`, descripcion: "Examen de la vista, lentes, prueba de audición y audífonos, explicados en español y sin prisas. Un solo centro, el que usted autorice.", imagen: "media/compartir.jpg" },
    colorTema: "#F4F6F8",
    icono: "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%231F3A5F'/%3E%3Ccircle cx='12' cy='16' r='5' fill='none' stroke='%23fff' stroke-width='2.6'/%3E%3Cpath d='M20 10c3 2 3 10 0 12M24 7c5 4 5 14 0 18' fill='none' stroke='%23F28BB6' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E",
    // logotipo: una lente (vista) y dos arcos de sonido (oído), en blanco y buganvilla
    logo: '<circle cx="12" cy="16" r="5" stroke="#FFFFFF" stroke-width="2.6"/><path d="M20 10c3 2 3 10 0 12M24 7c5 4 5 14 0 18" stroke="#F28BB6" stroke-width="2.4" stroke-linecap="round"/>',
    fuentes: [
      { familia: "Libre Franklin", archivo: "fuentes/libre-franklin.woff2", pesos: "100 900" },
      { familia: "Lexend", archivo: "fuentes/lexend.woff2", pesos: "100 900", primero: true }
    ],
    textos: {
      previa: "Vista previa · <b>marca, teléfono y centros colaboradores provisionales</b>",
      subtituloLogo: `<span class="solo-ordenador">Vista y audición en español · </span>Phoenix y Tucson`,
      sobretitulo: "Vista y audición · todo en español · Phoenix y Tucson",
      urgencia: null,
      titularFijo: "Vea mejor y oiga mejor,", titularAria: "Vea mejor y oiga mejor, con alguien que le explica todo en español",
      gira: ["en español", "sin prisas", "con su familia", "sabiendo el costo"],
      entrada: `${N.tecnico}, nuestro asistente con inteligencia artificial, le orienta sobre su vista o su oído, le dice más o menos cuánto cuesta y qué preguntar a su seguro y, si usted quiere, le pone en contacto con una óptica o un centro auditivo de confianza cerca de usted.`,
      precioLinea: "<span>No le pedimos número de Seguro Social ni papeles.</span> <span>Sus datos van a <b>un solo centro</b>, y solo si usted dice que sí.</span>",
      asistenteQuien: "Asistente con inteligencia artificial. Habla español y también inglés.",
      asistenteSaludo: "Cuénteme qué le pasa con la vista o con el oído: le explico lo más probable, más o menos cuánto cuesta y qué preguntar a su seguro.",
      asistenteNota: `<span data-n="tecnico">${N.tecnico}</span> es un asistente con inteligencia artificial, no es médico, optometrista ni audiólogo. El examen y la prueba los hace siempre un profesional con licencia en Arizona.`,
      llamame: "¿Prefiere que le llamen? Deje su teléfono ›",
      confianza: [
        ["documento", "<b>Todo en español y sin prisas</b>: pregunte lo que quiera, las veces que quiera"],
        ["escudo", "<b>Un solo centro</b>, el que usted autorice: no le van a llamar diez empresas"],
        ["herramienta", "<b>Sabrá el costo antes de ir</b> y qué preguntar a su seguro"]
      ],
      situaciones: {
        antetitulo: "Cuéntenos qué le pasa", titulo: "¿Qué necesita <em>hoy</em>?",
        bajada: `Toque lo suyo y <span data-n="tecnico">${N.tecnico}</span> le explica lo más probable, cuánto cuesta más o menos y qué examen necesita.`,
        despues: `<div class="va-cajas">
      <div class="zona-caja va-seguro" id="seguroCaja"><b>¿Lo paga mi seguro?</b>
        <ul>
          <li><b>Medicare Original</b> no cubre el examen de rutina de la vista, los lentes ni los audífonos (aparatos para oír).</li>
          <li><b>Medicare Advantage</b>: muchos planes incluyen un examen al año y una parte de los lentes o los audífonos. Pregunte a su plan.</li>
          <li><b>AHCCCS</b>: a los menores de 21 años les cubre la vista y el oído; a los adultos, por lo general, no.</li>
          <li><b>Planes de visión</b> (como VSP o EyeMed): suelen cubrir el examen y una parte de los lentes.</li>
        </ul>
        <p>${N.tecnico} le ayuda a saber qué preguntar a su plan. Lo que cubre de verdad se lo confirma su seguro.</p></div>
      <div class="zona-caja va-familia" id="familiaCaja"><b>¿Lo pide para su mamá o su papá?</b>
        <p>Puede hablar usted con ${N.tecnico} y pedir la cita para su familiar. Solo necesitamos que su familiar esté de acuerdo y un teléfono donde llamar.</p>
        <p>Muchos centros dejan entrar a un familiar a la consulta: ayuda a recordar lo que dicen y a decidir juntos.</p></div>
    </div>`
      },
      zona: { titulo: "Dónde le ayudamos", texto: "En " + N.zona + "." },
      datos: { id: "precios-orientativos", antetitulo: "Lo que cuesta, más o menos", titulo: "Sepa el costo <em>antes</em> de ir." },
      como: {
        antetitulo: "Así funciona", titulo: "Tres pasos y su cita, <em>en español</em>.",
        pasos: [
          [`Platique con ${N.tecnico}`, "Cuéntele qué le pasa con la vista o con el oído. Le explica qué examen necesita, cuánto cuesta más o menos y qué preguntar sobre su seguro. Por voz o por escrito."],
          ["Usted elige y autoriza", "Solo si usted dice que sí, le pasamos sus datos a una óptica o un centro auditivo de su zona, y a nadie más."],
          ["Le llaman para darle la cita", "A la hora que usted prefiera, por llamada o por mensaje de texto. El examen o la prueba los hace un profesional con licencia en Arizona."]
        ]
      },
      precios: {
        antetitulo: "Sin sorpresas", titulo: "Sepa lo que paga <em>antes</em> de decidir.",
        cifra: "$0",
        tarifa: "Usar esta web y hablar con Andrés", detalle: "Es gratis para usted. El precio del examen, la prueba, los lentes o los audífonos pregúntelo al centro antes de la cita.",
        descuento: "Sin número de Seguro Social ni papeles",
        lista: [
          "<b>Precio por par</b>: muchos anuncios ponen el precio de un solo audífono. Pregunte siempre cuánto cuestan los dos.",
          "<b>El «gratis», con su condición</b>: si algo es gratis solo comprando otra cosa, se lo decimos en la misma frase.",
          "<b>Su receta es suya</b>: después del examen, la ley le da derecho a llevarse su receta de lentes y comprarlos donde quiera.",
          "<b>Sin llamadas por sorpresa</b>: usted elige si le llaman o le escriben, y a qué hora.",
          `<b>${may(N.garantia)}.</b>`
        ]
      },
      preguntas: { antetitulo: "Preguntas frecuentes", titulo: "Lo que más nos <em>preguntan</em>." },
      contacto: {
        titulo: "¿Prefiere que <em>le llamen</em>?",
        texto: `Deje su teléfono y le llamamos (<span id="horarioTxt">${N.horario}</span>). O llámenos usted:`,
        form: "Que me llamen", queNecesitas: "¿Qué necesita? (opcional)", ejemplo: "Examen de la vista, no oigo bien la tele…",
        legal: "Usaremos su teléfono solo para atender su consulta.", ok: "Le llamamos en el horario de atención."
      },
      panel: { texto: `Las citas que registra ${N.tecnico} y las peticiones de llamada aparecen aquí al momento.`, columnas: ["Qué necesita", "Ciudad, seguro y cuándo"] },
      pie: {
        descripcion: "Servicio de contacto en español para la vista y la audición en el área de Phoenix y en Tucson (Arizona). No somos una óptica ni una clínica. No le pedimos número de Seguro Social ni papeles.",
        aviso: `${N.tecnico} es un sistema de inteligencia artificial; puede equivocarse y no da diagnósticos. Los precios y coberturas que da son orientativos. Si pierde la vista o el oído de repente, o tiene dolor fuerte en un ojo, vaya a urgencias o llame al 911.`,
        horario: "Atendemos llamadas " + N.horario + `. ${N.tecnico}, a cualquier hora.`
      },
      horarioFranja: may(N.horario),
      escenario: { pequeño: "Solicitud de cita", aria: "Su solicitud de cita" },
      fases: ["Su caso", "Lo que conviene", "Cita", "Sus datos", "Listo"],
      botonEnviar: "Sí, está bien: pedir mi cita",
      botonCita: "Quiero pedir mi cita",
      convNota: `<span data-n="tecnico">${N.tecnico}</span> es un asistente con inteligencia artificial. Orienta; no da diagnósticos. Si es una emergencia, llame al 911.`,
      fotoAria: "Enviar una foto de su receta, de sus lentes o de la tarjeta del seguro (sin números de la tarjeta)",
      chips: ["Quiero un examen de la vista", "No oigo bien la tele", "¿Cuánto cuestan unos audífonos?", "¿Medicare me lo paga?"],
      orientacion: "Lo que le conviene: ",
      escEstado: { rellenando: "Se llena mientras usted habla", lista: "Lista: confírmela y le llaman", enviada: "Solicitud enviada" },
      waInicial: "Hola, tengo una pregunta sobre la vista o la audición. ¿Me pueden ayudar en español?",
      waAviso: { principal: "una cita", llamada: "que me llamen" },
      trasLlamada: "Sus datos siguen en «Su solicitud»: si está todo bien, toque «pedir mi cita»."
    },
    fotos: {
      portada: { src: "media/portada.jpg", alt: "Abuela latina sonriendo al aire libre con su nieta pequeña en brazos", ancho: 1440, alto: 960 },
      trabajo: [
        { src: "media/vista.jpg", alt: "Una profesional ajusta una montura de prueba a un hombre durante un examen de la vista", pie: "El examen de la vista lo hace un optometrista con licencia: y su receta es suya.", ancho: 1400, alto: 1050 },
        // PENDIENTE: foto de audición (en Pexels solo hay implantes cocleares o auriculares; mejor una propia del centro colaborador)
        { src: "media/familia.jpg", alt: "Familia de tres generaciones comiendo y platicando en la mesa", pie: "Si le cuesta seguir la plática en la mesa, es buen momento para una prueba de audición.", ancho: 1400, alto: 934 }
      ]
    },
    iconos: {
      examen: '<path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="6"/>',
      leer: '<rect x="12" y="4" width="24" height="40" rx="4"/><path d="M18 14h12M18 20h12M18 26h8"/><circle cx="17" cy="35" r="5"/><circle cx="31" cy="35" r="5"/><path d="M22 35h4"/>',
      lentes: '<circle cx="13" cy="26" r="8"/><circle cx="35" cy="26" r="8"/><path d="M21 26h6M5 24 3 16M43 24l2-8"/>',
      contacto: '<path d="M10 30c0-9 6-16 14-16s14 7 14 16"/><path d="M10 30c4 3 9 4 14 4s10-1 14-4"/><circle cx="24" cy="40" r="3"/>',
      diabetes: '<path d="M24 6s-12 14-12 22a12 12 0 0 0 24 0C36 20 24 6 24 6z"/><path d="M18 30h12M24 24v12"/>',
      oigo: '<path d="M16 34c-3-3-5-7-5-12a13 13 0 0 1 26 0c0 6-4 8-6 11s-2 9-8 9c-3 0-5-2-5-4"/><path d="M19 22a5 5 0 0 1 10 0c0 3-3 4-3 6"/>',
      prueba: '<path d="M10 22a14 14 0 0 1 28 0"/><rect x="6" y="22" width="8" height="14" rx="3"/><rect x="34" y="22" width="8" height="14" rx="3"/><path d="M14 42h20"/>',
      aparatos: '<path d="M20 8c-6 0-10 5-10 11 0 7 5 9 5 15a6 6 0 0 0 12 0"/><circle cx="31" cy="35" r="5"/><path d="M36 12c3 3 3 9 0 12M41 8c5 5 5 15 0 20"/>',
      familiar: '<circle cx="16" cy="14" r="6"/><circle cx="34" cy="18" r="5"/><path d="M5 42c0-8 5-14 11-14s11 6 11 14M26 42c0-6 3-11 8-11s9 5 9 11"/>'
    },
    situaciones: [
      ["examen", "Examen de la vista", "Quiero hacerme un examen de la vista"],
      ["leer", "No veo bien de cerca", "Me cuesta leer el celular o la letra chiquita"],
      ["lentes", "Lentes nuevos", "Necesito lentes (anteojos) nuevos o cambiar la graduación"],
      ["contacto", "Lentes de contacto", "Quiero lentes de contacto o renovar la receta"],
      ["diabetes", "Tengo diabetes", "Tengo diabetes y me toca revisar la vista"],
      ["oigo", "No oigo bien", "Me cuesta oír la televisión o seguir la plática"],
      ["prueba", "Prueba de audición", "Quiero hacerme una prueba de audición"],
      ["aparatos", "Audífonos (aparatos para oír)", "Quiero saber de audífonos y cuánto cuestan"],
      ["familiar", "Es para un familiar", "Lo pido para mi mamá, mi papá u otro familiar"]
    ],

    campos: [
      { id: "servicio", etiqueta: "Qué necesita", corto: "Necesita", visible: true, ancho: true, grupo: "caso", lista: ["Examen de la vista", "Lentes nuevos", "Lentes de contacto", "Revisión de la vista por diabetes", "Prueba de audición", "Audífonos (aparatos para oír)"] },
      { id: "paraquien", etiqueta: "Para quién", corto: "Para", visible: true, grupo: "caso", lista: ["Para mí", "Para un familiar"] },
      { id: "detalle", etiqueta: "Qué le pasa", corto: "Detalle", visible: true, grupo: "caso", placeholder: "No veo de cerca, no oigo la tele…" },
      { id: "seguro", etiqueta: "Seguro", corto: "Seguro", visible: true, grupo: "caso", lista: ["Medicare Original", "Medicare Advantage", "AHCCCS", "Plan de visión (VSP, EyeMed…)", "Seguro del trabajo", "Sin seguro", "No lo sé"] },
      { id: "nombre", etiqueta: "Nombre", visible: true, autocomplete: "given-name" },
      { id: "telefono", etiqueta: "Teléfono", visible: true, tipo: "tel" },
      { id: "municipio", etiqueta: "Ciudad o código postal", corto: "Ciudad", visible: true, autocomplete: "address-level2", placeholder: "Phoenix, Mesa, Tucson, 85033…" },
      { id: "idioma", etiqueta: "Idioma de la cita", corto: "Idioma", lista: ["Español", "Inglés", "Con intérprete"] },
      { id: "franja", etiqueta: "Cómo y cuándo le contactan", corto: "Contacto", visible: true, placeholder: "Llamada o mensaje; mañanas, tardes, sábado…", ancho: true },
      { id: "inicio", oculto: true }
    ],
    obligatorios: [["telefono", "teléfono"], ["nombre", "nombre"], ["servicio", "qué necesita"], ["municipio", "ciudad o código postal"]],
    campoResumen: "servicio",
    tipoPrincipal: "cita",
    resumenAviso: [["servicio", ""], ["paraquien", ""], ["detalle", ""]],
    panelLugar: ["municipio", "seguro", "franja"],
    panelExtra: ["detalle", "seguro", "idioma"],

    preparar: {
      titulo: "Lleve a su cita",
      nota: "Se ajusta a su caso mientras habla. Nada es obligatorio, pero ayuda al profesional.",
      reglas: [
        { doc: ["Su tarjeta del seguro, si tiene", "Medicare, su plan Medicare Advantage, AHCCCS o su plan de visión. Nunca la mande por aquí con sus números."] },
        { campos: ["servicio", "detalle"], re: "vista|lente|anteojo|examen|leer|cerca|lejos|contact|diabet|ojo", doc: ["Sus lentes actuales", "Los de ver de lejos, los de leer y los de contacto, aunque ya no le sirvan."] },
        { campos: ["servicio", "detalle"], re: "contact", doc: ["La caja o el blíster de sus lentes de contacto", "Ahí viene la marca y la graduación que usa ahora."] },
        { campos: ["servicio", "detalle"], re: "diabet|azucar|presion|medic", doc: ["La lista de sus medicinas", "Y si tiene diabetes, su última cifra de azúcar (A1c) si la sabe."] },
        { campos: ["servicio", "detalle"], re: "oido|oir|oigo|audic|audif|aparato|sordo|tele|platica|zumb", doc: ["Un familiar que le acompañe", "Ayuda en la prueba de audición: una voz conocida y alguien que recuerde lo que le explican."] },
        { campos: ["servicio", "detalle"], re: "audif|aparato", doc: ["Sus audífonos actuales, si tiene", "Y lo que le molesta de ellos."] },
        { campos: ["paraquien"], re: "familiar", doc: ["Que su familiar esté de acuerdo", "Y un teléfono donde le contesten para darle la cita."] }
      ]
    },

    destinos: {
      precios: { sel: "#precios-orientativos .envol", titulo: "Lo que cuesta, más o menos", bloque: true, texto: "Precios de mercado orientativos en Arizona. El precio exacto pregúntelo al centro antes de la cita." },
      orientativos: "precios", cuanto: "precios", audifonos: "precios", examen: "precios",
      seguro: { sel: "#seguroCaja", titulo: "¿Lo paga mi seguro?", texto: "Medicare Original no cubre lo de rutina; muchos planes Medicare Advantage sí, en parte. AHCCCS cubre a menores de 21. Lo exacto se lo dice su plan." },
      medicare: "seguro", ahcccs: "seguro",
      familia: { sel: "#familiaCaja", titulo: "Para un familiar", texto: "Puede pedir la cita para su mamá o su papá. Que su familiar esté de acuerdo y un teléfono donde llamar." },
      familiar: "familia",
      como: { sel: ".pasos", titulo: "Cómo funciona", texto: `Platica con ${N.tecnico}, usted autoriza y un solo centro le llama para darle la cita.` },
      permiso: { sel: ".pasos", titulo: "Un solo centro", texto: "Sus datos van a una sola óptica o centro auditivo, y solo si usted dice que sí." },
      gratis: { sel: ".tarifa", titulo: "Usar la web es gratis", texto: "Hablar con Andrés no cuesta nada. El precio del examen o de la prueba pregúntelo al centro antes de la cita." },
      zona: { sel: "#zonaCaja", titulo: "Dónde le ayudamos", texto: "En " + N.zona + "." },
      situaciones: { sel: "#listaAparatos", titulo: "Le ayudamos con", texto: may(lista(N.servicios.slice(0, 5))) + "." },
      contacto: { solicitud: true }, llamada: { solicitud: true }, formulario: { solicitud: true }, preparar: { solicitud: true }
    },

    final: {
      principal: { titulo: "¡Listo! Cita pedida", pasos: ["La óptica o el centro auditivo le llama o le escribe, como usted prefirió, para darle día y hora.", "Lleve su tarjeta del seguro y sus lentes o audífonos actuales.", "El profesional le explica el resultado y el precio antes de comprar nada."] },
      llamada: { titulo: "¡Listo! Le llamamos", pasos: ["Le llamamos " + N.horario + "."] }
    },
    revelar: [],
    legal: {
      emergencia: "Si pierde la vista o el oído de repente, ve destellos o una cortina oscura, tiene un golpe o un producto químico en el ojo, o dolor fuerte en un ojo con náuseas, no espere a una cita: vaya a urgencias o llame al 911.",
      actividad: "es un servicio en español que orienta a hispanos de Arizona sobre su vista y su audición y, con su permiso, les pone en contacto con una óptica o un centro auditivo de su zona. Los exámenes, las pruebas, las recetas y la venta de lentes o audífonos los hace siempre ese centro, con profesionales con licencia en Arizona.",
      cesion: "una óptica o un centro auditivo de su zona en Arizona",   // intermediación: a quién pasamos la solicitud, con su permiso (PENDIENTE: nombrar el centro concreto cuando lo haya)
      orienta: "Le orienta de forma general (qué examen o prueba necesita, precios de mercado orientativos y qué preguntar a su seguro) y organiza el contacto con el centro.",
      decide: "el diagnóstico, la graduación, si necesita audífonos y el precio los decide siempre un profesional con licencia después de examinarle",
      precios: ["Usar la web y hablar con el asistente es gratis.", "Los precios de mercado que da el asistente son orientativos; el precio vinculante es el que le dé el centro por escrito.", "Lo que cubre su seguro lo confirma su seguro, no el asistente."],
      datosCaso: "lo que le pasa con la vista o el oído, si es para usted o para un familiar, su tipo de seguro (sin números), su ciudad o código postal, el idioma en que quiere la cita y cómo prefiere que le contacten",
      cita: "una cita",
      conserva: ""
    },
    schema: { tipo: "LocalBusiness", descripcion: "Servicio de contacto en español para exámenes de la vista y pruebas de audición en Phoenix y Tucson (Arizona).", area: "Phoenix y Tucson, Arizona", precio: "$", horas: ["Mo-Fr 09:00-18:00", "Sa 09:00-13:00"] }
  };
}

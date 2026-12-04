// =====================================================================
//  WEB DE PANELES SOLARES Y BATERÍAS · California, para propietarios hispanos, en español latino de usted.
//  Cierra con la CITA DE ESTUDIO con un instalador con licencia (lo que más se paga). País "us".
//  Después de cambiar algo:  node fabrica/construir.mjs placas-california
//  Textos: estudio/estudio-marca-diseno.md. Precios, incentivos y normas: SOLO
//  conocimiento/resumen-para-andres.md (si el estudio dice otra cosa, manda el conocimiento).
//  Prohibido en toda la web: «gratis», «$0» en grande, «programa del gobierno», cuentas atrás, ahorros prometidos.
// =====================================================================
import { lista } from "./cerebro.mjs";
const may = t => t.charAt(0).toUpperCase() + t.slice(1);

export default function web(N) {
  const E = N.estudio;
  return {
    id: "placas-california",
    tituloPagina: `Paneles solares y baterías en California, explicados en español · ${N.marca}`,
    descripcion: `¿Le llega muy alto el recibo de luz? Hable en español con ${N.tecnico}: le explica cuánto se paga en California por paneles solares y baterías, qué preguntar antes de firmar y, si usted quiere, le consigue una cita de estudio con un instalador con licencia.`,
    og: { titulo: `${N.marca} · Paneles solares en español en California`, descripcion: "Paneles solares y baterías, explicados en español y sin cuentos. Un solo instalador con licencia, el que usted autorice.", imagen: "media/compartir.jpg" },
    colorTema: "#F1F2F0",
    icono: "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%232B3038'/%3E%3Cpath d='M5 21h22' stroke='%23F2A33A' stroke-width='2.6' stroke-linecap='round'/%3E%3Cpath d='M9 21a7 7 0 0 1 14 0' fill='none' stroke='%23fff' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E",
    // logotipo: el sol justo en el horizonte («parejo»: a ras), en blanco sobre una línea amapola
    logo: '<path d="M5 21h22" stroke="#F2A33A" stroke-width="2.6" stroke-linecap="round"/><path d="M9 21a7 7 0 0 1 14 0" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>',
    fuentes: [
      { familia: "Overpass", archivo: "fuentes/overpass.woff2", pesos: "100 900" },
      { familia: "Albert Sans", archivo: "fuentes/albert-sans.woff2", pesos: "100 900", primero: true }
    ],
    textos: {
      previa: "Vista previa · <b>marca, teléfono e instaladores colaboradores provisionales</b>",
      subtituloLogo: `<span class="solo-ordenador">Paneles solares y baterías en español · </span>California`,
      sobretitulo: "Paneles solares y baterías · en español · California",
      urgencia: null,
      titularFijo: "Paneles solares,", titularAria: "Paneles solares, explicados en español y sin cuentos",
      gira: ["en español", "sin cuentos", "sin presiones", "con números claros"],
      entrada: `${N.tecnico}, nuestro asistente con inteligencia artificial, le explica cuánto se paga en California por los paneles y la batería, si le convienen y qué preguntar antes de firmar. Si usted quiere, le consigue una cita de estudio con un instalador con licencia cerca de su casa.`,
      precioLinea: "<span>No somos del gobierno y <b>no hay paneles gratis</b>: aquí se lo decimos claro.</span> <span>Sus datos van a <b>un solo instalador</b>, y solo si usted dice que sí.</span>",
      asistenteQuien: "Asistente con inteligencia artificial. Habla español y también inglés.",
      asistenteSaludo: "Dígame cuánto le llega el recibo de luz y qué compañía tiene, y le explico si los paneles o una batería le convienen.",
      asistenteNota: `<span data-n="tecnico">${N.tecnico}</span> es un asistente con inteligencia artificial, no es un vendedor. No da cotizaciones ni promete ahorros: el instalador con licencia le da la cotización por escrito.`,
      llamame: "¿Prefiere que le llamen? Deje su teléfono ›",
      confianza: [
        ["documento", "<b>Todo en español y sin presiones</b>: nadie le va a pedir que firme hoy"],
        ["escudo", "<b>Un solo instalador con licencia</b>, el que usted autorice: no le llamarán diez empresas"],
        ["herramienta", "<b>Los números claros antes de la cita</b>: precios de California, batería y cómo pagarlo"]
      ],
      situaciones: {
        antetitulo: "Cuéntenos su caso", titulo: "¿Qué quiere <em>saber</em>?",
        bajada: `Toque lo suyo y <span data-n="tecnico">${N.tecnico}</span> le explica lo que se paga en California, si le conviene y qué preguntar.`,
        despues: `<div class="va-cajas">
      <div class="zona-caja va-seguro" id="estafaCaja"><b>Cuidado con los «paneles gratis»</b>
        <ul>
          <li>No hay un programa del gobierno que regale paneles a todos. Si se lo dicen en la puerta, desconfíe.</li>
          <li>El crédito federal del 30 % para el dueño de la casa <b>se acabó</b>: si se lo prometen para un sistema nuevo, no es verdad.</li>
          <li>Antes de firmar le tienen que dar la Guía de Protección al Consumidor de la CPUC, en español si la pide.</li>
          <li>Si firma en su casa, tiene 3 días hábiles para cancelar (5 si tiene 65 años o más). Nunca pague todo por adelantado.</li>
        </ul>
        <p>Compruebe siempre la licencia del instalador en la CSLB: 800-321-2752.</p></div>
      <div class="zona-caja va-familia" id="bateriaCaja"><b>¿Por qué hoy casi todos ponen batería?</b>
        <p>Desde 2023, con Edison, PG&E y SDG&E, la luz que le sobra al mediodía se la pagan muy poco. La batería la guarda para la tarde y la noche, cuando la luz es más cara.</p>
        <p>Por eso unas 3 de cada 4 instalaciones nuevas en California llevan batería. Si su luz es del DWP u otra municipal, las reglas son otras: el instalador se las confirma.</p></div>
    </div>`
      },
      zona: { titulo: "Dónde le ayudamos", texto: "En " + N.zona + "." },
      datos: { id: "precios-orientativos", antetitulo: "Lo que se paga en California", titulo: "Los números, <em>antes</em> de la cita." },
      como: {
        antetitulo: "Así funciona", titulo: "Tres pasos y su estudio, <em>en español</em>.",
        pasos: [
          [`Platique con ${N.tecnico}`, "Dígale su código postal, su compañía de luz y cuánto le llega el recibo. Le explica cuánto se paga más o menos en California, si una batería le conviene y qué preguntar."],
          ["Usted elige y autoriza", "Le proponemos un instalador con licencia cerca de su casa. Solo si usted dice que sí, le pasamos sus datos a ese instalador, y a nadie más."],
          ["El instalador hace el estudio", "Revisa su techo, su panel eléctrico y sus recibos, y le da una cotización por escrito. Usted decide con calma, con su familia. No tiene que firmar nada ese día."]
        ]
      },
      precios: {
        antetitulo: "Sin cuentos", titulo: "Lo que debe saber <em>antes</em> de firmar.",
        cifra: "3–5",
        tarifa: "Días hábiles para cancelar", detalle: "Si firma un contrato de paneles en su casa, tiene 3 días hábiles para cancelarlo por escrito; 5 si tiene 65 años o más.",
        descuento: "Anticipo máximo: $1,000 o el 10 %, lo que sea menos",
        lista: [
          "<b>Pida el precio de contado</b> aunque vaya a financiar: así ve si el préstamo lleva comisión escondida.",
          "<b>En arrendamiento o PPA</b>, mire si la cuota sube cada año y qué pasa si vende la casa.",
          "<b>Nadie le puede prometer el recibo en cero</b>: queda un cargo fijo de la compañía de luz de unos $24 al mes.",
          "<b>No encienda el sistema</b> hasta que la compañía de luz le dé el permiso por escrito.",
          `<b>${may(N.garantia)}.</b>`
        ]
      },
      preguntas: { antetitulo: "Preguntas frecuentes", titulo: "Lo que más nos <em>preguntan</em>." },
      contacto: {
        titulo: "¿Prefiere que <em>le llamen</em>?",
        texto: `Deje su teléfono y le llamamos (<span id="horarioTxt">${N.horario}</span>). O llámenos usted:`,
        form: "Que me llamen", queNecesitas: "¿Qué le interesa? (opcional)", ejemplo: "Paneles, batería, revisar una cotización…",
        legal: "Usaremos su teléfono solo para atender su consulta.", ok: "Le llamamos en el horario de atención."
      },
      panel: { texto: `Las citas que concierta ${N.tecnico} y las peticiones de llamada aparecen aquí al momento.`, columnas: ["Qué le interesa", "Ciudad, compañía y cuándo"] },
      pie: {
        descripcion: "Servicio de contacto en español para paneles solares y baterías en California. No somos instaladores ni somos del gobierno, y no damos cotizaciones: le ponemos en contacto con un instalador con licencia CSLB.",
        aviso: `${N.tecnico} es un sistema de inteligencia artificial; puede equivocarse. Los precios que da son orientativos, de mercado, y no promete ahorros: la cotización y el ahorro estimado se los da el instalador por escrito.`,
        horario: "Atendemos llamadas " + N.horario + `. ${N.tecnico}, a cualquier hora.`
      },
      horarioFranja: may(N.horario),
      escenario: { pequeño: "Solicitud de cita de estudio", aria: "Su solicitud de cita de estudio" },
      fases: ["Su caso", "Los números", "Cita", "Sus datos", "Listo"],
      botonEnviar: "Sí, está bien: pedir mi cita de estudio",
      botonCita: "Quiero pedir mi cita de estudio",
      convNota: `<span data-n="tecnico">${N.tecnico}</span> es un asistente con inteligencia artificial. Orienta; no vende ni da cotizaciones.`,
      fotoAria: "Enviar una foto de su recibo de luz (tape el número de cuenta) o de su techo",
      chips: ["Mi recibo de luz es muy alto", "¿Cuánto cuestan los paneles?", "¿Me conviene una batería?", "Me dijeron que es gratis"],
      orientacion: "Lo que le conviene: ",
      escEstado: { rellenando: "Se llena mientras usted habla", lista: "Lista: confírmela y le llaman", enviada: "Solicitud enviada" },
      waInicial: "Hola, tengo una pregunta sobre paneles solares. ¿Me pueden ayudar en español?",
      waAviso: { principal: "una cita de estudio", llamada: "que me llamen" },
      trasLlamada: "Sus datos siguen en «Su solicitud»: si está todo bien, toque «pedir mi cita de estudio»."
    },
    fotos: {
      portada: { src: "media/portada.jpg", alt: "Techo de teja con paneles solares y buganvilla en flor, con las colinas de California detrás", ancho: 1440, alto: 960 },
      trabajo: [
        { src: "media/tejado.jpg", alt: "Un instalador con arnés trabaja sobre el techo de una casa con paneles solares", pie: "Un instalador con licencia revisa su techo, sus recibos y su panel eléctrico antes de darle la cotización.", ancho: 1400, alto: 1050 },
        // PENDIENTE: fotos de iStock/Envato (familia latina con paneles, la cita en la cocina, instaladores, batería); ver fabrica/compradores/FOTOS-ISTOCK.md
      ]
    },
    iconos: {
      recibo: '<rect x="10" y="4" width="28" height="40" rx="3"/><path d="M16 14h16M16 21h16M16 28h10"/><path d="M30 36h4"/>',
      paneles: '<path d="M6 34 14 14h28l-8 20z"/><path d="M10 24h30M20 14l-4 20M30 14l-4 20"/><path d="M24 34v8M18 42h12"/>',
      bateria: '<rect x="12" y="8" width="24" height="36" rx="3"/><path d="M20 4h8"/><path d="M26 16l-6 10h8l-6 10"/>',
      tengo: '<path d="M6 30 12 16h22l-6 14z"/><path d="M9 23h22"/><rect x="34" y="26" width="10" height="16" rx="2"/><path d="M39 22v-4"/>',
      cotizacion: '<rect x="8" y="6" width="26" height="36" rx="3"/><path d="M14 16h14M14 23h14M14 30h8"/><circle cx="34" cy="34" r="7"/><path d="M39 39l5 5"/>',
      puerta: '<rect x="12" y="6" width="22" height="38" rx="2"/><circle cx="29" cy="26" r="1.6"/><path d="M38 14l6-4M38 22h7M38 30l6 4"/>',
      carro: '<path d="M6 30l4-10h24l6 10v8H6z"/><circle cx="13" cy="38" r="4"/><circle cx="33" cy="38" r="4"/><path d="M24 8l-4 7h6l-4 7"/>',
      techo: '<path d="M4 24 24 8l20 16"/><path d="M10 20v20h28V20"/><path d="M20 40V30h8v10"/>',
      familiar: '<circle cx="16" cy="14" r="6"/><circle cx="34" cy="18" r="5"/><path d="M5 42c0-8 5-14 11-14s11 6 11 14M26 42c0-6 3-11 8-11s9 5 9 11"/>'
    },
    situaciones: [
      ["recibo", "Mi recibo de luz es muy alto", "El recibo de luz me llega muy alto, sobre todo en verano"],
      ["paneles", "Quiero paneles solares", "Quiero saber si me convienen los paneles solares y cuánto cuestan"],
      ["bateria", "Quiero una batería", "Quiero una batería para la tarde y la noche o para los apagones"],
      ["tengo", "Ya tengo paneles", "Ya tengo paneles y quiero agregar una batería o más paneles"],
      ["cotizacion", "Me dieron una cotización", "Ya me dieron una cotización y quiero saber si está bien"],
      ["puerta", "Vino un vendedor a mi casa", "Vino un vendedor y me dijo que era un programa del gobierno o que era gratis"],
      ["carro", "Tengo o quiero un carro eléctrico", "Tengo o voy a comprar un carro eléctrico y quiero cargarlo con el sol"],
      ["techo", "¿Mi techo sirve?", "No sé si mi techo sirve o si hay que cambiarlo antes"],
      ["familiar", "Es para mis papás", "Lo estoy viendo para mis papás u otro familiar"]
    ],

    campos: [
      { id: "interes", etiqueta: "Qué le interesa", corto: "Interés", visible: true, ancho: true, grupo: "caso", lista: ["Paneles solares", "Paneles y batería", "Solo batería", "Agregar a lo que ya tengo", "Revisar una cotización"] },
      { id: "dueno", etiqueta: "¿Es dueño de la casa?", corto: "Dueño", visible: true, grupo: "caso", lista: ["Sí, es mía", "Es de mi familia", "Rento"] },
      { id: "compania", etiqueta: "Compañía de luz", corto: "Compañía", visible: true, grupo: "caso", lista: ["Edison (SCE)", "PG&E", "SDG&E", "DWP (Los Ángeles)", "Otra"] },
      { id: "recibo", etiqueta: "Cuánto paga de luz al mes", corto: "Recibo", visible: true, grupo: "caso", placeholder: "Unos $250 en verano…" },
      { id: "techo", etiqueta: "Techo", corto: "Techo", grupo: "caso", placeholder: "Teja, plano… años y si hay sombra" },
      { id: "nombre", etiqueta: "Nombre", visible: true, autocomplete: "given-name" },
      { id: "telefono", etiqueta: "Teléfono", visible: true, tipo: "tel" },
      { id: "municipio", etiqueta: "Código postal y ciudad", corto: "Ciudad", visible: true, autocomplete: "postal-code", placeholder: "92335 Fontana, 90022 East LA…" },
      { id: "idioma", etiqueta: "Idioma de la cita", corto: "Idioma", lista: ["Español", "Inglés", "Con intérprete"] },
      { id: "franja", etiqueta: "Qué días y horas le vienen bien para el estudio", corto: "Cita", visible: true, placeholder: "Sábado por la mañana, entre semana por la tarde…", ancho: true },
      { id: "inicio", oculto: true }
    ],
    obligatorios: [["telefono", "teléfono"], ["nombre", "nombre"], ["interes", "qué le interesa"], ["municipio", "código postal y ciudad"], ["dueno", "si es dueño de la casa"]],
    campoResumen: "interes",
    tipoPrincipal: "cita",
    resumenAviso: [["interes", ""], ["compania", ""], ["recibo", "Recibo: "]],
    panelLugar: ["municipio", "compania", "franja"],
    panelExtra: ["dueno", "recibo", "techo"],

    preparar: {
      titulo: "Tenga a mano para el estudio",
      nota: "Se ajusta a su caso mientras habla. Nada es obligatorio, pero ayuda al instalador a darle números de verdad.",
      reglas: [
        { doc: ["Sus recibos de luz de los últimos 12 meses", "O el acceso a su cuenta en línea de la compañía de luz. Nunca mande aquí el número de cuenta."] },
        { campos: ["interes", "techo"], re: "panel|techo|teja|plano|agreg", doc: ["Cuántos años tiene el techo, más o menos", "Si es viejo, a veces conviene cambiarlo antes de poner paneles."] },
        { campos: ["interes"], re: "bater|agreg", doc: ["Una foto del panel eléctrico de la casa", "El instalador ve si hay que cambiarlo para la batería."] },
        { campos: ["interes"], re: "cotiz|revisar", doc: ["La cotización que le dieron", "Con el precio de contado, la cuota y los años del contrato."] },
        { campos: ["dueno", "interes"], re: "familia|papa|mama", doc: ["Que estén en la cita quienes deciden", "Mejor decidir juntos y con calma."] },
        { doc: ["Las reglas de su HOA, si tiene", "La asociación no puede prohibir los paneles, pero puede poner condiciones razonables."] }
      ]
    },

    destinos: {
      precios: { sel: "#precios-orientativos .envol", titulo: "Lo que se paga en California", bloque: true, texto: "Precios de mercado orientativos, antes de incentivos. La cotización se la da el instalador por escrito." },
      orientativos: "precios", cuanto: "precios", paneles: "precios",
      estafa: { sel: "#estafaCaja", titulo: "Cuidado con los «paneles gratis»", texto: "No hay paneles gratis para todos ni un programa del gobierno; el crédito federal del 30 % para el dueño se acabó." },
      gratis: "estafa", gobierno: "estafa", cancelar: "estafa",
      bateria: { sel: "#bateriaCaja", titulo: "Por qué hoy se pone batería", texto: "La luz que sobra al mediodía se paga muy poco; la batería la guarda para la tarde y la noche." },
      nem: "bateria",
      como: { sel: ".pasos", titulo: "Cómo funciona", texto: `Platica con ${N.tecnico}, usted autoriza y un solo instalador con licencia hace el estudio.` },
      contrato: { sel: ".lista-ok", titulo: "Antes de firmar", texto: "Pida el precio de contado, mire la cuota y los años, y recuerde: 3 días hábiles para cancelar (5 si tiene 65 o más)." },
      zona: { sel: "#zonaCaja", titulo: "Dónde le ayudamos", texto: "En " + N.zona + "." },
      situaciones: { sel: "#listaAparatos", titulo: "Le ayudamos con", texto: may(lista(N.servicios.slice(0, 4))) + "." },
      contacto: { solicitud: true }, llamada: { solicitud: true }, formulario: { solicitud: true }, preparar: { solicitud: true }
    },

    final: {
      principal: { titulo: "¡Listo! Cita de estudio pedida", pasos: ["El instalador le llama o le escribe, como usted prefirió, para confirmar el día y la hora.", "Tenga a mano sus recibos de luz de los últimos 12 meses.", "Le dará una cotización por escrito. Usted decide con calma: no tiene que firmar nada ese día."] },
      llamada: { titulo: "¡Listo! Le llamamos", pasos: ["Le llamamos " + N.horario + "."] }
    },
    revelar: [],
    legal: {
      emergencia: "Si huele a quemado, ve chispas o humo en el panel eléctrico o en el inversor, no toque nada, salga y llame al 911.",
      actividad: "es un servicio en español que orienta a propietarios hispanos de California sobre paneles solares y baterías y, con su permiso, les concierta una cita de estudio con un instalador con licencia de la CSLB. No instala, no vende y no da cotizaciones: la cotización, el contrato, la instalación y las garantías son siempre de ese instalador.",
      cesion: "un instalador de paneles solares con licencia de California (CSLB) de su zona",   // intermediación: a quién pasamos la solicitud (PENDIENTE: nombre y n.º de licencia del colaborador)
      orienta: "Le orienta de forma general (precios de mercado orientativos, baterías, formas de pago, incentivos vigentes y cómo protegerse) y concierta la cita de estudio.",
      decide: "el tamaño del sistema, el precio, el ahorro estimado y si le conviene una batería los decide siempre el instalador con licencia después del estudio, por escrito",
      precios: ["Usar la web y hablar con el asistente es gratis para usted.", "Los precios de mercado que da el asistente son orientativos; el precio vinculante es la cotización por escrito del instalador.", "El asistente no promete ahorros ni incentivos fiscales: consulte a su preparador de impuestos."],
      datosCaso: "lo que le interesa, si es dueño de la casa, su compañía de luz y cuánto paga de luz, cómo es su techo, su código postal y ciudad, el idioma de la cita y los días y horas que le vienen bien",
      cita: "una cita de estudio",
      conserva: ""
    },
    schema: { tipo: "LocalBusiness", descripcion: "Servicio de contacto en español para paneles solares y baterías en California: orienta y concierta una cita de estudio con un instalador con licencia.", area: "California", precio: "$", horas: ["Mo-Fr 08:00-18:00", "Sa 09:00-13:00"] }
  };
}

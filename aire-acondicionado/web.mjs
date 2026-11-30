// =====================================================================
//  WEB DE AIRE ACONDICIONADO · lo que la hace distinta (textos, situaciones, solicitud,
//  lo que hay que preparar, fotos, letras y destinos). El resto sale de fabrica/plantilla/.
//  Después de cambiar algo:  node fabrica/construir.mjs aire-acondicionado
//  Fuentes de textos: estudio/estudio-marca-diseno.md. Precios, normas y gases: SOLO
//  conocimiento/resumen-para-andres.md (si el estudio dice otra cosa, manda el conocimiento).
//  Nada de logotipos de fabricantes ni de «servicio oficial».
// =====================================================================
import { lista } from "./cerebro.mjs";
const may = t => t.charAt(0).toUpperCase() + t.slice(1);

export default function web(N) {
  const gratis = /gratis/i.test(N.presupuesto.precio);
  const V = N.visita;
  const habilitada = N.registroFluorados ? `Empresa habilitada en gases fluorados n.º ${N.registroFluorados}` : "Empresa habilitada en gases fluorados";
  return {
    id: "aire-acondicionado",
    tituloPagina: `Aire acondicionado en ${N.ciudad}: instalación, averías y carga de gas · ${N.marca}`,
    descripcion: `Instalación, reparación, limpieza y carga de gas de aire acondicionado en ${N.ciudad} y su área metropolitana. Habla con ${N.tecnico}, nuestro asistente: te dice lo más probable, lo que suele costar y te reserva la visita del técnico.`,
    og: { titulo: `${N.marca} · Aire acondicionado en ${N.ciudad}`, descripcion: `Instalación, averías, limpieza y carga de gas, con el precio por escrito antes de empezar. Visita por avería ${V.precio}, que se descuenta si reparamos.`, imagen: "media/compartir.jpg" },
    colorTema: "#F2F6F4",
    icono: "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23233440'/%3E%3Ccircle cx='23' cy='9.5' r='3.2' fill='none' stroke='%237EDFC4' stroke-width='2.6'/%3E%3Cpath d='M6 15h11M6 20.5h16M6 26h20' stroke='%23fff' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E",
    // logotipo: el «grado» (círculo menta) sobre tres lamas de la unidad interior
    logo: '<circle cx="23" cy="9.5" r="3.2" stroke="#7EDFC4" stroke-width="2.6"/><path d="M6 15h11M6 20.5h16M6 26h20" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>',
    fuentes: [
      { familia: "Instrument Sans", archivo: "fuentes/instrument-sans.woff2", pesos: "400 700" },
      { familia: "Figtree", archivo: "fuentes/figtree.woff2", pesos: "300 900", primero: true }
    ],
    textos: {
      previa: "Vista previa · <b>marca, teléfono y condiciones provisionales</b>",
      subtituloLogo: `<span class="solo-ordenador">Aire acondicionado · </span><span data-n="ciudad">${N.ciudad}</span>`,
      sobretitulo: `Instalación, averías, limpieza y gas · <span data-n="ciudad">${N.ciudad}</span> y su área`,
      urgencia: null,
      titularFijo: "Aire acondicionado", titularAria: `Aire acondicionado bien instalado, bien reparado y al grado justo, en ${N.ciudad}`,
      gira: ["bien instalado", "bien reparado", "limpio y a punto", "al grado justo"],
      entrada: "Te decimos lo más probable y lo que suele costar antes de ir, y el precio cerrado por escrito antes de tocar nada.",
      precioLinea: `<span>Visita por avería: <b id="precioLinea">${V.precio}</b>, se descuenta si reparamos.</span> <span>Presupuesto de instalación: ${gratis ? "gratis" : N.presupuesto.precio}.</span>`,
      asistenteQuien: "Asistente con IA, formado por técnicos del frío.",
      asistenteSaludo: "Cuéntame qué le pasa a tu aire o qué habitación quieres enfriar: te digo lo más probable, lo que suele costar y te reservo la visita.",
      asistenteNota: `<span data-n="tecnico">${N.tecnico}</span> es un asistente con inteligencia artificial: orienta con precios de mercado; el diagnóstico y el precio cerrado los da el técnico.`,
      llamame: "¿Prefieres que te llamemos? Déjanos tu teléfono ›",
      confianza: [
        ["escudo", `<b>${habilitada}</b>, con técnicos certificados`],
        ["documento", "<b>Precio cerrado por escrito</b> antes de empezar"],
        ["herramienta", "<b>Si falta gas, buscamos la fuga</b>: no cargamos a ciegas"]
      ],
      situaciones: {
        antetitulo: "Cuéntanos qué pasa", titulo: "¿Qué necesitas <em>hoy</em>?",
        bajada: `Toca lo tuyo y <span data-n="tecnico">${N.tecnico}</span> te dice lo más probable, lo que suele costar y qué hace falta en tu caso.`,
        despues: `<div class="aire-cajas">
      <div class="zona-caja aire-potencia" id="potenciaCaja"><b>¿Qué potencia necesito?</b>
        <p>Orientativo: unas 100 frigorías por metro cuadrado (las frigorías son la potencia para enfriar). Más si le da el sol de tarde, es último piso o tiene mucho cristal.</p>
        <table><thead><tr><th scope="col">Habitación</th><th scope="col">Frigorías</th></tr></thead><tbody>
          <tr><td>Dormitorio de 10 a 15 m²</td><td>2.000 – 2.250</td></tr>
          <tr><td>Salón de 20 a 25 m²</td><td>2.600 – 3.000</td></tr>
          <tr><td>Salón de 30 a 35 m²</td><td>3.500 o más</td></tr>
        </tbody></table>
        <p class="aire-nota">El cálculo bueno lo hace el técnico en la visita.</p></div>
      <div class="zona-caja aire-comunidad" id="comunidadCaja"><b>Piso en un bloque: la máquina de fuera</b>
        <p>Si va en la fachada a la calle, en un patio común o en la azotea, háblalo antes con el presidente o el administrador. El agua del desagüe nunca debe caer a la calle ni al vecino: la conducimos nosotros.</p>
        <p>En el Albaicín, el Sacromonte, el Realejo o el centro puede haber restricciones y hacer falta licencia: el técnico lo comprueba antes de instalar.</p></div>
    </div>`
      },
      zona: { titulo: "Dónde trabajamos", texto: "En " + N.zona + "." },
      datos: { id: "precios-orientativos", antetitulo: "Precios de mercado orientativos", titulo: "Lo que suele costar, <em>antes</em> de que vaya nadie." },
      como: {
        antetitulo: "Así trabajamos", titulo: "Tres pasos y tu aire <em>a punto</em>.",
        pasos: [
          [`Hablas con ${N.tecnico}`, "Le cuentas qué le pasa al aparato (marca, años, si la máquina de fuera arranca) o qué habitación quieres enfriar. Te dice lo más probable y lo que suele costar. Con fotos, mejor."],
          ["Va el técnico", `Si es una avería, la visita son ${V.precio} (${V.sinIva}) y se descuentan si reparamos. Si es una instalación, mira la habitación y dónde iría la máquina de fuera${gratis ? ", gratis" : ""}.`],
          ["Precio por escrito y trabajo", "Antes de reparar o instalar te damos el precio cerrado por escrito. Si falta gas, primero buscamos y reparamos la fuga. Al terminar, te explicamos el mando y cómo limpiar los filtros."]
        ]
      },
      precios: {
        antetitulo: "Sin sorpresas", titulo: "Sabes lo que cuesta <em>antes</em> de empezar.",
        cifra: V.precio.replace(/\s*€/, "") + "<small>€</small>",
        tarifa: "Visita por avería", detalle: `${V.sinIva}: ${V.detalle}.`,
        descuento: `Presupuesto de instalación: ${gratis ? "gratis" : N.presupuesto.precio}`,
        lista: [
          "<b>Precio cerrado por escrito</b> antes de reparar o instalar: sabes lo que pagas antes de que empecemos.",
          "<b>Si falta gas, hay una fuga:</b> la buscamos y la reparamos antes de cargar. Cargar sin más es pagar dos veces.",
          `<b>${habilitada}</b>, con técnicos certificados, como exige la ley para tocar el gas.`,
          `<b>${may(N.garantia)}.</b>`,
          "<b>Cualquier marca:</b> no somos servicio oficial de ningún fabricante, y te lo decimos claro."
        ]
      },
      preguntas: { antetitulo: "Preguntas frecuentes", titulo: "Lo que más nos <em>preguntáis</em>." },
      contacto: {
        titulo: "¿Prefieres que <em>te llamemos</em>?",
        texto: `Déjanos tu teléfono y te llamamos en horario de oficina (<span id="horarioTxt">${N.horario}</span>). O llámanos tú:`,
        form: "Que me llamen", queNecesitas: "¿Qué necesitas? (opcional)", ejemplo: "No enfría, instalar un split…",
        legal: "Usaremos tu teléfono solo para atender tu consulta.", ok: "Te llamamos en horario de oficina."
      },
      panel: { texto: `Las visitas que registra ${N.tecnico} y las peticiones de llamada aparecen aquí al momento.`, columnas: ["Qué necesita", "Municipio y cuándo"] },
      pie: {
        descripcion: `Instalación, reparación, limpieza y carga de gas de aire acondicionado en <span data-n="ciudad">${N.ciudad}</span> y su área metropolitana.`,
        aviso: `${N.tecnico} es un sistema de inteligencia artificial; puede equivocarse. Los precios que da son orientativos, de mercado: el diagnóstico y el precio cerrado los da el técnico, por escrito.`,
        horario: "Atendemos " + N.horario + `. ${N.tecnico}, a cualquier hora.`
      },
      horarioFranja: may(N.horario),
      escenario: { pequeño: "Solicitud de visita", aria: "Tu solicitud de visita" },
      fases: ["Tu caso", "Lo más probable", "Visita", "Tus datos", "Listo"],
      botonEnviar: "Sí, está bien: pedir la visita",
      convNota: `<span data-n="tecnico">${N.tecnico}</span> es un asistente con inteligencia artificial. Orienta; el diagnóstico lo da el técnico.`,
      fotoAria: "Enviar una foto del aparato, de su etiqueta o de la pared",
      chips: ["Mi aire no enfría", "¿Cuánto cuesta instalar un split?", "¿Qué potencia necesito?", "¿Me cargáis el gas?"],
      orientacion: "Lo que te conviene: ",
      escEstado: { rellenando: "Se rellena mientras hablas", lista: "Lista: confírmala y te llamamos", enviada: "Solicitud enviada" },
      waInicial: "Hola, tengo una consulta sobre aire acondicionado. ¿Podéis atenderme?",
      waAviso: { principal: "la visita del técnico", llamada: "que me llaméis" },
      trasLlamada: "Tus datos siguen en «Tu solicitud»: si está todo bien, pulsa «pedir la visita»."
    },
    fotos: {
      portada: { src: "media/portada.jpg", alt: "Unidad interior de aire acondicionado blanca, colgada en lo alto de una pared lisa", ancho: 1440, alto: 960 },
      trabajo: [
        { src: "media/fuga.jpg", alt: "Mano de un técnico pasando un detector de fugas junto a la batería de una máquina exterior", pie: "Si falta gas es que hay una fuga: primero se busca y se repara, y después se carga.", ancho: 1400, alto: 1050 },
        { src: "media/fachada.jpg", alt: "Máquina exterior de aire acondicionado colgada junto a un balcón en la fachada de un bloque de pisos", pie: "En un bloque, dónde va la máquina de fuera se habla antes con la comunidad.", ancho: 1400, alto: 1050 },
        { src: "media/mando.jpg", alt: "Mano apuntando con el mando a un aire acondicionado, con 21 grados en la pantalla", pie: "Copo para frío, sol para calor: hay «averías» que se arreglan con el mando.", ancho: 1400, alto: 934 }
      ]
    },
    iconos: {
      instalar: '<rect x="4" y="8" width="32" height="12" rx="3"/><path d="M8 16h24"/><path d="M12 25v4M20 25v6M28 25v4"/><path d="M39 31v12M33 37h12"/>',
      varias: '<path d="M4 20 24 6l20 14"/><path d="M8 18v24h32V18"/><path d="M24 18v24"/><rect x="11" y="22" width="10" height="5" rx="1.5"/><rect x="27" y="22" width="10" height="5" rx="1.5"/>',
      noenfria: '<rect x="5" y="7" width="38" height="13" rx="3"/><path d="M10 16h28"/><path d="M14 25c0 4-3 4-3 8M24 25c0 4-3 4-3 8"/><path d="M33 31l9 9M42 31l-9 9"/>',
      gotea: '<rect x="5" y="7" width="38" height="13" rx="3"/><path d="M10 16h28"/><path d="M31 25s-5 6-5 9.5a5 5 0 0 0 10 0C36 31 31 25 31 25z"/><path d="M17 27s-3.5 4-3.5 6.5a3.5 3.5 0 0 0 7 0c0-2.5-3.5-6.5-3.5-6.5z"/>',
      gas: '<circle cx="24" cy="21" r="14"/><path d="M24 21l7-7"/><path d="M14 17l2.5 1M24 9.5V12M34 17l-2.5 1"/><path d="M24 35v6M17 43h14"/>',
      limpieza: '<rect x="7" y="9" width="30" height="24" rx="2"/><path d="M7 17h30M7 25h30M17 9v24M27 9v24"/><path d="M38 36l5 5M41 32l3-1M34 40l-1 3"/>',
      cambiar: '<rect x="4" y="7" width="20" height="9" rx="2"/><rect x="24" y="32" width="20" height="9" rx="2"/><path d="M14 20v6a6 6 0 0 0 6 6h0"/><path d="M17 29l3 3-3 3"/><path d="M8 12h12M28 37h12"/>',
      calefaccion: '<rect x="5" y="7" width="38" height="13" rx="3"/><path d="M10 16h28"/><path d="M16 42c-3-3 3-5 0-8s3-5 0-8M24 42c-3-3 3-5 0-8s3-5 0-8M32 42c-3-3 3-5 0-8s3-5 0-8"/>'
    },
    situaciones: [
      ["instalar", "Instalar aire en una habitación", "Quiero instalar aire acondicionado en una habitación"],
      ["varias", "Varias habitaciones", "Quiero aire en varias habitaciones: ¿multisplit o conductos?"],
      ["noenfria", "No enfría o no arranca", "Mi aire acondicionado no enfría o no arranca"],
      ["gotea", "Gotea agua", "La máquina de dentro gotea agua"],
      ["gas", "Cargar el gas", "Creo que a mi aire le falta gas, ¿me lo cargáis?"],
      ["limpieza", "Limpieza o mal olor", "Quiero limpiar el aire acondicionado, huele mal"],
      ["cambiar", "Cambiar un aparato viejo", "Tengo un aire acondicionado viejo y no sé si arreglarlo o cambiarlo"],
      ["calefaccion", "Usarlo para calentar", "Quiero usar el aire acondicionado como calefacción en invierno"]
    ],

    campos: [
      { id: "que", etiqueta: "Qué necesitas", corto: "Necesita", visible: true, ancho: true, grupo: "caso", lista: ["Reparar una avería", "Instalar aire nuevo", "Limpieza y mantenimiento", "Cambiar un aparato viejo", "Buscar fuga y cargar gas"] },
      { id: "equipo", etiqueta: "Tu aparato", corto: "Aparato", visible: true, grupo: "caso", placeholder: "Marca, años y gas (R-32, R-410A, R-22)…" },
      { id: "problema", etiqueta: "Qué le pasa o qué habitación", corto: "Detalle", visible: true, grupo: "caso", placeholder: "No enfría, gotea… o salón de 25 m²" },
      { id: "exterior", etiqueta: "Máquina de fuera", corto: "Fuera", placeholder: "Balcón, fachada, patio, azotea…", lista: ["Balcón", "Fachada a la calle", "Patio de luces", "Azotea o cubierta", "Patio o jardín propio"] },
      { id: "nombre", etiqueta: "Nombre", visible: true, autocomplete: "given-name" },
      { id: "telefono", etiqueta: "Teléfono", visible: true, tipo: "tel" },
      { id: "municipio", etiqueta: "Municipio y barrio", corto: "Municipio", visible: true, autocomplete: "address-level2" },
      { id: "direccion", etiqueta: "Calle y número", corto: "Dirección", visible: true, autocomplete: "street-address", ancho: true, placeholder: "Calle, número, piso…" },
      { id: "franja", etiqueta: "Cuándo te viene bien la visita", corto: "Visita", visible: true, placeholder: "Mañanas, tardes, un día concreto…", ancho: true },
      { id: "inicio", oculto: true }
    ],
    obligatorios: [["telefono", "teléfono"], ["nombre", "nombre"], ["que", "qué necesitas"], ["municipio", "municipio"]],
    campoResumen: "que",
    tipoPrincipal: "visita",
    resumenAviso: [["que", ""], ["equipo", ""], ["problema", ""]],
    panelLugar: ["municipio", "direccion", "franja"],
    panelExtra: ["equipo", "problema", "exterior"],

    preparar: {
      titulo: "Ten a mano para la visita",
      nota: "Se ajusta a tu caso mientras hablas. Nada es obligatorio, pero ahorra tiempo al técnico.",
      reglas: [
        { campos: ["que"], re: "averi|repar|no enfr|gotea|ruido|gas|fuga|codigo|error|cambiar|viejo", doc: ["Foto de la etiqueta de la máquina de fuera", "Marca, modelo y el gas que lleva (R-32, R-410A o R-22). Puedes mandarla ya por aquí con el botón de la cámara."] },
        { campos: ["problema"], re: "codigo|error|parpade|luces|\\b[a-z]{1,2}\\d{1,2}\\b", doc: ["El código o los parpadeos, apuntados", "Antes de quitar la corriente: al reiniciar se borra."] },
        { campos: ["que", "problema"], re: "instal|nuevo|habitaci|salon|dormitorio|m2|metros|varias|conductos|multisplit", doc: ["Fotos de la pared y del sitio de la máquina de fuera", "Y una de por dónde irían los tubos entre las dos."] },
        { campos: ["que", "problema"], re: "instal|nuevo|habitaci|salon|dormitorio|varias", doc: ["Los metros de cada habitación", "Y si le da el sol por la tarde o es último piso."] },
        { campos: ["exterior", "problema"], re: "fachada|patio de luces|azotea|cubierta|comunidad|bloque|vecin", doc: ["Lo que diga tu comunidad", "Habla antes con el presidente o el administrador. Si vives de alquiler, el permiso del propietario."] },
        { campos: ["municipio", "direccion"], re: "albaic|sacromonte|realejo|centro", doc: ["Si el edificio está protegido", "En el Albaicín, el Sacromonte, el Realejo o el centro puede hacer falta licencia: lo mira el técnico."] },
        { campos: ["que"], re: "limpi|manten|olor", doc: ["Cuántos aparatos hay en casa", "Para limpiarlos todos en la misma visita."] },
        { doc: ["Un enchufe o la línea del aire cerca", "Si no la hay, dilo: hay que tirarla y cambia el precio."] },
        { doc: ["El aparato despejado", "Que se pueda llegar a la máquina de dentro y a la de fuera sin mover muebles grandes."] }
      ]
    },

    destinos: {
      precios: { sel: ".tarifa", titulo: "Visita por avería", texto: `${V.precio} (${V.sinIva}): ${V.detalle}.` },
      visita: "precios", averia: "precios",
      presupuesto: { sel: ".tarifa", titulo: "Presupuesto de instalación", texto: `${N.presupuesto.precio}: ${N.presupuesto.detalle}.` },
      orientativos: { sel: "#precios-orientativos .envol", titulo: "Precios de mercado orientativos", bloque: true, texto: "Orientativos. El precio cerrado lo da el técnico, por escrito." },
      cuanto: "orientativos", instalar: "orientativos",
      potencia: { sel: "#potenciaCaja", titulo: "Qué potencia necesitas", texto: "Unas 100 frigorías por metro cuadrado, más con sol de tarde o en último piso. El técnico hace el cálculo bueno." },
      comunidad: { sel: "#comunidadCaja", titulo: "Comunidad y fachada", texto: "Si la máquina de fuera va en la fachada, un patio común o la azotea, háblalo antes con el presidente o el administrador." },
      fachada: "comunidad",
      como: { sel: ".pasos", titulo: "Cómo trabajamos", texto: `Te orienta ${N.tecnico}, va el técnico y te damos el precio cerrado por escrito antes de empezar.` },
      plazo: { sel: ".pasos", titulo: "Plazos", texto: `La visita, ${N.plazoVisita}. El presupuesto de instalación, ${N.plazoPresupuesto}.` },
      garantia: { sel: ".lista-ok", titulo: "Garantías", texto: may(N.garantia) + "." },
      gas: { sel: ".lista-ok", titulo: "El gas", texto: "Si falta gas, hay una fuga: se busca, se repara y después se carga. Solo puede hacerlo una empresa habilitada." },
      zona: { sel: "#zonaCaja", titulo: "Dónde trabajamos", texto: "En " + N.zona + "." },
      situaciones: { sel: "#listaAparatos", titulo: "Hacemos", texto: may(lista(N.servicios.slice(0, 5))) + "." },
      contacto: { solicitud: true }, llamada: { solicitud: true }, formulario: { solicitud: true }, preparar: { solicitud: true }
    },

    final: {
      principal: { titulo: "¡Listo! Visita pedida", pasos: ["Te llamamos para confirmar el día y la hora de la visita.", "El técnico mira el aparato o la habitación y te explica lo que ve.", "Antes de reparar o instalar, te damos el precio cerrado por escrito."] },
      llamada: { titulo: "¡Listo! Te llamamos", pasos: ["Te llamamos en horario de oficina (" + N.horario + ")."] }
    },
    revelar: [],
    legal: {
      emergencia: "Si hay olor a quemado, humo o chispas, apaga el aparato y baja su automático. Si alguien se encuentra mal por el calor (confuso, mareado, muy caliente o se desmaya), llama al 112.",
      actividad: "es un servicio que pone en contacto a quien necesita instalar, reparar o mantener su aire acondicionado en " + N.ciudad + " y su área metropolitana con una empresa instaladora habilitada de su zona. No es servicio técnico oficial de ningún fabricante. Las visitas, los presupuestos y los trabajos los hace siempre esa empresa.",
      cesion: "una empresa instaladora de aire acondicionado de tu zona, habilitada en gases fluorados",   // modelo de intermediación (Juan, 30-11-2026): a quién pasamos la solicitud, con su permiso
      orienta: "Te orienta de forma general sobre tu aparato o tu instalación (lo más probable, potencia, precios de mercado orientativos, normas y comunidad) y organiza la visita del técnico.",
      decide: "el diagnóstico, la potencia del equipo y el precio cerrado los decide siempre un técnico después de ver el aparato o la vivienda",
      precios: [`La visita por avería cuesta ${V.precio} (${V.sinIva}) y se descuenta si se hace la reparación.`, `La visita para el presupuesto de instalación es ${N.presupuesto.precio.toLowerCase()}.`, "Los precios que figuran en la web son orientativos, de mercado; el precio vinculante es el del presupuesto aceptado por escrito.", "Los trabajos tienen las garantías que figuren en el presupuesto y la factura, además de las que marque la ley."],
      datosCaso: "lo que necesitas, tu aparato (marca, años, gas), lo que le pasa o la habitación que quieres enfriar, dónde va la máquina de fuera y lo que nos cuentes de tu casa", cita: "la visita del técnico",
      conserva: "Los datos de un trabajo realizado, mientras duren las garantías y los plazos legales de facturación (hasta seis años)."
    },
    schema: { tipo: "HVACBusiness", descripcion: "Instalación, reparación, limpieza y carga de gas de aire acondicionado en Granada y su área metropolitana, con precio cerrado por escrito antes de empezar.", area: "Granada y área metropolitana", precio: "€€", horas: ["Mo-Fr 08:30-14:00", "Mo-Fr 16:00-19:30"] }
  };
}

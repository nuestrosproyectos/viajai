// =====================================================================
//  WEB DE CALDERAS Y CALEFACCIÓN · lo que la hace distinta (textos, situaciones, aviso de gas,
//  solicitud, lo que hay que preparar, fotos, letras y destinos). El resto sale de fabrica/plantilla/.
//  Después de cambiar algo:  node fabrica/construir.mjs calderas
//  Fuentes de textos y diseño: estudio/estudio-marca-diseno.md. Precios, normas y ayudas: SOLO
//  conocimiento/resumen-para-andres.md (si el estudio dice otra cosa, manda el conocimiento).
//  La seguridad manda: banda «¿Huele a gas?» arriba del todo con el teléfono de urgencias de la
//  distribuidora (no el nuestro: si huele a gas no se pide cita). Nada de logotipos de marcas.
// =====================================================================
import { lista } from "./cerebro.mjs";
const may = t => t.charAt(0).toUpperCase() + t.slice(1);

export default function web(N) {
  const V = N.visita;
  const cifra = V.precio.replace(/\s*€/, "");
  return {
    id: "calderas",
    tituloPagina: `Reparación y revisión de calderas en ${N.ciudad} · ${N.marca}`,
    descripcion: `Averías, revisión y cambio de calderas de gas y gasóleo en ${N.ciudad} y su área metropolitana, todas las marcas. Cuéntale a ${N.tecnico} qué hace tu caldera o el código de la pantalla: te dice qué mirar ya y te reserva al técnico. Visita y diagnóstico: ${V.precio}, que se descuentan si reparamos.`,
    og: { titulo: `${N.marca} · Calderas y calefacción en ${N.ciudad}`, descripcion: "¿Sin agua caliente, sin calefacción o con un código en la pantalla? Precio de la visita dicho antes de ir y presupuesto por escrito antes de tocar nada.", imagen: "media/compartir.jpg" },
    colorTema: "#F4F4F5",
    icono: "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%2318181B'/%3E%3Cpath d='M8 9v15M13 9v15M18 9v15M23 9v15' stroke='%23fff' stroke-width='3' stroke-linecap='round'/%3E%3Cpath d='M6 26h20' stroke='%23F29BB0' stroke-width='2' stroke-linecap='round'/%3E%3Ccircle cx='26' cy='7' r='3' fill='%239DB0FF'/%3E%3C/svg%3E",
    // logotipo: las aletas de un radiador (blanco sobre tinta), su tubo granate y el piloto azul encendido de Andrés
    logo: '<path d="M8 9v15M13 9v15M18 9v15M23 9v15" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><path d="M5.5 26h21" stroke="#F29BB0" stroke-width="2" stroke-linecap="round"/><circle cx="26.5" cy="6.5" r="3" fill="#9DB0FF"/>',
    fuentes: [
      { familia: "IBM Plex Sans Condensed", archivo: "fuentes/ibm-plex-sans-condensed-700.woff2", pesos: "700" },
      { familia: "IBM Plex Sans Condensed", archivo: "fuentes/ibm-plex-sans-condensed-600.woff2", pesos: "600", precargar: false },
      { familia: "IBM Plex Sans", archivo: "fuentes/ibm-plex-sans.woff2", pesos: "100 700", primero: true }
    ],
    textos: {
      previa: "Vista previa · <b>marca, teléfono y precio de la visita provisionales</b>",
      subtituloLogo: `<span class="solo-ordenador">Calderas y calefacción · </span><span data-n="ciudad">${N.ciudad}</span> y área`,
      sobretitulo: `Servicio técnico de calderas · <span data-n="ciudad">${N.ciudad}</span>`,
      // OJO: la plantilla pone en esta banda un botón con NUESTRO teléfono; estilo.css lo esconde, porque
      // si huele a gas se llama a la distribuidora o al 112, no a nosotros (ver el informe de la web).
      urgencia: { arriba: true, icono: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>', texto: '<b>¿Huele a gas?</b> No toques interruptores, abre ventanas, cierra la llave y sal de casa. Desde fuera, llama al <a href="tel:+34900750750">900&nbsp;750&nbsp;750</a> (urgencias de gas, gratis) o al <a href="tel:112">112</a>.', boton: false },
      titularFijo: "Ponemos a punto", titularAria: `Ponemos a punto tu caldera y tu calefacción en ${N.ciudad}, con el precio de la visita dicho antes de ir`,
      gira: ["tu caldera", "la calefacción", "el agua caliente", "tus radiadores", "la revisión"],
      entrada: `Cuéntale a ${N.tecnico} qué hace tu caldera o el código que sale en la pantalla: te dice qué mirar ahora mismo y te reserva al técnico, con el precio de la visita dicho antes de ir.`,
      precioLinea: `<span>Visita y diagnóstico: <b id="precioLinea">${V.precio}</b>.</span> <span>Se descuentan si reparamos.</span>`,
      asistenteQuien: "Asistente con IA, formado por técnicos de calderas.",
      asistenteSaludo: "Dime qué hace tu caldera, la marca y el código si sale alguno: te digo qué puedes mirar tú y te reservo al técnico.",
      asistenteNota: `<span data-n="tecnico">${N.tecnico}</span> es un asistente con inteligencia artificial: orienta y toma nota; el diagnóstico y el precio los da el técnico con la caldera delante.`,
      llamame: "¿Prefieres que te llamemos? Déjanos tu teléfono ›",
      confianza: [
        ["euro", `<b>Visita y diagnóstico: ${V.precio}</b>, que se descuentan si reparamos`],
        ["documento", "<b>Precio por escrito</b> antes de cambiar ninguna pieza"],
        ["herramienta", "<b>Todas las marcas</b>: servicio técnico independiente"]
      ],
      situaciones: { antetitulo: "Dinos qué hace", titulo: "¿Qué le pasa a <em>tu caldera</em>?", bajada: `Toca lo tuyo y <span data-n="tecnico">${N.tecnico}</span> te dice qué mirar ya, qué suele ser y qué suele costar.` },
      zona: { titulo: "Dónde vamos", texto: `A ${N.zona}.` },
      datos: { id: "precios-orientativos", antetitulo: "Precios orientativos", titulo: "¿Cuánto <em>suele costar</em>?" },
      como: {
        antetitulo: "Así trabajamos", titulo: "Tres pasos y la casa <em>caliente</em>.",
        pasos: [
          [`Cuéntaselo a ${N.tecnico}`, "Qué hace la caldera, la marca, el modelo y el código si sale alguno; mejor con una foto de la pantalla y de la etiqueta. Te dice si puedes probar algo tú sin riesgo."],
          ["Va el técnico con la pieza probable", `Te llamamos para darte día y hora. La visita y el diagnóstico cuestan ${V.precio} y se descuentan si reparamos.`],
          ["Precio antes de tocar nada", "Si hay que cambiar una pieza, te lo dice por escrito y no se hace sin tu «sí». Al terminar, factura y, si es una revisión, el certificado."]
        ]
      },
      precios: {
        antetitulo: "Sin sorpresas", titulo: "El precio de la visita, <em>antes</em> de ir.",
        cifra: cifra + "<small>€</small>",
        tarifa: "Visita y diagnóstico",
        detalle: "Son 50 € más IVA. Cubren el desplazamiento del técnico y el diagnóstico de tu caldera. Si reparamos, se descuentan de la factura.",
        descuento: "Se descuentan si reparamos",
        lista: [
          "<b>Presupuesto por escrito</b> antes de cambiar ninguna pieza: no pagas lo que no has aceptado.",
          "<b>Todas las marcas</b> de gas natural, butano, propano y gasóleo. No somos servicio oficial de ninguna: lo decimos claro.",
          "<b>Factura detallada</b> y, en las revisiones, el certificado que hay que guardar.",
          `<b>${may(N.garantia)}.</b>`,
          "<b>Si la caldera es vieja</b>, te damos las dos cifras, reparar o cambiar, y decides tú."
        ]
      },
      preguntas: { antetitulo: "Preguntas frecuentes", titulo: "Lo que más nos <em>preguntáis</em>." },
      contacto: {
        titulo: "¿Prefieres que <em>te llamemos</em>?",
        texto: `Déjanos tu teléfono y te llamamos en horario de oficina (<span id="horarioTxt">${N.horario}</span>). O llámanos tú:`,
        form: "Que me llamen", queNecesitas: "¿Qué le pasa a la caldera? (opcional)", ejemplo: "Pierde presión, no da agua caliente, código F28…",
        legal: "Usaremos tu teléfono solo para atender tu aviso.", ok: "Te llamamos en horario de oficina. Si huele a gas, sal de casa y llama al 900 750 750 o al 112."
      },
      panel: { texto: `Los avisos que registra ${N.tecnico} y las peticiones de llamada aparecen aquí al momento. Los urgentes, marcados.`, columnas: ["Avería", "Municipio y cuándo"] },
      pie: {
        descripcion: `Reparación, revisión y cambio de calderas y calefacción en <span data-n="ciudad">${N.ciudad}</span> y su área metropolitana.`,
        aviso: `${N.tecnico} es un sistema de inteligencia artificial; puede equivocarse. Los precios que da son orientativos: el precio sale del presupuesto escrito del técnico. Si huele a gas, sal de casa y llama al 900 750 750 o al 112.`,
        horario: "Atendemos " + N.horario + `. ${N.tecnico}, a cualquier hora.`
      },
      horarioFranja: may(N.horario),
      escenario: { pequeño: "Aviso al técnico de calderas", aria: "Tu aviso al técnico" },
      fases: ["Qué le pasa", "Lo más probable", "Visita", "Tus datos", "Listo"],
      botonEnviar: "Sí, está bien: pedir la visita",
      botonCita: "Quiero la visita del técnico",
      convNota: `<span data-n="tecnico">${N.tecnico}</span> es un asistente con inteligencia artificial. Si huele a gas, sal de casa y llama al 900 750 750 o al 112.`,
      fotoAria: "Enviar una foto de la pantalla o de la etiqueta de la caldera",
      chips: ["Mi caldera pierde presión", "No tengo agua caliente", "¿Cuánto cuesta la revisión?", "¿Me compensa cambiar la caldera?"],
      orientacion: "Lo que te conviene: ",
      escEstado: { rellenando: "Se rellena mientras hablas", lista: "Lista: confírmala y te llamamos", enviada: "Aviso enviado" },
      waInicial: "Hola, tengo un problema con la caldera. ¿Podéis atenderme?",
      waAviso: { principal: "la visita del técnico", llamada: "que me llaméis" },
      trasLlamada: "Tus datos siguen en «Tu solicitud»: si está todo bien, pulsa «pedir la visita»."
    },
    fotos: {
      portada: { src: "media/portada.jpg", alt: "Manos con guantes de trabajo enroscando la conexión de un radiador blanco, con dos llaves de tubo azules", ancho: 1440, alto: 960 },
      trabajo: [
        { src: "media/panel.jpg", alt: "Panel de mandos de una caldera mural con la pantalla encendida y el manómetro marcando algo más de 1 bar", pie: "<b>La presión.</b> Con la calefacción fría, la aguja del manómetro va entre 1 y 1,5 bar. Si baja a menudo, hay que mirarla.", ancho: 824, alto: 412 }
      ]
    },
    iconos: {
      sinagua: '<path d="M8 12h16a6 6 0 0 1 6 6v3"/><path d="M8 7v10"/><path d="M26 21h8v4h-8z"/><path d="M30 31s-3 3.4-3 5.6a3 3 0 0 0 6 0c0-2.2-3-5.6-3-5.6z"/><path d="M6 42 42 6"/>',
      sincalefaccion: '<path d="M8 10h32v28H8z"/><path d="M15 10v28M22 10v28M29 10v28M36 10v0"/><path d="M5 42h38"/><path d="M38 4v6"/>',
      presion: '<circle cx="24" cy="24" r="17"/><path d="M14 31a12 12 0 0 1 20 0"/><path d="M24 24l-7-6"/><circle cx="24" cy="24" r="2"/><path d="M20 36h8"/>',
      codigo: '<rect x="5" y="10" width="38" height="24" rx="3"/><path d="M13 17h6v10h-6zM25 17h6v10h-6"/><path d="M16 40h16"/><path d="M36 17v3M36 24v3"/>',
      revision: '<path d="M11 5h20l7 7v31H11z"/><path d="M31 5v7h7"/><path d="M17 26l5 5 10-11"/>',
      cambio: '<rect x="10" y="4" width="22" height="30" rx="2"/><path d="M10 26h22"/><circle cx="17" cy="30" r="1.5"/><path d="M16 34v8M26 34v8"/><path d="M38 14a8 8 0 0 1 0 14M36 11l2 3-3 1.5"/>',
      radiador: '<path d="M8 12h4v24H8zM16 12h4v24h-4zM24 12h4v24h-4zM32 12h4v24h-4z"/><path d="M4 20h4M36 20h6"/><path d="M41 28s-2.5 3-2.5 4.8a2.5 2.5 0 0 0 5 0c0-1.8-2.5-4.8-2.5-4.8z"/>',
      termostato: '<rect x="10" y="6" width="28" height="36" rx="4"/><circle cx="24" cy="22" r="8"/><path d="M24 22l4-4"/><path d="M18 35h12"/>'
    },
    situaciones: [
      ["sinagua", "No sale agua caliente", "Mi caldera no da agua caliente, pero la calefacción sí funciona"],
      ["sincalefaccion", "No calientan los radiadores", "La calefacción no calienta o los radiadores están fríos"],
      ["presion", "La caldera pierde presión", "La aguja de la presión baja de 1 y tengo que rellenar a menudo"],
      ["codigo", "Sale un código de error", "La pantalla de la caldera muestra un código de error y se ha bloqueado"],
      ["revision", "Toca la revisión", "Quiero pasar la revisión de la caldera: ¿cada cuánto toca y cuánto cuesta?"],
      ["cambio", "¿Reparar o cambiar?", "Mi caldera tiene muchos años y no sé si repararla o cambiarla"],
      ["radiador", "Un radiador no calienta o gotea", "Tengo un radiador que no calienta, hace ruido o gotea"],
      ["termostato", "El termostato", "Quiero cambiar el termostato de la calefacción o no me funciona"]
    ],

    campos: [
      { id: "averia", etiqueta: "Qué le pasa", corto: "Avería", visible: true, ancho: true, grupo: "caso", lista: ["Sin agua caliente", "Sin calefacción", "Sin agua caliente ni calefacción", "Pierde presión", "Código de error o bloqueo", "Revisión", "Cambiar la caldera", "Radiador o termostato", "Otra avería"] },
      { id: "caldera", etiqueta: "Marca, modelo y años", corto: "Caldera", visible: true, grupo: "caso", placeholder: "Junkers, unos 10 años…" },
      { id: "codigo", etiqueta: "Código y presión", corto: "Código", visible: true, grupo: "caso", placeholder: "F28, la aguja en 0,5…" },
      { id: "energia", etiqueta: "Combustible", corto: "Gas", grupo: "caso", lista: ["Gas natural", "Butano o propano", "Gasóleo", "No lo sé"] },
      { id: "prioridad", etiqueta: "¿Mayores, bebés o enfermos en casa?", corto: "En casa", placeholder: "Mi madre, de 85 años…" },
      { id: "nombre", etiqueta: "Nombre", visible: true, autocomplete: "given-name" },
      { id: "telefono", etiqueta: "Teléfono", visible: true, tipo: "tel" },
      { id: "municipio", etiqueta: "Municipio y barrio", corto: "Municipio", visible: true, autocomplete: "address-level2" },
      { id: "direccion", etiqueta: "Calle y número", corto: "Dirección", visible: true, autocomplete: "street-address", ancho: true, placeholder: "Calle, número, piso…" },
      { id: "franja", etiqueta: "Cuándo te viene bien la visita", corto: "Visita", visible: true, placeholder: "Mañana por la mañana…", ancho: true },
      { id: "inicio", oculto: true }
    ],
    obligatorios: [["telefono", "teléfono"], ["nombre", "nombre"], ["averia", "qué le pasa"], ["municipio", "municipio"]],
    campoResumen: "averia",
    tipoPrincipal: "visita",
    resumenAviso: [["averia", ""], ["caldera", ""], ["codigo", "Código: "]],
    panelLugar: ["municipio", "direccion", "franja"],
    panelExtra: ["energia", "prioridad"],

    preparar: {
      titulo: "Ten a mano para el técnico",
      nota: "Se ajusta a tu caso mientras hablas. Si huele a gas, nada de esto: sal de casa y llama al 900 750 750 o al 112.",
      reglas: [
        { doc: ["Foto de la etiqueta de la caldera", "Marca, modelo y número de serie: suele estar debajo o tras la tapa de abajo. Puedes mandarla ya con el botón de la cámara."] },
        { campos: ["averia", "codigo"], re: "c[óo]digo|error|bloque|[a-z]\\.?\\d|\\d{3}", doc: ["Foto de la pantalla con el código", "En Junkers o Bosch, las letras y el número. Rearma una sola vez; si vuelve a salir, no insistas."] },
        { campos: ["averia", "codigo"], re: "presi|bar|aguja|rellen", doc: ["Apunta cada cuánto rellenas", "Y a cuánto baja la aguja. Rellena solo con la calefacción fría, hasta 1-1,5 bar, y cierra bien el grifo."] },
        { campos: ["averia"], re: "radiador", doc: ["Qué radiador y dónde", "Si está frío por arriba suele ser aire: se purga con la calefacción apagada y fría."] },
        { campos: ["averia"], re: "revisi", doc: ["El último certificado de revisión", "Si lo tienes. Y si te ha llegado carta de la distribuidora por la inspección del gas, que es otra cosa."] },
        { campos: ["averia", "caldera"], re: "cambi|vieja|a[ñn]os", doc: ["Fotos de la salida de humos", "Por la fachada, el patio o el tejado, y del sitio donde está la caldera: decide si cabe una de condensación."] },
        { campos: ["prioridad"], re: "\\w", doc: ["Una habitación caldeada mientras tanto", "Con un aparato eléctrico seguro, lejos de cortinas y sin alargadores."] },
        { doc: ["Acceso despejado a la caldera", "Que no esté encerrada en un mueble con cosas delante."] },
        { doc: ["Dónde están la llave del gas y la del agua", "Al técnico le ahorra tiempo, y a ti te sirve si algún día huele a gas."] }
      ]
    },

    destinos: {
      precios: { sel: ".tarifa", titulo: "Visita y diagnóstico", texto: `${V.precio}: ${V.detalle}. Antes de cambiar ninguna pieza, presupuesto por escrito.` },
      visita: "precios", salida: "precios",
      orientativos: { sel: "#precios-orientativos .envol", titulo: "Precios orientativos", bloque: true, texto: "El precio de tu avería te lo da el técnico por escrito antes de empezar." },
      cuanto: "orientativos", revision: "orientativos", cambio: "orientativos",
      como: { sel: ".pasos", titulo: "Cómo trabajamos", texto: `Te orienta ${N.tecnico}, va el técnico con la pieza más probable y te da el precio por escrito antes de tocar nada.` },
      plazo: { sel: ".pasos", titulo: "Cuándo vamos", texto: `La visita, ${N.plazoVisita}. Te llamamos para confirmar el día y la hora.` },
      gas: { sel: ".urgencia", titulo: "Si huele a gas", texto: "No toques interruptores ni enchufes, no enciendas nada, abre ventanas, cierra la llave del gas y sal. Desde fuera, llama al 900 750 750 (urgencias de gas, gratis y 24 horas) o al 112." },
      garantia: { sel: ".lista-ok", titulo: "Presupuesto, factura y garantía", texto: `Presupuesto por escrito antes de cambiar piezas, factura detallada y ${N.garantia}.` },
      zona: { sel: "#zonaCaja", titulo: "Dónde vamos", texto: `A ${N.zona}.` },
      situaciones: { sel: "#listaAparatos", titulo: "Atendemos", texto: may(lista(N.servicios.slice(0, 5))) + "." },
      preguntas: { sel: "#faqLista", titulo: "Preguntas frecuentes", texto: "Revisión obligatoria, falsos revisores, presión, reparar o cambiar y ayudas." },
      contacto: { solicitud: true }, llamada: { solicitud: true }, formulario: { solicitud: true }, preparar: { solicitud: true }
    },

    final: {
      principal: { titulo: "¡Listo! Visita pedida", pasos: [
        "Te llamamos para confirmar el día y la hora de la visita.",
        `El técnico revisa la caldera y te da el precio por escrito antes de cambiar nada. La visita (${V.precio}) se descuenta si reparamos.`,
        "Mientras tanto, no abras la caldera ni la rearmes más de una vez. Si huele a gas, sal y llama al 900 750 750 o al 112."
      ] },
      llamada: { titulo: "¡Listo! Te llamamos", pasos: ["Te llamamos en horario de oficina (" + N.horario + ")."] }
    },
    revelar: [".trabajo figure"],
    legal: {
      emergencia: "Si huele a gas, no toques interruptores, sal de casa y llama desde fuera a urgencias de la distribuidora (gas natural en Granada: 900 750 750) o al 112. Si salta el detector de monóxido o hay mareos o dolor de cabeza con la caldera encendida, sal, ventila y llama al 112.",
      actividad: `es un servicio que pone en contacto a quien tiene una avería o necesita revisar o cambiar su caldera en ${N.zona} con un servicio técnico independiente de calderas de su zona. No es servicio oficial de ningún fabricante. Los diagnósticos, los presupuestos y las reparaciones los hace siempre ese servicio técnico.`,
      cesion: "un servicio técnico de calderas de tu zona",   // modelo de intermediación (Juan, 30-11-2026): a quién pasamos la solicitud, con su permiso
      orienta: "Te orienta de forma general sobre tu caldera (qué puedes mirar sin riesgo, lo más probable según el síntoma, precios orientativos, revisiones y ayudas) y organiza la visita del técnico.",
      decide: "el diagnóstico, la pieza, el precio y si conviene reparar o cambiar los decide siempre el técnico con la caldera delante",
      precios: [`La visita y el diagnóstico cuestan ${V.precio} (50 € más IVA) y se descuentan de la factura si se repara.`, "Los demás precios de la web son orientativos, de mercado; el precio vinculante es el del presupuesto por escrito que aceptas antes de cambiar ninguna pieza.", "Las reparaciones tienen la garantía que figure por escrito en la factura, además de la que marque la ley."],
      datosCaso: "lo que le pasa a tu caldera, su marca, modelo y códigos, el combustible, si hay personas mayores, bebés o enfermos en casa y la dirección de la visita", cita: "la visita del técnico",
      conserva: "Los datos de una reparación o revisión hecha, mientras dure la garantía, el plazo de guardar el certificado y los plazos legales de facturación (hasta seis años)."
    },
    schema: { tipo: "HVACBusiness", descripcion: "Reparación, revisión y cambio de calderas de gas y gasóleo en Granada y su área metropolitana, todas las marcas, con el precio de la visita dicho antes de ir.", area: "Granada y área metropolitana", precio: "€€", horas: ["Mo-Fr 08:30-14:00", "Mo-Fr 16:00-19:30"] }
  };
}

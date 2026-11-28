// Contenido de la web que depende de precios y normas (cambia con el tiempo): precios orientativos y
// preguntas frecuentes. Todo sale de conocimiento/resumen-para-andres.md (fuentes y fechas en
// conocimiento/calderas-granada.md y caducidad.md, consultadas el 28-11-2026). Es lo mismo que dice Andrés.
// PENDIENTE: cuando la empresa fije sus precios (revisión, hora, mantenimiento), ponerlos aquí en lugar de los de mercado y decir si llevan IVA
// PENDIENTE: quitar la deducción de la Renta de la pregunta de ayudas en cuanto acabe 2026 (caduca el 31-12-2026 salvo prórroga)
window.__BLOQUE = {
  bajada: "Rangos de mercado, no tarifas nuestras. El precio de tu avería te lo da el técnico por escrito antes de cambiar ninguna pieza.",
  resumen: "Orientativo: revisión de una caldera de gas, unos 95 € de media (de 57 a 210 € según la empresa). Hora de técnico, 40 a 60 €. Vaso de expansión, unos 250 €; válvula de seguridad, 100 a 300 €. Caldera de condensación de 24 kW instalada en un piso, 1.200 a 2.000 €. Calentador estanco instalado, 400 a 800 €.",
  casos: [
    { quien: "Revisión de caldera de gas", cifra: "≈ 95 €", texto: "De media, con mucha diferencia entre empresas: de unos 57 a 210 €. Un instalador independiente suele cobrar de 65 a 145 €." },
    { quien: "Hora de técnico", cifra: "40 – 60 €", texto: "Mínimo una hora. La visita y el diagnóstico tienen su precio aparte, dicho antes de ir." },
    { quien: "Vaso de expansión", cifra: "≈ 250 €", texto: "El depósito que absorbe la presión. Si está sin carga, la caldera pierde presión a menudo." },
    { quien: "Válvula de seguridad", cifra: "100 – 300 €", texto: "Si gotea por el tubo de abajo, no la toques: la cambia el técnico." },
    { quien: "Caldera de condensación instalada", cifra: "1.200 – 2.000 €", texto: "De 24 kW en un piso. Sube si hay que adaptar la salida de humos o el desagüe." },
    { quien: "Calentador estanco instalado", cifra: "400 – 800 €", texto: "El que toma el aire de fuera y no de la cocina." }
  ],
  fuente: "Orientativo: OCU (revisiones), Habitissimo y tiendas con instalación, consultados en noviembre de 2026. En España estos precios son libres: no hay tarifa oficial."
};

window.__PREGUNTAS = [
  ["Huele a gas: ¿qué hago?", "No es para pedir cita: es una emergencia. No toques interruptores, timbres ni enchufes y no enciendas nada con llama. Abre las ventanas, cierra la llave del gas y sal de casa. Desde fuera, llama a urgencias de gas (en Granada, la distribuidora de gas natural: 900 750 750, gratis y 24 horas) o al 112."],
  ["¿Cada cuánto hay que revisar la caldera?", "La de gas (natural, butano o propano), cada dos años; la de gasóleo, cada año; un calentador de gas pequeño, cada cinco años. Si el manual de tu caldera pide menos tiempo, manda el manual. La hace una empresa habilitada que eliges tú y te deja un certificado que tienes que guardar."],
  ["Me han dicho que viene «el del gas» a revisar: ¿es obligatorio?", "La inspección de la instalación de gas natural existe, pero es cada cinco años, la hace la distribuidora, avisa antes por carta y la cobra en la factura del gas, nunca en mano. No existe una «revisión anual obligatoria del gas». Si alguien llama sin carta, con prisa por cambiar el tubo o por cobrar en el momento, no abras: comprueba en el teléfono de tu factura, no pagues y, si sospechas, avisa a la policía."],
  ["Mi caldera pierde presión: ¿qué hago?", "Mira la aguja del manómetro con la calefacción fría. Puedes rellenar con el grifo de llenado hasta lo que diga tu fabricante, normalmente entre 1 y 1,5 bar, y cerrar bien el grifo. Si tienes que rellenar a menudo, lo más probable es una fuga, la válvula de seguridad o el vaso de expansión sin carga: ahí tiene que ir el técnico. No abras la caldera."],
  ["La caldera se ha bloqueado con un código: ¿la rearmo?", "Una sola vez. Si vuelve a bloquearse, no insistas, sobre todo si el código es de llama, de sobrecalentamiento o de humos. Mira antes que haya luz, que la llave del gas esté abierta y que quede gas en la bombona. Apunta el código y la marca: con eso el técnico va con la pieza más probable."],
  ["¿Me compensa reparar o cambiar la caldera?", "No hay una regla oficial. Si tiene más de unos quince años y la avería es cara (intercambiador, placa o quemador), conviene estudiar el cambio a una de condensación, que gasta del orden de un 25 % menos de gas. El técnico te da las dos cifras y decides tú."],
  ["¿Hay ayudas para cambiar la caldera?", "Para una caldera nueva de gas o de gasóleo no nos consta ninguna subvención pública: desde 2025 la Unión Europea no permite subvencionarlas, y los «Plan Renove» de las marcas son descuentos comerciales. Si cambias a aerotermia hay certificados de ahorro energético, orientativamente unos 2.800 €, que no son una subvención directa, y una deducción de la Renta que vence el 31 de diciembre de 2026, con muy poco margen. Lo confirma el técnico o un asesor."],
  ["¿Sois el servicio oficial de mi marca?", "No. Somos un servicio técnico independiente y trabajamos con todas las marcas. Si tu caldera aún está en garantía del fabricante, llama antes a su servicio oficial: que la toque otro puede hacer que la pierdas."],
  ["¿{asistente} es una persona?", "No. {asistente} es un asistente con inteligencia artificial: te dice qué puedes mirar sin riesgo, apunta tu aviso para que no tengas que repetirlo y reserva la visita. El diagnóstico, el presupuesto y la reparación los hace siempre un técnico de la empresa."]
];

// Contenido de la web que depende de precios y normas (cambia con el tiempo): precios de mercado
// orientativos y preguntas frecuentes. Todo sale de conocimiento/resumen-para-andres.md (fuentes y
// fechas en conocimiento/aire-granada.md y caducidad.md, consultadas el 28-11-2026). Es lo mismo que dice Andrés.
// PENDIENTE: que la empresa valide los rangos de mercado o los cambie por sus precios propios (con IVA)
// OJO: el precio de la visita (60,50 €) también está escrito en la primera pregunta: si cambia en cerebro.mjs, cámbialo aquí.
// PENDIENTE: quitar o cambiar la pregunta de la deducción de la Renta en cuanto acabe 2026 (caduca el 31-12-2026 salvo prórroga)
window.__BLOQUE = {
  bajada: "Precios de mercado, IVA incluido. No son nuestras tarifas: el precio cerrado te lo damos por escrito antes de empezar.",
  resumen: "De mercado, IVA incluido: un split de 2.250 a 3.000 frigorías instalado con aparato, de 800 a 1.200 €; solo la mano de obra básica, de 220 a 300 €. Buscar y reparar una fuga y recargar, de 120 a 250 €. Limpieza y revisión de un split, unos 100 €. El precio cerrado lo da el técnico, por escrito.",
  casos: [
    { quien: "Split instalado, con aparato", cifra: "800 – 1.200 €", texto: "De 2.250 a 3.000 frigorías, para un dormitorio o un salón normal. Las marcas premium, más." },
    { quien: "Solo la instalación", cifra: "220 – 300 €", texto: "Mano de obra básica, si ya tienes el aparato. Suben los metros de tubo, la altura y los muros de piedra." },
    { quien: "Fuga y carga de gas", cifra: "120 – 250 €", texto: "Buscar la fuga, repararla, hacer vacío y cargar. Más si la fuga es complicada." },
    { quien: "Limpieza y revisión", cifra: "≈ 100 €", texto: "Por split y año (de 60 a 300 €). Si huele mal, hace falta limpieza a fondo." },
    { quien: "Conductos, piso de 60-90 m²", cifra: "1.500 – 4.000 €", texto: "Con preinstalación hecha. Sin ella, de 2.400 a 5.500 € o más." },
    { quien: "Reparación", cifra: "30 – 70 €/hora", texto: "Más la pieza: una sonda, de 100 a 130 €; una placa, de 150 a 300 €; un compresor, de 300 a 500 €." }
  ],
  fuente: "Orientativo: precios de mercado en España revisados en noviembre de 2026 (guías de precios y tiendas con instalación). Las urgencias y la temporada alta suelen llevar recargo. El diagnóstico y el precio cerrado los da el técnico."
};

window.__PREGUNTAS = [
  ["¿Cuánto cuesta que venga el técnico por una avería?", "La visita son 60,50 € (50 € más IVA): el desplazamiento y el diagnóstico en tu casa. Si reparamos, se descuentan. Antes de reparar te decimos el precio por escrito, y tú decides."],
  ["Mi aire no enfría. ¿Le falta gas?", "Puede ser, pero antes mira el mando (copo es frío, sol es calor), limpia los filtros y espera tres o cuatro minutos: el compresor tarda en arrancar. Si sigue igual y la máquina de fuera no arranca, lo más probable es una pieza como el condensador de arranque. Y si falta gas, es que hay una fuga."],
  ["¿Me podéis cargar el gas y ya está?", "El gas no se gasta: si falta, hay una fuga. Cargar sin repararla es pagar dos veces, porque se vuelve a ir. Lo correcto es localizar la fuga, repararla, hacer vacío y cargar, y solo puede hacerlo una empresa habilitada en gases fluorados."],
  ["Tengo un aire viejo con gas R-22. ¿Se puede recargar?", "No. Desde 2015 está prohibido usar R-22 para el mantenimiento. Si pierde gas o se rompe el compresor, lo razonable es cambiarlo por uno nuevo, que ya lleva R-32. Si tu aparato es de R-410A, se puede reparar y recargar con normalidad."],
  ["¿Qué potencia necesito?", "Como orientación, unas 100 frigorías por metro cuadrado: un dormitorio de 10 a 15 m² necesita unas 2.000-2.250 frigorías y un salón de 20 a 25 m², unas 2.600-3.000. Más si le da el sol de tarde, tiene mucho cristal o es último piso. El cálculo bueno lo hace el técnico."],
  ["Vivo en un bloque. ¿Puedo poner la máquina en la fachada?", "Háblalo antes con el presidente o el administrador. Los tribunales lo miran caso a caso: sin perforar elementos comunes ni alterar la fachada suele haber menos problema, pero si el edificio tiene preinstalación común, se ha llegado a ordenar retirar aparatos de la fachada. En el Albaicín, el Sacromonte, el Realejo o el centro puede hacer falta licencia."],
  ["¿Lo puede instalar cualquiera?", "No. Solo una empresa habilitada en gases fluorados, con técnicos con certificado, puede instalar un split, reparar el circuito o cargar gas (Real Decreto 115/2017). Ni un particular ni un amigo."],
  ["¿Comprar un aire acondicionado desgrava?", "Por sí solo, no. La deducción de la Renta por eficiencia energética exige certificados energéticos de antes y después, y vale para obras terminadas y certificadas en 2026: va muy justo y no nos consta prórroga. Tampoco nos consta ninguna subvención directa."],
  ["¿{asistente} es una persona?", "No. {asistente} es un asistente con inteligencia artificial que te orienta con precios de mercado y apunta tus datos para que no tengas que repetirlos. El diagnóstico, la potencia y el precio cerrado los da siempre un técnico de la empresa."]
];

// Contenido de la web que depende de precios, incentivos y normas (cambia con el tiempo): precios de mercado
// orientativos y preguntas frecuentes. Todo sale de conocimiento/resumen-para-andres.md (fuentes y fechas en
// conocimiento/placas-california.md y caducidad.md, consultadas el 04-12-2026). Es lo mismo que dice Andrés.
// PENDIENTE: que el instalador colaborador valide los rangos y diga si el estudio es sin costo.
// PENDIENTE: revisar cada 6 meses (incentivos, tarifas de las compañías de luz y precios; ver conocimiento/caducidad.md).
window.__BLOQUE = {
  bajada: "Precios de mercado en California, antes de incentivos. No son los precios de ningún instalador: la cotización se la dan por escrito.",
  resumen: "De mercado en California: unos 2.50 dólares por vatio instalado. Un sistema de 6 kilovatios ronda los 14,000 a 15,500 dólares; uno de 5 a 8 kilovatios, de 12,000 a 22,000. Una batería de casa, de 13,000 a 16,500 dólares aparte. El crédito federal del 30 % para el dueño se acabó. La cotización la da el instalador.",
  casos: [
    { quien: "Por vatio instalado", cifra: "≈ $2.50", texto: "Media de California, antes de incentivos. Sube con techo de teja, dos pisos o si hay que cambiar el panel eléctrico." },
    { quien: "Sistema de 6 kW", cifra: "$14,200 – $15,400", texto: "Riverside unos $14,200, Los Ángeles unos $14,900 y San Diego unos $15,400." },
    { quien: "Sistema de 5 a 8 kW", cifra: "$12,000 – $22,000", texto: "Según la casa y el consumo. En Fresno, 8 kW rondan los $21,700." },
    { quien: "Batería de casa", cifra: "$13,000 – $16,500", texto: "Una de unos 13 kWh, instalada, aparte de los paneles." },
    { quien: "Crédito federal del 30 %", cifra: "Se acabó", texto: "Para el dueño de la casa, desde 2026 ya no existe, ni para paneles ni para baterías." },
    { quien: "Cargo fijo de la luz", cifra: "≈ $24 al mes", texto: "Con Edison, PG&E y SDG&E ($12 o $6 con FERA o CARE). Los paneles no lo quitan: el recibo no llega a cero." }
  ],
  fuente: "Orientativo: precios de mercado en California revisados en diciembre de 2026 (EnergySage y guías del sector). La cotización y el ahorro estimado se los da el instalador por escrito."
};

window.__PREGUNTAS = [
  ["¿Es verdad que hay paneles gratis o un programa del gobierno?", "No. No hay un programa que regale paneles a todos, y si alguien le dice que «el gobierno paga», desconfíe. Para propietarios de bajos ingresos en ciertas zonas existe DAC-SASH, de GRID Alternatives: (866) 921-4696. Nosotros no somos del gobierno."],
  ["¿Cuánto cuestan los paneles solares en California?", "De mercado, unos 2.50 dólares por vatio instalado: un sistema de 6 kilovatios ronda los 14,000 a 15,500 dólares, y uno de 5 a 8 kilovatios, de 12,000 a 22,000, antes de incentivos. La cotización exacta se la da el instalador por escrito después del estudio."],
  ["¿Todavía hay crédito fiscal del 30 %?", "Para el dueño de la casa, no: se acabó para los sistemas instalados desde 2026, también para las baterías. En arrendamiento o PPA, la empresa dueña del sistema todavía puede cobrar un crédito, pero es de la empresa, no suyo. Consulte a su preparador de impuestos."],
  ["¿Me conviene una batería?", "Con las reglas de facturación desde 2023, la luz que le sobra al mediodía se la pagan muy poco. La batería la guarda para la tarde y la noche, cuando es más cara; por eso unas 3 de cada 4 instalaciones nuevas en California la llevan. Una batería de casa cuesta de 13,000 a 16,500 dólares instalada."],
  ["¿Es mejor comprar, financiar o rentar?", "Comprando o financiando, los paneles son suyos; pida siempre el precio de contado para ver si el préstamo lleva comisión. En arrendamiento o PPA paga una cuota y la empresa es la dueña: mire si la cuota sube cada año, cuántos años dura y qué pasa si vende la casa."],
  ["¿Y si firmo y me arrepiento?", "Si firma en su casa, tiene 3 días hábiles para cancelar por escrito, o 5 si tiene 65 años o más. El anticipo no puede pasar de 1,000 dólares o del 10 % del precio. Antes de firmar le tienen que dar la Guía de Protección al Consumidor de la CPUC, en español si la pide."],
  ["¿Se quedará mi recibo de luz en cero?", "No. Aunque los paneles cubran casi todo su consumo, queda un cargo fijo de la compañía de luz de unos 24 dólares al mes con Edison, PG&E y SDG&E. Si alguien le promete el recibo en cero, desconfíe."],
  ["¿Me van a llamar muchas empresas?", "No. Sus datos van a un solo instalador con licencia, y solo si usted dice que sí. Puede retirar el permiso cuando quiera."],
  ["¿{asistente} es una persona?", "No. {asistente} es un asistente con inteligencia artificial que le orienta y le ayuda a pedir la cita de estudio. No vende, no da cotizaciones y no promete ahorros: eso lo hace el instalador con licencia, por escrito."]
];

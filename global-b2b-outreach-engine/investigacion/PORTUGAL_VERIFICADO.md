# Portugal: comprobado en las fuentes oficiales (28-11-2026)

Fuentes leídas directamente:
- Lei n.º 41/2004, versión consolidada en el Diário da República: https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2004-106523049
- CNPD, Diretriz/2022/1 sobre comunicações eletrónicas de marketing direto: https://www.cnpd.pt/umbraco/surface/cnpdDecision/download/121958

## Lo que dice la ley (art. 13.º-A y 13.º-B, en vigor desde 30-08-2012)
- **13.º-A.1:** necesita consentimiento previo expreso de las **personas singulares** el marketing directo por llamadas
  automáticas sin intervención humana, fax o correo electrónico, «incluindo SMS, EMS, MMS **e outros tipos de aplicações
  similares**» (esto alcanza a los mensajes de aplicaciones: Instagram, WhatsApp…).
- **13.º-A.2:** no se aplica a las **personas colectivas**: se les puede enviar hasta que lo rechacen y se inscriban en la lista
  de la DGC.
- **13.º-A.4:** prohibido ocultar la identidad del remitente o no dar un medio válido para pedir la baja.
- **13.º-B.1:** hay que llevar una lista de quién consintió y de quién no se opuso.
- **13.º-B.5:** obligación de **consultar la lista de la DGC**, que se actualiza cada mes y se entrega a petición.
- **Art. 14.º (multas):** para empresas, de **5.000 € a 5.000.000 €** por enviar incumpliendo el 13.º-A.1 o .2.

## Lo que dice la CNPD (Diretriz 2022/1)
- Punto 3: el régimen es el mismo para email, SMS y **llamadas, sean automáticas o con intervención humana**.
- Nota 2: la directriz no trata a las personas colectivas (remite a los arts. 13.º-A y 13.º-B).
- Consecuencia: a un **autónomo (pessoa singular)** no se le puede escribir, mandar SMS o mensajes ni llamar (ni con
  persona ni con IA) sin consentimiento previo.

## Además
- Ley europea de IA, art. 50.1 (desde el 2-8-2026): decir al principio de la llamada que es una IA. (Fuente secundaria:
  https://artificialintelligenceact.eu/es/article/50/)
- Instagram: sus normas prohíben los mensajes masivos o automatizados (no verificado en el texto de Meta en esta sesión).

## Prueba real: técnicos en Lisboa (28-11-2026)
- Apify `compass/crawler-google-places`, run `PzOHK5AKYZAPS29u3`, conjunto de datos `wvLA3II6wfe34MBoj` (en la cuenta de Apify de Juan).
- Búsquedas (pt-PT, «Lisboa, Portugal», 50 por búsqueda): reparação de eletrodomésticos · assistência técnica eletrodomésticos ·
  reparação de máquinas de lavar · técnico de eletrodomésticos. 200 resultados.
- Ruido: unas 40 lavanderías (por «máquinas de lavar»), tiendas (Worten, FNAC, Radio Popular) y fontaneros. Quitar ese término.
- Técnicos de electrodomésticos útiles: unos 57 fichas, unos 40 negocios distintos (SOS dos Fogões, sospiquetes y tecnicodegas
  aparecen con varias fichas).
- Por el nombre: 15 sociedades claras (Lda / Unipessoal / Limitada), 8 personas físicas claras, unos 18 sin saber
  (marcas sin forma jurídica; hay que mirar el NIF en su web).
- Climatización (para la tarifa de 42 €): 8 negocios, casi todos sociedades.

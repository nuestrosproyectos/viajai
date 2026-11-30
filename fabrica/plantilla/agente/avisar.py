"""
Aviso a Juan por WhatsApp con cada solicitud nueva (pedido por Juan el 28-11-2026).

Dos formas (WHATSAPP_MODO en el .env):
  · "callmebot": gratis, a tu propio WhatsApp. Para activarla: guardar el contacto de CallMeBot y mandarle
    «I allow callmebot to send me messages»; contesta con la clave (WHATSAPP_CLAVE). Su uso gratis es personal.
  · "meta": la API oficial de WhatsApp (Meta). Sale desde un número de empresa (puede ser el de Zadarma) y
    cuesta unos 0,017 € + IVA por aviso. Necesita una plantilla aprobada con UN parámetro de texto
    (WHATSAPP_PLANTILLA), el identificador del número (WHATSAPP_NUMERO_ID) y el token (WHATSAPP_TOKEN).
WHATSAPP_DESTINO: el móvil que recibe los avisos (el de Juan), con prefijo, sin + ni espacios: 34600111222.
Si no está configurado, no hace nada (la solicitud ya está guardada igualmente).
"""

import json
import logging
import os
import urllib.parse
import urllib.request

log = logging.getLogger("fabrica")

ETIQUETAS = {"averia": "Avería", "caldera": "Caldera", "codigo": "Código", "energia": "Energía", "aparato": "Aparato",
             "marca": "Marca", "que": "Necesita", "equipo": "Equipo", "problema": "Qué le pasa", "exterior": "Máquina de fuera"}
CONTACTO = ("nombre", "telefono", "direccion", "municipio", "franja", "tipo", "urgente", "notas", "numero", "origen",
            "web", "marca_web", "llamante", "creado", "pagina", "ficha", "inicio", "consentimiento", "permiso", "consiente")


def _tel(t: str) -> str:
    t = "".join(c for c in str(t) if c.isdigit())
    return f"{t[:3]} {t[3:6]} {t[6:]}" if len(t) == 9 else t


def texto_aviso(r: dict, marca: str = "") -> str:
    """El mensaje, en líneas cortas para leerlo de un vistazo en el móvil."""
    lineas = [("🚨 URGENTE · " if r.get("urgente") else "🔧 ") + f"Nueva solicitud{' de ' + marca if marca else ''}"
              + (f" ({r['origen']})" if r.get("origen") else "")]
    lineas.append(" · ".join(x for x in (r.get("nombre"), _tel(r.get("telefono", ""))) if x))
    caso = [f"{ETIQUETAS.get(k, k.capitalize())}: {v}" for k, v in r.items()
            if k not in CONTACTO and isinstance(v, (str, int)) and str(v).strip()]
    lineas += caso[:5]
    donde = ", ".join(x for x in (r.get("direccion"), r.get("municipio")) if x)
    if donde or r.get("franja"):
        lineas.append(" · ".join(x for x in (donde, r.get("franja")) if x))
    if r.get("notas"):
        lineas.append("Notas: " + str(r["notas"])[:300])
    if r.get("numero"):
        lineas.append("Nº " + str(r["numero"]))
    c = r.get("consentimiento")
    if isinstance(c, dict) and c.get("acepta"):  # intermediación: prueba del permiso para pasar sus datos
        lineas.append("✅ Permiso para pasar sus datos: sí" + (f" · {c['como']}" if c.get("como") else ""))
    return "\n".join(l for l in lineas if l.strip())


def avisar(registro: dict, marca: str = "") -> bool:
    """Manda el aviso por WhatsApp. Devuelve True si salió. Nunca lanza errores (no debe tumbar nada)."""
    modo = os.getenv("WHATSAPP_MODO", "").lower()
    destino = os.getenv("WHATSAPP_DESTINO", "")
    if not modo or not destino:
        return False
    texto = texto_aviso(registro, marca)
    try:
        if modo == "callmebot":
            base = os.getenv("WHATSAPP_URL_PRUEBA") or "https://api.callmebot.com/whatsapp.php"
            url = base + "?" + urllib.parse.urlencode({"phone": destino, "text": texto, "apikey": os.environ["WHATSAPP_CLAVE"]})
            urllib.request.urlopen(url, timeout=10).read()
        elif modo == "meta":
            # Los parámetros de una plantilla no admiten saltos de línea: van separados por « · »
            cuerpo = {"messaging_product": "whatsapp", "to": destino, "type": "template",
                      "template": {"name": os.getenv("WHATSAPP_PLANTILLA", "nueva_solicitud"), "language": {"code": "es"},
                                   "components": [{"type": "body", "parameters": [{"type": "text", "text": texto.replace("\n", " · ")[:1000]}]}]}}
            url = os.getenv("WHATSAPP_URL_PRUEBA") or f"https://graph.facebook.com/v21.0/{os.environ['WHATSAPP_NUMERO_ID']}/messages"
            req = urllib.request.Request(url, data=json.dumps(cuerpo, ensure_ascii=False).encode(), method="POST",
                                         headers={"content-type": "application/json", "authorization": "Bearer " + os.environ["WHATSAPP_TOKEN"]})
            urllib.request.urlopen(req, timeout=10).read()
        else:
            log.warning("WHATSAPP_MODO desconocido: %s", modo)
            return False
        log.info("WhatsApp enviado a %s", destino[-3:].rjust(len(destino), "·"))
        return True
    except Exception as e:
        log.warning("no se pudo mandar el WhatsApp: %s", e)
        return False

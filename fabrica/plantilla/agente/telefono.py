"""
Andrés por TELÉFONO (llamadas desviadas desde el móvil de Juan a un número fijo virtual conectado a LiveKit).

Lo mismo que el agente de la web (agente.py: oído, cerebro, voz, apuntador, silencios y despedida), con
estas diferencias:
  · No hay pantalla: los datos se apuntan aquí y la solicitud se guarda en avisos-telefono.jsonl
    (y se manda a AVISOS_URL si está puesto, el mismo /aviso que usa la web).
  · Saludo corto y sin marca (decisión de Juan, 28-11-2026): «Hola, soy Andrés, el técnico virtual. ¿Qué te pasa?».
    Un solo móvil atiende varios negocios y provincias: por lo que cuenta el cliente, la recepción le pasa
    la llamada al técnico del negocio que toca (calderas, aire…), con todo lo que ya ha dicho.
  · Si llega el número de quien llama, Andrés le ofrece llamarle a ese mismo (se confirma, no se da por hecho).
  · El teléfono se lee siempre de tres en tres cifras. Si el cliente cuelga, se cierra la llamada.

Uso:  TELEFONO_WEBS=calderas,aire-acondicionado  python fabrica/plantilla/agente/telefono.py dev
      (antes:  node fabrica/construir.mjs --todas  para tener <web>/agente/ al día)
"""

import asyncio
import json
import logging
import os
import re
import time
import urllib.request
from pathlib import Path

from livekit import rtc
from livekit.agents import Agent, AgentServer, JobContext, RunContext, ToolError, cli, function_tool, llm

import agente
from agente import Negocio, Tecnico, atender, cargar_negocio
from avisar import avisar

log = logging.getLogger("fabrica")

RAIZ = Path(__file__).resolve().parents[3]  # la carpeta del repositorio (fabrica/plantilla/agente/ → raíz)


def _carpeta(web: str) -> Path:
    p = Path(web)
    if p.is_absolute() or (p / "web.json").exists():
        return p
    return RAIZ / web / "agente"


NEGOCIOS: list[Negocio] = [cargar_negocio(_carpeta(w.strip())) for w in os.getenv("TELEFONO_WEBS", "").split(",") if w.strip()]
NOMBRE = (NEGOCIOS[0].web["asistente"]["nombre"] if NEGOCIOS else "Andrés")
SALUDO_TELEFONO = os.getenv("SALUDO_TELEFONO", f"Hola, soy {NOMBRE}, el técnico virtual. ¿Qué te pasa?")
AVISOS_ARCHIVO = Path(os.getenv("AVISOS_ARCHIVO", RAIZ / "avisos-telefono.jsonl"))
AVISOS_URL = os.getenv("AVISOS_URL", "")  # p. ej. https://servidor-de-las-webs/aviso


def numero_del_llamante(p: rtc.RemoteParticipant) -> str | None:
    """El número de quien llama, si la operadora lo pasa (con desvío, normalmente llega el del cliente)."""
    if p.kind != rtc.ParticipantKind.PARTICIPANT_KIND_SIP:
        return None
    cifras = re.sub(r"\D", "", p.attributes.get("sip.phoneNumber", ""))
    cifras = cifras[2:] if len(cifras) == 11 and cifras.startswith("34") else cifras
    return cifras if len(cifras) == 9 and cifras[0] in "6789" else None


def instrucciones_telefono(neg: Negocio) -> str:
    """Las instrucciones de la web, con lo que cambia al teléfono al final (lo último manda)."""
    # Intermediación: el permiso para pasar sus datos al profesional va en la misma pregunta de confirmar los datos.
    permiso = f" y si le parece bien que pasemos sus datos a {neg.cesion} para que le llame" if neg.cesion else ""
    llama = f"le llama después {neg.cesion}, que es quien le atiende" if neg.cesion else "una persona del equipo le llama después para confirmar"
    return neg.instrucciones + f"""

# AHORA ESTÁS AL TELÉFONO (esto manda sobre todo lo anterior)
- Te han llamado por teléfono: NO hay web ni pantalla. No hables de la web, la pantalla, el formulario, la ficha ni los botones, no digas «como ves» y no uses mostrar_en_pagina.
- Ya has saludado con «{SALUDO_TELEFONO}». No vuelvas a presentarte. Si te preguntan quién eres: eres {NOMBRE}, el técnico virtual de {neg.web['marca']}; {llama}.
- Frases cortas y naturales, como al teléfono: nada de listas, símbolos, enlaces ni correos.
- Teléfonos, siempre de tres en tres cifras («seis cinco cinco, dos cero cuatro, tres uno ocho»).
- Pide los datos en dos preguntas como mucho (nombre y teléfono; municipio, calle y número, y si le viene mejor por la mañana o por la tarde). Después repíteselos UNA vez y pregunta si está todo bien{permiso}; la solicitud se envía sola cuando diga que sí. No digas qué día ni a qué hora irá el técnico: le llamamos para confirmarlo.
- Si no entiendes algo (la línea se oye mal), pide que lo repita en pocas palabras; con las cifras, que las diga despacio."""


def registrar_aviso(neg: Negocio, datos: dict, envio: dict, llamante: str | None) -> str:
    """Guarda la solicitud del teléfono (y la manda al servidor de avisos si está puesto). Devuelve el nº de aviso."""
    numero = "T-" + time.strftime("%y%m%d-%H%M%S")
    registro = {**datos, **{k: v for k, v in envio.items() if v not in ("", None)},
                "numero": numero, "origen": "teléfono", "web": neg.id, "marca_web": neg.web["marca"],
                "llamante": llamante or "", "creado": time.strftime("%Y-%m-%dT%H:%M:%S%z")}
    with AVISOS_ARCHIVO.open("a", encoding="utf-8") as f:
        f.write(json.dumps(registro, ensure_ascii=False) + "\n")
    if AVISOS_URL:
        try:
            req = urllib.request.Request(AVISOS_URL, data=json.dumps(registro, ensure_ascii=False).encode(),
                                         headers={"content-type": "application/json"}, method="POST")
            urllib.request.urlopen(req, timeout=8).read()
        except Exception as e:  # queda guardada en el archivo igualmente
            log.warning("no se pudo mandar el aviso al servidor: %s", e)
    log.info("AVISO DE TELÉFONO %s: %s", numero, json.dumps(registro, ensure_ascii=False)[:300])
    avisar(registro, neg.web["marca"])  # WhatsApp a Juan (si está configurado)
    return numero


class TecnicoTelefono(Tecnico):
    """El técnico de un negocio, al teléfono: sin pantalla, los datos se quedan aquí."""

    def __init__(self, neg: Negocio, llamante: str | None = None, chat_ctx: llm.ChatContext | None = None, pase: bool = False) -> None:
        super().__init__(neg=neg, instrucciones=instrucciones_telefono(neg), chat_ctx=chat_ctx)
        self.llamante = llamante
        self.pase = pase  # viene de la recepción: tiene que contestar ya a lo que contó el cliente
        if llamante:
            # Se apunta como propuesta: Andrés lo confirma con el cliente; si dice otro, vale el que diga.
            self.datos["telefono"] = llamante

    async def on_enter(self) -> None:
        if self.pase:
            self.session.generate_reply()

    async def _rpc(self, metodo: str, datos: dict) -> str:
        """Lo que en la web hace la pantalla, aquí se hace sin ella."""
        if metodo == "rellenar":
            return "ok"
        if metodo == "senalar":
            return "ok (al teléfono no hay pantalla)"
        if metodo == "enviar":
            faltan = [c for c in self.neg.obligatorios if c not in self.datos]
            if faltan:
                raise ToolError("Faltan datos para enviar: " + ", ".join(faltan))
            if self.neg.cesion:
                if not datos.get("consiente"):
                    raise ToolError(f"Falta que el cliente acepte que pasemos sus datos a {self.neg.cesion}.")
                datos = {**datos, "consentimiento": {"acepta": True, "como": "llamada de teléfono con el asistente", "a": self.neg.cesion,
                                                     "fecha": time.strftime("%Y-%m-%dT%H:%M:%S%z")}}
            datos = {k: v for k, v in datos.items() if k != "consiente"}
            numero = await asyncio.to_thread(registrar_aviso, self.neg, dict(self.datos), datos, self.llamante)
            self.enviado, self.aviso = True, numero
            return f"ok {numero}"
        raise ToolError("Al teléfono no hay pantalla.")

    def _nota_estado(self) -> str:
        partes = []
        if self.llamante and "nombre" not in self.datos and self.datos.get("telefono") == self.llamante:
            t = self.llamante
            partes.append(f"El cliente llama desde el {t[:3]} {t[3:6]} {t[6:]}. Cuando pidas los datos, NO le pidas el teléfono: "
                          f"pregúntale si le llamamos a este mismo, el que acaba en {t[6]} {t[7]} {t[8]}. Si da otro, vale el que diga.")
        if self.datos:
            partes.append("Ya tienes apuntado: " + "; ".join(f"{c}: {v}" for c, v in self.datos.items()) + ".")
            faltan = [c for c in dict.fromkeys(self.neg.obligatorios + ("franja",)) if c in self.neg.campos and c not in self.datos]
            if faltan and not self.enviado:
                partes.append("Para la solicitud faltan: " + ", ".join(faltan) + ". Pídelos juntos en una sola pregunta.")
            elif not self.enviado:
                partes.append("Ya están todos los datos. Si aún no se los has repetido, repítelos UNA vez (el teléfono de tres en tres "
                              "cifras, el municipio y la calle) y pregunta si está todo bien. Cuando diga que sí, la solicitud se envía "
                              "sola: dile que queda enviada y que le llamamos para confirmar el día y la hora. NUNCA preguntes «¿la envío?».")
        if self.enviado:
            partes.append("La solicitud YA SE HA ENVIADO: si aún no se lo has dicho, confírmaselo en una frase y pregúntale si "
                          "necesita algo más. NO te despidas ni cuelgues hasta que el cliente se despida.")
        return ("[Nota interna (no la leas ni la menciones): " + " ".join(partes) + "]") if partes else ""


class Recepcion(Agent):
    """Primeros segundos de una llamada a un móvil que atiende varios negocios: averigua cuál es por lo que
    cuenta el cliente y le pasa la llamada a su técnico, sin que el cliente note el cambio."""

    def __init__(self, negocios: list[Negocio], llamante: str | None) -> None:
        self.negocios = {n.id: n for n in negocios}
        self.llamante = llamante
        self.al_pasar = None  # lo pone atender(): así la llamada sabe qué técnico atiende
        lista = "\n".join(f"- {n.id}: {n.web['marca']}, {n.web.get('sector', '')}" for n in negocios)
        super().__init__(instructions=f"""Eres {NOMBRE}, el técnico virtual que coge el teléfono. Ya has saludado con «{SALUDO_TELEFONO}». Español de España.
Atiendes estos servicios:
{lista}
En cuanto sepas por lo que cuenta el cliente a cuál de ellos corresponde, llama a la herramienta pasar_a_negocio con su id, SIN decir nada antes (el técnico de ese servicio le contestará enseguida).
Si todavía no queda claro, pregúntale en una frase corta qué necesita (por ejemplo, si es la caldera o el aire acondicionado).
Si no es ninguno de estos servicios, díselo con amabilidad en una frase y despídete.
Nunca inventes datos ni precios.""")

    @function_tool()
    async def pasar_a_negocio(self, context: RunContext, negocio: str):
        """Pasa la llamada al técnico del servicio que necesita el cliente.

        Args:
            negocio: el id del servicio (uno de la lista de tus instrucciones)
        """
        neg = self.negocios.get(negocio.strip())
        if not neg:
            raise ToolError("Ese servicio no existe. Usa uno de: " + ", ".join(self.negocios))
        ctx = self.chat_ctx.copy(exclude_function_call=True, exclude_instructions=True, exclude_handoff=True)
        t = TecnicoTelefono(neg, self.llamante, chat_ctx=ctx, pase=True)
        if self.al_pasar:
            self.al_pasar(t)
        log.info("PASE a %s", neg.id)
        return t


servidor = AgentServer()


@servidor.rtc_session(agent_name=os.getenv("AGENTE_NOMBRE", "andres-telefono"))
async def sesion(ctx: JobContext) -> None:
    if not NEGOCIOS:
        raise RuntimeError("Falta TELEFONO_WEBS (por ejemplo: calderas,aire-acondicionado)")
    await ctx.connect()
    participante = await ctx.wait_for_participant()
    llamante = numero_del_llamante(participante)
    log.info("LLAMADA de %s", llamante or "número oculto")
    if len(NEGOCIOS) == 1:
        primero = tecnico = TecnicoTelefono(NEGOCIOS[0], llamante)
    else:
        primero, tecnico = Recepcion(NEGOCIOS, llamante), None
    palabras = list(dict.fromkeys(p for n in NEGOCIOS for p in (n.web.get("palabrasClave") or [n.web["marca"]])))
    await atender(ctx, participante, primero=primero, tecnico=tecnico, saludo=SALUDO_TELEFONO,
                  telefono=True, neg_voz=NEGOCIOS[0], palabras=palabras)


if __name__ == "__main__":
    cli.run_app(servidor)

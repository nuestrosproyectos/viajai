# Prueba sin llamada real de las piezas del teléfono.  Uso: python fabrica/plantilla/agente/pruebas/prueba_telefono.py /tmp/avisos-prueba.jsonl
import asyncio, json, os, sys
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parents[1]))
os.environ["TELEFONO_WEBS"] = "calderas,aire-acondicionado"
os.environ["AVISOS_ARCHIVO"] = sys.argv[1]
import telefono as T
from livekit import rtc

ok = lambda c, m: print(("OK  " if c else "MAL ") + m) or (c or sys.exit(1))
ok(len(T.NEGOCIOS) == 2, f"carga 2 negocios: {[n.id for n in T.NEGOCIOS]}")
ok(T.SALUDO_TELEFONO == "Hola, soy Andrés, el técnico virtual. ¿Qué te pasa?", "saludo: " + T.SALUDO_TELEFONO)

class P:  # participante falso de una llamada
    kind = rtc.ParticipantKind.PARTICIPANT_KIND_SIP
    attributes = {"sip.phoneNumber": "+34655204318"}
ok(T.numero_del_llamante(P()) == "655204318", "lee el número de quien llama")
P.attributes = {"sip.phoneNumber": ""}; ok(T.numero_del_llamante(P()) is None, "número oculto -> None")
P.kind = rtc.ParticipantKind.PARTICIPANT_KIND_STANDARD; P.attributes = {"sip.phoneNumber": "+34655204318"}
ok(T.numero_del_llamante(P()) is None, "en la web no hay llamante")

cal = T.NEGOCIOS[0]
ins = T.instrucciones_telefono(cal)
ok("AHORA ESTÁS AL TELÉFONO" in ins and "Calor a Punto" in ins, "instrucciones de teléfono añadidas")

async def main():
    t = T.TecnicoTelefono(cal, "655204318")
    ok(t.datos.get("telefono") == "655204318", "teléfono del llamante propuesto")
    n = t._nota_estado(); print("   NOTA:", n[:260])
    ok("acaba en 3 1 8" in n and "NO le pidas el teléfono" in n, "ofrece llamar al mismo número")
    try:
        await t._rpc("enviar", {"tipo": "visita", "urgente": False, "notas": ""}); ok(False, "no debe enviar sin datos")
    except Exception as e:
        ok("Faltan" in str(e), "no envía sin datos: " + str(e))
    t.datos.update({"nombre": "Rosa", "municipio": "Granada", "direccion": "Camino de Ronda 45", "franja": "por la tarde", "averia": "no enciende"})
    print("   NOTA:", t._nota_estado()[:300])
    ok("parece bien que pasemos sus datos" in ins, "al confirmar los datos pide permiso para pasarlos al profesional")
    try:
        await t._rpc("enviar", {"tipo": "visita", "urgente": True, "notas": "caldera Junkers"}); ok(False, "no debe enviar sin permiso")
    except Exception as e:
        ok("acepte" in str(e) and not t.enviado, "no envía sin el permiso del cliente: " + str(e))
    r = await t._rpc("enviar", {"tipo": "visita", "urgente": True, "notas": "caldera Junkers", "consiente": True})
    ok(r.startswith("ok T-") and t.enviado, "envía y devuelve nº de aviso: " + r)
    reg = json.loads(open(sys.argv[1]).read().splitlines()[-1])
    ok(reg.get("consentimiento", {}).get("acepta") is True and "consiente" not in reg, "guarda la prueba del permiso: " + json.dumps(reg.get("consentimiento"), ensure_ascii=False))
    import avisar
    ok("✅ Permiso para pasar sus datos: sí" in avisar.texto_aviso(reg, "Calor a Punto"), "el WhatsApp dice que aceptó")
    ok(reg["origen"] == "teléfono" and reg["web"] == "calderas" and reg["nombre"] == "Rosa" and reg["urgente"] is True and reg["llamante"] == "655204318", "aviso guardado: " + json.dumps(reg, ensure_ascii=False)[:200])
    ok("YA SE HA ENVIADO" in t._nota_estado(), "tras enviar, no se despide solo")
    ok((await t._rpc("senalar", {"destino": "precios"})).startswith("ok"), "señalar sin pantalla no falla")
    # sin número
    t2 = T.TecnicoTelefono(T.NEGOCIOS[1])
    ok("telefono" not in t2.datos and t2._nota_estado() == "", "sin llamante no inventa teléfono")
    # recepción
    rec = T.Recepcion(T.NEGOCIOS, "655204318")
    ok("calderas: Calor a Punto" in rec.instructions and "aire-acondicionado: Grado Justo" in rec.instructions, "recepción conoce los dos negocios")
    pasados = []; rec.al_pasar = pasados.append
    tec = await rec.pasar_a_negocio(None, "aire-acondicionado")
    ok(isinstance(tec, T.TecnicoTelefono) and tec.neg.id == "aire-acondicionado" and tec.pase and pasados == [tec], "pasa la llamada al técnico de aire")
    try:
        await rec.pasar_a_negocio(None, "fontaneria"); ok(False, "no debe pasar a un negocio que no está")
    except Exception as e:
        ok("no existe" in str(e), "rechaza negocio desconocido")
asyncio.run(main())
print("TODO BIEN")

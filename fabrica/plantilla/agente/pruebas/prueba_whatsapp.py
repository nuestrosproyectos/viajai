# Prueba del aviso por WhatsApp sin mandar nada (un servidor falso en el propio equipo recoge el envío).
import http.server, threading, json, os, sys, urllib.parse
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parents[1]))
recibido = []
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self): recibido.append(("GET", self.path, None)); self.send_response(200); self.end_headers(); self.wfile.write(b"ok")
    def do_POST(self):
        n = int(self.headers["content-length"]); recibido.append(("POST", self.path, json.loads(self.rfile.read(n)), self.headers["authorization"])); self.send_response(200); self.end_headers(); self.wfile.write(b"{}")
    def log_message(self, *a): pass
srv = http.server.HTTPServer(("127.0.0.1", 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
os.environ["WHATSAPP_URL_PRUEBA"] = f"http://127.0.0.1:{srv.server_port}/w"
import avisar
r = {"telefono": "655204318", "nombre": "Rosa", "municipio": "Granada", "direccion": "Camino de Ronda 45", "franja": "por la tarde",
     "averia": "no enciende", "caldera": "Junkers", "codigo": "EA 227", "tipo": "visita", "urgente": True, "notas": "84 años en casa",
     "numero": "T-261128-1", "origen": "teléfono", "web": "calderas", "marca_web": "Calor a Punto", "llamante": "655204318"}
print(avisar.texto_aviso(r, "Calor a Punto")); print("---")
print("sin configurar ->", avisar.avisar(r))
os.environ.update(WHATSAPP_MODO="callmebot", WHATSAPP_DESTINO="34600111222", WHATSAPP_CLAVE="123")
print("callmebot ->", avisar.avisar(r, "Calor a Punto"))
q = urllib.parse.parse_qs(urllib.parse.urlparse(recibido[-1][1]).query); print("  phone", q["phone"], "apikey", q["apikey"], "texto ok:", "Rosa · 655 204 318" in q["text"][0])
os.environ.update(WHATSAPP_MODO="meta", WHATSAPP_TOKEN="tok", WHATSAPP_NUMERO_ID="999")
print("meta ->", avisar.avisar(r, "Calor a Punto"))
m = recibido[-1]; p = m[2]["template"]["components"][0]["parameters"][0]["text"]
print("  to", m[2]["to"], "auth", m[3], "plantilla", m[2]["template"]["name"], "sin saltos:", "\n" not in p)
os.environ["WHATSAPP_URL_PRUEBA"] = "http://127.0.0.1:1/x"
print("servidor caído -> no rompe:", avisar.avisar(r) is False)

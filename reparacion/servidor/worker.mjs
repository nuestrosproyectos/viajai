// =====================================================================
//  SERVIDOR DEL TÉCNICO VIRTUAL (Cloudflare Workers)
//  Sirve la web y atiende dos direcciones:
//    POST /api/tecnico  -> conversa con Claude y devuelve la respuesta en directo
//    POST /api/aviso    -> recibe un aviso (visita o llamada) y lo reenvía
//  La clave de Anthropic vive en el servidor (secreto ANTHROPIC_API_KEY): nunca
//  llega al navegador del cliente.
// =====================================================================
import Anthropic from "@anthropic-ai/sdk";
import { NEGOCIO, saludo } from "../cerebro.mjs";
import { instrucciones } from "../instrucciones.mjs";
import { preparar, buscar } from "../manual.mjs";
import CONOCIMIENTO from "../conocimiento.mjs";

const MANUAL = preparar(CONOCIMIENTO); // manual técnico (se prepara una vez por arranque)

const MODELO = "claude-haiku-5-5";       // rápido y barato: ideal para voz. Alternativa: "claude-sonnet-5-5"
const MAX_TURNOS = 30;
const MAX_TEXTO = 2000;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/api/tecnico" && req.method === "POST") return tecnico(req, env);
    if (url.pathname === "/api/aviso" && req.method === "POST") return aviso(req, env);
    if (url.pathname === "/api/livekit-token" && req.method === "POST") return paseLiveKit(req, env);
    return env.ASSETS.fetch(req); // el resto: la web estática
  }
};

async function tecnico(req, env) {
  if (!mismoOrigen(req)) return new Response("No permitido", { status: 403 });
  const ip = req.headers.get("cf-connecting-ip") || "x";
  if (env.LIMITE && !(await env.LIMITE.limit({ key: ip })).success) return new Response("Demasiadas consultas", { status: 429 });

  let datos;
  try { datos = await req.json(); } catch { return new Response("JSON no válido", { status: 400 }); }
  const turnos = (Array.isArray(datos.turnos) ? datos.turnos : [])
    .slice(-MAX_TURNOS)
    .filter(t => (t.role === "user" || t.role === "assistant") && typeof t.content === "string" && t.content.trim())
    .map(t => ({ role: t.role, content: t.content.slice(0, MAX_TEXTO) }));
  if (!turnos.length || turnos.at(-1).role !== "user") return new Response("Conversación no válida", { status: 400 });

  // Fichas del manual técnico que tocan según lo que ha dicho el cliente
  const consulta = buscar(MANUAL, turnos).texto;
  if (consulta) turnos.at(-1).content += "\n\n" + consulta;

  // Foto opcional en el último mensaje del cliente
  const foto = typeof datos.imagen === "string" && datos.imagen.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (foto && foto[2].length < 6_000_000) {
    const ultimo = turnos.at(-1);
    ultimo.content = [
      { type: "image", source: { type: "base64", media_type: foto[1], data: foto[2] } },
      { type: "text", text: ultimo.content }
    ];
  }

  const mensajes = [
    { role: "user", content: "(El cliente acaba de abrir la conversación en la web.)" },
    { role: "assistant", content: saludo(NEGOCIO) },
    ...turnos
  ];

  const cliente = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const stream = cliente.messages.stream({
    model: MODELO,
    max_tokens: 1024,
    thinking: { type: "disabled" },          // sin pausa para pensar: la voz responde al momento
    system: [{ type: "text", text: instrucciones(NEGOCIO), cache_control: { type: "ephemeral" } }],
    messages: mensajes
  });

  const { readable, writable } = new TransformStream();
  const escritor = writable.getWriter(), enc = new TextEncoder();
  (async () => {
    try {
      for await (const ev of stream) {
        if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") await escritor.write(enc.encode(ev.delta.text));
      }
    } catch (e) {
      console.error("Error de Claude:", e?.status, e?.message);
    } finally { await escritor.close().catch(() => {}); }
  })();
  return new Response(readable, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}

async function aviso(req, env) {
  if (!mismoOrigen(req)) return new Response("No permitido", { status: 403 });
  let a;
  try { a = await req.json(); } catch { return new Response("JSON no válido", { status: 400 }); }
  const limpio = {};
  // Los campos de la solicitud cambian de una web a otra (aparato y marca en Reparo; caldera y código en calderas…):
  // se guardan todos los de texto, salvo la ficha completa y la página, con un tope por si alguien abusa.
  for (const [k, v] of Object.entries(a).slice(0, 40))
    if (v != null && typeof v !== "object" && /^[a-z_]{1,20}$/.test(k) && !["ficha", "pagina"].includes(k)) limpio[k] = String(v).slice(0, 500);
  // Intermediación: la prueba del permiso para pasar los datos al profesional (cómo, a quién, texto y fecha)
  const c = a.consentimiento;
  if (c && typeof c === "object" && c.acepta === true)
    limpio.permiso = ["sí", c.como, c.a && "a " + c.a, c.fecha, c.texto && `«${c.texto}»`].filter(Boolean).map(x => String(x).slice(0, 200)).join(" · ");
  if (!limpio.telefono) return new Response("Falta el teléfono", { status: 400 });

  // 1) Guardar en la base de datos de Cloudflare (D1), si está configurada
  if (env.DB) {
    await env.DB.prepare("INSERT INTO avisos (creado, datos) VALUES (?, ?)").bind(new Date().toISOString(), JSON.stringify(limpio)).run();
  }
  // 2) Avisar al móvil por Telegram, si está configurado (TELEGRAM_TOKEN y TELEGRAM_CHAT)
  if (env.TELEGRAM_TOKEN && env.TELEGRAM_CHAT) {
    const texto = `${limpio.tipo === "venta" ? "🛒" : "🔧"} Nuevo aviso (${limpio.tipo || "visita"})\n${limpio.nombre || "—"} · ${limpio.telefono}\n${[limpio.aparato, limpio.marca, limpio.modelo].filter(Boolean).join(" ")}: ${limpio.averia || ""} ${limpio.codigo ? "(" + limpio.codigo + ")" : ""}\n${[limpio.direccion, limpio.municipio].filter(Boolean).join(", ")}\nFranja: ${limpio.franja || "—"}\nNotas: ${limpio.notas || "—"}`;
    await fetch(`https://api.telegram.org/bot${env.TELEGRAM_TOKEN}/sendMessage`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT, text: texto })
    }).catch(() => {});
  }
  // 3) WhatsApp a Juan con cada solicitud (las del teléfono ya lo mandan desde el agente: no se repite)
  if (limpio.origen !== "teléfono") await whatsapp(env, limpio);
  // 4) Reenviar a cualquier otra herramienta (hoja de Google, CRM...) si hay AVISOS_WEBHOOK
  if (env.AVISOS_WEBHOOK) {
    await fetch(env.AVISOS_WEBHOOK, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(limpio) }).catch(() => {});
  }
  return Response.json({ ok: true });
}

// ---- Aviso por WhatsApp (pedido por Juan el 28-11-2026). Mismo texto que el agente del teléfono (avisar.py).
// WHATSAPP_MODO = "callmebot" (gratis, a tu propio WhatsApp; clave en WHATSAPP_CLAVE) o "meta" (API oficial:
// WHATSAPP_TOKEN, WHATSAPP_NUMERO_ID y una plantilla aprobada con un parámetro, WHATSAPP_PLANTILLA).
// WHATSAPP_DESTINO: el móvil que recibe los avisos, con prefijo y sin +: 34600111222.
const ETIQUETAS = { averia: "Avería", caldera: "Caldera", codigo: "Código", energia: "Energía", aparato: "Aparato", marca: "Marca",
  modelo: "Modelo", que: "Necesita", equipo: "Equipo", problema: "Qué le pasa", exterior: "Máquina de fuera" };
const NO_CASO = ["nombre", "telefono", "direccion", "municipio", "franja", "tipo", "urgente", "notas", "numero", "origen", "web",
  "marca_web", "llamante", "creado", "inicio", "permiso"];

function textoAviso(r) {
  const tel = String(r.telefono || "").replace(/\D/g, ""), telBonito = tel.length === 9 ? `${tel.slice(0, 3)} ${tel.slice(3, 6)} ${tel.slice(6)}` : tel;
  const lineas = [`${r.urgente === "true" ? "🚨 URGENTE · " : "🔧 "}Nueva solicitud${r.marca_web ? " de " + r.marca_web : ""}${r.origen ? ` (${r.origen})` : ""}`,
    [r.nombre, telBonito].filter(Boolean).join(" · "),
    ...Object.entries(r).filter(([k, v]) => !NO_CASO.includes(k) && String(v).trim()).slice(0, 5)
      .map(([k, v]) => `${ETIQUETAS[k] || k[0].toUpperCase() + k.slice(1)}: ${v}`),
    [[r.direccion, r.municipio].filter(Boolean).join(", "), r.franja].filter(Boolean).join(" · "),
    r.notas ? "Notas: " + r.notas.slice(0, 300) : "", r.numero ? "Nº " + r.numero : "",
    r.permiso ? "✅ Permiso para pasar sus datos: " + r.permiso.split(" · ").slice(0, 2).join(" · ") : ""];
  return lineas.filter(l => l && l.trim()).join("\n");
}

async function whatsapp(env, r) {
  if (!env.WHATSAPP_MODO || !env.WHATSAPP_DESTINO) return false;
  const texto = textoAviso(r);
  try {
    if (env.WHATSAPP_MODO === "callmebot") {
      const q = new URLSearchParams({ phone: env.WHATSAPP_DESTINO, text: texto, apikey: env.WHATSAPP_CLAVE });
      return (await fetch("https://api.callmebot.com/whatsapp.php?" + q)).ok;
    }
    if (env.WHATSAPP_MODO === "meta") {
      const cuerpo = { messaging_product: "whatsapp", to: env.WHATSAPP_DESTINO, type: "template",
        template: { name: env.WHATSAPP_PLANTILLA || "nueva_solicitud", language: { code: "es" },
          components: [{ type: "body", parameters: [{ type: "text", text: texto.replace(/\n/g, " · ").slice(0, 1000) }] }] } };
      return (await fetch(`https://graph.facebook.com/v21.0/${env.WHATSAPP_NUMERO_ID}/messages`, { method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + env.WHATSAPP_TOKEN }, body: JSON.stringify(cuerpo) })).ok;
    }
  } catch (e) { console.error("WhatsApp:", e?.message); }
  return false;
}
export { textoAviso };

// Pase de 10 minutos para que el navegador del cliente entre en una sala nueva de
// LiveKit, donde LiveKit Cloud envía al agente "andres" (dispatch explícito).
async function paseLiveKit(req, env) {
  if (!mismoOrigen(req)) return new Response("No permitido", { status: 403 });
  if (!env.LIVEKIT_URL || !env.LIVEKIT_API_KEY || !env.LIVEKIT_API_SECRET) return new Response("LiveKit no configurado", { status: 503 });
  const ip = req.headers.get("cf-connecting-ip") || "x";
  if (env.LIMITE && !(await env.LIMITE.limit({ key: "lk:" + ip })).success) return new Response("Demasiadas llamadas", { status: 429 });

  const ahora = Math.floor(Date.now() / 1000);
  const id = crypto.randomUUID().replaceAll("-", "");
  const carga = {
    iss: env.LIVEKIT_API_KEY,
    sub: "cliente-" + id.slice(0, 10),
    name: "Cliente web",
    nbf: ahora - 10,
    exp: ahora + 600,
    video: { room: "reparo-" + id.slice(10, 24), roomJoin: true, canPublish: true, canSubscribe: true, canPublishData: true },
    roomConfig: { agents: [{ agentName: env.LIVEKIT_AGENTE || "andres" }] }
  };
  return Response.json({ url: env.LIVEKIT_URL, token: await firmarJWT(carga, env.LIVEKIT_API_SECRET) }, { headers: { "cache-control": "no-store" } });
}

async function firmarJWT(carga, secreto) {
  const enc = new TextEncoder();
  const b64u = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const datos = b64u(enc.encode(JSON.stringify({ alg: "HS256", typ: "JWT" }))) + "." + b64u(enc.encode(JSON.stringify(carga)));
  const clave = await crypto.subtle.importKey("raw", enc.encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return datos + "." + b64u(await crypto.subtle.sign("HMAC", clave, enc.encode(datos)));
}

function mismoOrigen(req) {
  const origen = req.headers.get("origin");
  return !origen || origen === new URL(req.url).origin;
}

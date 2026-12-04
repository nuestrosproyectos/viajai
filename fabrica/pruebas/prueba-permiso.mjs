#!/usr/bin/env node
// =====================================================================
//  PRUEBA DEL PERMISO PARA PASAR LOS DATOS AL PROFESIONAL (intermediación, 30-11-2026)
//    node fabrica/pruebas/prueba-permiso.mjs [web ...]     (por defecto, todas las que tienen legal.cesion)
//  En el navegador, sin IA ni gasto:
//   1. «Que me llamen» SIN marcar la casilla → no se envía nada.
//   2. Marcando la casilla → se envía y el registro lleva "consentimiento" (cómo, a quién, texto y fecha).
//   3. Andrés manda el aviso sin "consiente" → NO se registra; con "consiente": true → sí, con su consentimiento.
// =====================================================================
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const webs = process.argv.slice(2).length ? process.argv.slice(2)
  : ["accidentes-trafico", "aire-acondicionado", "calderas", "fontaneria", "herencias", "placas-solares", "reformas"];

let carpeta = "";
const srv = createServer((req, res) => {
  let r = decodeURIComponent(req.url.split("?")[0]); if (r === "/") r = "/index.html";
  const f = join(carpeta, r);
  if (!f.startsWith(carpeta) || !existsSync(f) || statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TIPOS[extname(f)] || "application/octet-stream" }); res.end(readFileSync(f));
}).listen(0);
const URL0 = `http://127.0.0.1:${srv.address().port}/`;
const nav = await chromium.launch();
const fallos = [];

async function abrir(guion) {
  const ctx = await nav.newContext({ viewport: { width: 1200, height: 800 }, locale: "es-ES" });
  const pag = await ctx.newPage();
  const errores = []; pag.on("pageerror", e => errores.push(e.message));
  await pag.addInitScript(guion => {
    let n = 0; window.__guardado = [];
    window.claude = { use: async cap => {
      if (cap === "sample") return async (conv, op) => { const r = guion[n++] || "Vale."; op?.onText?.({ text: r, delta: r }); return { text: r }; };
      if (cap === "db") return { collection: () => ({ add: async d => { window.__guardado.push(d); return { id: "x" }; }, orderBy: () => ({ limit: () => ({ onSnapshot: () => () => {} }) }) }) };
      if (cap === "user") return { isOwner: async () => false };
      if (cap === "tts") return { add: async () => {}, stop: async () => {}, onState: () => {} };
      throw { code: "not_declared" };
    } };
  }, guion);
  await pag.goto(URL0, { waitUntil: "networkidle" });
  await pag.waitForTimeout(1500);
  return { pag, ctx, errores };
}

for (const web of webs) {
  carpeta = join(RAIZ, web);
  const W = JSON.parse(readFileSync(join(carpeta, "agente/web.json"), "utf8"));
  const TEL = W.pais?.cifras === 10 ? "6025551234" : "612345678";  // número válido del país de la web
  const mal = t => fallos.push(`${web}: ${t}`);
  // 1 y 2: formulario «Que me llamen»
  {
    const { pag, ctx, errores } = await abrir([]);
    if (!(await pag.$("#r-permiso"))) mal("no hay casilla de permiso en «Que me llamen»");
    else {
      await pag.fill("#r-telefono", TEL);
      await pag.evaluate(() => document.querySelector("#formRapido").requestSubmit());
      await pag.waitForTimeout(400);
      if (await pag.evaluate(() => window.__guardado.length)) mal("«Que me llamen» se envió SIN marcar la casilla");
      await pag.check("#r-permiso");
      await pag.evaluate(() => document.querySelector("#formRapido").requestSubmit());
      await pag.waitForTimeout(600);
      const g = await pag.evaluate(() => window.__guardado);
      if (g.length !== 1) mal(`con la casilla marcada se guardaron ${g.length} solicitudes (se esperaba 1)`);
      else if (!g[0].consentimiento?.acepta || g[0].consentimiento.a !== W.cesion) mal("la solicitud del formulario no lleva el consentimiento: " + JSON.stringify(g[0].consentimiento));
    }
    if (!(await pag.$("#f-permiso"))) mal("no hay casilla de permiso en la solicitud de Andrés");
    if (errores.length) mal("errores en la página: " + errores.join(" | "));
    await ctx.close();
  }
  // 3: aviso de Andrés sin y con permiso
  const campos = Object.fromEntries(W.obligatorios.map(c => [c, c === "telefono" ? TEL : c === "franja" ? "por la mañana" : "Prueba"]));
  const aviso = extra => `Listo.\n<aviso>${JSON.stringify({ tipo: W.tipos[0], ...campos, urgente: false, notas: "", ...extra })}</aviso>`;
  for (const [extra, debe] of [[{}, 0], [{ consiente: false }, 0], [{ consiente: true }, 1]]) {
    const { pag, ctx } = await abrir([aviso(extra)]);
    await pag.evaluate(() => document.querySelector("[data-hablar]:not([data-voz])")?.click());
    await pag.waitForTimeout(300);
    await pag.fill("#txt", "Sí, todo bien y sí, pásaselos"); await pag.press("#txt", "Enter"); await pag.waitForTimeout(900);
    const g = await pag.evaluate(() => window.__guardado);
    if (g.length !== debe) mal(`aviso de Andrés con ${JSON.stringify(extra)}: ${g.length} guardadas (se esperaba ${debe})`);
    else if (debe && !g[0].consentimiento?.acepta) mal("el aviso de Andrés no lleva el consentimiento");
    await ctx.close();
  }
  console.log(`· ${web}: probado`);
}
await nav.close(); srv.close();
if (fallos.length) { console.log("✘ Fallos:\n  - " + fallos.join("\n  - ")); process.exit(1); }
console.log(`✔ Permiso comprobado en ${webs.length} webs: sin casilla o sin «sí» no se envía nada; con permiso, la solicitud guarda la prueba.`);

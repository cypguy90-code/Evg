// Vraies notifications (V91) : abonnements des téléphones et rappels du programme, 15 min avant.
// Abonnés dans le KV PUSH, un par clé « sub:<empreinte> ». Firebase est seulement lu, jamais écrit.
const PROG = "https://evg-thomas-default-rtdb.europe-west1.firebasedatabase.app/evg/v2/league/prog.json";
const SITE = "https://evg.cypguy90.workers.dev";
const JOURS = { ven: "2027-02-26", sam: "2027-02-27", dim: "2027-02-28" };
const MAX_ABOS = 40; // limite de requêtes d'un passage du Worker
const AVANCE = 15 * 60e3;
const SERVICES = /^https:\/\/([a-z0-9-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)\//;
const enc = new TextEncoder();
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const un64 = (s) => Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const colle = (...p) => { const r = new Uint8Array(p.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of p) { r.set(x, i); i += x.length; } return r; };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const cleAbo = async (url) => "sub:" + b64(await crypto.subtle.digest("SHA-256", enc.encode(url)));

async function hkdf(sel, base, info, n) {
  const k = await crypto.subtle.importKey("raw", base, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: sel, info }, k, n * 8));
}
// Chiffrement standard des notifications web (RFC 8291, aes128gcm).
export async function chiffrer(texte, p256dh, auth) {
  const tel = un64(p256dh);
  const paire = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const moi = new Uint8Array(await crypto.subtle.exportKey("raw", paire.publicKey));
  const pub = await crypto.subtle.importKey("raw", tel, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const commun = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: pub }, paire.privateKey, 256));
  const ikm = await hkdf(un64(auth), commun, colle(enc.encode("WebPush: info\0"), tel, moi), 32);
  const sel = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(sel, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(sel, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const k = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const corps = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, k, colle(enc.encode(texte), new Uint8Array([2]))));
  return colle(sel, new Uint8Array([0, 0, 16, 0, moi.length]), moi, corps);
}
// Une signature par service (Google, Apple…) et par passage.
async function signataire(env) {
  const v = await env.PUSH.get("vapid", "json");
  const k = await crypto.subtle.importKey("jwk", v.jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const faits = new Map();
  return (url) => {
    const aud = new URL(url).origin;
    if (!faits.has(aud)) faits.set(aud, (async () => {
      const j = (o) => b64(enc.encode(JSON.stringify(o)));
      const c = j({ typ: "JWT", alg: "ES256" }) + "." + j({ aud, exp: Math.floor(Date.now() / 1000) + 36000, sub: SITE });
      return `vapid t=${c}.${b64(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, enc.encode(c)))}, k=${v.pub}`;
    })());
    return faits.get(aud);
  };
}
async function envoyer(signer, abo, msg, duree) {
  const r = await fetch(abo.endpoint, {
    method: "POST",
    headers: { Authorization: await signer(abo.endpoint), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: String(duree), Urgency: "high" },
    body: await chiffrer(JSON.stringify(msg), abo.p256dh, abo.auth),
  });
  return r.status;
}

export async function api(request, env) {
  if (request.method !== "POST") return json({ erreur: "methode" }, 405);
  if (!env.PUSH) return json({ erreur: "indisponible" }, 503);
  const quoi = new URL(request.url).pathname.slice("/api/push/".length);
  if (quoi === "cle") return json({ cle: (await env.PUSH.get("vapid", "json")).pub });
  let d;
  try { const t = await request.text(); if (t.length > 3000) throw 0; d = JSON.parse(t); } catch { return json({ erreur: "demande" }, 400); }
  if (typeof d?.endpoint !== "string" || d.endpoint.length > 1000 || !SERVICES.test(d.endpoint)) return json({ erreur: "demande" }, 400);
  const id = await cleAbo(d.endpoint);
  if (quoi === "oublier") { await env.PUSH.delete(id); return json({ ok: true }); }
  if (quoi === "abonner") {
    try { if (un64(d.p256dh).length !== 65 || un64(d.auth).length !== 16) throw 0; } catch { return json({ erreur: "demande" }, 400); }
    if (!(await env.PUSH.get(id)) && (await env.PUSH.list({ prefix: "sub:" })).keys.length >= MAX_ABOS) return json({ erreur: "complet" }, 409);
    await env.PUSH.put(id, JSON.stringify({ endpoint: d.endpoint, p256dh: d.p256dh, auth: d.auth, nom: String(d.nom || "").slice(0, 30) }));
    return json({ ok: true });
  }
  if (quoi === "essai") { // seulement vers un téléphone déjà abonné : le sien
    const abo = await env.PUSH.get(id, "json");
    if (!abo) return json({ erreur: "inconnu" }, 404);
    const code = await envoyer(await signataire(env), abo, { t: "EVG de Thomas", b: "Ça marche ! Les rappels du week-end arriveront ici. 🍻", tag: "essai" }, 600);
    if (code === 404 || code === 410) await env.PUSH.delete(id);
    return json({ ok: code >= 200 && code < 300, code });
  }
  return json({ erreur: "inconnu" }, 404);
}

const coupe = (s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n);
export async function rappels(env) {
  if (!env.PUSH) return;
  const r = await fetch(PROG);
  if (!r.ok) throw new Error("programme illisible " + r.status);
  const prog = (await r.json()) || {}, t = Date.now(), dus = [];
  for (const [id, e] of Object.entries(prog)) {
    if (!e || !Object.hasOwn(JOURS, e.d) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(e.h) || !coupe(e.t, 60)) continue;
    const reste = Date.parse(`${JOURS[e.d]}T${e.h}:00+01:00`) - t;
    if (reste <= 0 || reste > AVANCE) continue;
    const vu = `fait:${id.slice(0, 40)}:${e.d}${e.h}`;
    if (!(await env.PUSH.get(vu))) dus.push({ vu, e, min: Math.max(1, Math.round(reste / 60e3)) });
    if (dus.length === 3) break;
  }
  if (!dus.length) return;
  for (const x of dus) await env.PUSH.put(x.vu, "1", { expirationTtl: 86400 });
  const msg = {
    t: dus.length === 1 ? `Dans ${dus[0].min} min : ${coupe(dus[0].e.t, 60)}` : "Ça commence bientôt",
    b: dus.length === 1 ? coupe(dus[0].e.n, 120) || "Tout le monde en place, amigos." : dus.map((x) => `${x.min} min : ${coupe(x.e.t, 60)}`).join("\n"),
    tag: "programme",
  };
  const signer = await signataire(env), noms = (await env.PUSH.list({ prefix: "sub:" })).keys.slice(0, MAX_ABOS);
  await Promise.all(noms.map(async ({ name }) => {
    try {
      const abo = await env.PUSH.get(name, "json");
      if (!abo) return;
      const code = await envoyer(signer, abo, msg, 900);
      if (code === 404 || code === 410) await env.PUSH.delete(name);
      else if (code >= 300) console.log("notification refusée", code);
    } catch (e) { console.log("notification en échec", String(e)); }
  }));
}

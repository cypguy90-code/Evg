// Worker Cloudflare : sert le site (dossier site/) et les sept voix sur /api/fish-tts
import { api as push, rappels } from "./push.js";
const VOICE = "83154314d3d64d56b8a434583a659a91"; // El Patrón, voix par défaut
const VOICES = {
  patron: VOICE,
  tecnico: "777faf1c60154a2aae399fa48ce69ecf",
  debilo: "66754cdcb9554e62bdff1ab6446dc78d",
  policia: "e3ded66586764591a457fcdaba8a268b",
  roger: "bc8a7f6efa82493ba54eb68d92b10b70",
  fumadora: "8fd85428102b407d837af305ce8cd6c3",
  toro: "2c9f9216619b4657b48843840c0ca76e",
  narrateur: "045017eac4724d89970cc0dd089afcd3", // voix off, invisible à l'écran
};
// Clés de la bible des personnages, acceptées aussi.
Object.assign(VOICES, {
  el_patron: VOICES.patron, el_tecnico: VOICES.tecnico, el_debilo: VOICES.debilo, el_policia: VOICES.policia,
  senor_roger: VOICES.roger, la_fumadora: VOICES.fumadora, el_toro: VOICES.toro,
});
const MAX = 600;
const GARDE = { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=7776000", "X-Kv": "1" };
const AUDIO = { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" };
// Clé de cache : une même phrase dite par la même voix n'est générée qu'une fois.
// Cache du centre Cloudflare d'abord, puis KV « SONS », commun à tous (la génération peut prendre 16 s).
async function cacheKey(request, voice, text) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(voice + "\n" + text));
  const hex = [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return new Request(new URL("/api/fish-cache/" + hex, request.url).toString());
}
async function tts(request, env, ctx) {
  if (request.method !== "POST") return new Response("Méthode refusée", { status: 405 });
  const key = env.FISH_API_KEY;
  if (!key) return new Response("FISH_API_KEY manquante", { status: 500 });
  let text = "", voice = VOICE;
  try {
    const body = await request.json();
    text = String(body.text || "").trim().slice(0, MAX);
    if (Object.hasOwn(VOICES, body.voice)) voice = VOICES[body.voice];
  } catch {}
  if (!text) return new Response("Texte vide", { status: 400 });
  // Réplique phare d'El Policía : toujours la prise contrôlée, en espagnol, partout.
  if (voice === VOICES.policia && /^\W*qu[eé] mir[aá]s,? bobo\W/i.test(text)) {
    const p = await env.ASSETS.fetch(new URL("/assets/voix/policia-que-miras-bobo-v155.mp3", request.url));
    if (p.ok) return new Response(p.body, { status: 200, headers: { ...AUDIO, "X-Voix": "prise" } });
  }
  let store = null, k = null;
  try {
    store = caches.default;
    k = await cacheKey(request, voice, text);
    const hit = await store.match(k);
    if (hit) {
      // Son d'avant le KV : on l'y range au passage, pour les autres centres.
      if (env.SONS && !hit.headers.has("X-Kv")) {
        const b = await hit.arrayBuffer();
        ctx.waitUntil(env.SONS.put(k.url.split("/").pop(), b).then(() => store.put(k, new Response(b, { headers: GARDE }))).catch(() => {}));
        return new Response(b, { status: 200, headers: { ...AUDIO, "X-Voix": "range" } });
      }
      return new Response(hit.body, { status: 200, headers: { ...AUDIO, "X-Voix": "cache" } });
    }
  } catch { store = null; }
  const nom = k && k.url.split("/").pop();
  if (nom && env.SONS) try {
    const garde = await env.SONS.get(nom, "arrayBuffer");
    if (garde && garde.byteLength) {
      if (store) ctx.waitUntil(store.put(k, new Response(garde, { headers: GARDE })).catch(() => {}));
      return new Response(garde, { status: 200, headers: { ...AUDIO, "X-Voix": "kv" } });
    }
  } catch {}
  let r = null, essais = "";
  for (const model of ["s3-pro-free", "s2.1-pro-free"]) {
    const debut = Date.now();
    r = await fetch("https://api.fish.audio/v1/tts", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", model },
      body: JSON.stringify({ text, reference_id: voice, format: "mp3" }),
    });
    essais += `${model}:${r.status}:${Date.now() - debut}ms `;
    if (r.ok || r.status === 401 || r.status === 403) break;
  }
  if (!r.ok) return new Response(await r.text(), { status: r.status });
  const audio = await r.arrayBuffer();
  if (audio.byteLength) ctx.waitUntil((async () => {
    let garde = false;
    if (nom && env.SONS) garde = await env.SONS.put(nom, audio).then(() => true, () => false);
    if (store) await store.put(k, new Response(audio, { headers: garde ? GARDE : { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=7776000" } })).catch(() => {});
  })());
  return new Response(audio, { status: 200, headers: { ...AUDIO, "X-Voix": essais.trim() } });
}
// Safari (iPhone) ne lit une vidéo que si le serveur répond par morceaux, ce que les fichiers statiques ne font pas.
async function video(request, env) {
  const tout = await env.ASSETS.fetch(new Request(request.url));
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range"));
  if (!tout.ok || !m || (!m[1] && !m[2])) return tout;
  const octets = await tout.arrayBuffer(), n = octets.byteLength;
  const debut = m[1] ? +m[1] : Math.max(0, n - +m[2]);
  const fin = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  const headers = new Headers(tout.headers);
  headers.set("Accept-Ranges", "bytes");
  if (debut >= n || debut > fin) {
    headers.set("Content-Range", `bytes */${n}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${debut}-${fin}/${n}`);
  headers.set("Content-Length", String(fin - debut + 1));
  return new Response(octets.slice(debut, fin + 1), { status: 206, headers });
}
// Longs films : Cloudflare refuse les fichiers de plus de 25 Mio, ils sont donc découpés dans site/assets/films/
// (morceaux de PART octets, nommés 00.bin, 01.bin…) et recollés ici, à la volée.
const PART = 4 * 1024 * 1024;
const FILMS = {
  "les-8-tocards-v5b": 35388028, // lien de test, pas encore sur l'accueil
  "les-8-tocards-v4": 30339517,
  "les-8-tocards-v4-hd": 127094834,
  "les-8-tocards-v3": 27763304,
  "les-8-tocards-v3-hd": 120931342,
};
async function film(request, env, ctx) {
  const url = new URL(request.url);
  const nom = url.pathname.slice("/films/".length).replace(/\.mp4$/, "");
  if (!Object.hasOwn(FILMS, nom)) return new Response("Film introuvable", { status: 404 });
  const n = FILMS[nom];
  const headers = new Headers({ "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=31536000, immutable" });
  let debut = 0, fin = n - 1, status = 200;
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") || "");
  if (m && (m[1] || m[2])) {
    debut = m[1] ? +m[1] : Math.max(0, n - +m[2]);
    fin = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
    if (debut >= n || debut > fin) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${n}` } });
    headers.set("Content-Range", `bytes ${debut}-${fin}/${n}`);
    status = 206;
  }
  headers.set("Content-Length", String(fin - debut + 1));
  if (request.method === "HEAD") return new Response(null, { status, headers });
  const { readable, writable } = new FixedLengthStream(fin - debut + 1);
  ctx.waitUntil((async () => {
    for (let i = Math.floor(debut / PART); i * PART <= fin; i++) {
      const r = await env.ASSETS.fetch(new URL(`/assets/films/${nom}/${String(i).padStart(2, "0")}.bin`, url));
      if (!r.ok) throw new Error(`morceau ${i} : ${r.status}`);
      const a = Math.max(debut - i * PART, 0), b = Math.min(fin - i * PART + 1, PART);
      if (a === 0 && (b === PART || fin === n - 1)) await r.body.pipeTo(writable, { preventClose: true });
      else {
        const w = writable.getWriter();
        await w.write(new Uint8Array(await r.arrayBuffer(), a, b - a));
        w.releaseLock();
      }
    }
    await writable.close();
  })().catch((e) => writable.abort(e).catch(() => {}))); // lecture interrompue par le téléphone : normal
  return new Response(readable, { status, headers });
}
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/fish-tts" || url.pathname === "/.netlify/functions/fish-tts") return tts(request, env, ctx);
    if (url.pathname.startsWith("/api/push/")) return push(request, env);
    if (url.pathname.startsWith("/films/")) return film(request, env, ctx);
    if (/\.mp4$/.test(new URL(request.url).pathname) && request.headers.has("Range")) return video(request, env);
    return env.ASSETS.fetch(request);
  },
  // Rappels du programme : toutes les 5 min, du 26 au 28 février seulement (voir wrangler.jsonc).
  async scheduled(event, env) {
    await rappels(env);
  },
};

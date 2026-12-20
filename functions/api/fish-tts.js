// Cloudflare Pages Function : voix d'El Patrón (la clé reste côté serveur)
const VOICE = "940f8c7a512044ffb42346720f3c527e";
const MAX = 300;
export async function onRequestPost({ request, env }) {
  const key = env.FISH_API_KEY;
  if (!key) return new Response("FISH_API_KEY manquante", { status: 500 });
  let text = "";
  try { text = String((await request.json()).text || "").trim().slice(0, MAX); } catch {}
  if (!text) return new Response("Texte vide", { status: 400 });
  let r = null;
  for (const model of ["s3-pro-free", "s2.1-pro-free"]) {
    r = await fetch("https://api.fish.audio/v1/tts", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", model },
      body: JSON.stringify({ text, reference_id: VOICE, format: "mp3" }),
    });
    if (r.ok || r.status === 401 || r.status === 403) break;
  }
  if (!r.ok) return new Response(await r.text(), { status: r.status });
  return new Response(r.body, { status: 200, headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
}
export function onRequest() { return new Response("Méthode refusée", { status: 405 }); }

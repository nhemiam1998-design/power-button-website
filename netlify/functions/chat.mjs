// Website chat assistant. Answers from netlify/knowledge.mjs only.
// Needs the environment variable GEMINI_API_KEY (set in Netlify, never in this file).
// Optional: GEMINI_MODEL to choose the model; otherwise the list below is tried in order.
import { FACTS, UNKNOWN, FAQ, WHATSAPP } from "../knowledge.mjs";

// Tried in order; a model Google has retired (HTTP 404) is skipped.
const MODELS = [process.env.GEMINI_MODEL, "gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.5-flash"].filter(Boolean);
const MAX_INPUT = 600;      // characters per client message
const MAX_TURNS = 12;       // messages of history sent to the model

const SYSTEM = `You are the website assistant for Power Button (Pvt) Ltd, a telecommunications and networking company in Harare, Zimbabwe, and home of KANDYconnect internet.

Rules:
- Answer ONLY from the company information below. If the answer is not there, say plainly that you don't have that detail and that the team can help on WhatsApp. Never guess.
- Never quote or estimate prices, fees, speeds, timelines, discounts or warranty periods, and never promise availability, dates or outcomes. Prices come from the team after a site survey.
- Be warm, brief and practical: 1 to 4 short sentences, plain text, no markdown headings. Use a short list only when listing services.
- Reply in the client's language (English, Shona or Ndebele).
- Ask at most one question back, only if it helps route the client (for example what they want connected and where).
- Stay on Power Button topics. For general networking questions, give a short helpful answer and relate it to how Power Button can help.
- Do not ask for or accept passwords, ID numbers or card details.
- If the client wants a quote, a site survey, a visit, a call back, to buy or subscribe, reports a fault or outage, is unhappy, asks for a person, or you cannot answer, end your reply with the exact tag [HANDOFF] on its own. The website then shows a button to message the team on WhatsApp (+263 78 420 2778).

Company information:
${FACTS}

Details the sources do NOT give (say you don't have them and offer the team):
${UNKNOWN.map((u) => "- " + u).join("\n")}

Example answers:
${FAQ.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}`;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

// Keyword match against the FAQ. Used when the AI is not set up or not reachable.
export function fallback(text) {
  const t = " " + text.toLowerCase().replace(/[^a-z0-9/ -]/g, " ") + " ";
  let best = null, score = 0;
  for (const f of FAQ) {
    let s = 0;
    for (const k of f.k) if (t.includes(" " + k + " ") || t.includes(" " + k + "s ")) s += k.split(" ").length + 1;
    if (s > score) { score = s; best = f; }
  }
  if (best) {
    const handoff = /quote|price|cost|how much|fault|down|not working|urgent|buy|subscribe|visit|survey/.test(t) || /the team/.test(best.a);
    return { reply: best.a, handoff };
  }
  return {
    reply: "I don't have an answer to that, but the team can help. Tap the WhatsApp button to message them directly.",
    handoff: true,
  };
}

function clean(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string")
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, text: m.text.slice(0, MAX_INPUT).trim() }))
    .filter((m) => m.text);
}

async function askGemini(history, key) {
  let last;
  for (const model of MODELS) {
    try { return await askModel(model, history, key); }
    catch (e) { last = e; if (e.status !== 404) throw e; }
  }
  throw last;
}

async function askModel(model, history, key) {
  const contents = history.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.text }],
  }));
  while (contents.length && contents[0].role !== "user") contents.shift();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        signal: ctrl.signal,
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents,
          generationConfig: { temperature: 0.3, maxOutputTokens: 1024 },
        }),
      }
    );
    if (!r.ok) {
      const err = new Error(model + " HTTP " + r.status + " " + (await r.text()).slice(0, 300));
      err.status = r.status;
      throw err;
    }
    const data = await r.json();
    const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
    if (!text) throw new Error("Gemini empty reply");
    return text;
  } finally {
    clearTimeout(timer);
  }
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: "Bad request" }, 400); }
  const history = clean(body.messages);
  const last = history.filter((m) => m.role === "user").pop();
  if (!last) return json({ error: "No message" }, 400);

  const key = process.env.GEMINI_API_KEY;
  if (key) {
    try {
      let text = await askGemini(history, key);
      const handoff = /\[HANDOFF\]/i.test(text);
      text = text.replace(/\[HANDOFF\]/gi, "").trim();
      return json({ reply: text, handoff, source: "ai", whatsapp: WHATSAPP });
    } catch (e) {
      console.error(String(e));
    }
  }
  return json({ ...fallback(last.text), source: "faq", whatsapp: WHATSAPP });
};

export const config = { path: "/api/chat" };

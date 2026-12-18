// Sends Eng a WhatsApp alert when a client asks for a call back from the website chat.
// Uses CallMeBot's free personal WhatsApp API, which can only message the owner's own number.
// Needs environment variables CALLMEBOT_APIKEY and NOTIFY_PHONE (e.g. 263784202778).
// Without them it does nothing and the website falls back to the WhatsApp button.
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

const cut = (v, n) => String(v || "").replace(/\s+/g, " ").trim().slice(0, n);

export default async (req) => {
  if (req.method === "GET") return json({ enabled: Boolean(process.env.CALLMEBOT_APIKEY && process.env.NOTIFY_PHONE) });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let b;
  try { b = await req.json(); } catch { return json({ error: "Bad request" }, 400); }
  if (b.website) return json({ sent: true }); // honeypot filled by a bot
  const name = cut(b.name, 60), phone = cut(b.phone, 25), area = cut(b.area, 80), need = cut(b.summary, 500);
  if (!name || !/^[+0-9 ()-]{7,25}$/.test(phone)) return json({ error: "Please give your name and a valid phone number." }, 400);

  const key = process.env.CALLMEBOT_APIKEY, to = process.env.NOTIFY_PHONE;
  if (!key || !to) return json({ sent: false, reason: "not_configured" });

  const text = `Website chat: call-back request\nName: ${name}\nPhone: ${phone}${area ? "\nArea: " + area : ""}\nNeeds: ${need || "(not given)"}`;
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(to)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(key)}`;
  try {
    const r = await fetch(url);
    const t = await r.text();
    const ok = r.ok && !/error|invalid|not allowed/i.test(t);
    if (!ok) console.error("CallMeBot", r.status, t.slice(0, 200));
    return json({ sent: ok });
  } catch (e) {
    console.error(String(e));
    return json({ sent: false });
  }
};

export const config = { path: "/api/notify" };

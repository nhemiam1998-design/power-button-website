/* Power Button website chat assistant. Talks to /api/chat (Netlify Function). */
(function () {
  var WA = "263784202778";
  var KEY = "pb-chat-v1";
  var CHIPS = ["What services do you offer?", "Home internet with KANDYconnect", "Do you install CCTV?", "How do I get a quote?"];

  var css = "\n#pbc-launch{position:fixed;right:18px;bottom:78px;z-index:9998;display:flex;align-items:center;gap:10px;padding:12px 18px 12px 14px;border:0;border-radius:999px;background:#00628F;color:#fff;font:600 15px/1 Inter,system-ui,sans-serif;box-shadow:0 14px 34px -10px rgba(0,40,70,.6);cursor:pointer;transition:transform .2s}\n#pbc-launch:hover{transform:translateY(-2px)}\n#pbc-launch .dot{width:9px;height:9px;border-radius:50%;background:#2BE07A;box-shadow:0 0 0 3px rgba(43,224,122,.25)}\n#pbc-launch svg{width:22px;height:22px}\n#pbc{position:fixed;right:18px;bottom:78px;z-index:9999;width:380px;max-width:calc(100vw - 24px);height:600px;max-height:calc(100vh - 96px);display:none;flex-direction:column;border-radius:20px;overflow:hidden;background:var(--pbc-bg);color:var(--pbc-ink);border:1px solid var(--pbc-line);box-shadow:0 30px 80px -20px rgba(0,20,40,.55);font:15px/1.45 Inter,system-ui,sans-serif;--pbc-bg:#fff;--pbc-soft:#F1F5F8;--pbc-ink:#0C1B26;--pbc-muted:#5A6B78;--pbc-line:#DFE7ED}\n@media (prefers-color-scheme:dark){#pbc{--pbc-bg:#071D2C;--pbc-soft:#0A2233;--pbc-ink:#EAF2F7;--pbc-muted:#9AB0BF;--pbc-line:#14324A}}\n#pbc.open{display:flex}\n#pbc header{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:linear-gradient(135deg,#03253A,#00628F);color:#fff}\n#pbc header img{width:38px;height:38px;border-radius:10px;background:#fff;object-fit:contain;padding:3px}\n#pbc header b{display:block;font-size:15px}\n#pbc header small{display:block;font-size:12.5px;opacity:.8}\n#pbc header button{margin-left:auto;width:34px;height:34px;border:0;border-radius:10px;background:rgba(255,255,255,.14);color:#fff;font-size:20px;cursor:pointer}\n#pbc-log{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px;background:var(--pbc-soft)}\n.pbc-m{max-width:86%;padding:10px 13px;border-radius:16px;white-space:pre-wrap;word-wrap:break-word}\n.pbc-bot{align-self:flex-start;background:var(--pbc-bg);border:1px solid var(--pbc-line);border-bottom-left-radius:5px}\n.pbc-me{align-self:flex-end;background:#00628F;color:#fff;border-bottom-right-radius:5px}\n.pbc-chips{display:flex;flex-wrap:wrap;gap:7px}\n.pbc-chips button{border:1px solid #00628F;color:#00628F;background:transparent;border-radius:999px;padding:7px 12px;font:500 13.5px Inter,system-ui,sans-serif;cursor:pointer}\n@media (prefers-color-scheme:dark){.pbc-chips button{color:#5BC2F0;border-color:#2A6E92}}\n.pbc-card{align-self:stretch;background:var(--pbc-bg);border:1px solid var(--pbc-line);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}\n.pbc-card p{margin:0;font-size:13.5px;color:var(--pbc-muted)}\n.pbc-btn{display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:11px;padding:11px 14px;font:600 14.5px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none}\n.pbc-wa{background:#25D366;color:#06301A}\n.pbc-alt{background:transparent;color:var(--pbc-ink);border:1px solid var(--pbc-line)}\n.pbc-card input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid var(--pbc-line);background:var(--pbc-soft);color:var(--pbc-ink);font:15px Inter,system-ui,sans-serif}\n.pbc-typing{align-self:flex-start;display:flex;gap:4px;padding:12px 14px;background:var(--pbc-bg);border:1px solid var(--pbc-line);border-radius:16px}\n.pbc-typing i{width:7px;height:7px;border-radius:50%;background:var(--pbc-muted);animation:pbcb 1s infinite}\n.pbc-typing i:nth-child(2){animation-delay:.15s}.pbc-typing i:nth-child(3){animation-delay:.3s}\n@keyframes pbcb{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}\n#pbc form.pbc-in{display:flex;gap:8px;padding:10px;border-top:1px solid var(--pbc-line);background:var(--pbc-bg)}\n#pbc form.pbc-in textarea{flex:1;resize:none;height:44px;max-height:120px;padding:11px 12px;border-radius:12px;border:1px solid var(--pbc-line);background:var(--pbc-soft);color:var(--pbc-ink);font:15px/1.35 Inter,system-ui,sans-serif}\n#pbc form.pbc-in button{width:46px;border:0;border-radius:12px;background:#D4190E;color:#fff;cursor:pointer}\n#pbc form.pbc-in button:disabled{opacity:.5}\n#pbc .pbc-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:0 12px 10px;background:var(--pbc-bg);font-size:11.5px;color:var(--pbc-muted)}\n#pbc .pbc-foot a{color:#1A9E4B;font-weight:600;text-decoration:none;white-space:nowrap;flex-shrink:0}\n@media (max-width:520px){#pbc{right:0;top:0;bottom:auto;width:100vw;max-width:100vw;height:calc(100dvh - 64px);max-height:none;border-radius:0 0 18px 18px}#pbc-launch{right:12px;bottom:70px}}\n";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var waIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z"/></svg>';

  var launch = document.createElement("button");
  launch.id = "pbc-launch"; launch.type = "button"; launch.setAttribute("aria-label", "Open chat");
  launch.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/></svg><span>Ask us anything</span><span class="dot"></span>';

  var box = document.createElement("section");
  box.id = "pbc"; box.setAttribute("aria-label", "Power Button chat");
  box.innerHTML =
    '<header><img src="/img/logo.png" alt=""><div><b>Power Button assistant</b><small>Answers instantly. The team is a tap away.</small></div><button type="button" aria-label="Close chat">&times;</button></header>' +
    '<div id="pbc-log" aria-live="polite"></div>' +
    '<form class="pbc-in"><textarea rows="1" maxlength="600" placeholder="Type your question..." aria-label="Your message"></textarea><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg></button></form>' +
    '<div class="pbc-foot"><span>AI assistant. The team confirms quotes. Please don\'t share passwords or ID numbers.</span><a target="_blank" rel="noopener">' + "WhatsApp us" + '</a></div>';
  document.body.appendChild(launch); document.body.appendChild(box);

  var log = box.querySelector("#pbc-log"), form = box.querySelector("form.pbc-in"), ta = form.querySelector("textarea"), send = form.querySelector("button");
  var footWa = box.querySelector(".pbc-foot a");
  var msgs = [], callbacks = false;
  fetch("/api/notify").then(function (r) { return r.json(); }).then(function (d) { callbacks = !!d.enabled; }).catch(function () {});
  try { msgs = JSON.parse(sessionStorage.getItem(KEY) || "[]"); } catch (e) { msgs = []; }

  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-30))); } catch (e) {} }
  function scroll() { log.scrollTop = log.scrollHeight; }
  function waLink() {
    var asked = msgs.filter(function (m) { return m.role === "user"; }).slice(-3).map(function (m) { return "- " + m.text; }).join("\n");
    var t = "Hi Power Button, I was chatting with your website assistant." + (asked ? "\nMy question:\n" + asked : "");
    if (t.length > 700) t = t.slice(0, 700) + "...";
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
  }
  function bubble(role, text) {
    var d = document.createElement("div");
    d.className = "pbc-m " + (role === "user" ? "pbc-me" : "pbc-bot");
    d.textContent = text; log.appendChild(d); scroll(); return d;
  }
  function chips() {
    var c = document.createElement("div"); c.className = "pbc-chips";
    CHIPS.forEach(function (q) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = q;
      b.onclick = function () { c.remove(); ask(q); };
      c.appendChild(b);
    });
    log.appendChild(c); scroll();
  }
  function handoffCard() {
    Array.prototype.forEach.call(log.querySelectorAll(".pbc-card.pbc-ho"), function (old) { if (!old.querySelector("form")) old.remove(); });
    var c = document.createElement("div"); c.className = "pbc-card pbc-ho";
    c.innerHTML = '<p>Want a person to take it from here?</p>';
    var a = document.createElement("a"); a.className = "pbc-btn pbc-wa"; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = waIcon + "<span>Message the team on WhatsApp</span>"; a.href = waLink();
    a.onclick = function () { a.href = waLink(); };
    var cb = document.createElement("button"); cb.type = "button"; cb.className = "pbc-btn pbc-alt"; cb.textContent = "Ask for a call back";
    cb.onclick = function () { cb.remove(); callbackForm(c); };
    c.appendChild(a); if (callbacks) c.appendChild(cb); log.appendChild(c); scroll();
  }
  function callbackForm(card) {
    var f = document.createElement("form");
    f.style.cssText = "display:flex;flex-direction:column;gap:8px";
    f.innerHTML = '<input name="name" placeholder="Your name" maxlength="60" required><input name="phone" placeholder="Phone number" maxlength="25" inputmode="tel" required><input name="area" placeholder="Your area (optional)" maxlength="80"><input name="website" tabindex="-1" autocomplete="off" style="display:none"><button class="pbc-btn pbc-wa" type="submit">Send to the team</button>';
    f.onsubmit = function (e) {
      e.preventDefault();
      var btn = f.querySelector("button"); btn.disabled = true; btn.textContent = "Sending...";
      var summary = msgs.filter(function (m) { return m.role === "user"; }).slice(-3).map(function (m) { return m.text; }).join(" | ");
      fetch("/api/notify", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: f.elements.namedItem("name").value, phone: f.elements.namedItem("phone").value, area: f.elements.namedItem("area").value, website: f.elements.namedItem("website").value, summary: summary }) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d.sent) { f.remove(); card.insertAdjacentHTML("beforeend", "<p>Thanks, the team has your details and will call you back.</p>"); }
          else if (d.error) { btn.disabled = false; btn.textContent = "Send to the team"; alert(d.error); }
          else { f.remove(); card.insertAdjacentHTML("beforeend", "<p>Call-backs aren't switched on yet. Please use the WhatsApp button above, or call +263 78 420 2778.</p>"); }
          scroll();
        })
        .catch(function () { btn.disabled = false; btn.textContent = "Send to the team"; });
    };
    card.appendChild(f); f.elements.namedItem("name").focus(); scroll();
  }
  function typing() {
    var t = document.createElement("div"); t.className = "pbc-typing"; t.innerHTML = "<i></i><i></i><i></i>";
    log.appendChild(t); scroll(); return t;
  }
  function ask(text) {
    text = String(text).trim().slice(0, 600); if (!text) return;
    msgs.push({ role: "user", text: text }); save(); bubble("user", text);
    send.disabled = true; var t = typing();
    fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: msgs.slice(-12) }) })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        t.remove(); msgs.push({ role: "assistant", text: d.reply }); save(); bubble("assistant", d.reply);
        if (d.handoff) handoffCard();
      })
      .catch(function () {
        t.remove(); bubble("assistant", "Sorry, I couldn't connect just now. You can message the team directly on WhatsApp.");
        handoffCard();
      })
      .then(function () { send.disabled = false; ta.focus(); });
  }

  function open() {
    box.classList.add("open"); launch.style.display = "none"; footWa.href = waLink();
    if (!log.childElementCount) {
      bubble("assistant", "Hi! I'm the Power Button assistant. Ask me about internet, fibre, Wi-Fi, cabling, CCTV or our projects, and I'll answer or put you through to the team on WhatsApp.");
      if (msgs.length) msgs.forEach(function (m) { bubble(m.role, m.text); }); else chips();
    }
    setTimeout(function () { ta.focus(); }, 50);
  }
  function close() { box.classList.remove("open"); launch.style.display = ""; }
  launch.onclick = open;
  box.querySelector("header button").onclick = close;
  footWa.onclick = function () { footWa.href = waLink(); };
  form.onsubmit = function (e) { e.preventDefault(); var v = ta.value; ta.value = ""; ask(v); };
  ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("open")) close(); });
})();

{
/* ===== Edit these when Ram sends the details ===== */
const SITE = {
  company: "SK Secure Tech",          // registered business name (SSM)
  regNo: "202603244189 (AS0521765-K)", // SSM registration number
  address: "No. 44 A, Lorong Tengku Badri Shah 27C, Taman Klang Ria, 41200 Klang, Selangor, Malaysia", // registered business address (SSM)
  whatsapp: "60162100305",            // digits only with country code
  whatsappText: "+60 16-210 0305",
  phone: "",                          // shown as text, e.g. "+60 12-345 6789"
  email: "info@sksecuretech.my",
  loginUrl: "https://app.sksecuretech.my",
  quoteUrl: "https://bms.sksecuretech.my/quote.html", // OpsTrail quotation page
  enquiryUrl: "https://bms.sksecuretech.my/api/public/enquiry?tenant_slug=sk-secure-tech", // OpsTrail
  price: "RM89", extraDevice: "RM20", // Ram 2026-12-18: one plan, per property per month
  priceUnit: "per property / month"
};
/* ================================================ */
window.SK_SITE = SITE;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ic = {
  sos: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>',
  guard: '<circle cx="12" cy="7" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  task: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 12 3 3 5-6"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
  report: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 13h7M9 17h7M9 9h3"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6" transform="translate(0 2) scale(1 .9)"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  map: '<path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
  radio: '<rect x="5" y="7" width="14" height="14" rx="2"/><path d="m8 7 8-4M9 12h6M9 16h6"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[k]}</svg>`;

// Ram 2026-12-18: one plan with every feature.
const plan1 = $("#plan1");
if (plan1) plan1.innerHTML = `<div class="plan best one"><h3>PatrolTrail</h3><p class="muted" style="margin-top:6px">Everything, for every site. Small or big.</p>
  <div class="price">${esc(SITE.price)} <small>${esc(SITE.priceUnit)} · 1 device login</small></div>
  <ul>${["Attendance with selfie", "NFC / QR patrol and live map", "SOS, safety check and incidents", "Tasks, keys and shift handover", "Walkie-talkie and messages", "PDF, Excel and email reports", "Web login for the office and your client", "5 languages, works without internet"].map(x => `<li>${x}</li>`).join("")}</ul>
  <a class="btn primary" href="#contact" data-trial>Start your free month</a></div>
  <div class="extras"><div><b>First month free</b><span>Try it at your site before you pay.</span></div>
  <div><b>Pay 12 months, get 1 month free</b><span>13 months for the price of 12.</span></div>
  <div><b>Extra device login: ${esc(SITE.extraDevice)} / month each</b><span>For a big site that uses the app on more than one device.</span></div>
  <div><b>No limit on checkpoints</b><span>Use as many patrol points as your site needs.</span></div></div>`;

const ways = $("#ways");
if (ways) {
  const w = [];
  if (SITE.whatsapp) w.push(`<a class="way" href="https://wa.me/${esc(SITE.whatsapp)}">${svg("phone")}<div><b>WhatsApp</b><span>${esc(SITE.whatsappText || "+" + SITE.whatsapp)}</span></div></a>`);
  if (SITE.phone) w.push(`<div class="way">${svg("phone")}<div><b>Phone</b><span>${esc(SITE.phone)}</span></div></div>`);
  if (SITE.email) w.push(`<a class="way" href="mailto:${esc(SITE.email)}">${svg("mail")}<div><b>Email</b><span>${esc(SITE.email)}</span></div></a>`);
  ways.innerHTML = w.join("") || '<div class="way">' + svg("phone") + '<div><b>WhatsApp and phone</b><span>Contact numbers coming soon. Please use the form.</span></div></div>';
}

// shared text
$$("[data-year]").forEach(e => e.textContent = new Date().getFullYear());
$$("[data-company]").forEach(e => e.textContent = SITE.company + (SITE.regNo && e.hasAttribute("data-reg") ? ` · Reg. No. ${SITE.regNo}` : ""));
$$("[data-address]").forEach(e => e.textContent = SITE.address || "");
$$("[data-email]").forEach(e => e.textContent = SITE.email || "our email (coming soon)");
$$("[data-login]").forEach(a => { a.href = SITE.loginUrl; });

// menu
const nav = $(".nav"), mb = $(".menu");
if (mb) mb.addEventListener("click", () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
$$(".links a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); mb && mb.setAttribute("aria-expanded", "false"); }));

// prefill form from buttons
const want = $("#f-want");
const pick = v => { if (want) { want.value = v; want.dispatchEvent(new Event("change")); } };
$$("[data-trial]").forEach(a => a.addEventListener("click", () => pick("Free trial")));
$$("[data-demo]").forEach(a => a.addEventListener("click", () => pick("Demo")));

// lead form -> OpsTrail enquiry; price quotation -> quotation page; WhatsApp button only when sending fails
const form = $("#leadForm");
if (form) {
  const v = id => $("#f-" + id).value.trim();
  const msg = $("#formMsg"), sendBtn = $("#sendBtn"), waBtn = $("#waBtn");
  const isPrice = () => want.selectedOptions[0].dataset.type === "price";
  const sync = () => {
    const p = isPrice();
    $("#formRest").hidden = p; $("#quoteNote").hidden = !p; waBtn.hidden = true;
    sendBtn.textContent = p ? "Get my quotation" : "Send"; msg.textContent = "";
  };
  want.addEventListener("change", sync); addEventListener("pageshow", sync); sync();
  const failed = text => { say(text, true); waBtn.hidden = false; };
  const say = (text, bad) => { msg.style.color = bad ? "var(--sos)" : ""; msg.textContent = text; };
  const newId = () => crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, "0")).join("");
  const missing = () => {
    const miss = ["name", "company", "phone"].filter(k => !v(k));
    if (miss.length) { say("Please fill in your name, company and phone.", true); $("#f-" + miss[0]).focus(); }
    return miss.length > 0;
  };
  let requestId = newId(), busy = false;

  waBtn.addEventListener("click", () => {
    if (missing()) return;
    const text = `Hello SK Secure Tech, I want: ${v("want")}\nName: ${v("name")}\nCompany: ${v("company")}\nPhone: ${v("phone")}\nGuards: ${v("guards") || "-"}\nSites: ${v("sites") || "-"}\n${v("msg")}`;
    location.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
    say("Opening WhatsApp…");
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (isPrice()) {
      const from = new URLSearchParams(location.search), to = new URL(SITE.quoteUrl);
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"].forEach(k => { if (from.get(k)) to.searchParams.set(k, from.get(k)); });
      location.href = to; return;
    }
    if (busy || missing()) return;
    const phone = v("phone").replace(/[^\d+]/g, ""), email = v("email");
    if (!/^\+?\d{8,15}$/.test(phone)) { say("Please check your phone number.", true); $("#f-phone").focus(); return; }
    if (email && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(email)) { say("Please check your email address.", true); $("#f-email").focus(); return; }
    if (!$("#f-consent").checked) { say("Please tick the box to agree before sending.", true); $("#f-consent").focus(); return; }
    const data = {
      name: v("name"), company: v("company"), phone, email, guards: v("guards"), sites: v("sites"), message: v("msg"),
      enquiry_type: $("#f-want").selectedOptions[0].dataset.type, language: "en", consent: true,
      consent_text: $("#consentText").textContent.trim(), page: location.origin + location.pathname,
      website: $("#f-website").value, elapsed_ms: Math.round(performance.now()), request_id: requestId
    };
    const q = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"].forEach(k => { if (q.get(k)) data[k] = q.get(k); });
    busy = true; sendBtn.disabled = true; waBtn.hidden = true; say("Sending…");
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch(SITE.enquiryUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: stop.signal });
      const out = await r.json().catch(() => ({}));
      if (r.status === 201 && out.ok) {
        form.reset(); sync(); requestId = newId();
        say("Thank you. We have received your enquiry and will contact you soon.");
      } else if (r.status === 400) {
        requestId = newId();
        failed(`${out.message || "Please check the details."} You can also press Send on WhatsApp.`);
      } else failed("Sorry, we could not send it now. Please press Send on WhatsApp.");
    } catch { failed("Sorry, we could not send it now. Please press Send on WhatsApp."); }
    finally { clearTimeout(timer); busy = false; sendBtn.disabled = false; }
  });
}
}
{
const f = document.getElementById("delForm");
if (f) f.addEventListener("submit", e => {
  e.preventDefault();
  const S = window.SK_SITE || {};
  const v = id => document.getElementById("d-" + id).value.trim();
  const m = document.getElementById("delMsg");
  const miss = ["name", "phone", "company"].filter(k => !v(k));
  if (miss.length) { m.style.color = "var(--sos)"; m.textContent = "Please fill in your name, phone and company."; document.getElementById("d-" + miss[0]).focus(); return; }
  m.style.color = "";
  const text = `ACCOUNT DELETION REQUEST (PatrolTrail)\nName: ${v("name")}\nPhone: ${v("phone")}\nGuard/staff ID: ${v("id") || "-"}\nCompany: ${v("company")}\nReason: ${v("reason") || "-"}`;
  if (S.whatsapp) { location.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`; m.textContent = "Opening WhatsApp…"; }
  else if (S.email) { location.href = `mailto:${S.email}?subject=${encodeURIComponent("Account deletion request")}&body=${encodeURIComponent(text)}`; m.textContent = `Opening your email app. If nothing opens, email ${S.email}.`; }
  else m.textContent = "Our contact details will be added here soon. Please use Option 1 in the app.";
});
}

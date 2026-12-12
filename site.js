{
/* ===== Edit these when Ram sends the details ===== */
const SITE = {
  company: "SK Secure Tech",          // registered business name (SSM)
  regNo: "202603244189 (AS0521765-K)", // SSM registration number
  address: "Klang, Selangor, Malaysia", // house address kept off the site on purpose
  whatsapp: "60162100305",            // digits only with country code
  whatsappText: "+60 16-210 0305",
  phone: "",                          // shown as text, e.g. "+60 12-345 6789"
  email: "info@sksecuretech.my",
  loginUrl: "https://app.sksecuretech.my",
  prices: { Basic: "RM49", Standard: "RM89", Full: "RM149" }, // per property, per month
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

const features = [
  ["sos", "Control Room & SOS", "Guards press SOS and the control room sees the alert and location at once. SOS keeps working in every package.", "Basic", true],
  ["guard", "Guards & Shifts", "Guard profiles, licence expiry, sites and shift plans in one list.", "Basic"],
  ["clock", "Attendance", "Clock in and out at the site. Late, absent and overtime are clear for payroll.", "Basic"],
  ["task", "Tasks", "Give guards tasks with times. See what is done, late or needs approval.", "Basic"],
  ["key", "Keys & Handover", "Track keys and equipment. Guards hand over the shift with notes to the next guard.", "Basic"],
  ["report", "Reports", "Daily attendance, task and incident reports by site.", "Basic"],
  ["route", "Patrol Routes", "Set checkpoints and rounds. Guards scan each point so every round is proven.", "Standard"],
  ["chart", "Patrol Reports", "Completed, missed and late checkpoints, ready for your clients.", "Standard"],
  ["map", "Live Patrol", "See guards on the map while they patrol.", "Standard"],
  ["radio", "Walkie & Messages", "Push-to-talk and messages between control room and guards.", "Full"],
  ["phone", "Devices", "Manage guard phones, SIM cards and app updates.", "Full"],
  ["mail", "Client report email", "Send patrol reports to each client by email automatically.", "Full"]
];
const grid = $("#featureGrid");
if (grid) grid.innerHTML = features.map(([k, t, d, p, red]) =>
  `<div class="card"><div class="ico${red ? " red" : ""}">${svg(k)}</div><h3>${t}</h3><p>${d}</p></div>`).join("");

const base = ["Guard attendance with selfie", "SOS alert", "Daily patrol report", "Web dashboard login for the property and the security company"];
const std = ["Tasks for guards", "Key handover", "Incident report", "Missed patrol alert"];
const full = ["All your sites in one web control room", "Report link to share with your client"];
const plans = [
  ["Basic", "For a single site starting with digital patrols.", ["NFC patrol, up to 15 checkpoints", ...base, "1 device login (your own Android phone)"], []],
  ["Standard", "For sites that also need tasks, keys and incident reports.", ["NFC patrol, up to 40 checkpoints", ...base, "Up to 3 device logins (your own Android phones)"], std, true],
  ["Full", "For companies with many sites and demanding clients.", ["NFC patrol, up to 100 checkpoints", ...base, "Up to 5 device logins (your own Android phones)", ...std], full]
];
const pl = $("#plans");
if (pl) {
  pl.innerHTML = plans.map(([n, d, inc, plus, best]) => {
    const pr = SITE.prices[n];
    return `<div class="plan${best ? " best" : ""}">${best ? '<span class="badge">Most popular</span>' : ""}<h3>${n}</h3><p class="muted" style="margin-top:6px">${d}</p>
      <div class="price">${pr ? `${esc(pr)} <small>${esc(SITE.priceUnit)}</small>` : '<small style="font-size:17px;color:inherit;font-weight:700">Ask for price</small>'}</div>
      <ul>${inc.map(x => `<li>${x}</li>`).join("")}${plus.map(x => `<li class="plus">${x}</li>`).join("")}</ul>
      <a class="btn ${best ? "primary" : "line"}" href="#contact" data-plan="${n}">Start free trial</a></div>`;
  }).join("");
  $("#priceNote").textContent = "Extra device login: RM10 per month. More checkpoints: ask us for a price. If you want our team to set up at your site, that is charged separately. Big companies can pay by invoice or bank transfer.";
}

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
const want = $("#f-want"), plan = $("#f-plan");
$$("[data-trial]").forEach(a => a.addEventListener("click", () => want && (want.value = "Free trial")));
$$("[data-demo]").forEach(a => a.addEventListener("click", () => want && (want.value = "Demo")));
$$("[data-plan]").forEach(a => a.addEventListener("click", () => { if (want) want.value = "Free trial"; if (plan) plan.value = a.dataset.plan; }));

// lead form -> WhatsApp message
const form = $("#leadForm");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $("#f-" + id).value.trim();
  const msg = $("#formMsg");
  const miss = ["name", "company", "phone"].filter(k => !v(k));
  if (miss.length) { msg.style.color = "var(--sos)"; msg.textContent = "Please fill in your name, company and phone."; $("#f-" + miss[0]).focus(); return; }
  const text = `Hello SK Secure Tech, I want: ${v("want")}\nName: ${v("name")}\nCompany: ${v("company")}\nPhone: ${v("phone")}\nGuards: ${v("guards") || "-"}\nPackage: ${v("plan")}\n${v("msg")}`;
  msg.style.color = "";
  if (SITE.whatsapp) {
    location.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
    msg.textContent = "Opening WhatsApp…";
  } else {
    msg.textContent = "Thank you. Our WhatsApp number will be added here soon.";
  }
});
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

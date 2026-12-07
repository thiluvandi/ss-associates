/* =========================================================
   EDIT THESE BEFORE GOING LIVE
   ========================================================= */
const CONFIG = {
  // Google Apps Script web-app URL (see README, step 1). Leave empty to test.
  sheetUrl: "https://script.google.com/macros/s/AKfycbycJ1DA8vuLzomNCMa1g_Jf7BB8GaWnW2xGcdVt3bT47FASYrbTqHRb0XL95RjLrSsi-w/exec",
  // WhatsApp number: country code + number, digits only. Example: "919876543210"
  whatsapp: "919901944159",
  // Phone number for the Call buttons. Example: "+919876543210"
  phone: "+919901944159",
  phoneDisplay: "+91 99019 44159",
  // Google Maps link to the office (swap for the Google Business Profile "Share" link if you have it)
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("S & S Associates, No. 413, 1st D Main Road, 13th Cross, RPC Layout, Hampinagar, Vijayanagar, Bengaluru"),
};

/* ========================================================= */

const T = {
  kn: {
    nav_call: "ಕಾಲ್ ಮಾಡಿ",
    hero_tag: "ಹೌಸಿಂಗ್ ಲೋನ್",
    hero_title: "ನಿಮ್ಮ ಕನಸಿನ ಮನೆ, ಲೋನ್ ಚಿಂತೆ ಇಲ್ಲದೆ.",
    hero_sub: "CIBIL ಸ್ಕೋರ್ ಕಡಿಮೆ ಇದ್ರೂ, ಖಾತಾ ಇಲ್ಲದಿದ್ರೂ, ಹೌಸಿಂಗ್ ಲೋನ್ ಪಡೆಯಲು ನಾವು ಸಹಾಯ ಮಾಡ್ತೀವಿ.",
    c_cibil: "ಕಡಿಮೆ CIBIL ಆದ್ರೂ ಓಕೆ*",
    c_katha: "ಖಾತಾ ಬೇಕಿಲ್ಲ*",
    c_docs: "ಕ್ರೆಡಿಟ್ ಡಾಕ್ಯುಮೆಂಟ್ಸ್ ಬೇಕಿಲ್ಲ*",
    c_amount: "₹10 ಕೋಟಿವರೆಗೆ",
    c_days: "8 ದಿನದಲ್ಲಿ ಪ್ರೊಸೆಸಿಂಗ್*",
    c_fee: "ನಮ್ಮ ಶುಲ್ಕ ₹0**",
    cta_form: "ಉಚಿತ ಕಾಲ್‌ಬ್ಯಾಕ್ ಪಡೆಯಿರಿ",
    cta_wa: "WhatsApp ಮಾಡಿ",
    stat: "ಸಂತೃಪ್ತ ಗ್ರಾಹಕರು",
    steps_title: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತೆ?",
    step1: "ಫಾರ್ಮ್ ತುಂಬಿ ಅಥವಾ ಕಾಲ್ ಮಾಡಿ",
    step2: "ಆಧಾರ್ ಮತ್ತು PAN ಜೊತೆ ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ",
    step3: "ನಾವು ಬ್ಯಾಂಕ್ ಜೊತೆ ನಿಮ್ಮ ಲೋನ್ ಪ್ರೊಸೆಸ್ ಮಾಡ್ತೀವಿ",
    gst_tag: "GST ನೋಂದಣಿ",
    gst_title: "GST ನೋಂದಣಿ, ನಮ್ಮ ಸೇವೆ ಸಂಪೂರ್ಣ ಉಚಿತ.",
    gst_sub: "ಹೊಸ ಬಿಸಿನೆಸ್ ಶುರು ಮಾಡ್ತಿದ್ದೀರಾ? GST ಬೇಕಾ ಬೇಡವಾ ಅನ್ನೋದ್ರಿಂದ ಹಿಡಿದು ಅರ್ಜಿ ಸಲ್ಲಿಸೋವರೆಗೂ ನಾವು ನೋಡಿಕೊಳ್ತೀವಿ.",
    gst_p1: "GST ಬೇಕಾ ಅಂತ ಪರಿಶೀಲನೆ",
    gst_p2: "ಡಾಕ್ಯುಮೆಂಟ್ಸ್ ತಯಾರಿ",
    gst_p3: "ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ",
    gst_p4: "ನೋಂದಣಿ ನಂತರವೂ ಮಾರ್ಗದರ್ಶನ",
    gst_docs: "ಬೇಕಾಗುವ ಡಾಕ್ಯುಮೆಂಟ್ಸ್: PAN, ಆಧಾರ್, ಫೋಟೋ, ವ್ಯಾಪಾರ ಸ್ಥಳದ ವಿಳಾಸ ಪುರಾವೆ, ಬ್ಯಾಂಕ್ ವಿವರ.",
    gst_note: "ಸರ್ಕಾರ GST ನೋಂದಣಿಗೆ ಯಾವುದೇ ಶುಲ್ಕ ವಿಧಿಸುವುದಿಲ್ಲ. ನಮ್ಮ ವೃತ್ತಿಪರ ಸೇವಾ ಶುಲ್ಕವೂ ₹0.",
    gst_cta: "GST ಬಗ್ಗೆ ಕಾಲ್‌ಬ್ಯಾಕ್ ಪಡೆಯಿರಿ",
    form_title: "ಉಚಿತ ಕಾಲ್‌ಬ್ಯಾಕ್‌ಗಾಗಿ ವಿವರ ಕೊಡಿ",
    form_sub: "ನಮ್ಮ ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ನಿಮಗೆ ಕಾಲ್ ಮಾಡುತ್ತೆ.",
    f_service: "ಯಾವ ಸೇವೆ ಬೇಕು?",
    opt_housing: "ಹೌಸಿಂಗ್ ಲೋನ್",
    opt_gst: "GST ನೋಂದಣಿ",
    f_name: "ನಿಮ್ಮ ಹೆಸರು",
    f_phone: "ಮೊಬೈಲ್ ನಂಬರ್",
    f_area: "ಊರು / ಏರಿಯಾ",
    f_amount: "ಎಷ್ಟು ಲೋನ್ ಬೇಕು? (ಅಂದಾಜು)",
    opt_select: "ಆಯ್ಕೆ ಮಾಡಿ",
    amt1: "₹25 ಲಕ್ಷದವರೆಗೆ",
    amt2: "₹25 ಲಕ್ಷ – ₹1 ಕೋಟಿ",
    amt3: "₹1 – ₹5 ಕೋಟಿ",
    amt4: "₹5 – ₹10 ಕೋಟಿ",
    amt5: "ಗೊತ್ತಿಲ್ಲ",
    f_business: "ನಿಮ್ಮ ಬಿಸಿನೆಸ್ ಏನು?",
    f_time: "ಕಾಲ್ ಮಾಡಲು ಸೂಕ್ತ ಸಮಯ",
    t_any: "ಯಾವಾಗ ಬೇಕಾದರೂ",
    t_morning: "ಬೆಳಿಗ್ಗೆ",
    t_afternoon: "ಮಧ್ಯಾಹ್ನ",
    t_evening: "ಸಂಜೆ",
    f_consent: "S & S Associates ನನಗೆ ಕಾಲ್ / WhatsApp ಮೂಲಕ ಸಂಪರ್ಕಿಸಲು ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೇನೆ.",
    f_submit: "ಕಾಲ್‌ಬ್ಯಾಕ್ ಕೇಳಿ",
    f_sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
    f_privacy: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕೇವಲ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ.",
    err_name: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ",
    err_phone: "ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ನಂಬರ್ ಹಾಕಿ",
    err_consent: "ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ಟಿಕ್ ಮಾಡಿ",
    err_send: "ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು WhatsApp ಅಥವಾ ಕಾಲ್ ಮಾಡಿ.",
    thanks_title: "ಧನ್ಯವಾದಗಳು!",
    thanks_sub: "ನಿಮ್ಮ ವಿವರ ನಮಗೆ ತಲುಪಿದೆ. ಆದರೆ, ನಿಮಗೆ ತುರ್ತಾಗಿ ಬೇಕಿದ್ದರೆ",
    thanks_wa: "ಈಗಲೇ WhatsApp ಮಾಡಿ",
    f_tagline: "ಅಕೌಂಟಿಂಗ್, ಟ್ಯಾಕ್ಸ್, GST ಮತ್ತು ಹೌಸಿಂಗ್ ಲೋನ್ ಸೇವೆಗಳು",
    map: "ಮ್ಯಾಪ್‌ನಲ್ಲಿ ನೋಡಿ",
    disc1: "*ಸಾಲ ಮಂಜೂರಾತಿಯು ಬ್ಯಾಂಕ್/ಸಾಲದಾತ ಸಂಸ್ಥೆಯ ಅರ್ಹತೆ, ಪರಿಶೀಲನೆ ಮತ್ತು ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ. S & S Associates ಸಾಲ ಸಹಾಯಕ ಸಂಸ್ಥೆ, ಸಾಲದಾತರಲ್ಲ. ಬಡ್ಡಿ ದರ ಮತ್ತು ಪ್ರೊಸೆಸಿಂಗ್ ಸಮಯ ಬದಲಾಗಬಹುದು.",
    disc2: "**S & S Associates ಯಾವುದೇ ಶುಲ್ಕ ವಿಧಿಸುವುದಿಲ್ಲ. ಬ್ಯಾಂಕ್ ಪ್ರೊಸೆಸಿಂಗ್ ಶುಲ್ಕ ಬ್ಯಾಂಕ್ ನಿಯಮದಂತೆ ಅನ್ವಯಿಸುತ್ತದೆ.",
    wa_housing: "ನಮಸ್ಕಾರ, ನನಗೆ ಹೌಸಿಂಗ್ ಲೋನ್ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.",
    wa_gst: "ನಮಸ್ಕಾರ, ನನಗೆ GST ನೋಂದಣಿ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.",
    wa_general: "ನಮಸ್ಕಾರ, ನನಗೆ ಮಾಹಿತಿ ಬೇಕು.",
    wa_after: "ನಮಸ್ಕಾರ, ನಾನು {name}. ನಾನು ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ {service} ಬಗ್ಗೆ ಫಾರ್ಮ್ ತುಂಬಿದ್ದೇನೆ.",
    lang_btn: "English",
  },
  en: {
    nav_call: "Call",
    hero_tag: "Housing Loans",
    hero_title: "Your dream home, without the usual loan hassles.",
    hero_sub: "Even with a low CIBIL score or without Katha, we help you get a housing loan.",
    c_cibil: "Low CIBIL accepted*",
    c_katha: "No Katha needed*",
    c_docs: "No credit documents*",
    c_amount: "Up to ₹10 crore",
    c_days: "Processing in 8 days*",
    c_fee: "₹0 our charges**",
    cta_form: "Get a free callback",
    cta_wa: "Chat on WhatsApp",
    stat: "happy customers",
    steps_title: "How it works",
    step1: "Fill the form or call us",
    step2: "Visit us with your Aadhaar and PAN",
    step3: "We process your loan with the bank",
    gst_tag: "GST Registration",
    gst_title: "GST registration with zero professional fees.",
    gst_sub: "Starting a business? From checking whether you need GST to filing the application, we handle it.",
    gst_p1: "Check whether you need GST",
    gst_p2: "Document preparation",
    gst_p3: "Online application filing",
    gst_p4: "Guidance after registration",
    gst_docs: "Documents needed: PAN, Aadhaar, photo, business address proof, bank details.",
    gst_note: "The government charges no fee for GST registration. Our professional fee is also ₹0.",
    gst_cta: "Get a callback about GST",
    form_title: "Request a free callback",
    form_sub: "Our team will call you back shortly.",
    f_service: "What do you need?",
    opt_housing: "Housing Loan",
    opt_gst: "GST Registration",
    f_name: "Your name",
    f_phone: "Mobile number",
    f_area: "City / Area",
    f_amount: "Loan amount needed (approx.)",
    opt_select: "Select",
    amt1: "Up to ₹25 lakh",
    amt2: "₹25 lakh – ₹1 crore",
    amt3: "₹1 – ₹5 crore",
    amt4: "₹5 – ₹10 crore",
    amt5: "Not sure",
    f_business: "What is your business?",
    f_time: "Best time to call",
    t_any: "Anytime",
    t_morning: "Morning",
    t_afternoon: "Afternoon",
    t_evening: "Evening",
    f_consent: "I agree to be contacted by S & S Associates by call or WhatsApp.",
    f_submit: "Request callback",
    f_sending: "Sending…",
    f_privacy: "We use your details only to contact you about your enquiry.",
    err_name: "Please enter your name",
    err_phone: "Enter a valid 10-digit mobile number",
    err_consent: "Please tick the box to continue",
    err_send: "Couldn't send. Please WhatsApp or call us.",
    thanks_title: "Thank you!",
    thanks_sub: "We've received your details. However, if your requirement is immediate",
    thanks_wa: "Message us on WhatsApp now",
    f_tagline: "Accounting, tax, GST and housing loan services",
    map: "View on map",
    disc1: "*Loan approval is subject to the bank/lender's eligibility, verification and terms. S & S Associates is a loan facilitator, not a lender. Interest rates and processing time may vary.",
    disc2: "**S & S Associates charges no fee. Bank processing fees apply as per the bank's rules.",
    wa_housing: "Hello, I'd like to know about housing loans.",
    wa_gst: "Hello, I'd like to know about GST registration.",
    wa_general: "Hello, I'd like some information.",
    wa_after: "Hello, I'm {name}. I filled the form on your website about {service}.",
    lang_btn: "ಕನ್ನಡ",
  },
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const params = new URLSearchParams(location.search);

let lang = (() => {
  const p = params.get("lang");
  if (p === "en" || p === "kn") return p;
  try { return localStorage.getItem("lang") || "kn"; } catch { return "kn"; }
})();

const waLink = (text) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

function applyLang() {
  const d = T[lang];
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => {
    const v = d[el.dataset.i18n];
    if (v != null) el.textContent = v;
  });
  $("#langToggle").textContent = d.lang_btn;
  $$("[data-wa]").forEach((el) => {
    el.href = waLink(d["wa_" + el.dataset.wa] || d.wa_general);
  });
  // re-translate any visible errors
  $$(".err[data-key]").forEach((el) => { el.textContent = d[el.dataset.key] || ""; });
  try { localStorage.setItem("lang", lang); } catch {}
}

$("#langToggle").addEventListener("click", () => {
  lang = lang === "kn" ? "en" : "kn";
  applyLang();
});

/* Contact links */
$$("[data-tel]").forEach((el) => {
  el.href = `tel:${CONFIG.phone}`;
  if (!el.children.length) el.textContent = CONFIG.phoneDisplay || CONFIG.phone;
});
$("#mapLink").href = CONFIG.mapUrl;
$("#year").textContent = new Date().getFullYear();

/* Service switch */
const form = $("#leadForm");
function setService(value) {
  const r = $(`input[name="service"][value="${value}"]`, form);
  if (r) r.checked = true;
  const isGst = value === "GST Registration";
  $$(".only-housing", form).forEach((el) => (el.hidden = isGst));
  $$(".only-gst", form).forEach((el) => (el.hidden = !isGst));
}
$$('input[name="service"]', form).forEach((r) =>
  r.addEventListener("change", () => setService(r.value))
);
$$("[data-service-link]").forEach((a) =>
  a.addEventListener("click", () =>
    setService(a.dataset.serviceLink === "gst" ? "GST Registration" : "Housing Loan")
  )
);
if (params.get("service") === "gst") setService("GST Registration");

/* Phone: digits only */
$("#phone").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
});

/* Validation */
function setErr(name, key) {
  const el = $(`[data-err="${name}"]`);
  if (key) { el.dataset.key = key; el.textContent = T[lang][key]; }
  else { delete el.dataset.key; el.textContent = ""; }
}
function validate() {
  let ok = true;
  const name = $("#name").value.trim();
  const phone = $("#phone").value.trim();
  setErr("name", name.length < 2 ? "err_name" : null);
  $("#name").classList.toggle("invalid", name.length < 2);
  const phoneOk = /^[6-9]\d{9}$/.test(phone);
  setErr("phone", phoneOk ? null : "err_phone");
  $("#phone").classList.toggle("invalid", !phoneOk);
  const consent = $("#consent").checked;
  setErr("consent", consent ? null : "err_consent");
  if (name.length < 2 || !phoneOk || !consent) ok = false;
  return ok;
}

/* Submit */
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  setErr("form", null);
  if (!validate()) {
    const first = $(".invalid") || $("#consent");
    first.focus();
    return;
  }
  if (form.website.value) return; // spam trap

  const data = new FormData(form);
  data.delete("website");
  data.append("language", lang === "kn" ? "Kannada" : "English");
  data.append("source", [params.get("utm_source"), params.get("utm_medium"), params.get("utm_campaign")].filter(Boolean).join(" / ") || "direct");
  data.append("page", location.href);

  const btn = $("#submitBtn");
  btn.disabled = true;
  btn.textContent = T[lang].f_sending;

  try {
    if (CONFIG.sheetUrl) {
      await fetch(CONFIG.sheetUrl, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(data),
      });
    } else {
      console.warn("CONFIG.sheetUrl is empty. Lead not saved:", Object.fromEntries(data));
    }
    const service = data.get("service") === "GST Registration" ? T[lang].opt_gst : T[lang].opt_housing;
    $("#thanksWa").href = waLink(
      T[lang].wa_after.replace("{name}", data.get("name")).replace("{service}", service)
    );
    form.hidden = true;
    $("#thanks").hidden = false;
    $("#enquire").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    setErr("form", "err_send");
  } finally {
    btn.disabled = false;
    btn.textContent = T[lang].f_submit;
  }
});

applyLang();

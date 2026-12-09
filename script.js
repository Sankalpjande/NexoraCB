/* =========================================================================
   Nexora Career Bridge — website script (shared by every page)
   -------------------------------------------------------------------------
   Contact details, enquiry form wording, courses and the "Why Nexora"
   points are edited in the admin panel (yoursite/admin). They are stored in
   the "content" folder and gathered into site-data.js, which loads before
   this file. Anything left empty shows on the page as a highlighted
   "[Add ...]" note.
   ========================================================================= */

const DATA = window.SITE_DATA || {};

const CONFIG = Object.assign({
  whatsappNumber: "",   // digits with country code, e.g. "919876543210"
  email: "",
  address: "",
  hours: "",
  mapEmbedUrl: "",      // Google Maps "Embed a map" link
  heroVideo: "",        // optional, e.g. "media/hero.mp4"
  heroVideoPoster: "",
  formEndpoint: ""      // optional. Empty = use Netlify Forms when the site is online
}, DATA.settings || {});

const FORM_TEXT = Object.assign({
  homeTitle: "",
  button: "Send enquiry",
  brochureButton: "Download brochure",
  successMessage: "Thank you. We have received your enquiry and will get back to you soon.",
  brochureSuccessMessage: "Thank you. Your brochure is downloading, and we will be in touch soon.",
  errorMessage: "Sorry, something went wrong. Please try again, or contact us on WhatsApp or email.",
  consentText: "I agree that Nexora Career Bridge may contact me about courses by phone, WhatsApp or email, as described in the Privacy policy.",
  notSureOption: "Not sure yet, help me choose"
}, DATA.form || {});

// Courses and full syllabi. Fees are deliberately not shown on the website.
const COURSES = DATA.courses || [];
const SYLLABUS = DATA.syllabus || {};

// "Why learn with Nexora" points (home page and course pages). Text in
// [square brackets] shows as a highlighted placeholder.
const WHY = DATA.why || [];

const ICONS = {
  industry: '<path d="M3 21h18M5 21V10l5 3V10l5 3V6l4 2v13"/><path d="M9 17h1M14 17h1"/>',
  experience: '<circle cx="12" cy="8" r="5"/><path d="M8.5 12.5L7 21l5-3 5 3-1.5-8.5"/>',
  labs: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  ai: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  interview: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'
};
const icon = (k) => `<span class="why-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[k] || ""}</svg></span>`;
// Turns "[...]" in WHY text into a highlighted placeholder.
const withPh = (t) => esc(t).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');

function renderWhy() {
  $$("[data-why]").forEach((el) => {
    el.innerHTML = WHY.map((w) => `
      <li class="why-card${w.key ? " is-key" : ""}">
        ${icon(w.icon)}
        <h3>${esc(w.title)}</h3>
        <p>${withPh(w.text)}</p>
      </li>`).join("");
  });
}

function renderRibbon() {
  const el = $("[data-ribbon]");
  if (!el) return;
  const tools = [...new Set(COURSES.flatMap((c) => c.tools))];
  const items = tools.map((t) => `<span>${esc(t)}</span>`).join("");
  el.innerHTML = items + items.replace(/<span>/g, '<span aria-hidden="true">');
}

/* =========================================================================
   You should not need to change anything below this line.
   ========================================================================= */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const PAGE = document.body.dataset.page || "home";
const params = new URLSearchParams(location.search);

/* ---------- Shared header and footer ---------- */
const NAV = [
  { id: "home", label: "Home", href: "index.html" },
  { id: "courses", label: "Courses", href: "courses.html" },
  { id: "about", label: "About us", href: "about.html" },
  { id: "contact", label: "Contact", href: "contact.html" }
];

function renderHeader() {
  const el = $("[data-site-header]");
  if (!el) return;
  el.classList.add("nav");
  el.innerHTML = `
    <div class="container nav__inner">
      <a href="index.html" class="brand" aria-label="Nexora Career Bridge home">
        <img class="brand__mark" src="images/logo-mark.png" alt="" width="26" height="40">
        <span class="brand__text">NE<b>X</b>ORA<small>Career Bridge Solutions</small></span>
      </a>
      <nav class="nav__links" aria-label="Main">
        ${NAV.map((n) => `<a href="${n.href}"${n.id === PAGE || (PAGE === "course" && n.id === "courses") ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
        <a href="contact.html#enquire" class="btn btn--small">Enquire</a>
      </nav>
      <button class="nav__toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
    </div>`;
}

function renderFooter() {
  const el = $("[data-site-footer]");
  if (!el) return;
  el.classList.add("footer");
  el.innerHTML = `
    <div class="container footer__grid">
      <div class="footer__brand">
        <img src="images/logo-full.png" alt="Nexora Career Bridge Solutions: IT Training, Skill Development, Placement" width="282" height="120">
      </div>
      <div>
        <h4>Courses</h4>
        <ul>${COURSES.map((c) => `<li><a href="course.html?c=${c.id}">${esc(c.name)}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About us</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="privacy.html">Privacy policy</a></li>
          <li><a href="terms.html">Terms and conditions</a></li>
        </ul>
      </div>
      <div>
        <h4>Reach us</h4>
        <ul>
          <li data-config="address"></li>
          <li><a data-config="whatsappDisplay" data-config-href="whatsappLink"></a></li>
          <li><a data-config="email" data-config-href="emailLink"></a></li>
        </ul>
      </div>
    </div>
    <div class="container footer__inner">
      <span>© ${new Date().getFullYear()} Nexora Career Bridge Solutions · <a href="https://nexoracbpune.com">nexoracbpune.com</a></span>
      <span class="muted">Syllabus content may be updated to keep it in line with industry needs.</span>
    </div>`;
}

/* ---------- Contact details from CONFIG ---------- */
function applyConfig() {
  const wa = CONFIG.whatsappNumber.replace(/\D/g, "");
  const values = {
    address: CONFIG.address || "",
    hours: CONFIG.hours || "",
    whatsappDisplay: wa ? (wa.length === 12 && wa.startsWith("91") ? "+91 " + wa.slice(2, 7) + " " + wa.slice(7) : "+" + wa) : "",
    email: CONFIG.email || "",
    whatsappLink: wa ? "https://wa.me/" + wa + "?text=" + encodeURIComponent("Hi Nexora, I'd like to know more about your courses.") : "",
    emailLink: CONFIG.email ? "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Course enquiry") : ""
  };
  const missing = { address: "[Add address]", hours: "[Add visiting hours]", whatsappDisplay: "[Add WhatsApp number]", email: "[Add email address]" };

  $$("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (values[key]) el.textContent = values[key];
    else { el.textContent = missing[key] || "[Add details]"; el.classList.add("placeholder"); }
  });

  $$("[data-config-href]").forEach((el) => {
    const href = values[el.dataset.configHref];
    if (href) {
      el.setAttribute("href", href);
      if (href.startsWith("https://wa.me")) { el.target = "_blank"; el.rel = "noopener"; }
    } else {
      el.setAttribute("href", "contact.html");
      el.classList.add("is-placeholder");
      el.title = "Contact details not added yet";
    }
  });

  const map = $("[data-map]");
  if (map && CONFIG.mapEmbedUrl) {
    map.innerHTML = `<iframe src="${esc(CONFIG.mapEmbedUrl)}" title="Map showing the Nexora Career Bridge location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    map.classList.add("has-map");
  }
}

/* ---------- Course cards (home and courses page) ---------- */
function courseCard(c) {
  return `
    <article class="course reveal" data-category="${c.category}">
      <span class="course__tag">${esc(c.tag)}</span>
      <h3><a href="course.html?c=${c.id}">${esc(c.name)}</a></h3>
      <p class="course__summary">${esc(c.summary)}</p>
      <ul class="course__roles">${c.roles.slice(0, 3).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      <p class="course__duration">${esc(c.duration)} · For freshers</p>
      <div class="course__meta">
        <button type="button" class="btn btn--small btn--outline" data-brochure="${c.id}">Download brochure</button>
        <a class="course__link" href="course.html?c=${c.id}">View syllabus</a>
      </div>
    </article>`;
}

function renderCourseGrid() {
  const grid = $("#course-grid");
  if (grid) grid.innerHTML = COURSES.map(courseCard).join("");

  const table = $("#compare-table");
  if (table) {
    table.innerHTML = `
      <thead><tr><th>Course</th><th>Duration</th><th>Example roles</th><th></th><th></th></tr></thead>
      <tbody>${COURSES.map((c) => `
        <tr>
          <td><strong>${esc(c.name)}</strong></td>
          <td>${esc(c.duration)}</td>
          <td>${esc(c.roles.slice(0, 2).join(", "))}</td>
          <td><a class="course__link" href="course.html?c=${c.id}">Syllabus</a></td>
          <td><button type="button" class="text-link text-link--btn" data-brochure="${c.id}">Brochure</button></td>
        </tr>`).join("")}</tbody>`;
  }
}

function setupFilters() {
  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    $$(".chip").forEach((c) => c.classList.toggle("is-active", c === chip));
    const f = chip.dataset.filter;
    $$(".course").forEach((card) => card.classList.toggle("is-hidden", f !== "all" && card.dataset.category !== f));
  }));
}

/* ---------- Course detail page ---------- */
function renderCourseDetail() {
  const root = $("#course-detail");
  if (!root) return;
  const c = COURSES.find((x) => x.id === params.get("c")) || null;
  const s = c && typeof SYLLABUS !== "undefined" ? SYLLABUS[c.id] : null;
  if (!c || !s) {
    root.innerHTML = `<section class="section"><div class="container"><h2>Course not found</h2><p class="muted" style="margin:12px 0 24px">Please choose a course from the list.</p><a class="btn" href="courses.html">See all courses</a></div></section>`;
    return;
  }
  document.title = `${c.name} course in Pune | Nexora Career Bridge`;
  const meta = $('meta[name="description"]');
  if (meta) meta.setAttribute("content", `${c.name}: ${c.summary} ${c.duration} course for freshers at JM Road, Pune.`);
  const list = (items) => `<ul class="ticks">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const enquireHref = `contact.html?course=${encodeURIComponent(c.name)}#enquire`;

  const phaseBlocks = s.phases.map((p, i) => `
    <details class="phase"${i === 0 ? " open" : ""}>
      <summary><span>Phase ${i + 1}: ${esc(p.title)}<small>${esc(p.weeks)}</small></span></summary>
      <div class="phase__body">
        <p>${esc(p.intro)}</p>
        <div class="modules">
          ${p.modules.map((m) => `
            <div class="module">
              <h5>${esc(m.title)}</h5>
              <ul>${m.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            </div>`).join("")}
        </div>
      </div>
    </details>`).join("");

  const practical = `
    <details class="phase">
      <summary><span>Phase 3: Practical<small>Weeks 13–15</small></span></summary>
      <div class="phase__body">
        <p>${esc(s.practicalIntro)}</p>
        <h5 class="sub">Lab exercises</h5>
        <div class="modules">
          ${s.labs.map((l) => `<div class="module"><h5>${esc(l.module)}</h5><ul>${l.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}
        </div>
        <h5 class="sub">Projects</h5>
        <table class="table table--small">
          <thead><tr><th>Project</th><th>What you build</th></tr></thead>
          <tbody>${s.projects.map((p) => `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.what)}</td></tr>`).join("")}</tbody>
        </table>
        <h5 class="sub">Capstone project</h5>
        <p>${esc(s.capstone.intro)}</p>
        <p><strong>Sample topics:</strong> ${esc(s.capstone.topics.join("; "))}.</p>
        <p><strong>What you submit:</strong> ${esc(s.capstone.submit)}.</p>
      </div>
    </details>`;

  const interview = `
    <details class="phase">
      <summary><span>Phase 4: Interview Preparation<small>Weeks 16–17</small></span></summary>
      <div class="phase__body">
        <p>${esc(s.interviewIntro)}</p>
        <h5 class="sub">Interview question areas you practise</h5>
        <div class="tools">${s.interviewAreas.map((a) => `<span>${esc(a)}</span>`).join("")}</div>
        <h5 class="sub">Mock interviews</h5>
        <ul>${s.mockInterviews.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
      </div>
    </details>`;

  root.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="courses.html">Courses</a><span>/</span><span>${esc(c.name)}</span></nav>
        <span class="course__tag course__tag--dark">${esc(c.tag)}</span>
        <h1>${esc(c.name)}</h1>
        <p class="page-hero__lead">${esc(c.summary)}</p>
        <div class="page-hero__actions">
          <a href="${enquireHref}" class="btn btn--gold">Enquire now</a>
          <button type="button" class="btn btn--ghost-light" data-brochure="${c.id}">Download brochure</button>
        </div>
        <ul class="page-hero__facts">
          <li><span>Duration</span><strong>${esc(c.duration)}</strong></li>
          <li><span>Level</span><strong>${esc(c.level)}</strong></li>
          <li><span>Location</span><strong>JM Road, Pune</strong></li>
        </ul>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container detail">
        <div class="detail__main">
          <h2 class="h3">Roles you can apply for</h2>
          <div class="tools tools--roles">${c.roles.map((r) => `<span>${esc(r)}</span>`).join("")}</div>

          <h2 class="h3">What you will be able to do</h2>
          ${list(c.outcomes)}

          <h2 class="h3">Course structure</h2>
          <p class="muted">The course runs in four phases. Each phase builds on the one before it.</p>
          <div class="phases">${phaseBlocks}${practical}${interview}</div>

          <h2 class="h3">Tools and software</h2>
          <div class="tools">${c.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>

          <h2 class="h3">Certification</h2>
          <p class="muted">${esc(c.certification)}</p>
        </div>

        <aside class="detail__side">
          <div class="side-card">
            <p class="side-card__label">${esc(c.duration)} · For freshers</p>
            <p class="side-card__title">Interested in ${esc(c.name)}?</p>
            <p class="muted small">Send an enquiry for fees and batch details, or download the full brochure.</p>
            <a href="${enquireHref}" class="btn btn--gold btn--block">Enquire about this course</a>
            <button type="button" class="btn btn--outline btn--block" data-brochure="${c.id}">Download brochure</button>
            <a data-config-href="whatsappLink" class="btn btn--outline btn--block">Ask on WhatsApp</a>
            <p class="muted small">Next batch dates: ${c.nextBatch ? esc(c.nextBatch) : '<span class="ph">[Add batch dates]</span>'}</p>
          </div>
        </aside>
      </div>
    </section>

    <section class="why-strip">
      <div class="container">
        <p class="eyebrow">Why Nexora</p>
        <h2>Why learn ${esc(c.name)} with us</h2>
        <ul class="why-strip__grid">${WHY.filter((w) => w.short).map((w) => `<li>${icon(w.icon)}<h3>${esc(w.title)}</h3><p>${esc(w.short)}</p></li>`).join("")}</ul>
      </div>
    </section>

    <section class="cta-band">
      <div class="container cta-band__inner">
        <div>
          <h2>Ready to start ${esc(c.name)}?</h2>
          <p>Send an enquiry and we will get back to you with fees and batch details.</p>
        </div>
        <div class="cta-band__actions">
          <button type="button" class="btn btn--ghost-light" data-brochure="${c.id}">Download brochure</button>
          <a href="${enquireHref}" class="btn btn--gold">Enquire now</a>
        </div>
      </div>
    </section>`;
}

/* ---------- Enquiry form (home, contact page and brochure popup) ---------- */
let formCount = 0;
function formHTML(opts = {}) {
  const n = formCount++;
  const id = (x) => x + (n ? "-" + n : "");
  return `
    <form class="form${opts.compact ? " form--compact" : ""}" novalidate>
      ${opts.title ? `<p class="form__title">${opts.title}</p>` : ""}
      <div class="form__row">
        <label for="${id("name")}">Your name</label>
        <input id="${id("name")}" name="name" type="text" autocomplete="name" required data-field="name">
      </div>
      <div class="form__row">
        <label for="${id("phone")}">Phone number</label>
        <input id="${id("phone")}" name="phone" type="tel" autocomplete="tel" inputmode="tel" required data-field="phone">
      </div>
      <div class="form__row">
        <label for="${id("email")}">Email <span class="muted">(optional)</span></label>
        <input id="${id("email")}" name="email" type="email" autocomplete="email" data-field="email">
      </div>
      <div class="form__row">
        <label for="${id("course")}">Course you are interested in</label>
        <select id="${id("course")}" name="course" required data-field="course">
          <option value="">Select a course</option>
          ${COURSES.map((c) => `<option>${esc(c.name)}</option>`).join("")}
          <option value="Not sure yet">${esc(FORM_TEXT.notSureOption)}</option>
        </select>
      </div>
      ${opts.compact ? "" : `
      <div class="form__row">
        <label for="${id("message")}">Anything you would like to ask? <span class="muted">(optional)</span></label>
        <textarea id="${id("message")}" name="message" rows="2"></textarea>
      </div>`}
      <input type="hidden" name="form-name" value="enquiry">
      <input type="hidden" name="request" value="${opts.request || "Enquiry"}">
      <p class="form__hp" hidden><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <label class="form__consent">
        <input type="checkbox" name="consent" required data-field="consent">
        <span>${consentHTML()}</span>
      </label>
      <button type="submit" class="btn btn--light btn--block">${esc(opts.button || FORM_TEXT.button)}</button>
      <p class="form__note" role="status" aria-live="polite"></p>
    </form>`;
}

function renderForms() {
  $$("[data-enquiry-form]").forEach((holder) => {
    holder.innerHTML = formHTML({ title: holder.dataset.title && esc(FORM_TEXT.homeTitle || holder.dataset.title), compact: holder.hasAttribute("data-compact") });
    const form = $("form", holder);
    const pre = params.get("course");
    if (pre) $("[data-field=course]", form).value = pre;
    setupForm(form);
  });
}

// Consent wording from the admin panel; the words "Privacy policy" become a link.
function consentHTML() {
  const link = '<a href="privacy.html" target="_blank">Privacy policy</a>';
  const t = esc(FORM_TEXT.consentText);
  return /privacy policy/i.test(t) ? t.replace(/privacy policy/i, link) : `${t} (${link})`;
}

/* Sends the form. Returns "sent", "not-connected" or "error".
   Online, enquiries go to Netlify Forms (see them in Netlify > Forms) unless
   a different formEndpoint is set in the admin panel. Opened as a file on
   your computer, the form cannot send, so it says it is not connected. */
async function sendForm(form) {
  const online = /^https?:$/.test(location.protocol);
  try {
    if (CONFIG.formEndpoint) {
      const res = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      return res.ok ? "sent" : "error";
    }
    if (!online) return "not-connected";
    const body = new URLSearchParams(new FormData(form)).toString();
    const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
    return res.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}

function setupForm(form, onSuccess) {
  const note = $(".form__note", form);
  const say = (msg, type) => { note.textContent = msg; note.className = "form__note is-" + type; };
  const f = (name) => $(`[data-field=${name}]`, form);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let ok = true;
    const check = (el, bad) => { el.classList.toggle("is-invalid", bad); if (bad) ok = false; };
    check(f("name"), !f("name").value.trim());
    check(f("phone"), f("phone").value.replace(/\D/g, "").length < 10);
    check(f("course"), !f("course").value);
    check(f("email"), !!f("email").value && !f("email").checkValidity());
    check(f("consent").closest(".form__consent"), !f("consent").checked);
    if (!ok) return say("Please fill in your name, a valid phone number and a course, and tick the consent box.", "error");

    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    const result = await sendForm(form);
    btn.disabled = false;

    if (onSuccess) return onSuccess(result, say);
    if (result === "sent") { form.reset(); say(FORM_TEXT.successMessage, "success"); }
    else if (result === "not-connected") say("[Placeholder] The enquiry form is not connected yet. Please contact us on WhatsApp or email for now.", "error");
    else say(FORM_TEXT.errorMessage, "error");
  });

  $$("input, select", form).forEach((el) => el.addEventListener("input", () => {
    el.classList.remove("is-invalid");
    const wrap = el.closest(".form__consent");
    if (wrap) wrap.classList.remove("is-invalid");
  }));
}

/* ---------- Brochure popup ---------- */
function brochureFile(id) {
  const c = COURSES.find((x) => x.id === id);
  return (c && c.brochure) || `brochures/nexora-${id}-brochure.pdf`;
}

function setupBrochures() {
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="modal__backdrop" data-modal-close></div>
    <div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button type="button" class="modal__close" aria-label="Close" data-modal-close>&times;</button>
      <p class="eyebrow">Free brochure</p>
      <h2 id="modal-title" class="modal__title">Download the brochure</h2>
      <p class="muted small modal__lead">Share your details and the brochure will download straight away.</p>
      <div class="modal__form"></div>
    </div>`;
  document.body.appendChild(modal);
  let current = null, lastFocus = null;

  const open = (id) => {
    current = COURSES.find((c) => c.id === id);
    if (!current) return;
    $(".modal__title", modal).textContent = `${current.name} brochure`;
    $(".modal__form", modal).innerHTML = formHTML({ compact: true, button: FORM_TEXT.brochureButton, request: "Brochure download" });
    const form = $("form", modal);
    $("[data-field=course]", form).value = current.name;
    setupForm(form, (result, say) => {
      if (result === "error") return say(FORM_TEXT.errorMessage, "error");
      const a = document.createElement("a");
      a.href = brochureFile(current.id);
      a.download = `Nexora - ${current.name} - Brochure.pdf`;
      document.body.appendChild(a); a.click(); a.remove();
      form.reset();
      $("[data-field=course]", form).value = current.name;
      say(result === "sent"
        ? FORM_TEXT.brochureSuccessMessage
        : "Your brochure is downloading. [Placeholder: the form is not connected yet, so these details were not saved.]", "success");
    });
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("[data-field=name]", modal).focus();
  };
  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-brochure]");
    if (btn) { e.preventDefault(); return open(btn.dataset.brochure); }
    if (e.target.closest("[data-modal-close]")) close();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("is-open")) close(); });
}

/* ---------- Nav, reveal ---------- */
function setupNav() {
  const nav = $(".nav");
  if (!nav) return;
  const toggle = $(".nav__toggle", nav);
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-menu-open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$(".nav__links a", nav).forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-menu-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}


/* ---------- Motion: reveals, counters, tilt cards, progress ---------- */
const GENTLE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function tagReveals() {
  // Add entrance animations to common blocks without editing every page.
  const groups = [
    [".section__head, .ab-head, .outcomes__intro, .ab-story__text, .ab-journey__intro, .why__intro", ""],
    [".page-hero .container > *", ""],
    [".ab-story__photo, .contact__intro", "reveal--left"],
    [".ab-hero__art, .map, .contact [data-enquiry-form], .side-card", "reveal--right"],
    [".why-card, .why-strip__grid li, .ab-pillars article, .ab-rows li, .ab-timeline li, .ab-team__grid li, .ab-stats__grid > div, .ab-trainer-points li, .trainer-card", ""],
    [".detail__main > *, .table-wrap, .filters, .cta-band__inner > *, .ribbon__label", ""],
    [".ab-visit__card", "reveal--zoom"]
  ];
  groups.forEach(([sel, variant]) => $$(sel).forEach((el) => {
    if (el.closest(".hero--motion") || el.classList.contains("reveal")) return;
    el.classList.add("reveal");
    if (variant) el.classList.add(variant);
  }));
  // Headings that rise in word by word.
  $$(".section__head h2, .ab-head h2, .outcomes__intro h2, .why__intro h2, .ab-story__text h2, .ab-journey__intro h2, .cta-band h2, .why-strip h2").forEach((h) => {
    if (h.dataset.split) return;
    h.dataset.split = "1";
    let i = 0;
    const wrap = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(part));
            const w = document.createElement("span");
            w.className = "w";
            w.innerHTML = `<span style="--i:${i++}">${esc(part)}</span>`;
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrap(n);
      });
    };
    wrap(h);
    h.classList.add("words");
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
  });
}

function countUp(el) {
  const end = parseFloat(el.dataset.count);
  if (isNaN(end) || el.dataset.counted) return;
  el.dataset.counted = "1";
  const dur = GENTLE ? 1600 : 1200, start = performance.now();
  const tick = (t) => {
    const p = Math.min((t - start) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick); else el.classList.add("is-counted");
  };
  el.textContent = "0";
  requestAnimationFrame(tick);
}

function setupMotion() {
  // Scroll progress bar and back-to-top button.
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.innerHTML = "<span></span>";
  document.body.appendChild(bar);
  const top = document.createElement("button");
  top.className = "to-top";
  top.type = "button";
  top.setAttribute("aria-label", "Back to top");
  top.textContent = "↑";
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(top);

  const timeline = $(".ab-timeline");
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--p", h > 0 ? Math.min(scrollY / h, 1) : 0);
    top.classList.toggle("is-shown", scrollY > innerHeight * 0.8);
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const fill = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
      timeline.style.setProperty("--fill", fill);
      $$("li", timeline).forEach((li) => li.classList.toggle("is-reached", li.getBoundingClientRect().top + 30 < innerHeight * 0.6));
    }
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // Counters outside the home hero (the hero counts by itself).
  const counters = $$("[data-count]").filter((el) => !el.closest(".hero--motion"));
  const journey = $(".journey");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      if (e.target.dataset.count) countUp(e.target); else e.target.classList.add("is-drawn");
      io.unobserve(e.target);
    }), { threshold: 0.4 });
    counters.forEach((el) => io.observe(el));
    if (journey) io.observe(journey);
  } else {
    if (journey) journey.classList.add("is-drawn");
  }

  // Tilt and spotlight on cards (mouse or trackpad only).
  const cards = $$(".course, .outcomes__list li, .why-card, .why-strip__grid li, .ab-pillars article, .ab-timeline li, .journey__step, .ab-trainer-points li");
  cards.forEach((c) => c.classList.add("spot"));
  if (!FINE_POINTER) return;
  const MAX = GENTLE ? 2 : 5;
  $$(".course, .outcomes__list li, .why-card, .why-strip__grid li, .ab-trainer-points li").forEach((card) => {
    card.classList.add("tilt");
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--rx", ((0.5 - y) * MAX).toFixed(2) + "deg");
      card.style.setProperty("--ry", ((x - 0.5) * MAX).toFixed(2) + "deg");
      card.classList.add("is-tilting");
    });
    card.addEventListener("pointerleave", () => card.classList.remove("is-tilting"));
  });
  cards.forEach((card) => card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  }));
}

function setupReveal() {
  const items = $$(".reveal, .words");
  if (!("IntersectionObserver" in window)) return items.forEach((el) => el.classList.add("is-visible"));
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("is-visible");
    io.unobserve(el);
    // Clear the stagger delay afterwards so hover effects respond instantly.
    setTimeout(() => { el.style.transitionDelay = ""; }, 1400);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => {
    if (el.classList.contains("reveal")) {
      const sibs = [...el.parentElement.children].filter((x) => x.classList.contains("reveal"));
      el.style.transitionDelay = (Math.max(sibs.indexOf(el), 0) % 6) * 90 + "ms";
    }
    io.observe(el);
  });
}

renderHeader();
renderFooter();
renderCourseGrid();
renderCourseDetail();
renderWhy();
renderRibbon();
renderForms();
setupBrochures();
applyConfig();
setupFilters();
setupNav();
tagReveals();
setupMotion();
setupReveal();
if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 50); }

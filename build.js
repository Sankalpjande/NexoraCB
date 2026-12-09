/* =========================================================================
   Nexora Career Bridge: data builder
   -------------------------------------------------------------------------
   The admin panel (/admin) saves the website's editable details as small
   files in the "content" folder. This script gathers them into one file,
   site-data.js, which every page reads.

   Netlify runs it automatically each time the site is published, so you
   never need to run it yourself. (A developer can run "node build.js" to
   refresh site-data.js on a computer.) It needs no extra installs.
   ========================================================================= */

const fs = require("fs");
const path = require("path");

const root = __dirname;
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const str = (v) => (v == null ? "" : String(v));
const list = (v) => (Array.isArray(v) ? v.map((x) => (x && typeof x === "object" && "item" in x ? x.item : x)).filter((x) => str(x).trim()) : []);
const filePath = (v) => str(v).replace(/^\/+/, "");

const settings = read("content/settings.json");
const form = read("content/form.json");
const why = read("content/why.json").points || [];

const dir = path.join(root, "content/courses");
const courses = fs.readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => {
    const c = read("content/courses/" + f);
    c.id = str(c.id || path.basename(f, ".json")).trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
    return c;
  })
  .filter((c) => c.hidden !== true)
  .sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999) || str(a.name).localeCompare(str(b.name)));

const data = {
  settings,
  form,
  why: why.map((w) => ({ title: str(w.title), text: str(w.text), short: str(w.short), icon: str(w.icon), key: !!w.key })),
  courses: courses.map((c) => ({
    id: c.id,
    name: str(c.name),
    category: str(c.category) || "tech",
    tag: str(c.tag) || (c.category === "business" ? "Business" : "Tech"),
    summary: str(c.summary),
    duration: str(c.duration),
    level: str(c.level),
    nextBatch: str(c.nextBatch),
    brochure: filePath(c.brochure) || `brochures/nexora-${c.id}-brochure.pdf`,
    roles: list(c.roles),
    outcomes: list(c.outcomes),
    tools: list(c.tools),
    certification: str(c.certification)
  })),
  syllabus: Object.fromEntries(courses.map((c) => [c.id, {
    phases: (c.phases || []).map((p) => ({
      title: str(p.title), weeks: str(p.weeks), intro: str(p.intro),
      modules: (p.modules || []).map((m) => ({ title: str(m.title), topics: list(m.topics) }))
    })),
    practicalIntro: str(c.practicalIntro),
    labs: (c.labs || []).map((l) => ({ module: str(l.module), items: list(l.items) })),
    projects: (c.projects || []).map((p) => ({ name: str(p.name), what: str(p.what) })),
    capstone: { intro: str(c.capstone && c.capstone.intro), topics: list(c.capstone && c.capstone.topics), submit: str(c.capstone && c.capstone.submit) },
    interviewIntro: str(c.interviewIntro),
    interviewAreas: list(c.interviewAreas),
    mockInterviews: list(c.mockInterviews)
  }]))
};

const out = `/* This file is made automatically from the "content" folder by build.js.
   Do not edit it by hand: change details in the admin panel (/admin) instead. */
window.SITE_DATA = ${JSON.stringify(data, null, 2)};
`;
fs.writeFileSync(path.join(root, "site-data.js"), out);
console.log(`site-data.js written: ${data.courses.length} courses, ${data.why.length} "why" points.`);

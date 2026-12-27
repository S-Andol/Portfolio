// Genera los CV públicos (cv-es.pdf, cv-en.pdf, cv-it.pdf) a partir de la
// misma fuente que el sitio: los textos de js/i18n.js y los datos fijos de
// index.html (tecnologías, niveles de competencias, idiomas).
//
// Uso:  node scripts/cv/build-cv.mjs [carpeta-de-salida]
// Requiere Chrome o Edge instalado.
// Los teléfonos van solo en los PDF descargables, nunca en la página web.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = resolve(process.argv[2] || ROOT);
const TMP = process.env.CV_TMP ? resolve(process.env.CV_TMP) : join(OUT, ".cv-build");
mkdirSync(TMP, { recursive: true });

// ---------- fuentes de datos ----------
const i18nSrc = readFileSync(join(ROOT, "js", "i18n.js"), "utf8");
const tStart = i18nSrc.indexOf("const T = ");
const tEnd = i18nSrc.indexOf("const CV = ");
const T = Function(`"use strict"; ${i18nSrc.slice(tStart, tEnd)}; return T;`)();
const html = readFileSync(join(ROOT, "index.html"), "utf8");

const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Tecnologías de un caso destacado, por id del h3
function stackOf(caseId) {
  const at = html.indexOf(`id="${caseId}"`);
  if (at < 0) throw new Error(`No encuentro ${caseId}`);
  const end = html.indexOf("</article>", at);
  const block = html.slice(at, end);
  const ul = block.match(/<ul class="stack"[^>]*>([\s\S]*?)<\/ul>/);
  if (!ul) throw new Error(`Sin stack en ${caseId}`);
  return [...ul[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => strip(m[1]));
}

// Competencias: grupos con título (data-i18n="sg_*") e ítems con nivel
function skillGroups(lang) {
  const sec = html.slice(html.indexOf('id="skills"'), html.indexOf('id="education"'));
  const groups = [];
  for (const g of sec.split('<div class="skill-group">').slice(1)) {
    const key = g.match(/data-i18n="(sg_[a-z]+)"/)[1];
    const items = [...g.matchAll(/<li data-level="([pkf])"(?: data-i18n="([a-z_0-9]+)")?>([\s\S]*?)<\/li>/g)]
      .map((m) => ({ level: m[1], text: m[2] ? T[lang][m[2]] : strip(m[3]) }));
    groups.push({ title: T[lang][key], items });
  }
  return groups;
}

// Idiomas: el nivel B1/A2 está fijo en el HTML; "Nativo" se traduce
function languages(lang) {
  const ul = html.match(/<ul class="langs">([\s\S]*?)<\/ul>/)[1];
  return [...ul.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => {
    const parts = [...m[1].matchAll(/<span(?: data-i18n="([a-z_]+)")?>([\s\S]*?)<\/span>/g)]
      .map((p) => (p[1] ? T[lang][p[1]] : strip(p[2])));
    const [name, level] = parts;
    // "Nativo" va en minúscula dentro del paréntesis; B1 y A2 quedan igual
    return `${name} (${/^[A-Z][a-z]/.test(level) ? level.charAt(0).toLowerCase() + level.slice(1) : level})`;
  });
}

const techYears = strip(html.match(/data-i18n="deg_tech_school">[^<]*<\/span>\s*<span>([^<]+)<\/span>/)[1]);

// ---------- textos propios del CV (no están en el sitio) ----------
const L = {
  es: { profile: "Perfil", projects_more: "Detalle de cada proyecto y otros trabajos en", doc_title: "CV · Sergio Nicolás Andolcetti" },
  en: { profile: "Profile", projects_more: "Full case studies and more projects at", doc_title: "Resume · Sergio Nicolás Andolcetti" },
  it: { profile: "Profilo", projects_more: "Dettagli di ogni progetto e altri lavori su", doc_title: "CV · Sergio Nicolás Andolcetti" }
};

// Teléfonos por idioma: ES Argentina, EN Argentina e Italia, IT Italia
const PHONES = {
  ar: { label: { es: "Argentina", en: "Argentina", it: "Argentina" }, text: "+54 11 6659-5956", tel: "+541166595956" },
  // Desde el exterior, a un celular argentino se marca con 9 después del +54
  arIntl: { label: { es: "Argentina", en: "Argentina", it: "Argentina" }, text: "+54 9 11 6659-5956", tel: "+5491166595956" },
  itl: { label: { es: "Italia", en: "Italy", it: "Italia" }, text: "+39 351 746 1546", tel: "+393517461546" }
};
const PHONES_BY_LANG = { es: ["ar"], en: ["arIntl", "itl"], it: ["itl"] };

const PROJECTS = [
  { id: "case-iris", name: "IRIS", kind: "kind_docplatform", status: "iris_status", summary: "iris_summary" },
  { id: "case-mt", name: "MICRO TRACK UADE", kind: "kind_iot", status: "mt_status", summary: "mt_summary" },
  { id: "case-nexo", name: "NEXO Salud", kind: "kind_fullstack", status: "nexo_status", summary: "nexo_summary" },
  { id: "case-gen", name: "Agente Laboral Gen", kind: "kind_python_app", status: "gen_status", summary: "gen_summary" },
  { id: "case-srv", name: "AndolServer", kind: "kind_infra", status: "srv_status", summary: "srv_summary" },
  { id: "case-meta", name: "Metadata Tool", kind: "kind_desktop", status: "meta_status", summary: "meta_summary" }
];

function fontFaces() {
  const f = (file, family, weight) => {
    const b64 = readFileSync(join(ROOT, "fonts", file)).toString("base64");
    return `@font-face{font-family:"${family}";font-weight:${weight};font-style:normal;src:url(data:font/woff2;base64,${b64}) format("woff2");}`;
  };
  return [
    f("IBMPlexSans-Regular-Latin1.woff2", "Plex", 400),
    f("IBMPlexSans-Medium-Latin1.woff2", "Plex", 500),
    f("IBMPlexSans-SemiBold-Latin1.woff2", "Plex", 600),
    f("IBMPlexSansCondensed-SemiBold-Latin1.woff2", "Plex Cond", 600),
    f("IBMPlexSansCondensed-Bold-Latin1.woff2", "Plex Cond", 700),
    f("IBMPlexMono-Medium-Latin1.woff2", "Plex Mono", 500)
  ].join("\n");
}

const CSS = `
@page { size: A4; margin: 11mm 15mm 10mm 15mm; }
@media screen { body { width: 180mm; margin: 0 auto; padding: 6mm 0; } }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: "Plex", sans-serif; font-size: 9.1pt; line-height: 1.32; color: #17211f;
  font-variant-ligatures: none; font-feature-settings: "liga" 0, "clig" 0; }
a { color: inherit; text-decoration: none; }
header.top { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 4mm;
  padding-bottom: 3.2mm; border-bottom: 1.4pt solid #17211f; }
h1 { font-family: "Plex Cond"; font-weight: 700; font-size: 23pt; line-height: 1; margin: 0; letter-spacing: -0.2pt; }
.role-line { margin: 1.6mm 0 0; font-family: "Plex Cond"; font-weight: 600; font-size: 11pt; color: #23705f; }
.contact { margin: 0; padding: 0; list-style: none; text-align: right; font-size: 8.6pt; line-height: 1.5; color: #3b4a4d; }
.contact a { color: #17211f; }
.mark { font-family: "Plex Mono"; color: #23705f; }
section { margin-top: 3.6mm; }
h2 { font-family: "Plex Cond"; font-weight: 600; font-size: 11.5pt; margin: 0 0 1.8mm; padding-bottom: 0.9mm;
  border-bottom: 0.6pt solid #b9c6c3; color: #17211f; break-after: avoid; }
p { margin: 0; }
.lede + .lede { margin-top: 1.4mm; }
.org { margin-top: 2.3mm; break-inside: avoid; }
.org:first-of-type { margin-top: 0; }
.org-head { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
h3 { font-family: "Plex Cond"; font-weight: 700; font-size: 10.5pt; margin: 0; }
.meta { color: #56666a; font-size: 8.6pt; }
.role { margin-top: 1.5mm; break-inside: avoid; }
.role-head { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
h4 { font-weight: 600; font-size: 9.4pt; margin: 0; }
.dates { font-size: 8.6pt; color: #3b4a4d; white-space: nowrap; font-variant-numeric: tabular-nums; }
ul.items { margin: 0.8mm 0 0; padding: 0; list-style: none; }
ul.items li { position: relative; padding-left: 3.6mm; margin-top: 0.5mm; }
ul.items li::before { content: ""; position: absolute; left: 0.4mm; top: 0.62em; width: 1.6mm; height: 0.7pt; background: #23705f; }
ol.seq { margin: 0.8mm 0 0; padding: 0; list-style: none; counter-reset: seq; display: flex; flex-wrap: wrap; gap: 0.6mm 4mm; }
ol.seq li { counter-increment: seq; }
ol.seq li::before { content: counter(seq) "."; font-family: "Plex Mono"; font-size: 8pt; color: #23705f; margin-right: 1.2mm; }
.project { margin-top: 1.7mm; break-inside: avoid; }
.project:first-of-type { margin-top: 0; }
.p-head { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
.status { font-size: 8.4pt; color: #23705f; font-weight: 500; white-space: nowrap; }
.stack { margin-top: 0.6mm; font-size: 8.3pt; color: #56666a; }
.more { margin-top: 2.2mm; font-size: 8.6pt; color: #3b4a4d; }
.more a { color: #23705f; font-weight: 500; }
.skills { display: grid; grid-template-columns: 1fr 1fr; gap: 2mm 7mm; }
.skill { break-inside: avoid; }
.skill h3 { font-size: 9.6pt; }
.skill p { font-size: 8.8pt; }
.lvl { color: #56666a; font-size: 8.4pt; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 7mm; }
.entry { margin-top: 0.9mm; break-inside: avoid; }
.entry:first-of-type { margin-top: 0; }
.entry b { font-weight: 600; }
.legend { margin: -0.6mm 0 1.8mm; font-size: 8.3pt; color: #56666a; }
`;

function cvHtml(lang) {
  const t = T[lang];
  const l = L[lang];
  const role = (title, dates, keys) => `
    <div class="role"><div class="role-head"><h4>${esc(title)}</h4><span class="dates">${esc(dates)}</span></div>
    <ul class="items">${keys.map((k) => `<li>${esc(t[k])}</li>`).join("")}</ul></div>`;
  // Organización y puesto en una sola línea (experiencias con un único puesto)
  const compact = (org, title, dates, keys) => `
    <div class="org"><div class="org-head"><h3>${esc(org)} <span class="meta">· ${esc(title)}</span></h3><span class="dates">${esc(dates)}</span></div>
    <ul class="items">${keys.map((k) => `<li>${esc(t[k])}</li>`).join("")}</ul></div>`;

  const projects = PROJECTS.map((p) => `
    <div class="project">
      <div class="p-head"><h3>${esc(p.name)} <span class="meta">· ${esc(t[p.kind])}</span></h3><span class="status">${esc(t[p.status])}</span></div>
      <p>${esc(t[p.summary])}</p>
      <p class="stack">${esc(t.stack_label)}: ${esc(stackOf(p.id).join(", "))}</p>
    </div>`).join("");

  const lvlName = { p: t.lvl_p, k: t.lvl_k, f: t.lvl_f };
  const skills = skillGroups(lang).map((g) => {
    const by = (lv) => g.items.filter((i) => i.level === lv).map((i) => i.text);
    const extra = ["k", "f"].filter((lv) => by(lv).length)
      .map((lv) => `<span class="lvl">${esc(lvlName[lv])}: ${esc(by(lv).join(", "))}</span>`).join("<br>");
    return `<div class="skill"><h3>${esc(g.title)}</h3><p>${esc(by("p").join(", "))}${extra ? "<br>" + extra : ""}</p></div>`;
  }).join("");

  const certs = [
    [t.cert_cyber, t.cert_cyber_meta], [t.cert_crime, t.cert_crime_meta],
    ["Data Analytics", t.cert_da_meta], ["Python", t.cert_py_meta], [t.cert_web, t.cert_web_meta]
  ];
  const extra = [[t.extra_genai, t.extra_genai_meta], [t.extra_speaking, t.extra_uba_meta], [t.extra_leadership, t.extra_uba_meta]];
  const entry = ([a, b]) => `<p class="entry"><b>${esc(a)}</b> <span class="meta">· ${esc(b)}</span></p>`;

  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><title>${esc(l.doc_title)}</title>
<style>${fontFaces()}${CSS}</style></head><body>
<header class="top">
  <div>
    <h1>Sergio Nicolás Andolcetti</h1>
    <p class="role-line">${esc(t.hero_role)}</p>
  </div>
  <ul class="contact">
    <li>${esc(t.hero_location)}</li>
    ${PHONES_BY_LANG[lang].map((k) => {
      const ph = PHONES[k];
      const tag = PHONES_BY_LANG[lang].length > 1 ? ` <span class="meta">(${esc(ph.label[lang])})</span>` : "";
      return `<li><a href="tel:${ph.tel}">${esc(ph.text)}</a>${tag}</li>`;
    }).join("\n    ")}
    <li><a href="mailto:sergio.andol@gmail.com">sergio.andol@gmail.com</a></li>
    <li><span class="mark">&gt;_</span> <a href="https://andol.dev">andol.dev</a></li>
    <li><a href="https://linkedin.com/in/sergio-andolcetti">linkedin.com/in/sergio-andolcetti</a></li>
    <li><a href="https://github.com/S-Andol">github.com/S-Andol</a></li>
  </ul>
</header>

<section>
  <h2>${esc(l.profile)}</h2>
  <p class="lede">${esc(t.hero_lede)}</p>
  <p class="lede">${esc(t.hero_goal)}</p>
</section>

<section>
  <h2>${esc(t.exp_title)}</h2>
  ${compact(t.org_freelance, t.role_freelance, t.date_freelance, ["fl_1", "fl_2", "fl_3", "fl_4"])}
  ${compact(t.org_workshop, t.role_workshop, t.date_workshop, ["ws_1", "ws_2"])}
  <div class="org">
    <div class="org-head"><h3>Galileo Technologies S.A.</h3><span class="meta">${esc(t.org_galileo_meta)}</span></div>
    ${role("Master Planner", t.date_mp, ["mp_1", "mp_2", "mp_3", "mp_4"])}
    ${role(t.role_admin, t.date_admin, ["adm_1", "adm_2", "adm_3"])}
    ${role(t.role_lead, t.date_lead, ["lead_1", "lead_2", "lead_3"])}
  </div>
  <div class="org">
    <div class="org-head"><h3>${esc(t.org_venture)}</h3><span class="meta">${esc(t.org_venture_meta)}</span></div>
    ${role(t.role_venture, t.date_venture, ["ven_1", "ven_2", "ven_3", "ven_4"])}
  </div>
  <div class="org">
    <div class="org-head"><h3>Cartones América Argentina S.A.</h3><span class="dates">${esc(t.cartones_period)}</span></div>
    <p class="meta">${esc(t.cartones_note)} ${esc(t.cartones_seq)}:</p>
    <ol class="seq">
      <li>${esc(t.role_assistant)}</li><li>${esc(t.role_supervisor)}</li>
      <li>${esc(t.role_warehouse)}</li><li>${esc(t.role_programmer)}</li>
    </ol>
  </div>
  <div class="org">
    <div class="org-head"><h3>Productos Termoformados S.R.L.</h3></div>
    <div class="role-head"><h4>${esc(t.role_assistant)}</h4><span class="dates">${esc(t.date_assistant2)}</span></div>
    <div class="role-head"><h4>${esc(t.role_operator)}</h4><span class="dates">${esc(t.date_operator)}</span></div>
  </div>
</section>

<section>
  <h2>${esc(t.projects_title)}</h2>
  ${projects}
  <p class="more">${esc(l.projects_more)} <a href="https://andol.dev/#projects">andol.dev</a></p>
</section>

<section>
  <h2>${esc(t.skills_title)}</h2>
  <div class="skills">${skills}</div>
</section>

<section>
  <h2>${esc(t.edu_title)}</h2>
  <div class="cols">
    <div>
      <p class="entry"><b>${esc(t.deg_uade)}</b> <span class="meta">· UADE · ${esc(t.deg_uade_dates)}</span></p>
      <p class="entry"><b>${esc(t.deg_analyst)}</b> <span class="meta">· UADE · ${esc(t.deg_analyst_meta)}</span></p>
      <p class="entry"><b>${esc(t.deg_tech)}</b> <span class="meta">· ${esc(t.deg_tech_school)} · ${esc(techYears)}</span></p>
      <h3 style="margin-top:3mm">${esc(t.langs_title)}</h3>
      <p>${languages(lang).map(esc).join(" · ")}</p>
      <h3 style="margin-top:3mm">${esc(t.extra_title)}</h3>
      ${extra.map(entry).join("")}
    </div>
    <div>
      <h3>${esc(t.certs_title)}</h3>
      ${certs.map(entry).join("")}
    </div>
  </div>
</section>
</body></html>`;
}

// ---------- render ----------
const BROWSERS = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium"
];
const browser = BROWSERS.find((b) => existsSync(b));
if (!browser) throw new Error("No encuentro Chrome ni Edge");

for (const lang of ["es", "en", "it"]) {
  const src = join(TMP, `cv-${lang}.html`);
  writeFileSync(src, cvHtml(lang));
  const pdf = join(OUT, `cv-${lang}.pdf`);
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    `--user-data-dir=${join(TMP, "profile")}`,
    "--no-pdf-header-footer", "--generate-pdf-document-outline",
    `--print-to-pdf=${pdf}`, pathToFileURL(src).href
  ], { stdio: "ignore", timeout: 60000 });
  // Metadatos: autor, título e idioma (Chrome solo pone el título)
  execFileSync("python", ["-X", "utf8", "-c", `
import sys, pypdf
from pypdf.generic import NameObject, TextStringObject
path, title, lang, subject = sys.argv[1:5]
r = pypdf.PdfReader(path); w = pypdf.PdfWriter(clone_from=r)
w.add_metadata({"/Author": "Sergio Nicolás Andolcetti", "/Title": title, "/Subject": subject,
                "/Creator": "andol.dev scripts/cv/build-cv.mjs", "/Producer": "Chrome + pypdf"})
w._root_object[NameObject("/Lang")] = TextStringObject(lang)
with open(path, "wb") as f: w.write(f)
`, pdf, L[lang].doc_title, lang, T[lang].hero_role], { stdio: "inherit" });
  console.log(`OK ${pdf}`);
}

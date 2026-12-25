// Pruebas estáticas del portfolio. Sin dependencias: `node tests/check.mjs`
// Sale con código 1 si alguna falla.
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const results = [];
const check = (name, problems) => results.push({ name, problems });

/* ---------- cargar la tabla de traducciones ejecutando js/i18n.js en un sandbox ---------- */
function loadTranslations() {
  const noop = () => {};
  const el = () => ({ setAttribute: noop, getAttribute: () => null, addEventListener: noop, textContent: "" });
  const sandbox = {
    window: { localStorage: { getItem: () => null, setItem: noop }, location: { search: "", href: "https://andol.dev/" }, history: { replaceState: noop } },
    document: { documentElement: el(), querySelector: () => null, querySelectorAll: () => [], dispatchEvent: noop, title: "" },
    navigator: { languages: ["es"], language: "es" },
    URL, URLSearchParams,
    CustomEvent: function () {},
  };
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  vm.runInContext(readFileSync(join(root, "js", "i18n.js"), "utf8"), sandbox);
  return sandbox.window.i18n._table;
}

const T = loadTranslations();
const langs = ["es", "en", "it"];

/* 1. mismas claves en los tres idiomas y ningún texto vacío */
{
  const problems = [];
  const all = new Set(langs.flatMap((l) => Object.keys(T[l])));
  for (const key of all) for (const l of langs) {
    if (!(key in T[l])) problems.push(`falta "${key}" en ${l}`);
    else if (!String(T[l][key]).trim()) problems.push(`"${key}" vacío en ${l}`);
  }
  check("Traducciones con las mismas claves en ES, EN e IT", problems);
}

/* 2. toda clave usada en el HTML existe */
{
  const used = new Set();
  for (const m of html.matchAll(/data-i18n(?:-aria|-alt)?="([^"]+)"/g)) used.add(m[1]);
  for (const m of html.matchAll(/data-gallery='([^']+)'/g)) {
    for (const item of JSON.parse(m[1])) { if (item.t) used.add(item.t); if (item.s) used.add(item.s); }
  }
  const problems = [...used].filter((k) => !(k in T.es)).map((k) => `clave sin traducción: ${k}`);
  check(`Claves usadas en el HTML (${used.size}) definidas en i18n.js`, problems);
}

/* 2b. el texto por defecto del HTML coincide con la traducción en español */
{
  const decode = (t) => t.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const problems = [];
  for (const m of html.matchAll(/<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>([^<]*)<\/\1>/g)) {
    const [, , key, text] = m;
    const def = decode(text).replace(/\s+/g, " ").trim();
    if (key in T.es && def && def !== T.es[key]) problems.push(`${key}: HTML "${def.slice(0, 50)}" ≠ ES "${String(T.es[key]).slice(0, 50)}"`);
  }
  for (const m of html.matchAll(/\s(aria-label|alt)="([^"]*)"[^>]*?\sdata-i18n-(?:aria|alt)="([^"]+)"/g)) {
    const [, , val, key] = m;
    if (key in T.es && decode(val) !== T.es[key]) problems.push(`${key} (atributo): "${val.slice(0, 50)}" ≠ ES "${String(T.es[key]).slice(0, 50)}"`);
  }
  check("Texto por defecto del HTML sincronizado con ES", problems);
}

/* 3. archivos locales referenciados existen (incluye galerías y CV por idioma) */
{
  const refs = new Set();
  for (const m of html.matchAll(/(?:src|href)="\.\/([^"#]+)"/g)) refs.add(decodeURI(m[1].split("?")[0]));
  for (const m of html.matchAll(/data-gallery='([^']+)'/g)) for (const item of JSON.parse(m[1])) refs.add(item.src.replace(/^\.\//, ""));
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(",")) refs.add(part.trim().split(/\s+/)[0].replace(/^\.\//, ""));
  for (const l of langs) refs.add(`cv-${l}.pdf`);
  const css = readFileSync(join(root, "css", "styles.css"), "utf8");
  for (const m of css.matchAll(/url\("?\.\.\/([^")]+)"?\)/g)) refs.add(m[1]);
  const problems = [...refs].filter((f) => !existsSync(join(root, f))).map((f) => `no existe: ${f}`);
  check(`Archivos locales referenciados (${refs.size}) presentes`, problems);
}

/* 4. enlaces que abren pestaña nueva llevan rel="noopener noreferrer" */
{
  const problems = [];
  for (const m of html.matchAll(/<a\b[^>]*>/g)) {
    const tag = m[0];
    if (/target="_blank"/.test(tag) && !/rel="[^"]*noopener[^"]*"/.test(tag)) problems.push(tag.slice(0, 90));
  }
  check("Enlaces externos con rel=noopener", problems);
}

/* 5. imágenes con alt, width y height */
{
  const problems = [];
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    for (const attr of ["alt", "width", "height"]) if (!new RegExp(`\\s${attr}="`).test(tag)) problems.push(`sin ${attr}: ${tag.slice(0, 70)}`);
  }
  check("Imágenes con alt, width y height", problems);
}

/* 6. ids únicos y anclas internas que apuntan a ids existentes */
{
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]).filter((a) => !ids.includes(a));
  check("IDs únicos y anclas internas válidas", [...dup.map((d) => `id repetido: ${d}`), ...anchors.map((a) => `ancla sin destino: #${a}`)]);
}

/* 7. botones con nombre accesible */
{
  const problems = [];
  for (const m of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
    const attrs = m[1];
    const text = m[2].replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "").trim();
    if (!text && !/aria-label="[^"]+"/.test(attrs)) problems.push(`<button${attrs.slice(0, 60)}>`);
  }
  check("Botones con nombre accesible", problems);
}

/* 8. un solo h1 y documento con idioma declarado */
{
  const problems = [];
  const h1 = (html.match(/<h1\b/g) || []).length;
  if (h1 !== 1) problems.push(`hay ${h1} h1`);
  if (!/<html lang="es">/.test(html)) problems.push("falta lang en <html>");
  check("Un único h1 y lang declarado", problems);
}

/* 9. datos de perfil confirmados: fechas, títulos, niveles y sin teléfono */
{
  const problems = [];
  const expect = (key, values) => {
    for (const l of langs) if (T[l][key] !== values[l]) problems.push(`${key} en ${l}: "${T[l][key]}" ≠ "${values[l]}"`);
  };
  const esOnly = (key, value) => { if (T.es[key] !== value) problems.push(`${key} ES: "${String(T.es[key]).slice(0, 60)}…" no coincide con el texto aprobado`); };
  esOnly("hero_lede", "Analista en Informática, Técnico Mecánico en Máquinas y Herramientas y estudiante de Ingeniería en Informática en UADE. Combino más de diez años de experiencia profesional en operaciones, planificación y análisis de datos con el desarrollo de software, la inteligencia artificial aplicada y la automatización de procesos.");
  esOnly("hero_goal", "Mi objetivo es transformar problemas reales en soluciones tecnológicas eficientes, escalables y funcionales.");
  esOnly("projects_intro", "Proyectos propios y colaborativos orientados a resolver problemas reales mediante tecnología, desarrollo de software, datos y automatización.");
  expect("date_venture", { es: "Septiembre 2018 – septiembre 2019", en: "September 2018 – September 2019", it: "Settembre 2018 – settembre 2019" });
  expect("cartones_period", { es: "Marzo 2014 – agosto 2018", en: "March 2014 – August 2018", it: "Marzo 2014 – agosto 2018" });
  expect("date_mp", { es: "Febrero 2024 – diciembre 2025", en: "February 2024 – December 2025", it: "Febbraio 2024 – dicembre 2025" });
  expect("date_admin", { es: "Enero 2022 – enero 2024", en: "January 2022 – January 2024", it: "Gennaio 2022 – gennaio 2024" });
  for (const l of langs) if (!/\b10\b[^.]*\b30\b/.test(T[l].role_supervisor)) problems.push(`role_supervisor en ${l} sin "10 a 30": ${T[l].role_supervisor}`);

  // mismos años en cada fecha, en los tres idiomas
  const years = (t) => (String(t).match(/\b(19|20)\d\d\b/g) || []).join(",");
  for (const key of Object.keys(T.es).filter((k) => /^date_|_dates$|_period$/.test(k))) {
    for (const l of ["en", "it"]) if (years(T[l][key]) !== years(T.es[key])) problems.push(`${key}: años en ${l} (${years(T[l][key])}) ≠ es (${years(T.es[key])})`);
  }

  // Analista en Informática: UADE, sin fecha de obtención
  if (T.es.deg_analyst !== "Analista en Informática") problems.push(`deg_analyst ES: "${T.es.deg_analyst}"`);
  for (const l of ["en", "it"]) if (!T[l].deg_analyst.includes("Analista en Informática")) problems.push(`deg_analyst ${l} sin el nombre original`);
  const analyst = html.match(/<li>\s*<h4 data-i18n="deg_analyst">[\s\S]*?<\/li>/);
  if (!analyst) problems.push("no está el título de Analista en Informática");
  else {
    if (!/<span>UADE<\/span>/.test(analyst[0])) problems.push("Analista en Informática sin UADE");
    if (/\b(19|20)\d\d\b/.test(analyst[0])) problems.push("Analista en Informática con fecha en el HTML");
  }
  if (analyst && /deg_analyst_desc/.test(analyst[0])) problems.push("Analista en Informática conserva la frase sobre la relación entre títulos");
  for (const l of langs) if ("deg_analyst_desc" in T[l]) problems.push(`deg_analyst_desc sigue en ${l}`);
  for (const l of langs) for (const k of ["deg_analyst", "deg_analyst_meta"]) {
    if (/\b(19|20)\d\d\b/.test(T[l][k])) problems.push(`${k} en ${l} incluye una fecha`);
  }

  // Cartones América: puestos en orden cronológico
  const seq = [...html.matchAll(/<li class="role-seq">[\s\S]*?data-i18n="([^"]+)"/g)].map((m) => m[1]).join(",");
  if (seq !== "role_assistant,role_supervisor,role_warehouse,role_programmer") problems.push(`orden de puestos: ${seq}`);

  // competencias confirmadas como experiencia práctica
  const practical = ['data-i18n="sk_genai">', ">Prompt Engineering<", ">Claude Code<", ">ChatGPT<", 'data-i18n="sk_agents">', ">Bootstrap<"];
  for (const s of practical) {
    const m = html.match(new RegExp(`<li data-level="([pkf])"[^>]*${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
    if (!m) problems.push(`no se encontró la competencia ${s}`);
    else if (m[1] !== "p") problems.push(`${s} con nivel "${m[1]}", se esperaba "p"`);
  }

  // sin teléfono ni notas internas de datos pendientes
  const i18nSrc = readFileSync(join(root, "js", "i18n.js"), "utf8");
  const phone = /href="tel:|\+\d{1,3}[ -]?\(?\d|\b\d{2,4}[ -]\d{4}[ -]\d{4}\b|\b\d{8,}\b/;
  if (phone.test(html)) problems.push("index.html parece incluir un teléfono");
  if (phone.test(i18nSrc)) problems.push("i18n.js parece incluir un teléfono");
  if (/provisional|pendiente de confirmaci/i.test(html)) problems.push("index.html conserva notas de datos pendientes");
  check("Datos de perfil confirmados y coherentes en ES, EN e IT", problems);
}

/* 10. proyectos, filtros y AndolServer sin información privada */
{
  const problems = [];
  const items = [...html.matchAll(/<(?:article|li) class="(?:case|other)" data-cat="([^"]+)"/g)].map((m) => m[1].split(/\s+/));
  if (items.length !== 13) problems.push(`hay ${items.length} proyectos, se esperaban 13`);
  const filters = [...html.matchAll(/data-filter="([^"]+)"/g)].map((m) => m[1]).filter((f) => f !== "all");
  for (const f of filters) {
    const n = items.filter((c) => c.includes(f)).length;
    if (!n) problems.push(`el filtro "${f}" no tiene proyectos`);
    if (!(`filter_${f}` in T.es)) problems.push(`el filtro "${f}" no tiene traducción`);
  }
  for (const cat of new Set(items.flat())) if (!filters.includes(cat)) problems.push(`la categoría "${cat}" no tiene filtro`);

  const srv = html.match(/<article class="case" data-cat="([^"]+)" aria-labelledby="case-srv">[\s\S]*?<\/article>/);
  if (!srv) problems.push("falta AndolServer");
  else {
    if (!srv[1].split(" ").includes("infra")) problems.push("AndolServer sin categoría infra");
    if (/nginx/i.test(srv[0])) problems.push("AndolServer menciona Nginx en el HTML");
  }
  for (const l of langs) for (const [k, v] of Object.entries(T[l])) {
    if (k.startsWith("srv_") && /nginx/i.test(v)) problems.push(`${k} en ${l} menciona Nginx`);
  }

  // nada que facilite atacar la infraestructura: IPs, rutas, puertos, hosts internos
  const i18nSrc = readFileSync(join(root, "js", "i18n.js"), "utf8");
  const privateInfo = [
    [/\b(?:\d{1,3}\.){3}\d{1,3}\b/, "dirección IP"],
    [/\/(?:etc|home|srv|var|opt|root)\//, "ruta interna"],
    [/localhost|127\.0\.0\.1|\.local\b|\.lan\b|\.internal\b|ts\.net/i, "host interno"],
    [/[a-z0-9]\.[a-z]{2,}:\d{2,5}\b|\b(?:puerto|port|porta)\s+\d{2,5}\b/i, "puerto"],
    [/andolserver\.|@andolserver|ssh\s+\w+@/i, "usuario o host del servidor"],
  ];
  const text = (src) => src.replace(/https?:\/\/[^\s"']+/g, "");
  for (const [re, what] of privateInfo) {
    if (re.test(text(html))) problems.push(`index.html parece incluir ${what}: ${text(html).match(re)[0]}`);
    if (re.test(text(i18nSrc))) problems.push(`i18n.js parece incluir ${what}: ${text(i18nSrc).match(re)[0]}`);
  }
  check("13 proyectos, filtros coherentes y AndolServer sin datos privados", problems);
}

let failed = 0;
for (const r of results) {
  const ok = r.problems.length === 0;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${r.name}`);
  for (const p of r.problems.slice(0, 20)) console.log(`      - ${p}`);
}
console.log(`\n${results.length - failed}/${results.length} pruebas OK`);
process.exit(failed ? 1 : 0);

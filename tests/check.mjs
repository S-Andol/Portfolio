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

let failed = 0;
for (const r of results) {
  const ok = r.problems.length === 0;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${r.name}`);
  for (const p of r.problems.slice(0, 20)) console.log(`      - ${p}`);
}
console.log(`\n${results.length - failed}/${results.length} pruebas OK`);
process.exit(failed ? 1 : 0);

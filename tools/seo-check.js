/* SEO + placeholder check over the built pages (dev only).
   node build.js && node tools/seo-check.js

   Per page: one title, description, H1 and canonical; where the primary keyword
   appears; which secondary keywords are covered. Across the site: duplicate
   titles / descriptions, broken internal links, placeholder text, "#" links.
   A keyword counts as covered when all its words appear in the page's text
   (connecting words and plurals ignored). Exits 1 on any error. */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const C = require("../content.js");

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name.startsWith(".") || ["node_modules", "assets", "illustrations", "tools", "css", "js"].includes(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) files.push(p);
  }
})(ROOT);

const un = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
const text = (h) => un(h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
const one = (h, re) => { const m = [...h.matchAll(re)]; return m.length === 1 ? un(m[0][1]) : null; };
const SKIP = new Set(["and", "in", "of", "for", "at", "the", "a", "to", "we"]);
const stem = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/ies$/, "y").replace(/s$/, "");
const words = (s) => new Set(s.split(/[\s/–-]+/).map(stem).filter(Boolean));
const covers = (set, kw) => kw.split(/[\s/-]+/).filter((w) => !SKIP.has(w.toLowerCase())).map(stem).every((w) => set.has(w) || (w === "india" && set.has("indian")));

const errors = [], titles = {}, descs = {};
let kwTotal = 0, kwHit = 0;
for (const f of files) {
  const rel = "/" + path.relative(ROOT, path.dirname(f)).replace(/\\/g, "/");
  const h = fs.readFileSync(f, "utf8");
  const err = (m) => errors.push(`${rel}: ${m}`);
  const title = one(h, /<title>(.*?)<\/title>/g), desc = one(h, /<meta name="description" content="(.*?)"/g);
  const h1 = one(h, /<h1[^>]*>([\s\S]*?)<\/h1>/g), kws = (one(h, /<meta name="keywords" content="(.*?)"/g) || "").split(", ").filter(Boolean);
  if (!title) err("needs exactly one <title>");
  if (!desc) err("needs exactly one description");
  if (!h1) err("needs exactly one <h1>");
  if (!kws.length) err("no keywords");
  const canon = one(h, /<link rel="canonical" href="(.*?)"/g);
  if (canon !== C.SITE.url + rel.slice(1)) err(`canonical ${canon}`);
  if (titles[title]) err(`same title as ${titles[title]}`);
  if (descs[desc]) err(`same description as ${descs[desc]}`);
  titles[title] = descs[desc] = rel;
  const main = text(h.slice(h.indexOf("<main>"), h.indexOf("</main>")));
  const heads = words(text([...h.matchAll(/<h[123][^>]*>[\s\S]*?<\/h[123]>|<p class="eyebrow"[^>]*>[\s\S]*?<\/p>/g)].map((m) => m[0]).join(" ")));
  const first = words(main.split(" ").slice(0, 110).join(" ")), body = words(main);
  if (!main.split(" ").slice(0, 120).join(" ").includes("Kaizen Infotech")) err("company not named in the first 100 words");
  const p = kws[0];
  const spot = [["title", words(title || "")], ["desc", words(desc || "")], ["headings", heads], ["first100", first], ["body", body]].filter(([, s]) => covers(s, p)).map(([n]) => n);
  const miss = kws.filter((k) => !covers(body, k));
  kwTotal += kws.length; kwHit += kws.length - miss.length;
  if (miss.length) err(`keyword not in page copy: ${miss.join("; ")}`);
  if (!spot.includes("first100")) err(`primary keyword "${p}" not in the first 100 words`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  const all = text(h) + " " + [...h.matchAll(/alt="(.*?)"|<script type="application\/json">([\s\S]*?)<\/script>/g)].map((m) => m[1] || m[2]).join(" ");
  const bad = all.match(/lorem|ipsum|dolor sit|placeholder|\bdummy\b|\[[A-Z][^\]]{3,}\]|(?<!the )Project 0\d|undefined|\bnull\b|\bNaN\b|Ltd\.\./i);
  if (bad) err(`placeholder-looking text: "${bad[0]}"`);
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (u === "#") err('link to "#"');
    if (/^(https?:|mailto:|tel:|data:)/.test(u)) continue;
    const [pt, hash] = u.split("#");
    let t = pt ? path.resolve(path.dirname(f), pt) : f;
    if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, "index.html");
    if (!fs.existsSync(t)) err(`broken link ${u}`);
    else if (hash && t.endsWith(".html") && !fs.readFileSync(t, "utf8").includes(`id="${hash}"`)) err(`missing anchor ${u}`);
  }
  console.log(`${rel.padEnd(40)} title ${String((title || "").length).padStart(3)}  desc ${String((desc || "").length).padStart(3)}  "${p}" → ${spot.join(", ")}`);
}
console.log(`\n${files.length} pages · ${kwHit}/${kwTotal} keywords covered · ${errors.length} problem(s)`);
errors.forEach((e) => console.log("  ✗ " + e));
process.exit(errors.length ? 1 : 0);

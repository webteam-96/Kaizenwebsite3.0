/* =====================================================================
   Kaizen Infotech — static site generator
   Writes plain HTML pages that share one <head>, header and footer,
   plus sitemap.xml and robots.txt.

   Run from this folder:   node build.js
   Then preview:           node serve.js   → http://localhost:8099

   Words live in content.js and content-products.js (from "Kaizen Website
   Full Content - Updated.docx"). Edit content there and structure here, not
   in the generated .html files — they are overwritten on every build.

   Clean URLs: templates link to internal names ("about.html"); ROUTES below
   maps each one to its public path, and publish() writes <path>/index.html
   with the links and asset paths made relative to it.
   ===================================================================== */
const fs = require("fs");
const IL = require("./illus.js"); // line-art illustration elements (cards, product art)
const HERO = require("./hero.js"); // hero motion graphics: which elements each page shows
const C = require("./content.js"); // site copy + SEO data
const path = require("path");

const OUT = __dirname;
const { SITE } = C;

/* ---------------------------------------------------------------------
   Services — the six on the Services page (content.js), each with an anchor
   --------------------------------------------------------------------- */
// Services — one page each (content-services.js)
const services = C.SERVICES_PAGE.build.items.map((s) => ({ ...s, title: s.name, text: s.offer, file: `service-${s.id}.html`, href: `service-${s.id}.html` }));

// Products — one page each
const products = C.PRODUCTS.map((p) => ({ ...p, file: `${p.slug}.html` }));
// Case studies — one page each (content-work.js)
const num2 = (i) => String(i + 1).padStart(2, "0");
const cases = C.PROJECTS.map((p, i) => ({ ...p, num: num2(i), file: `work-${p.slug}.html` }));
const hasBlog = C.BLOG.posts.length > 0; // the Blog appears once there is a real post

const nav = [
  ["index.html", "Home", "home"],
  ["products.html", "Products", "products"],
  ["services.html", "Services", "services"],
  ["work.html", "Work", "work"],
  ["about.html", "About", "about"],
  ...(hasBlog ? [["blog.html", "Blog", "blog"]] : []),
  ["careers.html", "Careers", "careers"],
  ["contact.html", "Contact", "contact"],
];

/* ---------------------------------------------------------------------
   Public URL of every page (the document's URL structure)
   --------------------------------------------------------------------- */
const ROUTES = { "index.html": "" };
["about", "products", "services", "work", "blog", "careers", "contact"].forEach((k) => (ROUTES[`${k}.html`] = k));
products.forEach((p) => (ROUTES[p.file] = `products/${p.slug}`));
cases.forEach((p) => (ROUTES[p.file] = `work/${p.slug}`));
services.forEach((s) => (ROUTES[s.file] = `services/${s.id}`));

/* ---------------------------------------------------------------------
   Text helpers
   --------------------------------------------------------------------- */
// Escape plain content text for HTML (content.js holds no markup)
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pageUrl = (file) => SITE.url + ROUTES[file];
const mailto = (addr, subject) => `mailto:${addr}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
// Fall back to an existing element if a drawn element file is missing
const illusKey = (k) => (fs.existsSync(`${__dirname}/illustrations/${k}.js`) ? k : "software");

/* =====================================================================
   ICONS — hand-authored line art on a 48×48 grid.
   Geometry only: no stroke/fill attributes. The .picon component in
   css/style.css renders every icon the same way —
     rest  → pixelated dots (visible, legible)
     hover → one clean line that draws in
   Add an icon: add geometry here, then call picon("name").
   ===================================================================== */
const ICONS = {
  code: '<polyline points="19,18 11,24 19,30"/><polyline points="29,18 37,24 29,30"/><line x1="27" y1="15" x2="21" y2="33"/>',
  mobile: '<rect x="16" y="8" width="16" height="32" rx="3"/><line x1="21" y1="35" x2="27" y2="35"/><line x1="21" y1="12" x2="27" y2="12"/>',
  calendar: '<rect x="9" y="13" width="30" height="27" rx="3"/><line x1="9" y1="21" x2="39" y2="21"/><line x1="17" y1="9" x2="17" y2="16"/><line x1="31" y1="9" x2="31" y2="16"/><line x1="16" y1="28" x2="24" y2="28"/><line x1="16" y1="34" x2="32" y2="34"/>',
  globe: '<circle cx="24" cy="24" r="15"/><line x1="9" y1="24" x2="39" y2="24"/><ellipse cx="24" cy="24" rx="6" ry="15"/><path d="M13 15 H35"/><path d="M13 33 H35"/>',
  megaphone: '<path d="M11 21 L27 15 V33 L11 27 Z"/><path d="M11 21 H8 V27 H11"/><line x1="18" y1="30" x2="18" y2="37"/><line x1="31" y1="18" x2="35" y2="16"/><line x1="31" y1="24" x2="36" y2="24"/><line x1="31" y1="30" x2="35" y2="32"/>',
  chip: '<rect x="17" y="17" width="14" height="14" rx="1.5"/><rect x="22" y="22" width="4" height="4"/><line x1="20" y1="17" x2="20" y2="12"/><line x1="28" y1="17" x2="28" y2="12"/><line x1="20" y1="31" x2="20" y2="36"/><line x1="28" y1="31" x2="28" y2="36"/><line x1="17" y1="20" x2="12" y2="20"/><line x1="17" y1="28" x2="12" y2="28"/><line x1="31" y1="20" x2="36" y2="20"/><line x1="31" y1="28" x2="36" y2="28"/>',
  gear: '<circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="5"/><line x1="35" y1="24" x2="39" y2="24"/><line x1="24" y1="35" x2="24" y2="39"/><line x1="13" y1="24" x2="9" y2="24"/><line x1="24" y1="13" x2="24" y2="9"/><line x1="31.8" y1="31.8" x2="34.6" y2="34.6"/><line x1="16.2" y1="31.8" x2="13.4" y2="34.6"/><line x1="16.2" y1="16.2" x2="13.4" y2="13.4"/><line x1="31.8" y1="16.2" x2="34.6" y2="13.4"/>',
  shield: '<path d="M24 8 L38 14 V24 C38 33 32 38 24 41 C16 38 10 33 10 24 V14 Z"/><polyline points="18,24 22,28 30,19"/>',
  chart: '<line x1="11" y1="37" x2="37" y2="37"/><line x1="11" y1="11" x2="11" y2="37"/><rect x="15" y="26" width="5" height="11"/><rect x="22" y="20" width="5" height="17"/><rect x="29" y="14" width="5" height="23"/>',
  cloud: '<path d="M17 33 A8 8 0 0 1 18 17 A10 10 0 0 1 35 21 A6 6 0 0 1 34 33 Z"/>',
  database: '<ellipse cx="24" cy="14" rx="12" ry="5"/><path d="M12 14 V34 A12 5 0 0 0 36 34 V14"/><path d="M12 24 A12 5 0 0 0 36 24"/>',
  rocket: '<path d="M24 8 C30 15 31 23 29 32 H19 C17 23 18 15 24 8 Z"/><circle cx="24" cy="20" r="3"/><path d="M19 29 L14 34 L19 32"/><path d="M29 29 L34 34 L29 32"/><path d="M21 32 L24 39 L27 32"/>',
  users: '<circle cx="19" cy="19" r="5"/><path d="M11 34 A8 8 0 0 1 27 34"/><circle cx="32" cy="20" r="4"/><path d="M29 30 A7 7 0 0 1 38 34"/>',
  bulb: '<path d="M24 8 A10 10 0 0 1 30 26 C29 28 28 29 28 31 H20 C20 29 19 28 18 26 A10 10 0 0 1 24 8 Z"/><line x1="21" y1="35" x2="27" y2="35"/><line x1="22" y1="39" x2="26" y2="39"/>',
  mail: '<rect x="8" y="13" width="32" height="22" rx="3"/><polyline points="9,15 24,26 39,15"/>',
  pin: '<path d="M24 41 C24 41 12 29.5 12 20 A12 12 0 0 1 36 20 C36 29.5 24 41 24 41 Z"/><circle cx="24" cy="20" r="4.5"/>',
  pen: '<path d="M31 9 L39 17 L18 38 L9 39 L10 30 Z"/><line x1="27" y1="13" x2="35" y2="21"/>',
  article: '<rect x="11" y="8" width="26" height="32" rx="3"/><line x1="16" y1="16" x2="32" y2="16"/><line x1="16" y1="22" x2="32" y2="22"/><line x1="16" y1="28" x2="27" y2="28"/>',
};

function iconDefs() {
  const symbols = Object.entries(ICONS)
    .map(([k, g]) => `<symbol id="ic-${k}" viewBox="0 0 48 48">${g}</symbol>`)
    .join("");
  return `  <svg class="picon-defs" aria-hidden="true" focusable="false"><defs>${symbols}</defs></svg>`;
}

// The one icon component. Same markup everywhere → same behaviour everywhere.
// Icons with a multi-colour element (illustrations/icons/<name>.js) render it —
// the same rest-dots / hover-lines standard as the card elements. Others fall
// back to the single-colour line icon above.
const hasIconElement = (name) => fs.existsSync(`${__dirname}/illustrations/icons/${name}.js`);
function picon(name) {
  if (hasIconElement(name)) return `<span class="picon picon--el" aria-hidden="true">${IL.illusSVG(IL.loadIllus(`icons/${name}`))}</span>`;
  if (!ICONS[name]) throw new Error(`Unknown icon "${name}"`);
  return `<span class="picon" aria-hidden="true"><svg viewBox="0 0 48 48"><use class="picon__dots" href="#ic-${name}"></use><use class="picon__line" href="#ic-${name}"></use></svg></span>`;
}

/* =====================================================================
   SEO — structured data (JSON-LD, schema.org)
   ===================================================================== */
const ORG_ID = SITE.url + "#organization";
const SITE_ID = SITE.url + "#website";
const LOGO = SITE.url + "assets/logo.png";
const postalAddress = () => ({
  "@type": "PostalAddress",
  streetAddress: SITE.address.street,
  addressLocality: SITE.address.locality,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postal,
  addressCountry: SITE.address.country,
});
const orgRef = { "@id": ORG_ID };

function orgNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: ["Kaizen Infotech", "Kaizen Infotech Solutions"],
    url: SITE.url,
    logo: LOGO,
    slogan: SITE.tagline,
    description: C.HOME.metaDesc,
    email: SITE.email,
    telephone: SITE.phone,
    address: postalAddress(),
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: ["Custom software development", "Enterprise software", "Mobile app development", "Business process automation", "WhatsApp marketing automation", "Event registration software", "Automated fare collection", "Clinic management system", "Passenger transport management", "Restaurant chain management software", "Organisation management system"],
    sameAs: SITE.social.map(([, u]) => u),
  };
}
const websiteNode = () => ({ "@type": "WebSite", "@id": SITE_ID, url: SITE.url, name: SITE.name, inLanguage: "en-IN", publisher: orgRef });
const webPage = (type, file, title, desc) => ({
  "@type": type,
  "@id": pageUrl(file) + "#webpage",
  url: pageUrl(file),
  name: title,
  description: desc,
  inLanguage: "en-IN",
  isPartOf: { "@id": SITE_ID },
  about: orgRef,
});
const faqNode = (faq) => ({
  "@type": "FAQPage",
  mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
// crumbs: [[name, file], ...] — Home is added in front
const breadcrumbNode = (crumbs) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "index.html"], ...crumbs].map(([name, file], i) => ({ "@type": "ListItem", position: i + 1, name, item: pageUrl(file) })),
});

function jsonLd(nodes) {
  const LT = String.fromCharCode(92) + "u003c"; // JSON escape for "<" — never "</script>" inside the JSON
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": [websiteNode(), ...nodes] }).split("<").join(LT);
  return `  <script type="application/ld+json">${json}</script>\n`;
}

/* =====================================================================
   Shared chrome
   ===================================================================== */
// One <head> for every page: title, description, canonical, social cards, JSON-LD
function head({ file, title, desc, keywords = [], schema = [] }) {
  const url = pageUrl(file);
  const t = esc(title), d = esc(desc);
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${t}</title>
  <meta name="description" content="${d}" />
  <meta name="keywords" content="${esc(keywords.join(", "))}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${url}" />
  <meta name="theme-color" content="#001f32" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${esc(SITE.name)}" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="${t}" />
  <meta property="og:description" content="${d}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${LOGO}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:site" content="${SITE.twitter}" />
  <meta name="twitter:title" content="${t}" />
  <meta name="twitter:description" content="${d}" />
  <meta name="twitter:image" content="${LOGO}" />
  <link rel="icon" href="assets/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css" />
${jsonLd(schema)}</head>
<body>
${iconDefs()}`;
}

function header(active) {
  const links = nav
    .map(
      ([href, label, key]) =>
        `        <li><a href="${href}"${key === active ? ' aria-current="page"' : ""}>${label}</a></li>`
    )
    .join("\n");
  return `  <header class="site-header">
    <div class="container nav">
      <a class="nav__logo" href="index.html" aria-label="Kaizen Infotech — home">
        <img src="assets/logo.png" alt="Kaizen Infotech Solutions Pvt. Ltd." width="160" height="52" />
      </a>
      <button class="nav__toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-links">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav__links" id="nav-links">
${links}
      </ul>
    </div>
  </header>`;
}

// Brand marks for the footer social links (24×24, drawn in currentColor)
const SOCIAL_ICONS = {
  LinkedIn: '<path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>',
  Instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.6" cy="6.4" r="1.4" fill="currentColor"/>',
  Facebook: '<path fill="currentColor" d="M9.1 23.69v-7.98H6.63v-3.67H9.1v-1.58c0-4.09 1.85-5.98 5.86-5.98.4 0 .96.04 1.47.1.51.06.89.12 1.14.2v3.32a8.6 8.6 0 0 0-1.39-.05c-.7 0-1.26.1-1.67.31-.29.14-.52.35-.68.62-.26.42-.38 1-.38 1.75v1.3h3.92l-.67 3.67h-3.25v8.24C19.4 23.24 24 18.18 24 12.04 24 5.42 18.63.04 12 .04S0 5.42 0 12.04c0 5.63 3.87 10.35 9.1 11.65z"/>',
  X: '<path fill="currentColor" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z"/>',
};

function footer() {
  const social = SITE.social
    .map(([n, u]) => `<a class="social social--${n.toLowerCase()}" href="${u}" rel="noopener" target="_blank" aria-label="Kaizen Infotech on ${n}" title="${n}"><svg viewBox="0 0 24 24" aria-hidden="true">${SOCIAL_ICONS[n]}</svg></a>`)
    .join("\n              ");
  return `  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__logo">
          <img src="assets/logo-footer.png" alt="Kaizen Infotech Solutions Pvt. Ltd." loading="lazy" />
        </div>
        <div class="footer__col">
          <h4>COMPANY</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="work.html">Our Work</a></li>
${hasBlog ? '            <li><a href="blog.html">Blog</a></li>\n' : ""}            <li><a href="careers.html">Careers</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="footer__col">
          <h4>PRODUCTS</h4>
          <ul>
${products.map((p) => `            <li><a href="${p.file}">${esc(p.card)}</a></li>`).join("\n")}
          </ul>
        </div>
        <div class="footer__col">
          <h4>SERVICES</h4>
          <ul>
${services.map((x) => `            <li><a href="${x.href}">${esc(x.title)}</a></li>`).join("\n")}
          </ul>
        </div>
        <div class="footer__col">
          <h4>GET IN TOUCH</h4>
          <ul>
            <li><a href="mailto:${SITE.email}">${SITE.email.replace("@", "<wbr>@")}</a></li>
            <li><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></li>
            <li><a href="${SITE.maps}" rel="noopener" target="_blank">${esc(SITE.address.street)}, ${SITE.address.locality}, ${SITE.address.region} ${SITE.address.postal}</a></li>
            <li class="footer__social">
              ${social}
            </li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© <span data-year>2026</span> ${SITE.name} All rights reserved.</span>
        <span>${SITE.tagline}</span>
      </div>
    </div>
  </footer>
  <script src="js/main.js"></script>
  <script src="js/hero-motion.js"></script>
  <script src="js/motion.js"></script>
</body>
</html>`;
}

/* =====================================================================
   Sections (all existing components — no new designs)
   ===================================================================== */

// Hero motion graphic: canvas stage + caption + the page's elements as JSON.
function heroMotion(page, label) {
  const LT = String.fromCharCode(92) + "u003c"; // the JSON escape for "<" — never "</script>" inside the JSON
  const json = JSON.stringify(HERO.heroData(page)).split("<").join(LT);
  return `<div class="hero-motion" data-hero-motion>
        <div class="hero-motion__stage" role="img" aria-label="${label}"><canvas></canvas></div>
        <p class="hero-motion__cap is-out" aria-hidden="true"><strong></strong><span></span></p>
        <script type="application/json">${json}</script>
      </div>`;
}

// Centered page intro. `crumb` = [parentLabel, parentHref|null] or undefined.
// A null href renders the parent as plain text (e.g. "Company" has no page).
// `motion` = a hero.js set name: the hero becomes the Figma art + text layout
// with that page's motion graphic in the art slot.
function pageHero({ crumb, current, eyebrow, title, text, buttons, motion, motionLabel }) {
  const parent = crumb
    ? crumb[1]
      ? `<a class="light" href="${crumb[1]}">${crumb[0]} /</a> `
      : `<span class="light">${crumb[0]} /</span> `
    : "";
  const bc = current
    ? `      <p class="breadcrumb" style="text-align:center">${parent}<span class="current">${current}</span></p>\n`
    : "";
  const eb = eyebrow ? `      <p class="eyebrow">${eyebrow}</p>\n` : "";
  const btns = buttons
    ? `\n      <div class="btn-row" style="margin-top:32px">\n${buttons
        .map(([cls, href, label]) => `        <a class="btn ${cls}" href="${href}">${label}</a>`)
        .join("\n")}\n      </div>`
    : "";
  if (motion) {
    return `    <section class="container hero hero--motion">
      ${heroMotion(motion, motionLabel || title.replace(/<[^>]+>/g, " "))}
      <div>
${bc.replace(' style="text-align:center"', "")}${eb}      <h1 class="hero__title">${title}</h1>
      <p class="hero__text">${text}</p>${btns}
      </div>
    </section>`;
  }
  return `    <section class="container page-hero">
${bc}${eb}      <h1 class="hero__title">${title}</h1>
      <p class="hero__text">${text}</p>${btns}
    </section>`;
}

// Optional eyebrow + intro paragraph above a section's grid (centred)
function sectionHead(title, { eyebrow, intro, center = true } = {}) {
  const eb = eyebrow ? `      <p class="eyebrow"${center ? ' style="text-align:center"' : ""}>${esc(eyebrow)}</p>\n` : "";
  const lead = intro ? `\n      <p class="lead section-intro${center ? " section-intro--center" : ""}">${esc(intro)}</p>` : "";
  return `${eb}      <h2 class="section-title${center ? " section-title--center" : ""}">${esc(title)}</h2>${lead}`;
}

// Text band: title + paragraphs (navy by default)
function overviewBand(title, paras, dark = true) {
  return `  <section class="section${dark ? " band-navy" : ""}">
    <div class="container stack-40" style="align-items:center;text-align:center;max-width:1250px">
      <h2 class="section-title section-title--center">${esc(title)}</h2>
      <div class="prose lead lead--justify" style="max-width:1080px">
        ${paras.map((p) => `<p>${esc(p)}</p>`).join("\n        ")}
      </div>
    </div>
  </section>`;
}

function checklist(title, items) {
  return `  <section class="section">
    <div class="container" style="max-width:1250px">
      <h2 class="section-title">${esc(title)}</h2>
      <ul class="checklist">
        ${items.map((t) => `<li>${esc(t)}</li>`).join("\n        ")}
      </ul>
    </div>
  </section>`;
}

function techStrip(set, title, light = false) {
  const tiles = set
    .map(
      ([icon, label]) => `        <div class="tech__tile">
          <div class="tech__disc">${picon(icon)}</div>
          <span class="tech__label">${label}</span>
        </div>`
    )
    .join("\n");
  return `  <section class="section--tight ${light ? "band-light" : "band-navy"}">
    <div class="container tech" style="max-width:1250px">
      <h2 class="section-title">${title}</h2>
      <div class="tech__row">
${tiles}
      </div>
    </div>
  </section>`;
}

// FAQ accordion. items = [[question, answer], ...]; answers are plain text
// unless opts.html. FAQPage schema is added by the page, from the same items.
function faqSection(items, { title = "Frequently Asked Questions", html = false, cls = "", dark = false } = {}) {
  const rows = items
    .map(
      ([q, a], i) => `        <div class="faq__item${i === 0 ? " is-open" : ""}">
          <button class="faq__q" aria-expanded="${i === 0 ? "true" : "false"}">
            <span>${esc(q)}</span><span class="chev" aria-hidden="true"></span>
          </button>
          <div class="faq__a"><div class="faq__a-inner">${html ? a : esc(a)}</div></div>
        </div>`
    )
    .join("\n");
  return `  <section class="section${dark ? " band-navy faq-dark" : ""}">
    <div class="container" style="max-width:1250px">
      <h2 class="section-title section-title--center">${esc(title)}</h2>
      <div class="faq${cls ? " " + cls : ""}">
${rows}
      </div>
    </div>
  </section>`;
}

// Card media drawn as a line-art element (illustrations/<key>.js) that depicts
// the card's subject: dotted at rest, thick drawn lines on hover. Same 4:3 frame.
function cardIllus(key) {
  return `<div class="card__media">
            ${IL.illusSVG(IL.loadIllus(illusKey(key)))}
          </div>`;
}

// One card. item = { href, title (HTML-safe), illus, desc?, bullets? }
function card(item, opts = {}) {
  const titles = `<div class="card__titles">
              <h3 class="card__title">${item.title}</h3>
            </div>`;
  // compact: just the element + heading; the whole card links to its page
  if (opts.compact) {
    return `        <a class="card card--compact"${item.id ? ` id="${item.id}"` : ""} href="${item.href}">
          ${cardIllus(item.illus)}
          <div class="card__body">
            ${titles}
          </div>
        </a>`;
  }
  const bullets = (item.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("\n                ");
  return `        <a class="card"${item.id ? ` id="${item.id}"` : ""} href="${item.href}">
          ${cardIllus(item.illus)}
          <div class="card__body">
            ${titles}
            <p class="card__desc">${esc(item.desc)}</p>
            ${bullets ? `<ul class="card__list">\n                ${bullets}\n            </ul>` : ""}
            <span class="card__more">${esc(item.more || "Know More")}</span>
          </div>
        </a>`;
}
const serviceItem = (s) => ({ href: s.href, title: esc(s.title), illus: s.illus, desc: s.text, more: "Read More" });

// Service detail — hero, why us, what it includes, how we work, more services
function servicePage(s) {
  const S = C.SERVICES_PAGE;
  const at = services.indexOf(s);
  const others = [1, 2, 3].map((d) => services[(at + d) % services.length]); // the next three, so every service is linked
  return (
    head({
      file: s.file,
      title: s.metaTitle,
      desc: s.metaDesc,
      keywords: s.keywords,
      schema: [
        webPage("WebPage", s.file, s.metaTitle, s.metaDesc),
        {
          "@type": "Service",
          "@id": pageUrl(s.file) + "#service",
          name: s.name,
          serviceType: s.name,
          description: s.metaDesc,
          slogan: s.tagline,
          url: pageUrl(s.file),
          provider: orgRef,
          areaServed: { "@type": "Country", name: "India" },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${s.name} – What It Includes`,
            itemListElement: s.includes.map(([, name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })),
          },
        },
        breadcrumbNode([["Services", "services.html"], [s.name, s.file]]),
      ],
    }) +
    "\n" +
    `${header("services")}
  <main>
    <div class="container">
      <p class="breadcrumb"><a class="light" href="services.html">Services /</a> <span class="current">${esc(s.name)}</span></p>
    </div>

    <section class="container hero">
      <div class="hero__art hero__art--illus">${IL.illusSVG(IL.loadIllus(illusKey(s.illus)))}</div>
      <div>
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h1 class="hero__title">${esc(s.name)}</h1>
        <p class="hero__tagline">${esc(s.tagline)}</p>
        <p class="hero__text">${esc(s.paras[0])}</p>
        <div class="btn-row hero__btns">
          <a class="btn btn--primary" href="contact.html">Talk to Us</a>
          <a class="btn btn--ghost" href="services.html">All Services</a>
        </div>
      </div>
    </section>

${overviewBand("Why Kaizen Infotech", s.paras.slice(1))}

${featureGrid("What It Includes", s.includes, false, { light: true, eyebrow: s.name })}

${steps(S.stepsTitle, S.steps, false)}

${cardSection("Explore More Services", others.map(serviceItem), true)}

${cta(`Talk to the ${SITE.name} team about ${s.name.toLowerCase().replace(/^it /, "IT ")} for your organisation.`, { title: "Tell Us What You Need", primary: ["Send Us a Message", "contact.html"], secondary: ["All Services", "services.html"] })}
  </main>
${footer()}`
  );
}
const productItem = (p) => ({ id: p.slug, more: "Read More", href: p.file, title: esc(p.card), illus: p.illus, desc: p.cardDesc, bullets: [p.oneLine] });

// Centred call-to-action button under a section ([label, href]).
const sectionButton = (b) => (b ? `\n      <div class="btn-row section-more"><a class="btn btn--primary" href="${b[1]}">${b[0]}</a></div>` : "");

function cardSection(title, items, dark = true, opts = {}) {
  return `  <section class="section${dark ? " band-navy" : ""}"${opts.id ? ` id="${opts.id}"` : ""}${opts.attr ? " " + opts.attr : ""}>
    <div class="container" style="max-width:1350px">
${sectionHead(title, opts)}
      <div class="card-grid">
${items.map((it) => card(it, opts)).join("\n")}
      </div>${sectionButton(opts.button)}
    </div>
  </section>`;
}

// Horizontal card scroller (home "Our Products"). Without JS it is a plain
// swipeable row; js/motion.js pins it and drives it from the page scroll.
function cardScroller(title, items, opts = {}) {
  return `  <section class="section hscroll" data-hscroll>
    <div class="hscroll__pin">
      <div class="container" style="max-width:1350px">
${sectionHead(title, opts)}
      </div>
      <div class="hscroll__viewport">
        <div class="hscroll__track">
${items.map((it) => card(it, opts)).join("\n")}
        </div>
      </div>
      <div class="container">${sectionButton(opts.button)}
      </div>
    </div>
  </section>`;
}

// items = [[icon, heading, text, href?], ...]
function featureGrid(title, items, dark = false, opts = {}) {
  const cells = items
    .map(([icon, heading, text, href]) => {
      const tag = href ? "a" : "div"; // a fourth value makes the cell a link
      return `        <${tag} class="feature"${href ? ` href="${href}"` : ""}>
          <div class="feature__ic">${picon(icon)}</div>
          <h3>${esc(heading)}</h3>
          <p>${esc(text)}</p>
        </${tag}>`;
    })
    .join("\n");
  const cols = { 4: " feature-grid--2", 5: " feature-grid--5", 7: " feature-grid--4", 8: " feature-grid--4" }[items.length] || "";
  return `  <section class="section${dark ? " band-navy" : opts.light ? " band-light" : ""}"${opts.id ? ` id="${opts.id}"` : ""}>
    <div class="container" style="max-width:1250px">
${sectionHead(title, opts)}
      <div class="feature-grid${cols}">
${cells}
      </div>${sectionButton(opts.button)}
    </div>
  </section>`;
}

// List row with the standard icon tile. rows = [icon, title, sub, tag, href]
function rowList(title, rows, button) {
  const items = rows
    .map(
      ([icon, heading, sub, tag, href]) => `        <a class="row-card" href="${href}">
          <div class="row-card__main">
            <div class="row-card__ic">${picon(icon)}</div>
            <div>
              <h3>${heading}</h3>
              <p>${sub}</p>
            </div>
          </div>
          <span class="tag">${tag}</span>
        </a>`
    )
    .join("\n");
  const heading = title ? `        <h2 class="section-title">${title}</h2>\n` : "";
  return `    <section class="section">
      <div class="container narrow">
${heading}        <div class="list-stack">
${items}
        </div>${sectionButton(button)}
      </div>
    </section>`;
}

// Stats band: figures side by side. Each number counts up once when the band
// scrolls into view (js/main.js); the final value is in the HTML, so it reads
// correctly without JS or with reduced motion.
function ticker(stats = C.STATS) {
  const items = stats.map(([n, l, sub]) => `        <li class="stats__item"><span class="stats__num" data-count="${n}">${n}</span><span class="stats__label">${l}</span><span class="stats__sub">${esc(sub)}</span></li>`).join("\n");
  return `  <section class="stats band-navy" aria-label="Kaizen Infotech in numbers">
    <div class="container">
      <ul class="stats__list" style="--n:${stats.length}">
${items}
      </ul>
    </div>
  </section>`;
}

// Numbered steps (How We Work, our journey). steps = [[icon, title, text], ...]
// scroll: the steps light up one by one as the page scrolls (home How We Work, js/main.js)
function steps(title, items, dark = false, { scroll = false } = {}) {
  const cells = items
    .map(
      ([icon, t, text], i) => `        <li class="step">
          <div class="step__ic">${picon(icon)}</div>
          <h3>${esc(t)}</h3>
          <p>${esc(text)}</p>
        </li>`
    )
    .join("\n");
  const list = `<ol class="steps"${items.length !== 5 ? ` style="--steps:${items.length}"` : ""}>
${cells}
      </ol>`;
  if (scroll)
    return `  <section class="section${dark ? " band-navy" : ""} steps-scroll" data-steps-scroll>
    <div class="steps-scroll__track">
    <div class="container steps-scroll__pin" style="max-width:1250px">
      <h2 class="section-title section-title--center">${esc(title)}</h2>
      ${list}
    </div>
    </div>
  </section>`;
  return `  <section class="section${dark ? " band-navy" : ""}">
    <div class="container" style="max-width:1250px">
      <h2 class="section-title section-title--center">${esc(title)}</h2>
      ${list}
    </div>
  </section>`;
}

// Vision + mission, side by side
function visionMission(...blocks) {
  const lead = (b) => esc(b.lead).replace(esc(b.key), (m) => `<em class="vm__key">${m}</em>`);
  const panels = blocks
    .map(
      (b) => `      <article class="vm__panel vm__panel--${b.illus}">
        <div class="vm__copy">
          <h2 class="section-title">${esc(b.title)}</h2>
          <p class="vm__lead">${lead(b)}</p>
          <p class="vm__text">${esc(b.text)}</p>
        </div>
        <div class="vm__art">${IL.illusSVG(IL.loadIllus(b.illus))}</div>
      </article>`
    )
    .join("\n");
  return `  <section class="section">
    <div class="container vm">
${panels}
    </div>
  </section>`;
}

// Team photo, full width with a short heading (About, after vision and mission)
function teamPhoto(t) {
  return `  <section class="section team-photo">
    <div class="container" style="max-width:1250px">
      <div class="team-photo__head">
        <p class="eyebrow">${esc(t.eyebrow)}</p>
        <h2 class="section-title section-title--center">${esc(t.title)}</h2>
        <p class="lead">${esc(t.text)}</p>
      </div>
      <figure class="team-photo__frame">
        <img src="assets/team/kaizen-team-1600.jpg" srcset="assets/team/kaizen-team-900.jpg 900w, assets/team/kaizen-team-1600.jpg 1600w" sizes="(max-width: 1250px) 100vw, 1200px" alt="${esc(t.alt)}" width="1600" height="1067" loading="lazy" decoding="async" />
      </figure>
    </div>
  </section>`;
}

// Client names (the logos are still to come from the designer)
function clientList(cls = "") {
  return `<ul class="clients${cls ? " " + cls : ""}" aria-label="Clients">${SITE.clients.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;
}
function clientsSection(title) {
  return `  <section class="section">
    <div class="container" style="max-width:1250px">
      <h2 class="section-title section-title--center">${esc(title)}</h2>
      ${clientList("clients--center")}
    </div>
  </section>`;
}

function cta(text, { title = "Ready to Get Started?", primary = ["Contact Us", "contact.html"], secondary = ["All Services", "services.html"] } = {}) {
  return `  <section class="section cta">
    <div class="container">
      <h2 class="cta__title">${esc(title)}</h2>
      <p class="cta__text">${esc(text)}</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="${primary[1]}">${esc(primary[0])}</a>
        ${secondary ? `<a class="btn btn--ghost" href="${secondary[1]}">${esc(secondary[0])}</a>` : ""}
      </div>
    </div>
  </section>`;
}

/* =====================================================================
   Pages
   ===================================================================== */

// Product detail — overview, modules, best for, outcomes, FAQ
function productPage(p) {
  const at = products.findIndex((x) => x.slug === p.slug);
  const others = [1, 2, 3].map((d) => products[(at + d) % products.length]); // the next three, so every product is linked
  return (
    head({
      file: p.file,
      title: p.metaTitle,
      desc: p.metaDesc,
      keywords: p.keywords,
      schema: [
        webPage("WebPage", p.file, p.metaTitle, p.metaDesc),
        {
          "@type": "SoftwareApplication",
          "@id": pageUrl(p.file) + "#software",
          name: p.name,
          alternateName: p.short,
          applicationCategory: p.category,
          description: p.hero,
          keywords: p.keywords.join(", "),
          slogan: p.tagline,
          url: pageUrl(p.file),
          featureList: p.modules.map((m) => m[1]).join(", "),
          audience: { "@type": "BusinessAudience", name: p.bestFor },
          author: orgRef,
          publisher: orgRef,
        },
        faqNode(p.faq),
        breadcrumbNode([["Products", "products.html"], [p.name, p.file]]),
      ],
    }) +
    "\n" +
    `${header("products")}
  <main>
    <div class="container">
      <p class="breadcrumb"><a class="light" href="products.html">Products /</a> <span class="current">${esc(p.name)}</span></p>
    </div>

    <section class="container hero">
      <div class="hero__art hero__art--illus">${IL.illusSVG(IL.loadIllus(illusKey(p.illus)))}</div>
      <div>
        <p class="eyebrow">${esc(p.eyebrow)}</p>
        <h1 class="hero__title">${esc(p.h1)}</h1>
        <p class="hero__tagline">${esc(p.tagline)}</p>
        <p class="hero__text">${esc(p.hero)}</p>
        <div class="btn-row hero__btns">
          <a class="btn btn--primary" href="contact.html">${esc(p.ctaButton)}</a>
          <a class="btn btn--ghost" href="products.html">All Products</a>
        </div>
      </div>
    </section>

${overviewBand(p.whatTitle, p.intro)}

${featureGrid(p.modulesTitle, p.modules)}

${overviewBand("Best For", [p.bestFor])}

${checklist(p.benefitsTitle, p.benefits)}

${faqSection(p.faq, { title: `${p.short} – Frequently Asked Questions` })}

${cardSection("Explore More Products", others.map(productItem), true)}

${cta(`Talk to the ${SITE.name} team about ${p.short === "OMS" ? "OMS" : p.card} for your organisation.`, { title: p.ctaButton, primary: [p.ctaButton, "contact.html"], secondary: ["All Products", "products.html"] })}
  </main>
${footer()}`
  );
}

function productsPage() {
  const P = C.PRODUCTS_PAGE;
  const file = "products.html";
  const anchors = products.map((p) => `        <li><a href="#${p.slug}">${esc(P.nav[p.slug])}</a></li>`).join("\n");
  const grid = cardSection(P.gridTitle, products.map((p) => ({ ...productItem(p), bullets: [p.oneLine] })), true, { id: "product-list" });
  return (
    head({
      file,
      title: P.metaTitle,
      desc: P.metaDesc,
      keywords: P.keywords,
      schema: [
        webPage("CollectionPage", file, P.metaTitle, P.metaDesc),
        {
          "@type": "ItemList",
          name: "Software products by " + SITE.name,
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "SoftwareApplication", "@id": pageUrl(p.file) + "#software", name: p.name, url: pageUrl(p.file), applicationCategory: p.category, description: p.cardDesc },
          })),
        },
        breadcrumbNode([["Products", file]]),
      ],
    }) +
    "\n" +
    `${header("products")}
  <main>
${pageHero({
  current: "Products",
  eyebrow: esc(P.eyebrow),
  title: esc(P.h1),
  text: esc(P.text),
  buttons: [["btn--primary", "contact.html", "Request a Demo"], ["btn--ghost", "#product-list", "See the Products"]],
  motion: "products",
  motionLabel: "Animated illustration of our seven software products",
})}

  <nav class="anchor-nav" aria-label="Products on this page">
    <div class="container">
      <ul class="anchor-nav__list">
${anchors}
      </ul>
    </div>
  </nav>

${grid}

${cta(P.cta, { title: "See a Product in Action", primary: ["Request a Demo", "contact.html"], secondary: ["Custom Software", "services.html"] })}
  </main>
${footer()}`
  );
}

function home() {
  const H = C.HOME;
  const file = "index.html";
  return (
    head({
      file,
      title: H.metaTitle,
      desc: H.metaDesc,
      keywords: H.keywords,
      schema: [orgNode(), webPage("WebPage", file, H.metaTitle, H.metaDesc), faqNode(H.faq)],
    }) +
    "\n" +
    `${header("home")}
  <main>
${pageHero({
  eyebrow: esc(H.eyebrow),
  title: esc(H.h1),
  text: esc(H.text),
  buttons: [["btn--primary", "contact.html", "Talk to Us →"], ["btn--ghost", "work.html", "See Our Work →"]],
  motion: "home",
  motionLabel: "Animated illustration of what Kaizen Infotech builds",
})}

${ticker()}

${cardSection(H.whatWeBuild.title, services.map((s) => ({ ...serviceItem(s), more: "Know More" })), false, { eyebrow: H.whatWeBuild.eyebrow, intro: H.whatWeBuild.text, button: H.whatWeBuild.button, attr: "data-wwb" })}

${workShowcase(cases, { title: H.work.title, intro: H.work.text, clients: true })}

${cardScroller(H.products.title, products.map((p) => ({ ...productItem(p), id: null })), { compact: true, eyebrow: H.products.eyebrow, intro: H.products.text, button: ["Explore All Products →", "products.html"] })}

${featureGrid(H.sectors.title, C.SECTORS.map((x) => [x.icon, x.short, x.brief]), false, { light: true, eyebrow: H.sectors.eyebrow, intro: H.sectors.text })}

${steps("How We Work", H.steps, true, { scroll: true })}

${featureGrid(H.why.title, H.why.items, false, { eyebrow: H.why.eyebrow, intro: H.why.text, button: ["Our Story →", "about.html"] })}

${faqSection(H.faq, { dark: true })}

${cta(H.cta, { primary: ["Talk to Us", "contact.html"], secondary: ["All Products", "products.html"] })}
  </main>
${footer()}`
  );
}

function about() {
  const A = C.ABOUT;
  const file = "about.html";
  return (
    head({
      file,
      title: A.metaTitle,
      desc: A.metaDesc,
      keywords: A.keywords,
      schema: [orgNode(), webPage("AboutPage", file, A.metaTitle, A.metaDesc), faqNode(A.faq), breadcrumbNode([["About Us", file]])],
    }) +
    "\n" +
    `${header("about")}
  <main>
${pageHero({ crumb: ["Company", null], current: "About Us", eyebrow: esc(A.eyebrow), title: esc(A.h1), text: esc(A.text), motion: "about", motionLabel: "Animated portraits of our team and what we stand for" })}

${visionMission(A.vision, A.mission)}

${teamPhoto(A.team)}

${steps(A.journey.title, A.journey.items, true)}

${overviewBand(A.culture.title, A.culture.paras, false)}

${featureGrid(A.why.title, A.why.items, true)}

${techStrip([["users", "Teams"], ["gear", "Process"], ["shield", "Quality"], ["rocket", "Delivery"], ["chart", "Impact"]], "How We Deliver", true)}

${faqSection(A.faq, { title: "Frequently Asked Questions About Us", dark: true })}

${cta(A.cta)}
  </main>
${footer()}`
  );
}

function servicesPage() {
  const S = C.SERVICES_PAGE;
  const file = "services.html";
  return (
    head({
      file,
      title: S.metaTitle,
      desc: S.metaDesc,
      keywords: S.keywords,
      schema: [
        webPage("WebPage", file, S.metaTitle, S.metaDesc),
        ...services.map((s) => ({ "@type": "Service", "@id": pageUrl(s.file) + "#service", url: pageUrl(s.file), name: s.name, serviceType: s.name, description: s.metaDesc, provider: orgRef, areaServed: { "@type": "Country", name: "India" } })),
        faqNode(S.faq),
        breadcrumbNode([["Services", file]]),
      ],
    }) +
    "\n" +
    `${header("services")}
  <main>
${pageHero({
  current: "Services",
  eyebrow: esc(S.eyebrow),
  title: esc(S.h1),
  text: esc(S.text),
  buttons: [["btn--primary", "contact.html", "Tell Us What You Need"], ["btn--ghost", "products.html", "Our Products"]],
  motion: "services",
  motionLabel: "Animated illustration of our five services",
})}

${cardSection(S.build.title, services.map(serviceItem), true)}

${steps(S.stepsTitle, S.steps, false)}

${faqSection(S.faq, { title: "Services – Frequently Asked Questions", dark: true })}

${cta(S.cta, { title: S.ctaTitle, primary: ["Send Us a Message", "contact.html"], secondary: [`Call ${SITE.phone}`, `tel:${SITE.phoneHref}`] })}
  </main>
${footer()}`
  );
}

// Work: the case studies as a deck of cards. On wide, tall screens each card
// sticks under the header and the next one slides up over it (js/main.js
// shrinks and dims the covered card, staggers each card's content in and
// lights the side index). Elsewhere they are plain stacked cards.
// Each card has a static marker carrying its anchor, so #slug links land on
// the card's resting place without any script.
function caseDeck(title, intro, items) {
  const cards = items
    .map((p, i) => {
      const facts = [["Platform", p.platform], ["Scale", p.scale]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
      return `        <span class="cd__mark" id="${p.slug}" style="--i:${i}"></span>
        <article class="cd cd--${i % 2 ? "light" : "dark"}" style="--i:${i}" data-cd aria-labelledby="cd-${p.slug}">
          <div class="cd__inner">
            <div class="cd__body">
              <div class="cd__meta"><span class="cd__tag">${esc(p.sector)}</span><span class="cd__place">${esc(p.place)}</span></div>
              <h3 class="cd__title" id="cd-${p.slug}"><a href="${p.file}">${esc(p.name)}</a></h3>
              <p class="cd__client">${esc(p.client)}</p>
              <p class="cd__text">${esc(p.summary)}.</p>
              <dl class="cd__facts">${facts}</dl>
              <ul class="cd__chips" aria-label="Highlights">${p.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
              <a class="cd__cta" href="${p.file}" aria-label="Read the ${esc(p.name)} case study"><span>Read Case Study</span><span class="cd__arrow" aria-hidden="true">→</span></a>
            </div>
            <a class="cd__media" href="${p.file}" tabindex="-1" aria-hidden="true">
              <img src="${p.photo}" alt="" width="622" height="563" loading="${i < 2 ? "eager" : "lazy"}" decoding="async" />
            </a>
          </div>
        </article>`;
    })
    .join("\n");
  const index = items.map((p, i) => `          <li><a href="#${p.slug}" data-cd-link="${i}">${esc(p.name)}</a></li>`).join("\n");
  return `  <section class="section cdeck" data-cdeck aria-labelledby="cdeck-title">
    <div class="container cdeck__head">
      <p class="eyebrow" style="text-align:center">Case Studies</p>
      <h2 class="section-title section-title--center" id="cdeck-title">${esc(title)}</h2>
      <p class="lead section-intro section-intro--center">${esc(intro)}</p>
    </div>
    <div class="container cdeck__wrap">
      <nav class="cdeck__index" aria-label="Case studies on this page">
        <ol>
${index}
        </ol>
      </nav>
      <div class="cdeck__list">
${cards}
      </div>
    </div>
  </section>`;
}

// Home "Our Work": an interactive project index. Every project gets its own row
// (number, name, sector); the big stage beside the list shows the project in
// focus — its drawn element, what we built, the highlights. Scrolling walks
// through the projects: the index pins and each scroll step highlights the next
// one (js/main.js). Small screens: each row is its own card.
function workShowcase(rows, { title, intro, clients } = {}) {
  // the project photo where there is one (transparent, so it sits on the light panel), else its drawing
  const art = (r, cls) => (r.photo ? `<img class="${cls}" src="${r.photo}" alt="${esc(r.photoAlt || "")}" width="622" height="563" loading="lazy" decoding="async" />` : IL.illusSVG(IL.loadIllus(r.illus)));
  const chipSpans = (r) => r.chips.map((c) => `<span>${esc(c)}</span>`).join("");
  const items = rows
    .map(
      (r, i) => `        <li class="wi${i === 0 ? " is-active" : ""}" data-wi="${i}">
          <a class="wi__link" href="${r.file}">
            <span class="wi__main">
              <span class="wi__head"><span class="wi__name">${esc(r.name)}</span><span class="wi__tag">${esc(r.sector)}</span></span>
              <span class="wi__more">
                <span class="wi__photo">${art(r, "wi__img")}</span>
                <span class="wi__text">${esc(r.summary)}</span>
                <span class="wi__chips" aria-label="Highlights">${chipSpans(r)}</span>
              </span>
            </span>
            <span class="wi__arrow" aria-hidden="true">→</span>
          </a>
        </li>`
    )
    .join("\n");
  const slides = rows
    .map(
      (r, i) => `          <figure class="ws__slide${i === 0 ? " is-active" : ""}" data-ws="${i}">
            <div class="ws__art">${art(r, "ws__img")}</div>
            <figcaption class="ws__cap">
              <span class="ws__tag">${esc(r.sector)}</span>
              <span class="ws__name">${esc(r.name)}</span>
              <span class="ws__text">${esc(r.summary)}</span>
              <span class="ws__chips">${chipSpans(r)}</span>
              <span class="ws__cta">Read Case Study <span aria-hidden="true">→</span></span>
            </figcaption>
          </figure>`
    )
    .join("\n");
  return `  <section class="section band-navy work-showcase">
    <div class="container" style="max-width:1250px">
      <div class="work-showcase__head">
        <div>
          <p class="eyebrow">Our Work</p>
          <h2 class="section-title">${esc(title)}</h2>
        </div>
        <p class="work-showcase__intro">${esc(intro)}</p>
        <a class="btn btn--ghost work-showcase__all" href="work.html">View All Work</a>
      </div>${clients ? `
      ${clientList("clients--glass")}` : ""}
      <div class="work-scroll" data-work-scroll>
      <div class="work-index" data-work-index>
        <div class="wi-rail" data-wi-rail>
        <ol class="work-index__list">
${items}
        </ol>
        </div>
        <div class="work-stage" aria-hidden="true">
${slides}
        </div>
      </div>
      </div>
    </div>
  </section>`;
}

function work() {
  const W = C.WORK;
  const file = "work.html";
  const inUse = W.inUse.map(([slug, text, scale]) => {
    const p = products.find((x) => x.slug === slug);
    return [p.icon, esc(p.name), esc(text), esc(scale || "View Product"), p.file];
  });
  return (
    head({
      file,
      title: W.metaTitle,
      desc: W.metaDesc,
      keywords: W.keywords,
      schema: [
        webPage("CollectionPage", file, W.metaTitle, W.metaDesc),
        { "@type": "ItemList", name: "Case studies", itemListElement: cases.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: pageUrl(p.file) })) },
        breadcrumbNode([["Our Work", file]]),
      ],
    }) +
    "\n" +
    `${header("work")}
  <main>
${pageHero({ current: "Our Work", eyebrow: esc(W.eyebrow), title: esc(W.h1), text: esc(W.text), motion: "work", motionLabel: "Animated illustration of our projects" })}

${caseDeck(W.title, W.intro, cases)}

${rowList(W.inUseTitle, inUse).replace('<section class="section">', '<section class="section band-light">').replace('</h2>\n', `</h2>\n        <p class="lead section-intro">${esc(W.inUseText)}</p>\n`)}

${clientsSection(W.clientsTitle)}

${cta("Have a project in mind? We would love to add it to this list.")}
  </main>
${footer()}`
  );
}

// Case study: hero with the project's drawing and key facts, then the document's
// four chapters beside a sticky contents list (js/main.js marks the one in view).
const CHAPTERS = [["about", "About the Project"], ["why", "Why This Was Needed"], ["built", "What Kaizen Infotech Built"], ["results", "Results and Recognition"]];
const caseItem = (p) => ({ more: "Read Case Study", href: p.file, title: esc(p.name), illus: p.illus, desc: p.summary + ".", bullets: [p.place] });
function caseStudyPage(p) {
  const at = cases.indexOf(p);
  const others = [1, 2, 3].map((d) => cases[(at + d) % cases.length]); // the next three, so every case study is linked
  const facts = [["Client", p.client], ["Location", p.place], ["Platform", p.platform], ["Scale", p.scale]];
  const chapters = CHAPTERS.map(
    ([id, title]) => `        <section class="cs__ch${id === "results" ? " cs__ch--results" : ""}" id="${id}" aria-labelledby="${id}-title">
          <h2 class="cs__title" id="${id}-title">${esc(title)}</h2>
          ${p[id].map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
        </section>`
  ).join("\n");
  return (
    head({
      file: p.file,
      title: p.metaTitle,
      desc: p.metaDesc,
      keywords: p.keywords,
      schema: [
        webPage("WebPage", p.file, p.metaTitle, p.metaDesc),
        {
          "@type": "Article",
          "@id": pageUrl(p.file) + "#case-study",
          headline: p.title,
          alternativeHeadline: p.tagline,
          description: p.metaDesc,
          articleSection: "Case Studies",
          keywords: p.keywords.join(", "),
          about: { "@type": "Organization", name: p.client },
          image: SITE.url + p.photo,
          inLanguage: "en-IN",
          mainEntityOfPage: pageUrl(p.file),
          author: orgRef,
          publisher: orgRef,
        },
        breadcrumbNode([["Our Work", "work.html"], [p.name, p.file]]),
      ],
    }) +
    "\n" +
    `${header("work")}
  <main>
    <div class="container">
      <p class="breadcrumb"><a class="light" href="work.html">Our Work /</a> <span class="current">${esc(p.name)}</span></p>
    </div>

    <section class="container hero cs-hero">
      <div class="hero__art cs-hero__photo"><img src="${p.photo}" alt="${esc(p.photoAlt)}" width="622" height="563" fetchpriority="high" decoding="async" /></div>
      <div>
        <p class="eyebrow">Kaizen Infotech Case Study · ${esc(p.sector)}</p>
        <h1 class="hero__title">${esc(p.title)}</h1>
        <p class="hero__tagline">${esc(p.tagline)}</p>
        <dl class="cs-facts">
${facts.map(([k, v]) => `          <div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("\n")}
        </dl>
      </div>
    </section>

  <section class="section cs">
    <div class="container cs__grid">
      <nav class="cs__nav" aria-label="In this case study">
        <p class="cs__nav-title">In this case study</p>
        <ol>
${CHAPTERS.map(([id, title]) => `          <li><a href="#${id}">${esc(title)}</a></li>`).join("\n")}
        </ol>
        <a class="cs__back" href="work.html"><span aria-hidden="true">←</span> All case studies</a>
      </nav>
      <article class="cs__body">
${chapters}
      </article>
    </div>
  </section>

${cardSection("More Case Studies", others.map(caseItem), true)}

${cta(`Building something like ${p.name}? Tell us what you need – we will tell you honestly if we can help, and how.`, { title: "Have a Project in Mind?", primary: ["Talk to Us", "contact.html"], secondary: ["All Case Studies", "work.html"] })}
  </main>
${footer()}`
  );
}

/* Blog: built only when C.BLOG.posts has real posts (content.js). Thumbnails
   are photos (16:9, 1200×675 recommended, JPEG/WebP under ~200 KB). */
function cardPhoto(img, alt) {
  return `<div class="card__media card__media--photo">
            <img class="card__photo" src="${img}" alt="${alt}" width="1200" height="675" loading="lazy" decoding="async" />
          </div>`;
}

function blog() {
  const B = C.BLOG;
  const file = "blog.html";
  const posts = B.posts
    .map(
      (p) => `        <a class="card card--post" href="${p.href}">
          ${cardPhoto(p.img, esc(p.alt))}
          <div class="card__body">
            <span class="tag">${esc(p.tag)}</span>
            <h2 class="card__title">${esc(p.title)}</h2>
            <p class="card__desc">${esc(p.text)}</p>
            <span class="card__more">Read More</span>
          </div>
        </a>`
    )
    .join("\n");
  return (
    head({ file, title: B.metaTitle, desc: B.metaDesc, keywords: B.keywords, schema: [webPage("Blog", file, B.metaTitle, B.metaDesc), breadcrumbNode([["Blog", file]])] }) +
    "\n" +
    `${header("blog")}
  <main>
${pageHero({ current: "Blog", title: "From the Blog", text: "Ideas, notes, and updates from the Kaizen Infotech Solutions Pvt. Ltd. team on custom software, automation, and building products for Indian businesses.", motion: "blog", motionLabel: "Animated illustration of our blog topics" })}

    <section class="section">
      <div class="container" style="max-width:1250px">
        <div class="card-grid">
${posts}
        </div>
      </div>
    </section>

${cta("Have a topic you'd like us to cover? Get in touch.")}
  </main>
${footer()}`
  );
}

// Careers application pop-up. Posts (multipart) to the OMS careers API
// (SITE.careersApi + "/apply"), protected by the OMS image captcha ("/captcha").
function applyDialog(roles) {
  return `  <dialog class="apply" id="apply" aria-labelledby="apply-title" data-api="${SITE.careersApi}" data-email="${SITE.careersEmail}">
    <div class="apply__panel">
      <button class="apply__close" type="button" data-apply-close aria-label="Close the application form"><span aria-hidden="true"></span></button>
      <form class="apply__form" novalidate data-apply-form>
        <p class="eyebrow">Careers</p>
        <h2 class="apply__title" id="apply-title">Apply to Kaizen</h2>
        <p class="apply__intro">Tell us a little about yourself and attach your resume. We read every application.</p>
        <div class="field">
          <label for="ap-name">Full Name</label>
          <input id="ap-name" name="fullName" type="text" autocomplete="name" maxlength="200" required />
          <p class="field__err" hidden></p>
        </div>
        <div class="apply__row">
          <div class="field">
            <label for="ap-email">Email Address</label>
            <input id="ap-email" name="email" type="email" autocomplete="email" maxlength="254" required />
            <p class="field__err" hidden></p>
          </div>
          <div class="field">
            <label for="ap-phone">Phone Number</label>
            <input id="ap-phone" name="phoneE164" type="tel" autocomplete="tel" placeholder="+91" maxlength="20" required />
            <p class="field__err" hidden></p>
          </div>
        </div>
        <div class="field">
          <label for="ap-location">Current City and Country</label>
          <input id="ap-location" name="location" type="text" autocomplete="address-level2" placeholder="e.g. Thane, India" maxlength="200" required />
          <p class="field__err" hidden></p>
        </div>
        <div class="field">
          <label for="ap-role">Role Applying For</label>
          <select id="ap-role" name="position" required>
            <option value="">Select a role</option>
${roles.map((r) => `            <option>${esc(r.title)}</option>`).join("\n")}
            <option value="General Application">Other / General Application</option>
          </select>
          <p class="field__err" hidden></p>
        </div>
        <div class="field">
          <span class="field__label" id="ap-resume-label">Resume</span>
          <label class="drop" for="ap-resume">
            <input id="ap-resume" name="resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" aria-labelledby="ap-resume-label" aria-describedby="ap-resume-help" required />
            <span class="drop__ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/></svg></span>
            <span class="drop__text" data-drop-text><strong>Choose a file</strong> or drag it here</span>
            <span class="drop__help" id="ap-resume-help">PDF, DOC or DOCX · up to 5 MB</span>
          </label>
          <p class="field__err" hidden></p>
        </div>
        <div class="apply__hp" aria-hidden="true">
          <label for="ap-website">Company website (leave blank)</label>
          <input id="ap-website" name="honeypot" type="text" tabindex="-1" autocomplete="off" />
        </div>
        <div class="field">
          <label for="ap-captcha">Verification</label>
          <div class="captcha">
            <div class="captcha__img"><img alt="Verification code: type the characters shown" data-captcha-img hidden /></div>
            <button class="captcha__new" type="button" data-captcha-new aria-label="Show a new code" title="New code"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/></svg></button>
            <input id="ap-captcha" name="captchaAnswer" type="text" placeholder="Type the code" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="12" required />
          </div>
          <input type="hidden" name="captchaToken" />
          <p class="field__err" hidden></p>
        </div>
        <p class="apply__status" role="alert" hidden></p>
        <button class="btn btn--primary apply__submit" type="submit">Submit Application</button>
        <p class="apply__fine">By applying you agree that we may store your details to consider you for this and future roles.</p>
      </form>
      <div class="apply__done" hidden>
        <span class="apply__tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
        <h2 class="apply__title" tabindex="-1">Application received</h2>
        <p>Thank you for applying. Our team will review your resume and get back to you if your profile is a match.</p>
        <button class="btn btn--primary" type="button" data-apply-close>Close</button>
      </div>
    </div>
  </dialog>`;
}

function careers() {
  const K = C.CAREERS;
  const file = "careers.html";
  const location = `${SITE.address.locality}, ${SITE.address.region}`;
  const rows = K.roles.map((r) => [r.icon, esc(r.title), `${r.team} · ${location} · Work from office`, "Apply", mailto(SITE.careersEmail, `${r.title} Application`)]);
  const list = (items) => `<ul>${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const details = K.roles.map((r) => [
    r.title,
    `<p>${esc(r.overview)}</p><h3 class="role__h">What you will do</h3>${list(r.do)}<h3 class="role__h">What we are looking for</h3>${list(r.want)}<p><button class="btn btn--primary" type="button" data-apply="${esc(r.title)}">Apply Now</button></p><p>Or ${esc(r.apply.charAt(0).toLowerCase() + r.apply.slice(1))} to <a href="${mailto(SITE.careersEmail, `${r.title} Application`)}">${SITE.careersEmail}</a> with the subject “${esc(r.title)} Application”.</p>`,
  ]);
  // "Apply" rows open the application pop-up (js/main.js); the mailto stays as the no-JS fallback
  let openings = rowList("Open Positions", rows).replace('<section class="section">', '<section class="section" id="open-positions">');
  K.roles.forEach((r) => {
    openings = openings.replace(`<a class="row-card" href="${mailto(SITE.careersEmail, `${r.title} Application`)}">`, (m) => m.replace("<a ", `<a data-apply="${esc(r.title)}" `));
  });
  const jobs = K.roles.map((r) => ({
    "@type": "JobPosting",
    title: r.title,
    description: `<p>${r.overview}</p><p>What you will do:</p><ul>${r.do.map((t) => `<li>${t}</li>`).join("")}</ul><p>What we are looking for:</p><ul>${r.want.map((t) => `<li>${t}</li>`).join("")}</ul>`,
    datePosted: K.datePosted,
    hiringOrganization: { "@type": "Organization", name: SITE.name, sameAs: SITE.url, logo: LOGO },
    jobLocation: { "@type": "Place", address: postalAddress() },
    directApply: false,
  }));
  return (
    head({ file, title: K.metaTitle, desc: K.metaDesc, keywords: K.keywords, schema: [webPage("WebPage", file, K.metaTitle, K.metaDesc), ...jobs, breadcrumbNode([["Careers", file]])] }) +
    "\n" +
    `${header("careers")}
  <main>
${pageHero({ current: "Careers", eyebrow: esc(K.eyebrow), title: esc(K.h1), text: esc(K.text), buttons: [["btn--primary", "#open-positions", "See Open Positions"], ["btn--ghost", mailto(SITE.careersEmail), "Email Your Resume"]], motion: "careers", motionLabel: "Animated illustration of our open roles" })}

${overviewBand("Life at Kaizen", K.life)}

${openings}

${faqSection(details, { title: "About the Roles", html: true, cls: "faq--roles" })}

${checklist(K.cultureTitle, K.culture)}

${cta(K.cta, { title: "Don't See Your Role?", primary: ["Email Your Resume", mailto(SITE.careersEmail)], secondary: ["About Us", "about.html"] })}
  </main>
${applyDialog(K.roles)}
${footer()}`
  );
}

function contact() {
  const K = C.CONTACT;
  const file = "contact.html";
  const social = SITE.social.map(([n, u]) => `<a href="${u}" rel="noopener" target="_blank">${n}</a>`).join(" · ");
  return (
    head({
      file,
      title: K.metaTitle,
      desc: K.metaDesc,
      keywords: K.keywords,
      schema: [
        webPage("ContactPage", file, K.metaTitle, K.metaDesc),
        {
          "@type": "LocalBusiness",
          "@id": SITE.url + "#localbusiness",
          name: SITE.name,
          url: SITE.url,
          image: LOGO,
          logo: LOGO,
          email: SITE.email,
          telephone: SITE.phone,
          address: postalAddress(),
          hasMap: SITE.maps,
          areaServed: { "@type": "Country", name: "India" },
          parentOrganization: orgRef,
          sameAs: SITE.social.map(([, u]) => u),
        },
        breadcrumbNode([["Contact", file]]),
      ],
    }) +
    "\n" +
    `${header("contact")}
  <main>
${pageHero({ current: "Contact", eyebrow: esc(K.eyebrow), title: esc(K.h1), text: esc(K.text), motion: "contact", motionLabel: "Animated illustration of ways to reach us" })}

    <section class="section--tight">
      <div class="container contact-grid">
        <form data-contact-form data-email="${SITE.email}" novalidate>
          <div class="field">
            <label for="name">Full Name</label>
            <input id="name" name="name" type="text" placeholder="Your full name" autocomplete="name" required />
          </div>
          <div class="field">
            <label for="company">Company / Organisation Name <span class="field__opt">(optional)</span></label>
            <input id="company" name="company" type="text" placeholder="Your company or organisation" autocomplete="organization" />
          </div>
          <div class="field">
            <label for="phone">Phone Number</label>
            <input id="phone" name="phone" type="tel" placeholder="+91" autocomplete="tel" required />
          </div>
          <div class="field">
            <label for="email">Email Address</label>
            <input id="email" name="email" type="email" placeholder="you@company.com" autocomplete="email" required />
          </div>
          <div class="field">
            <label for="topic">What are you looking for?</label>
            <select id="topic" name="topic">
${K.topics.map((t) => `              <option>${esc(t)}</option>`).join("\n")}
            </select>
          </div>
          <div class="field">
            <label for="message">Tell us about your requirement</label>
            <textarea id="message" name="message" rows="5" placeholder="What would you like to build or improve?" required></textarea>
          </div>
          <button class="btn btn--primary" type="submit">Send Message</button>
          <p class="form-note" hidden role="status" style="margin-top:16px;color:var(--blue);font-size:0.95rem"></p>
        </form>

        <aside>
          <h2 class="section-title" style="font-size:1.5rem">Reach Us Directly</h2>
          <ul class="info-list">
            <li><div class="info-ic">${picon("mail")}</div><div><span class="k">Email</span><a href="mailto:${SITE.email}">${SITE.email.replace("@", "<wbr>@")}</a></div></li>
            <li><div class="info-ic">${picon("mobile")}</div><div><span class="k">Phone</span><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></div></li>
            <li><div class="info-ic">${picon("pin")}</div><div><span class="k">Office</span><span>${esc(SITE.name)}<br />${esc(SITE.addressLine)}</span><a href="${SITE.maps}" rel="noopener" target="_blank">View on Google Maps</a></div></li>
            <li><div class="info-ic">${picon("globe")}</div><div><span class="k">Follow Us</span><span>${social}</span></div></li>
          </ul>
        </aside>
      </div>
    </section>
  </main>
${footer()}`
  );
}

/* =====================================================================
   Write
   ===================================================================== */
const pages = {
  "index.html": home(),
  "about.html": about(),
  "products.html": productsPage(),
  "services.html": servicesPage(),
  "work.html": work(),
  ...(hasBlog ? { "blog.html": blog() } : {}),
  "careers.html": careers(),
  "contact.html": contact(),
};
products.forEach((p) => (pages[p.file] = productPage(p)));
cases.forEach((p) => (pages[p.file] = caseStudyPage(p)));
services.forEach((s) => (pages[s.file] = servicePage(s)));

// Internal page names → clean URLs, and assets made relative to the page's folder
function publish(file, html) {
  const route = ROUTES[file];
  const up = "../".repeat(route ? route.split("/").length : 0);
  return html
    .replace(/(href|src)="(?!https?:|mailto:|tel:|data:|#|\/)([^"#]+)(#[^"]*)?"/g, (m, attr, target, hash = "") => {
      if (!(target in ROUTES)) return `${attr}="${up}${target}${hash}"`;
      if (!pages[target]) throw new Error(`${file} links to ${target}, which is not built`);
      return `${attr}="${up + ROUTES[target] + hash || "./"}"`;
    })
    .replace(/srcset="([^"]*)"/g, (m, list) => `srcset="${list.replace(/(^|,\s*)(?!https?:|data:|\/)(\S+)/g, `$1${up}$2`)}"`) // each srcset candidate, like src
    .replace(/"ph":"assets\//g, `"ph":"${up}assets/`);
}

for (const [file, html] of Object.entries(pages)) {
  const out = path.join(OUT, ROUTES[file], "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, publish(file, html), "utf8");
  console.log("wrote", ("/" + ROUTES[file]).padEnd(44), `${html.length} bytes`);
}

// Search engines: every page in the sitemap, and robots.txt pointing at it
const today = new Date().toISOString().slice(0, 10);
const PRIORITY = { "index.html": "1.0", "products.html": "0.9", "services.html": "0.9" };
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages)
  .map((f) => `  <url><loc>${pageUrl(f)}</loc><lastmod>${today}</lastmod><priority>${PRIORITY[f] || (products.some((p) => p.file === f) || services.some((s) => s.file === f) ? "0.8" : "0.7")}</priority></url>`)
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(OUT, "sitemap.xml"), sitemap, "utf8");
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}sitemap.xml\n`, "utf8");

// Vercel: clean URLs without a trailing slash, and the old flat pages redirected
const moved = Object.keys(pages)
  .filter((f) => f !== "index.html" && !products.some((p) => p.file === f) && !cases.some((p) => p.file === f) && !services.some((s) => s.file === f))
  .map((f) => [`/${f}`, `/${ROUTES[f]}`]);
products.forEach((p) => p.legacy && moved.push([`/${p.legacy}.html`, `/${ROUTES[p.file]}`]));
// the former service pages: now the matching service page, or the product it describes
moved.push(
  ["/custom-software-development.html", "/services/custom-software-development"],
  ["/mobile-app-development.html", "/services/mobile-app-development"],
  ["/enterprise-web-portals.html", "/services/custom-software-development"],
  ["/event-management.html", "/products/kaizen-events"],
  ["/digital-marketing.html", "/services/digital-marketing"]
);
// pages taken down: back to the home page, not permanent, so they can return
const gone = ["/sectors", "/sectors.html", ...(hasBlog ? [] : ["/blog.html"])];
gone.forEach((g) => moved.push([g, "/"]));
const redirects = moved.map(([source, destination]) => ({ source, destination, permanent: !gone.includes(source) }));
fs.writeFileSync(path.join(OUT, "vercel.json"), JSON.stringify({ trailingSlash: false, redirects }, null, 2) + "\n", "utf8");
console.log(`\n${Object.keys(pages).length} pages built, plus sitemap.xml, robots.txt and vercel.json.`);

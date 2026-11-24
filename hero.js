/* =====================================================================
   Kaizen Infotech — hero motion graphics: which elements each page shows

   Every main page's hero runs a particle animation (js/hero-motion.js):
   dots fly in and form an element (pixelated), tighten into its crisp
   line drawing (clear), then disperse and re-form as the next element —
   an endless flow. Each page's elements depict that page.

   Element sources (all in the illus.js primitive format):
     card:<key>   illustrations/<key>.js        (720×540 card illustrations)
     icon:<key>   illustrations/icons/<key>.js  (96×96 icon elements)
     photo:<file> assets/team/<file> — a team member: the dots form a
                  halftone of the photo, then the real photo fades in
                  inside a ring that draws itself (640×640 square crop)

   Captions: title + sub, shown while an element is clear.
   ===================================================================== */
const IL = require("./illus.js");
const C = require("./content.js");

function load(src) {
  const [kind, a] = src.split(":");
  if (kind === "card") return IL.loadIllus(a);
  if (kind === "icon") return IL.loadIllus(`icons/${a}`);
  throw new Error(`unknown hero element "${src}"`);
}

const E = (src, t, s) => ({ src, t, s });

// the seven products, shared by Home and Products
const PRODUCT_SET = C.PRODUCTS.map((p) => E(`card:${p.illus}`, p.card, p.tagline));

const SERVICE_CAPS = ["Performance, security, maintainability", "Android and iOS", "Approvals, follow-ups, data entry, reports", "Reliability, security, audit trails", "Your existing tools in one workflow", "From concept to a scalable product"];

const SETS = {
  home: [
    E("card:software", "Your Vision, Our Code", "Custom software development company in India"),
    ...C.PRODUCTS.map((p) => E(`card:${p.illus}`, p.card, p.oneLine)),
    E("icon:users", "3 Lakh+ Active Users", "15+ years · 25+ projects"),
  ],
  about: [
    E("photo:pranav-rao.jpg", "Pranav Rao", "Director"),
    E("photo:dhini-sathyaneshan.jpg", "Dhini Sathyaneshan", "HR"),
    E("photo:mukesh-dhole.jpg", "Mukesh Dhole", "Senior Software Developer"),
    E("icon:gear", "Software That Fits You", "No forced workflows, no generic modules"),
    E("icon:shield", "Government-Grade Code", "Data integrity, audit trails, reliability"),
    E("icon:rocket", "Seven Products of Our Own", "Deployed and actively used"),
    E("icon:users", "Support After Go-Live", "We maintain the software we build"),
  ],
  products: PRODUCT_SET,
  services: C.SERVICES_PAGE.build.items.map(([, name, , , illus], i) => E(`card:${illus}`, name, SERVICE_CAPS[i])),
  sectors: C.SECTORS.map((x) => E(`card:${x.illus}`, x.title, x.brief)),
  work: C.PROJECTS.map((p) => E(`card:${p.illus}`, p.name, p.sector)),
  blog: [
    E("icon:bulb", "Insights", "Ideas from our team"),
    E("icon:code", "Engineering", "How we build software"),
  ],
  careers: [
    E("icon:megaphone", "Digital Marketing Executive", "Work from office"),
    E("icon:chart", "Business Development Manager", "Work from office"),
    E("icon:users", "Relationship Manager", "Work from office"),
    E("icon:code", "Live Software From Month One", "Used by real users"),
    E("icon:bulb", "A Small Team", "Your growth is real"),
  ],
  contact: [
    E("icon:mail", "Email Us", C.SITE.email),
    E("icon:mobile", "Call Us", C.SITE.phone),
    E("icon:pin", "Visit Us", "Wagle Industrial Estate, Thane West, Maharashtra 400604"),
    E("icon:users", "Let's Build Something Together", "Tell us about your requirement"),
  ],
};

const r1 = (v) => (typeof v === "number" ? Math.round(v * 10) / 10 : Array.isArray(v) ? v.map(r1) : v);

// Compact JSON for one page: [{f:{w,h}, g:[{c, o, p}], t, s}] — a photo element
// carries ph (its image path) and no drawing groups
function heroData(page) {
  const set = SETS[page];
  if (!set) throw new Error(`no hero set for "${page}"`);
  return set.map((e) => {
    if (e.src.startsWith("photo:")) return { f: IL.FRAME, g: [], ph: `assets/team/${e.src.slice(6)}`, t: e.t, s: e.s };
    const d = load(e.src);
    return {
      f: d.frame || IL.FRAME,
      g: d.groups.map((g) => ({ c: g.color, o: g.only || 0, p: r1(g.prims) })),
      t: e.t,
      s: e.s,
    };
  });
}

module.exports = { SETS, heroData };

/* =====================================================================
   Kaizen Infotech — site copy and SEO data
   Source: "Kaizen Website Full Content - Updated.docx" (SEO + AEO + AI
   visibility revamp, November 2026). build.js renders this into the pages;
   edit the words here, not in the generated .html files. The seven products
   live in content-products.js.

   Plain text only (no HTML): build.js escapes everything it inserts.
   Dashes in the source (" - ") are written as en dashes (" – ").
   Every page has keywords: [primary, ...secondary] — tools/seo-check.js
   checks that each page uses them.

   No placeholder content: what the document leaves in [brackets] (impact
   figures, some client details) is left out until it is supplied.
   ===================================================================== */

const SITE = {
  name: "Kaizen Infotech Solutions Pvt. Ltd.",
  short: "Kaizen Infotech",
  url: "https://www.kaizeninfotech.com/", // canonical origin (with trailing slash)
  tagline: "Your Vision, Our Code.",
  email: "mayuresh.joshi@kaizeninfotech.com",
  careersEmail: "careers@kaizeninfotech.com",
  // OMS public careers API: GET → open roles, POST /{publicSlug}/apply → application (multipart)
  careersApi: "https://oms.kaizeninfotech.com/API/api/public/careers",
  phone: "+91 93724 30855",
  phoneHref: "+919372430855",
  address: {
    street: "Centrum Business Square, A 406, Road No. 16, Nehru Nagar, Wagle Industrial Estate",
    locality: "Thane West",
    region: "Maharashtra",
    postal: "400604",
    country: "IN",
  },
  maps: "https://share.google/4qGwhOovRaaMws0Kv",
  social: [
    ["LinkedIn", "https://in.linkedin.com/company/kaizen-infotech-solutions-pvt-ltd-"],
    ["Instagram", "https://www.instagram.com/kaizeninfotech/"],
    ["Facebook", "https://www.facebook.com/officialkaizeninfotech/"],
    ["X", "https://x.com/infotech_kaizen"],
  ],
  twitter: "@infotech_kaizen",
  clients: ["Rotary International", "Mumbai Port Trust", "Income Tax Department of India", "JITO", "MRPL", "Orion Gametes"],
};
SITE.addressLine = `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region} ${SITE.address.postal}`;

// Counters (Home: three; Work adds Products). [figure, label, detail]
const STATS = [
  ["15+", "Years", "Of enterprise software built for Indian businesses"],
  ["25+", "Projects", "Delivered across government, enterprise, healthcare, and hospitality"],
  ["3 Lakh+", "Users", "Active users across all deployed platforms"],
];
const WORK_STATS = [
  ["15+", "Years", "Of enterprise software built for Indian businesses"],
  ["25+", "Projects", "Delivered across government, healthcare, hospitality, transit, and enterprise"],
  ["7", "Products", "Industry-specific software products actively deployed"],
  ["3 Lakh+", "Users", "Active users across all deployed platforms"],
];

/* -------------------------------------------------------------- Products */
const PRODUCTS = require("./content-products.js");
const productBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);

const PRODUCTS_PAGE = {
  metaTitle: "Our Software Products | Kaizen Infotech Solutions Pvt. Ltd.",
  metaDesc: "Explore the seven software products built by Kaizen Infotech Solutions Pvt. Ltd.: OMS, Restaurant Chain Software, Agent Bandhu WhatsApp CRM, Kaizen Events, Automated Fare Collection, Clinic Management System, and Passenger Transport Platform. Ready-to-deploy. Built in India.",
  // the document gives this page no keywords: it ranks for the product set as a whole
  keywords: ["software products India", "business software products", "organisation management system", "restaurant chain software", "WhatsApp automation", "event registration", "automated fare collection", "clinic management system", "passenger transport platform"],
  eyebrow: "Business Software Products, Built in India",
  h1: "Software Products Built for Real Business Problems",
  text: "Every product Kaizen Infotech Solutions Pvt. Ltd. has built started because an organisation came to us with a problem that existing tools could not solve. We solved it once, built it properly, and made it available to everyone with the same problem.",
  gridTitle: "Seven Products. Seven Industries. One Team.",
  nav: { oms: "OMS", "restaurant-software": "Restaurant", "agent-bandhu": "Agent Bandhu", "kaizen-events": "Events", afc: "AFC", "clinic-management": "Clinic", "passenger-transport": "Transport" },
  cta: "Tell us which of our software products fits your organisation and we will show you a demo.",
};

/* --------------------------------------------------------------- Sectors */
const SECTORS_PAGE = {
  metaTitle: "Industries We Serve | Kaizen Infotech Solutions Pvt. Ltd.",
  metaDesc: "Kaizen Infotech Solutions Pvt. Ltd. builds enterprise software for government bodies, healthcare organisations, restaurant chains, transit operators, event organisers, and enterprises across India. 15+ years. 25+ projects delivered.",
  keywords: ["enterprise software company India sectors", "industries we serve", "government software", "healthcare software", "hospitality software", "transit software", "event software"],
  eyebrow: "Enterprise Software Company in India – Sectors We Serve",
  h1: "Industries We Understand Deeply",
  text: "Kaizen Infotech Solutions Pvt. Ltd. does not build generic software for every industry. We build software for industries we understand deeply – where we have delivered projects, solved real problems, and built products that are actively in use.",
  faq: [
    ["Which industries does Kaizen Infotech Solutions Pvt. Ltd. specialise in?", "We build software for government and public sector organisations, healthcare and clinic networks, restaurant and hospitality chains, transit and passenger transport operators, membership and event organisations, and enterprise businesses across sectors including real estate, manufacturing, and professional services."],
    ["Does Kaizen Infotech Solutions Pvt. Ltd. only work with large organisations?", "No. We work with organisations of different sizes – from single-doctor clinics and small restaurant chains to government departments and large transit operators. The right fit is about the complexity of the problem, not the size of the organisation."],
  ],
  cta: "Tell us about your sector and the problem you need solved. We will tell you honestly if we can help – and how.",
};
// id = anchor on the sectors page; short = home card; products = [label, product slug | page link]
const SECTORS = [
  {
    id: "government", short: "Government", title: "Government and Public Sector", icon: "bank", illus: "government",
    brief: "Audit trails, data integrity, and reliability under heavy concurrent usage.",
    paras: [
      "Software built for government must meet standards that most commercial software does not – audit trails on every action, data integrity at scale, compliance with regulatory requirements, and reliability under heavy concurrent usage.",
      "We have delivered government-facing software across multiple projects, and the same rigour carries into everything we build.",
    ],
    products: [["Automated Fare Collection (AFC)", "afc"], ["Organisation Management System", "oms"], ["Custom Government Software", "services.html#government-software"]],
    clients: ["Income Tax Department of India", "Mumbai Port Trust"],
  },
  {
    id: "healthcare", short: "Healthcare", title: "Healthcare and Clinics", icon: "health", illus: "clinic",
    brief: "Single clinics, multi-speciality setups, and multi-branch hospital networks.",
    paras: [
      "Healthcare organisations need software that handles patient data with precision – no errors in prescriptions, no lost lab reports, no billing discrepancies. The stakes are higher than in most industries.",
      "Our Clinic Management System is built for this environment – single clinics, multi-speciality setups, and multi-branch hospital networks.",
    ],
    products: [["Clinic Management System", "clinic-management"]],
  },
  {
    id: "hospitality", short: "Hospitality", title: "Hospitality and Food Service", icon: "dish", illus: "restaurant",
    brief: "Restaurant chains and food service businesses of all sizes.",
    paras: [
      "Restaurant chains and food service businesses operate on thin margins. Wastage, billing errors, and disconnected delivery channels directly hit profitability. Software in this sector needs to work fast, accurately, and across multiple outlets simultaneously.",
      "Our Restaurant Chain Management Software handles billing, inventory, kitchen display, delivery integration, and owner dashboards for chains of all sizes.",
    ],
    products: [["Restaurant Chain Management Software", "restaurant-software"]],
  },
  {
    id: "transit", short: "Transit", title: "Transit and Transportation", icon: "bus", illus: "transit",
    brief: "Metro, ropeway, bus and intercity transport operators.",
    paras: [
      "Transit operators manage high passenger volumes, complex fare structures, and infrastructure that cannot go down during operating hours. Software for this sector needs to be built for reliability first.",
      "We have built both a fare collection system for metro and ropeway operators and a passenger transport management platform for bus and intercity transport operators.",
    ],
    products: [["Automated Fare Collection (AFC)", "afc"], ["Passenger Transport Management Platform", "passenger-transport"]],
  },
  {
    id: "events", short: "Events", title: "Events and Membership Organisations", icon: "calendar", illus: "event",
    brief: "Membership organisations, conference teams, and professional associations.",
    paras: [
      "Membership organisations, conference teams, and professional associations need software that handles large numbers of registrations, payments, and on-the-day check-in without failure. The event's reputation depends on it.",
      "Kaizen Events has been used by Rotary International district events, JITO, and other large membership organisations across India.",
    ],
    products: [["Kaizen Events", "kaizen-events"]],
    clients: ["Rotary International", "JITO"],
  },
  {
    id: "enterprise", short: "Enterprise", title: "Enterprise and Corporate", icon: "office", illus: "oms",
    brief: "Real estate, manufacturing, professional services, and other enterprise sectors.",
    paras: [
      "Growing enterprises reach a point where disconnected tools – CRM here, HR there, finance in spreadsheets – create operational blind spots. The solution is not more tools. It is one integrated platform.",
      "Our Organisation Management System and custom enterprise software serve businesses across real estate, manufacturing, professional services, and other enterprise sectors.",
    ],
    products: [["Organisation Management System (OMS)", "oms"], ["Agent Bandhu", "agent-bandhu"], ["Custom Enterprise Software", "services.html#enterprise-web-applications"]],
  },
];

/* ------------------------------------------------------------------ Home */
const HOME = {
  metaTitle: "Custom Software Development Company in India | Kaizen Infotech Solutions Pvt. Ltd.",
  metaDesc: "Kaizen Infotech Solutions Pvt. Ltd. builds enterprise software, automation tools, and industry-specific products for Indian businesses. 15+ years. 25+ projects. 3 Lakh+ users. Your Vision, Our Code.",
  keywords: ["custom software development company India", "enterprise software India", "software company Mumbai", "business software solutions India"],
  eyebrow: "Custom Software Development Company in India",
  h1: "Your Vision, Our Code",
  text: "Kaizen Infotech Solutions Pvt. Ltd. builds software that solves real problems for real organisations – from restaurant chains and transit operators to government bodies, clinics, and growing enterprises.",
  whatWeBuild: {
    eyebrow: "What We Build",
    title: "Software That Fits Your Business – Not the Other Way Around",
    text: "We do not sell subscriptions to tools built for someone else. We build products and custom software around the exact way your business operates.",
    items: [
      ["Products", "products.html", "oms", "Ready-to-deploy platforms for specific industries – restaurants, transit, clinics, events, and more.", "Explore Products"],
      ["Custom Software", "services.html", "software", "Enterprise software designed and built from scratch around your team's exact requirements.", "Custom Software"],
      ["Automation", "services.html#business-process-automation", "marketing", "Workflows, follow-ups, reports, and alerts – automated so your team can focus on decisions.", "See Automation"],
    ],
  },
  products: {
    eyebrow: "Our Products",
    title: "Seven Products. Seven Industries. One Team.",
    text: "Every product we have built started as a real problem a real organisation asked us to solve.",
  },
  sectors: {
    eyebrow: "Sectors We Serve",
    title: "Industries We Understand Deeply",
    text: "Our software runs in environments where reliability is non-negotiable – government departments, hospital chains, transit operators, and enterprise businesses.",
  },
  work: {
    title: "Trusted by Organisations That Cannot Afford to Get It Wrong",
    text: "From the Income Tax Department of India to Rotary International District events to Mumbai Port Trust – our software runs where reliability is non-negotiable.",
  },
  why: {
    eyebrow: "Why Kaizen",
    title: "15+ Years of Building Software That Lasts",
    text: "We are a focused engineering team based in Maharashtra. We take a limited number of projects at a time so every client gets our full attention – from the first requirement discussion to go-live and beyond.",
    items: [
      ["shield", "Government-Grade Code", "Our code is written with data integrity, audit trails, and long-term reliability in mind."],
      ["users", "You Deal With the Builders", "Small team means you always deal with the people who actually built the product – not an account manager."],
      ["gear", "We Maintain What We Build", "Bug fixes, updates, and new features – our relationship does not end at go-live."],
    ],
  },
  // Home "How We Work" keeps its five step names; the words come from the project process
  steps: [
    ["bulb", "Understand", "We understand your business, your problem, and what the software needs to accomplish. No jargon, no assumptions."],
    ["pen", "Design", "We define exactly what will be built, the timeline, and the cost. Everything in writing. No ambiguity."],
    ["code", "Develop", "Iterative development with regular demos. You see progress, give feedback, and course-correct early."],
    ["rocket", "Deploy", "Thorough testing, data migration if needed, team training, and a smooth go-live."],
    ["users", "Support", "We maintain what we build. Bug fixes, updates, and new features – we are a call away."],
  ],
  faq: [
    ["What does Kaizen Infotech Solutions Pvt. Ltd. do?", "Kaizen Infotech Solutions Pvt. Ltd. is a custom software development company in India, based in Maharashtra. We build enterprise software, industry-specific products, and automation tools – business software solutions designed around the way Indian organisations work. In 15+ years we have delivered 25+ projects across government, enterprise, healthcare, and hospitality."],
    ["Where is Kaizen Infotech Solutions Pvt. Ltd. located?", `We are a software company near Mumbai. Our office is at ${SITE.addressLine}.`],
    ["What industries does Kaizen Infotech Solutions Pvt. Ltd. serve?", SECTORS_PAGE.faq[0][1]],
    ["What software products does Kaizen Infotech Solutions Pvt. Ltd. offer?", "We have built seven software products: Organisation Management System (OMS), Restaurant Chain Management Software, Agent Bandhu for WhatsApp automation, Kaizen Events, Automated Fare Collection (AFC), Clinic Management System, and Passenger Transport Management Platform."],
  ],
  cta: "Tell us what you need. Whether you have a detailed brief or just an idea, we will tell you honestly if we can help – and how.",
};

/* ----------------------------------------------------------------- About */
// Stats and client names are on Home; the document says not to repeat them here.
const ABOUT = {
  metaTitle: "About Us | Kaizen Infotech Solutions Pvt. Ltd. – 15+ Years of Enterprise Software",
  metaDesc: "Kaizen Infotech Solutions Pvt. Ltd. is a custom software development company with 15+ years of experience building enterprise software for Indian businesses. Trusted by government bodies, hospitals, transit operators, and enterprises across India.",
  keywords: ["software development company India", "enterprise software company India", "custom software development Mumbai", "about Kaizen Infotech"],
  eyebrow: "About Kaizen Infotech",
  h1: "Built on 15+ Years of Solving Real Problems",
  text: "Kaizen Infotech Solutions Pvt. Ltd. is a custom software development company in India, based in Thane near Mumbai, with 15+ years of experience as an enterprise software company for Indian businesses.",
  vision: {
    title: "Our Vision",
    lead: "A world where every organisation – regardless of size or sector – has access to software that fits the way it actually works, not software that forces it to work differently.",
    text: "We believe generic tools are a compromise. The right software is built around the specific problem, the specific team, and the specific way a business operates. That is what we are here to build.",
  },
  mission: {
    title: "Our Mission",
    lead: "To design and deliver enterprise software that creates measurable impact for Indian organisations – built from scratch, maintained with care, and held to the same standard of reliability we would expect from software we depend on ourselves.",
    text: "We do not build to spec and disappear. We build to last – and we stay involved long after go-live.",
  },
  journey: {
    title: "How We Got Here – and Where We Are",
    items: [
      ["bulb", "How It Started", "Kaizen Infotech Solutions Pvt. Ltd. was founded with a mission to build enterprise software that works for Indian businesses the way Indian businesses actually operate – not generic, not forced, not foreign."],
      ["shield", "First Government Deployment", "Our first major government project was a turning point. It proved we could build software that meets the reliability, audit, and accountability standards of public sector organisations – and we have been doing it ever since."],
      ["rocket", "Building Our Own Products", "We stopped just building for others. We identified gaps in specific industries and built our own software products – seven to date – deployed and actively used across government, healthcare, hospitality, transit, and events."],
      ["chart", "Where We Stand Today", "25+ projects delivered. 7 software products built and deployed. 3 lakh+ active users on our platforms. Clients across government, healthcare, hospitality, transit, and membership organisations across India."],
    ],
  },
  why: {
    title: "Why Clients Choose Us",
    items: [
      ["gear", "Software That Fits You", "We build software that fits your business – not the other way around. No forced workflows, no generic modules."],
      ["shield", "Government-Grade Code", "We have worked on government-grade projects. Our code is written with data integrity, audit trails, and long-term reliability in mind."],
      ["rocket", "Support After Go-Live", "We maintain the software we build. Our relationship does not end at go-live."],
      ["users", "You Deal With the Builders", "Small team means you always deal with the people who actually built the product – not an account manager."],
      ["pin", "Always Reachable", "We serve clients across India and are reachable when you need us."],
    ],
  },
  culture: {
    title: "How We Work",
    paras: [
      "We are a work-from-office team. Every engineer, designer, and manager works together in person – which means faster decisions, clearer communication, and better software.",
      "We hire people who want to learn by working on real, complex problems. If you join us, you will be working on live systems used by thousands of people from your first month.",
    ],
  },
  faq: [
    ["What is Kaizen Infotech Solutions Pvt. Ltd. trying to build?", "Our long-term goal is to make high-quality, purpose-built enterprise software accessible to every Indian organisation – government, healthcare, hospitality, transit, or enterprise. Software that fits the business, not the other way around."],
    ["Why does Kaizen Infotech Solutions Pvt. Ltd. not sell off-the-shelf software?", "Off-the-shelf software is built for the average organisation. We build for specific ones. When a business has a workflow, a compliance requirement, or an operational structure that generic tools cannot handle, that is where we come in."],
    ["How does Kaizen Infotech Solutions Pvt. Ltd. decide what to build?", "We start with real problems. Every product we have built – all seven of them – started because an organisation came to us with a problem that existing tools could not solve well. We built the solution, then made it available to every organisation with the same problem."],
    ["What does Kaizen Infotech Solutions Pvt. Ltd. look like to work with?", "We are a small, focused, work-from-office team. You deal directly with the people building your software. We take a limited number of projects at once so every engagement gets our full attention – from the first conversation to go-live and beyond."],
  ],
  cta: "Want to know how custom software development with our team works? Let's start a conversation.",
};

/* -------------------------------------------------------------- Services */
const SERVICES_PAGE = {
  metaTitle: "Custom Software Development Services | Kaizen Infotech Solutions Pvt. Ltd.",
  metaDesc: "Kaizen Infotech Solutions Pvt. Ltd. builds custom enterprise software, mobile applications, automation tools, and government-sector systems for Indian businesses. 15+ years. Project-based engagement. Maharashtra, India.",
  keywords: ["custom software development Mumbai India", "custom software development India", "enterprise software development India", "web application development Mumbai", "business automation software India"],
  eyebrow: "Custom Software Development in Mumbai, India",
  h1: "Custom Software Built Around Your Business",
  text: "Every organisation operates differently. The way you manage your team, track your work, and serve your customers is not exactly like anyone else's. So why should your software be generic? Kaizen Infotech Solutions Pvt. Ltd. designs and builds software from scratch based on how your business actually works. No compromises on features, no paying for modules you will never use.",
  build: {
    title: "What We Build",
    text: "Enterprise software development, web application development, and business automation software for organisations in Mumbai and across India.",
    // [icon, name, text, anchor, drawn element]
    items: [
      ["globe", "Enterprise Web Applications", "Full-stack web applications for internal operations, customer portals, and industry-specific workflows. Built for performance, security, and long-term maintainability.", "enterprise-web-applications", "web"],
      ["mobile", "Mobile Applications", "Android and iOS applications for field teams, customer-facing tools, and operational dashboards. Designed to work reliably in low-connectivity environments.", "mobile-applications", "mobile"],
      ["gear", "Business Process Automation", "Identify the repetitive tasks in your workflow – approvals, follow-ups, data entry, report generation – and automate them. Your team focuses on decisions, not manual work.", "business-process-automation", "software"],
      ["shield", "Government and Public Sector Software", "Software built to the reliability, security, and audit-trail standards required by government departments. We have delivered government-facing systems across multiple projects.", "government-software", "government"],
      ["database", "System Integration", "Connect your existing tools – accounting software, CRM, inventory systems, payment gateways – into a unified workflow. No more duplicate data entry across disconnected systems.", "system-integration", "hardware"],
      ["rocket", "Product Development", "Have an idea for a software product? We will take it from concept to a deployable, scalable product. We have built seven products of our own using the same process.", "product-development", "oms"],
    ],
  },
  stepsTitle: "How a Project Works With Us",
  steps: [
    ["bulb", "Discovery", "We understand your business, your problem, and what the software needs to accomplish. No jargon, no assumptions."],
    ["pen", "Scoping", "We define exactly what will be built, the timeline, and the cost. Everything in writing. No ambiguity."],
    ["code", "Build", "Iterative development with regular demos. You see progress, give feedback, and course-correct early."],
    ["rocket", "Launch", "Thorough testing, data migration if needed, team training, and a smooth go-live."],
    ["users", "Support", "We maintain what we build. Bug fixes, updates, and new features – we are a call away."],
  ],
  faq: [
    ["Does Kaizen Infotech Solutions Pvt. Ltd. build software from scratch or customise existing platforms?", "We primarily build custom software from scratch, designed around your specific requirements. We also integrate and extend existing platforms where that is the right solution."],
    ["How long does a custom software project take?", "A focused internal tool may take 6 to 10 weeks. A full enterprise platform with multiple modules typically takes 4 to 8 months. We define and agree on timelines before any work begins."],
    ["What is the engagement model?", "We work on a project basis with clearly defined scope, timeline, and cost agreed upfront. We also offer annual maintenance and support contracts for software we have built."],
    ["Does Kaizen Infotech Solutions Pvt. Ltd. work with government organisations?", "Yes. We have delivered software for government departments and public sector organisations. We understand the compliance, audit, and reliability requirements of public sector projects."],
  ],
  ctaTitle: "Tell Us What You Need",
  cta: `Email ${SITE.email} or call ${SITE.phone} – or send us a message and we will get back to you.`,
};

/* --------------------------------------------------------------- Contact */
const CONTACT = {
  metaTitle: "Contact Us | Kaizen Infotech Solutions Pvt. Ltd.",
  metaDesc: `Contact Kaizen Infotech Solutions Pvt. Ltd. for custom software development, product demos, and project discussions. Phone: ${SITE.phone}. Email: ${SITE.email}. Office: Centrum Business Square, Maharashtra.`,
  // the document gives this page no keywords: brand + location searches
  keywords: ["contact Kaizen Infotech", "custom software development", "product demo", "Thane West", "Maharashtra"],
  eyebrow: "Contact Kaizen Infotech",
  h1: "Let's Build Something Together",
  text: "Whether you have a detailed brief or just an idea, reach out to Kaizen Infotech Solutions Pvt. Ltd. and let's talk about custom software development or a product demo. We will tell you honestly if we can help – and how.",
  topics: ["Custom Software Development", "Product Demo", "General Enquiry", "Careers"],
};

/* --------------------------------------------------------------- Careers */
const CAREERS = {
  metaTitle: "Careers at Kaizen Infotech Solutions Pvt. Ltd. | Software Jobs in Maharashtra",
  metaDesc: "Join Kaizen Infotech Solutions Pvt. Ltd. We are hiring for Digital Marketing Executive, Business Development Manager, and Relationship Manager roles. Work from office. Real projects. Real growth.",
  // the document gives this page no keywords: job title + location searches
  keywords: ["software jobs in Maharashtra", "careers at Kaizen Infotech", "Digital Marketing Executive", "Business Development Manager", "Relationship Manager"],
  eyebrow: "Software Jobs in Maharashtra",
  h1: "Build Your Career at Kaizen Infotech Solutions Pvt. Ltd.",
  text: "We are a small, focused team. When you join us, you work on real software used by real organisations from your first week. No mock projects, no tutorial exercises.",
  life: ["We work from the office. You learn faster by working alongside senior engineers and product thinkers in person than you would anywhere else."],
  datePosted: "2026-10-30",
  roles: [
    {
      title: "Digital Marketing Executive",
      icon: "megaphone",
      team: "Marketing",
      overview: "Own our digital presence – social media, SEO, content, and paid campaigns. Work directly with the leadership team to build the Kaizen Infotech Solutions Pvt. Ltd. brand online.",
      do: [
        "Plan and execute content across LinkedIn, Instagram, Facebook, and X.",
        "Write SEO-optimised website content, product pages, and case studies.",
        "Manage Google and Meta paid campaigns.",
        "Track performance metrics and report on what is working.",
        "Coordinate with the design team on visual content.",
      ],
      want: [
        "1 to 3 years of digital marketing experience, preferably at a B2B technology company.",
        "Strong writing skills in English.",
        "Hands-on with Google Analytics, Meta Ads, and LinkedIn Campaign Manager.",
        "Basic SEO knowledge: keyword research, on-page optimisation, content structure.",
      ],
      apply: "Send your resume",
    },
    {
      title: "Business Development Manager",
      icon: "chart",
      team: "Sales",
      overview: "Grow our client base. Identify new opportunities, build relationships, and represent Kaizen Infotech Solutions Pvt. Ltd. in business conversations across government, enterprise, and hospitality sectors.",
      do: [
        "Identify and pursue new business across enterprise, government, and hospitality sectors.",
        "Conduct discovery calls, understand requirements, and coordinate with the technical team on proposals.",
        "Build and maintain a pipeline of qualified opportunities.",
        "Own the full sales cycle from first contact to signed agreement.",
      ],
      want: [
        "2 to 5 years of B2B sales or business development experience in software or IT services.",
        "Strong communication and presentation skills.",
        "Experience with enterprise or government clients is a plus.",
      ],
      apply: "Send your resume",
    },
    {
      title: "Relationship Manager",
      icon: "users",
      team: "Client Success",
      overview: "Own the post-delivery relationship with our clients. Be their primary point of contact after go-live – ensuring satisfaction, resolving issues quickly, and identifying growth opportunities.",
      do: [
        "Own account relationships across all active clients.",
        "Conduct regular check-ins, collect feedback, and ensure client satisfaction.",
        "Coordinate with the technical team to resolve issues and prioritise requests.",
        "Identify expansion opportunities within existing accounts.",
      ],
      want: [
        "1 to 3 years of account management or client servicing in software or IT.",
        "Strong interpersonal and communication skills.",
        "Comfortable managing multiple accounts simultaneously.",
      ],
      apply: "Send your resume",
    },
  ],
  cultureTitle: "What Working Here Looks Like",
  culture: [
    "Work from our office – you learn faster working alongside the team in person.",
    "Work on live software used by real users from your first month.",
    "Small team means your contributions are visible and your growth is real.",
    "Gain experience across multiple industries – healthcare, government, hospitality, transit, enterprise.",
  ],
  cta: `Send your resume to ${SITE.careersEmail} and tell us how you would like to contribute.`,
};

/* ------------------------------------------------------------------ Work */
const WORK = {
  metaTitle: "Our Work | Kaizen Infotech Solutions Pvt. Ltd. – 25+ Projects Delivered",
  metaDesc: "Explore the work of Kaizen Infotech Solutions Pvt. Ltd. 25+ enterprise software projects delivered across government, healthcare, hospitality, transit, and membership sectors. 15+ years. 3 Lakh+ users on our platforms.",
  // the document gives this page no keywords: portfolio searches
  keywords: ["enterprise software projects India", "software portfolio", "government software projects", "Kaizen Infotech work"],
  eyebrow: "Enterprise Software Projects Across India",
  h1: "25+ Projects. 7 Products. 15+ Years of Doing This.",
  text: "Kaizen Infotech Solutions Pvt. Ltd. has built software for government departments, hospital chains, restaurant chains, transit operators, membership organisations, and enterprises. Here is a cross-section of that work.",
  title: "Work by Sector",
  intro: "Government software projects, healthcare, transit, and events – a cross-section of our software portfolio.",
  inUseTitle: "Products Actively in Use",
  inUseText: "Beyond custom projects, our seven software products are deployed and actively used by organisations across India.",
  // [product slug, deployed for, scale (only where the document gives a figure)]
  inUse: [
    ["oms", "Enterprise businesses across real estate, manufacturing, and professional services"],
    ["restaurant-software", "Restaurant chains and multi-outlet food service businesses"],
    ["agent-bandhu", "Sales teams in real estate, education, insurance, and retail"],
    ["kaizen-events", "Rotary International, JITO, and membership organisations", "3 Lakh+ registrations"],
    ["afc", "Metro rail and ropeway transit operators"],
    ["clinic-management", "Single clinics and multi-branch healthcare organisations"],
    ["passenger-transport", "Public and private passenger transport operators"],
  ],
  clientsTitle: "Trusted by Organisations That Cannot Afford to Get It Wrong",
};

// Real projects from the document's Work page. Add impact: "…" to a project once
// the figure is confirmed, and new projects once a description is supplied.
const PROJECTS = [
  { name: "Income Tax Department of India", sector: "Government", illus: "government", text: "Custom software platform for internal operations.", chips: ["Custom software", "Internal operations"], link: ["Government Software", "sectors.html#government"] },
  { name: "Orion Gametes", sector: "Healthcare", illus: "clinic", text: "Clinic Management System deployment for a multi-location healthcare organisation.", chips: ["Clinic Management System", "Multi-location"], link: ["Clinic Management System", "clinic-management.html"] },
  { name: "Metro and Ropeway Fare Collection", sector: "Transit", illus: "transit", text: "Automated Fare Collection system for metro and ropeway operations.", chips: ["Unified ticketing", "QR validation", "Footfall tracking"], link: ["Automated Fare Collection", "afc.html"] },
  { name: "Passenger Transport Operations", sector: "Transport", illus: "transport", text: "Passenger Transport Management Platform deployment.", chips: ["Digital ticketing", "Driver app", "Fleet tracking"], link: ["Passenger Transport Platform", "passenger-transport.html"] },
  { name: "Rotary International", sector: "Membership", illus: "event", text: "Kaizen Events platform deployed for district-level conferences and membership events.", chips: ["Online registration", "Secure payments", "QR check-in"], link: ["Kaizen Events", "kaizen-events.html"] },
  { name: "JITO", sector: "Events", illus: "mobile", text: "Event registration and QR check-in for large membership gatherings.", chips: ["Event registration", "QR check-in"], link: ["Kaizen Events", "kaizen-events.html"] },
];

/* ------------------------------------------------------------------ Blog */
// The Blog page, its menu item and its footer link appear once there is a real
// post here: { title, text, tag, img, alt, href }. Thumbnails: 16:9, 1200×675.
const BLOG = {
  metaTitle: "Blog – Software, Automation and Product Insights | Kaizen Infotech Solutions Pvt. Ltd.",
  metaDesc: "Insights and updates from the Kaizen Infotech Solutions Pvt. Ltd. team on custom software, automation, and product development in India.",
  keywords: ["software development blog India"],
  posts: [],
};

module.exports = { SITE, STATS, WORK_STATS, HOME, ABOUT, SERVICES_PAGE, PRODUCTS_PAGE, PRODUCTS, productBySlug, SECTORS_PAGE, SECTORS, CONTACT, CAREERS, WORK, PROJECTS, BLOG };

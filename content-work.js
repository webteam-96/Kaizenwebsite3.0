/* Work page and case studies – from "Kaizen_Work_Page.docx" (November 2026).
   One entry per project, in the document's order; each becomes /work/<slug>.
   title, place, tagline, summary and the four chapters are the document's text
   (hyphen dashes set as en dashes). The other fields restate facts from the same
   text for cards, the facts list and search engines. photo: the project's
   screenshot composite (622×563, transparent), from the previous site build. */
const WORK_DOC = {
  "metaTitle": "Our Work | Kaizen Infotech Solutions - 100+ Software Projects Delivered Across India and Globally",
  "metaDesc": "Kaizen Infotech Solutions Pvt. Ltd. has built 100+ enterprise software solutions for government departments, port authorities, membership organisations, healthcare platforms, and global community networks across India and internationally – from Rotary Zones to the Income Tax Department of India."
};

const PROJECTS = [
  {
    "slug": "rotary-zones-4-8",
    "photo": "assets/work/rotary-zones-4-8.png",
    "photoAlt": "The RI Zones 4, 5, 6, 7 and 8 mobile app home screen with club finder and member search, beside photos of Rotary's End Polio Now drive and children at a community project",
    "name": "RI Zones 4, 5, 6, 7 and 8",
    "sector": "Membership",
    "illus": "web",
    "client": "Rotary International Zones 4, 5, 6, 7 and 8",
    "platform": "Mobile app and web portal (rizones45678.org)",
    "scale": "4,500+ clubs · 1.8 lakh Rotarians",
    "chips": [
      "Member directory",
      "Club websites",
      "Dues collection"
    ],
    "metaTitle": "RI Zones 4, 5, 6, 7 and 8 Digital Platform – Case Study | Kaizen Infotech Solutions Pvt. Ltd.",
    "metaDesc": "How Kaizen Infotech Solutions Pvt. Ltd. built rizones45678.org: one mobile app and web portal for 4,500+ Rotary clubs and 1.8 lakh Rotarians across India, Sri Lanka, and Nepal.",
    "keywords": [
      "Rotary digital platform",
      "Rotary club directory",
      "membership dues collection",
      "SEO-optimised club websites",
      "e-governance dashboard"
    ],
    "title": "RI Zones 4, 5, 6, 7 and 8 – rizones45678.org",
    "place": "India · Sri Lanka · Nepal",
    "tagline": "Building a single digital network for 4,500+ Rotary clubs and 1.8 lakh Rotarians across five Zones.",
    "summary": "Unified digital ecosystem connecting 1.8 lakh Rotarians across India, Sri Lanka, and Nepal",
    "about": [
      "Rotary International Zones 4, 5, 6, 7 and 8 represent one of the largest regional Rotary networks in Asia, covering thousands of clubs across India, Sri Lanka, and Nepal. The zones are structured across multiple Districts, each managing its own clubs, Rotarians, events, and governance records. Kaizen Infotech Solutions, based in Maharashtra, India, was engaged to design and build the official digital platform – deployed under a formal Rotary International licence – that would become the single operational hub for this entire network.",
      "The platform was delivered as both a mobile application and a full-featured web portal, branded as rizones45678.org, and serves as the authoritative digital record for all zone-level activities, memberships, governance, and communications."
    ],
    "why": [
      "Administering 4,500+ Rotary clubs and 1.8 lakh registered Rotarians across three countries through manual processes and fragmented spreadsheets created serious operational problems. Each club maintained its own membership records independently, with no mechanism for the Zone leadership to access real-time data, verify membership status, or view attendance and participation across Districts. Official visits by District Governors and Zone leadership were coordinated through email chains with no digital trail. Zone newsletters were distributed manually. Membership dues were collected without any automated system, leading to delays and inconsistencies. The absence of a unified platform meant that any communication – whether a circular, an event update, or a governance notice – had to be sent manually to thousands of contacts, with no way to confirm receipt or track engagement.",
      "Beyond internal operations, there was also a public visibility problem. Individual Rotary clubs had no standardised web presence, making it difficult for prospective members or the public to find accurate club information. This fragmented digital footprint was weakening the brand of Rotary across the region."
    ],
    "built": [
      "Kaizen Infotech developed a comprehensive digital ecosystem from the ground up, integrating mobile and web platforms into a single backend architecture. The core components of the platform include a centralised, searchable digital directory covering all 4,500+ clubs and 1.8 lakh members across Zones 4, 5, 6, 7 and 8, with advanced filter capabilities by District, club type, member name, and designation. A smart club finder allows Rotarians and the public to locate any club across India, Sri Lanka, and Nepal in seconds.",
      "The platform includes a full zone-level digital newsletter and mass communication system, replacing manual email distribution with targeted, role-based broadcasts. An awards and recognition management module tracks nominations, approvals, and announcements across Districts. Official visit scheduling and tracking enables District Governors and Zone leadership to manage, log, and report on official visits digitally, with automated attendance marking and participant records.",
      "Individual club websites – SEO-optimised and publicly accessible – were generated for each club in the network, all synced in real time to the central database to ensure consistent and accurate data. An e-governance dashboard provides Zone leadership with live reporting on club health, membership trends, and compliance metrics. Payment gateway integration automates membership dues collection, with instant confirmations and automated reminders for pending payments. WhatsApp and email notification systems keep all members, officers, and leadership informed in real time."
    ],
    "results": [
      "The platform connected all 1.8 lakh Rotarians across Zones 4, 5, 6, 7 and 8 on a single authenticated digital network for the first time in the zones' history. Administrative tasks that previously consumed significant staff time – attendance tracking, visit logging, dues collection, newsletter distribution – became fully automated. Zone leadership gained real-time visibility into club activity across all Districts in India, Sri Lanka, and Nepal, enabling faster governance decisions.",
      "The SEO-optimised individual club websites significantly improved the public digital presence of Rotary clubs across the region, making them discoverable through Google searches for the first time. The project was recognised at the Rotary India Membership Conclave as a model for digital transformation within Rotary International, and continues to operate as the official platform for all five Zones."
    ]
  },
  {
    "slug": "mumbai-port-trust-eseva",
    "photo": "assets/work/mumbai-port-trust-eseva.png",
    "photoAlt": "The MbPT eSeva mobile app with grievance redressal, vigilance complaints and vessel movement, beside photos of a container port and a cargo ship",
    "name": "MbPT eSeva",
    "sector": "Port Authority",
    "illus": "port",
    "client": "Mumbai Port Trust (MbPT)",
    "platform": "Web and mobile",
    "scale": "28,000 employees",
    "chips": [
      "Grievance redressal",
      "Pension management",
      "Vessel tracking"
    ],
    "metaTitle": "MbPT eSeva for Mumbai Port Trust – Case Study | Kaizen Infotech Solutions Pvt. Ltd.",
    "metaDesc": "MbPT eSeva by Kaizen Infotech Solutions Pvt. Ltd.: grievance redressal, pension management for 28,000 employees, vessel tracking, and pilot management for Mumbai Port Trust.",
    "keywords": [
      "Mumbai Port Trust digital platform",
      "grievance redressal system",
      "pension management system",
      "vessel tracking",
      "pilot management"
    ],
    "title": "MbPT eSeva – Mumbai Port Trust",
    "place": "Mumbai, Maharashtra, India",
    "tagline": "A unified digital services platform for citizen grievances, employee pensions, and real-time vessel operations.",
    "summary": "Citizen services, pension management, and vessel tracking platform for Mumbai Port Trust",
    "about": [
      "Mumbai Port Trust (MbPT) is one of India's oldest and most significant major port authorities, operating out of Mumbai, Maharashtra. With a workforce of over 28,000 employees and responsibility for managing vessel traffic, pilot operations, broker payments, and citizen grievance redressal, the port required a comprehensive digital platform to replace its largely manual administrative systems.",
      "Kaizen Infotech Solutions was appointed to design and develop MbPT eSeva – a multi-module digital platform accessible via web and mobile – that would centralise services for employees, management, vessel operators, and citizens into a single, secure system."
    ],
    "why": [
      "Mumbai Port Trust's operations spanned multiple departments with no shared digital infrastructure. Citizen grievances were filed through physical processes, with no structured tracking, escalation, or resolution visibility. Employees seeking information on their pension entitlements had to visit HR offices in person, with no self-service access to records or real-time notifications on payment status.",
      "Vessel tracking and pilot management relied on manual coordination, creating delays and errors in a high-stakes operational environment where timing directly affects shipping schedules and port revenue. Brokers waiting for payment releases had no digital mechanism to track approval status, leading to repeated follow-ups and administrative bottlenecks.",
      "The lack of mobile accessibility meant that employees across the port – many working in operational areas away from desktop terminals – could not access their own service records. For an organisation of this scale and strategic importance, the absence of an integrated digital platform was a significant operational liability."
    ],
    "built": [
      "Kaizen Infotech built MbPT eSeva as a multi-module platform with dedicated workflows for each operational area. The grievance redressal module allows citizens and employees to file complaints digitally, track resolution status in real time, receive automated updates at each stage, and escalate unresolved matters – replacing the previous paper-based process entirely.",
      "The pension management module gives all 28,000 MbPT employees instant access to their pension entitlements, payment schedules, and transaction history, with push notifications sent automatically at every payment milestone. This eliminated the need for in-person HR visits for routine pension queries.",
      "A real-time vessel tracking module displays live vessel positions, berth assignments, and arrival and departure schedules, integrated directly with Mumbai Port operations. The pilot management module digitalises pilot assignment, scheduling, and diary management in accordance with port regulations, ensuring every vessel movement is logged accurately and in real time.",
      "An instant payment release system for brokers and port staff – including advance payment capabilities – was integrated with the port's financial workflows, reducing approval times significantly. The entire platform is mobile-accessible, allowing employees across all departments and locations within Mumbai Port to use their service accounts from smartphones."
    ],
    "results": [
      "MbPT eSeva eliminated the manual paperwork that had characterised employee and citizen services at Mumbai Port Trust. All 28,000 employees gained self-service access to pension records with real-time payment notifications, reducing HR department workload substantially. Vessel tracking and pilot management moved to a fully digital workflow, improving operational accuracy and reducing coordination delays in one of India's busiest port environments.",
      "Citizens filing grievances received structured, trackable responses rather than waiting through opaque manual processes. Brokers benefited from transparent, real-time payment release status, reducing follow-up interactions with port administration. The platform established Mumbai Port Trust's first integrated digital service layer, covering citizen services, employee management, vessel operations, and financial processing in a single system."
    ]
  },
  {
    "slug": "mrpl-connect-seva",
    "photo": "assets/work/mrpl-connect-seva.png",
    "photoAlt": "The MRPL Connect and Seva mobile app showing the telephone directory, fuel and medical requests and a fuel balance, beside photos of the Mangalore refinery",
    "name": "MRPL Connect and Seva",
    "sector": "Public Sector",
    "illus": "oms",
    "client": "Mangalore Refinery and Petrochemicals Ltd. (MRPL), a subsidiary of ONGC",
    "platform": "Mobile app and web platform",
    "scale": "Refinery-wide, role-based",
    "chips": [
      "Fuel reimbursement",
      "Insurance claims",
      "Employee directory"
    ],
    "metaTitle": "MRPL Connect and Seva HR Platform – Case Study | Kaizen Infotech Solutions Pvt. Ltd.",
    "metaDesc": "MRPL Connect and Seva by Kaizen Infotech Solutions Pvt. Ltd.: a corporate mobile platform for HR services, fuel reimbursements, insurance claims, and communication at MRPL, Mangalore.",
    "keywords": [
      "HR mobile platform",
      "employee benefits platform",
      "insurance claim management",
      "fuel reimbursement",
      "public sector HR"
    ],
    "title": "MRPL Connect and Seva – Mangalore Refinery and Petrochemicals Ltd.",
    "place": "Mangalore, Karnataka, India",
    "tagline": "A corporate mobile platform digitising HR operations, employee benefits, and department communication for a major PSU.",
    "summary": "Corporate HR, benefits, and employee communication platform for a major public-sector refinery in Karnataka",
    "about": [
      "Mangalore Refinery and Petrochemicals Ltd. (MRPL), a subsidiary of ONGC, operates one of India's largest petroleum refineries in Mangalore, Karnataka. With a large employee base spread across the refinery campus and multiple operational divisions, MRPL needed a secure, centralised digital platform to streamline HR services, employee benefits, internal communication, and payment processing.",
      "Kaizen Infotech Solutions developed MRPL Connect and Seva – a corporate mobile application and web platform – to unify HR workflows, automate manual approval processes, and give employees real-time visibility into their entitlements and communications."
    ],
    "why": [
      "MRPL's HR operations were largely manual, with employees submitting physical applications for fuel reimbursements, insurance claims, and allowances. Each claim required multi-level approvals through paper-based processes, introducing delays of several days or weeks for routine employee entitlements. There was no digital mechanism for employees to track the status of their applications or receive notifications on approvals.",
      "Department-to-department communication within MRPL was fragmented, relying on email and notice boards with no centralised system for distributing circulars, announcements, or department-specific information securely. The employee directory was maintained in spreadsheets with no self-service access. Insurance claim management involved significant back-and-forth between employees, HR, and hospitals, with auto-approval letters generated manually and subject to delays.",
      "For a public-sector undertaking of MRPL's scale, these manual processes were a source of employee dissatisfaction, administrative inefficiency, and compliance risk."
    ],
    "built": [
      "Kaizen Infotech built MRPL Connect and Seva with a secure, role-based architecture designed for the operational environment of a large industrial organisation. The fuel reimbursement module uses QR-code-based verification with OTP authentication at each transaction point, enabling instant, tamper-proof processing of petrol reimbursements without any paperwork.",
      "A centralised communication hub replaced fragmented departmental email chains with a structured, role-based broadcast system – allowing HR, management, and department heads to send verified circulars, policy updates, and announcements to specific employee groups, with read-receipt tracking. The employee directory provides a searchable, up-to-date database of all staff, accessible to all employees from their mobile devices.",
      "The insurance claim management module automates the entire lifecycle of a claim: employees submit claims digitally with supporting documents, the system routes them through the appropriate approval chain, generates auto-formatted approval letters, and sends real-time notifications to the employee, HR team, and the concerned hospital at every stage. Delay alerts are triggered automatically if approvals breach defined timelines, ensuring accountability across the approval chain.",
      "All modules are integrated into a single mobile-first platform, accessible securely from employee smartphones within and outside the MRPL campus, with role-based access controls ensuring that sensitive data is only visible to authorised personnel."
    ],
    "results": [
      "MRPL Connect and Seva eliminated paper-based processing for fuel reimbursements, insurance claims, and allowances across the refinery. Employees received instant processing confirmations and real-time status updates on all their benefit applications – a significant improvement over the multi-day waits of the manual system. OTP-based QR verification secured every fuel transaction, eliminating the possibility of fraudulent claims.",
      "Department communication became centralised, structured, and trackable, replacing the previous informal system where circulars could go unread or be distributed inconsistently. Insurance claim approvals – previously a source of significant employee frustration – became faster, transparent, and auditable. The platform improved employee satisfaction measurably and reduced the administrative workload on MRPL's HR department substantially."
    ]
  },
  {
    "slug": "income-tax-aaykar-kutumb",
    "photo": "assets/work/income-tax-aaykar-kutumb.png",
    "photoAlt": "The Aaykar Kutumb mobile app menu with organisation, field stations and global search, beside a photo of Aayakar Bhavan and the Income Tax Department emblem",
    "name": "Aaykar Kutumb",
    "sector": "Government",
    "illus": "government",
    "client": "Income Tax Department of India",
    "platform": "Secure intranet on desktop, tablet and mobile",
    "scale": "50,000+ officers",
    "chips": [
      "Officer directory",
      "Circular search",
      "Role-based access"
    ],
    "metaTitle": "Aaykar Kutumb for the Income Tax Department – Case Study | Kaizen Infotech Solutions Pvt. Ltd.",
    "metaDesc": "Aaykar Kutumb by Kaizen Infotech Solutions Pvt. Ltd.: the secure intranet connecting 50,000+ Income Tax Officers across India with a live directory, circulars, and policy search.",
    "keywords": [
      "government intranet platform",
      "Income Tax Department intranet",
      "officer directory",
      "role-based access controls",
      "policy search"
    ],
    "title": "Aaykar Kutumb – Income Tax Department of India",
    "place": "Pan-India · New Delhi, India",
    "tagline": "A secure, centralised intranet platform that connected 50,000+ Income Tax Officers across India.",
    "summary": "Secure intranet platform connecting 50,000+ Income Tax Officers across India",
    "about": [
      "The Income Tax Department of India is one of the country's largest government organisations, with over 50,000 officers and staff deployed across hundreds of offices in every state and union territory. The department required a secure, national digital platform to centralise internal communication, digitise its knowledge base, and give officers instant access to the policies, circulars, and directory information they needed to function effectively.",
      "Kaizen Infotech Solutions developed Aaykar Kutumb – a secure, role-based internal platform – serving as the Income Tax Department's first centralised digital intranet connecting officers across the entire country."
    ],
    "why": [
      "Before Aaykar Kutumb, the Income Tax Department relied on printed manuals, physical circulars, and postal communication to distribute policy updates, procedural guidelines, and administrative notices to its officers across India. This created severe operational problems: information took days or weeks to reach field officers, printed manuals became outdated without any mechanism for instant revision, and junior officers in remote locations had no reliable way to access the latest department policies.",
      "Knowledge was siloed within individual offices, with no shared repository where officers could search for precedents, circulars, or departmental guidelines. Communication between headquarters and regional offices was slow and inconsistent. The costs of printing and distributing physical materials across 50,000+ officers nationwide were substantial and recurring. For a department responsible for administering India's tax system, this information gap was a direct operational risk."
    ],
    "built": [
      "Kaizen Infotech developed Aaykar Kutumb as a secure, role-based digital platform designed specifically for a large government organisation with strict data sensitivity requirements. The platform features a comprehensive digital directory listing all 50,000+ officers with their designations, postings, contact information, and reporting structures – instantly searchable and always current.",
      "A smart search engine allows officers to find any circular, policy, procedural guideline, or departmental notification in seconds, with full-text search across the entire document library. Real-time circular and policy update capabilities ensure that any new notification issued by the department is instantly available to all relevant officers nationwide, eliminating the delays inherent in physical distribution.",
      "Employee data management tools allow HR and administration to maintain accurate, up-to-date records across all postings. Multi-device accessibility ensures officers can use the platform from desktops, laptops, tablets, and smartphones – including when working in the field. Role-based access controls ensure that sensitive administrative data is accessible only to authorised personnel at the appropriate level.",
      "Built-in analytics dashboards give department leadership visibility into platform usage, information access patterns, and engagement metrics, helping identify areas where communication or knowledge gaps persist."
    ],
    "results": [
      "Aaykar Kutumb connected all 50,000+ Income Tax Officers across India on a single secure digital platform. Officers in every state – from metropolitan cities to district offices – gained instant access to department policies, circulars, and their colleagues' contact information, eliminating the information asymmetry that had characterised the department's previous manual system.",
      "Policy updates that previously took days or weeks to reach field officers became available nationally within minutes. The department eliminated a significant volume of recurring printing and postal distribution costs. Data accuracy improved substantially with centralised, editable records replacing distributed spreadsheets and physical files. The platform established a modern information infrastructure for one of India's largest government departments, with the architecture designed to support additional modules and capabilities as the department's digital journey evolves."
    ]
  },
  {
    "slug": "jito-world",
    "photo": "assets/work/jito-world.png",
    "photoAlt": "The JITO World mobile app showing JITO chapters across India on a map, beside the JITO USA and JITO Australia logos",
    "name": "JITO World",
    "sector": "Membership",
    "illus": "mobile",
    "client": "Jain International Trade Organisation (JITO)",
    "platform": "iOS, Android and web portal",
    "scale": "5 lakh+ members · 70 chapters",
    "chips": [
      "Member directory",
      "Chapter management",
      "Online dues"
    ],
    "metaTitle": "JITO World Global Member Platform – Case Study | Kaizen Infotech Solutions Pvt. Ltd.",
    "metaDesc": "JITO World by Kaizen Infotech Solutions Pvt. Ltd.: one mobile app and web portal for 5 lakh+ JITO members across 70 chapters in India, Australia, Dubai, and the USA.",
    "keywords": [
      "global member platform",
      "chapter management",
      "membership mobile apps",
      "event management",
      "digital payment integration"
    ],
    "title": "JITO World – Jain International Trade Organisation",
    "place": "India · Australia · Dubai · USA",
    "tagline": "A global digital platform serving 5 lakh+ JITO members across 70 chapters on four continents.",
    "summary": "Global member platform for 5 lakh+ JITO members across India, Australia, Dubai, and the USA",
    "about": [
      "The Jain International Trade Organisation (JITO) is one of India's most prominent business and community organisations, with over 5 lakh members spanning entrepreneurs, professionals, and community leaders across India, Australia, Dubai, and the United States. The organisation operates through a Parent Chapter, a Ladies Wing, and a Youth Wing, each managing their own membership, events, communications, and administration across 70 chapters worldwide.",
      "Kaizen Infotech Solutions was engaged to build a comprehensive global digital platform – delivered as both a mobile application and web portal – that would bring the entire JITO ecosystem onto a single connected infrastructure for the first time."
    ],
    "why": [
      "Managing 5 lakh members spread across 70 chapters in multiple countries through fragmented tools was creating significant operational strain for JITO's administration. Each chapter operated with its own records, communication channels, and event management processes, making it impossible for JITO's national and international leadership to have a consolidated view of membership, engagement, or organisational health.",
      "Member communication – including event invitations, newsletters, birthday greetings, anniversary acknowledgements, and administrative notices – was managed manually, consuming substantial staff time and producing inconsistent member experiences. Collecting membership dues digitally with proper reconciliation across chapters was not possible. The three wings – Parent Chapter, Ladies Wing, and Youth Wing – each had separate administrative processes with no coordination or data sharing between them.",
      "For a global organisation of JITO's stature, the absence of a unified digital infrastructure was limiting the organisation's ability to grow membership, improve engagement, and demonstrate the kind of modern, professional operations that its member base of business leaders expected."
    ],
    "built": [
      "Kaizen Infotech developed the JITO World platform as a scalable, multi-wing digital ecosystem supporting all three wings and 70 chapters simultaneously from a single backend. The platform features a global and regional member directory covering all 5 lakh+ members, with detailed profiles, business information, and wing affiliation – searchable by name, chapter, city, country, and professional domain.",
      "Chapter management tools give each of the 70 chapters full administrative control over their local member records, event calendars, and communications, while the JITO national leadership retains a consolidated, real-time view across the entire organisation. Event management with automated reminders, digital RSVPs, and post-event reporting replaced manual coordination processes for chapters conducting events across India and internationally.",
      "Automated communication workflows handle birthday greetings, anniversary messages, and scheduled newsletters – previously managed by hand – sending personalised, timely messages to all relevant members without staff intervention. Digital payment integration enables members to pay their dues online across all chapters, with automatic reconciliation against member records and payment confirmations.",
      "Role-based admin controls allow chapter presidents, wing secretaries, and national administrators to access only the data relevant to their responsibilities. All features are available on both iOS and Android mobile apps, as well as the web portal, ensuring accessibility for JITO members across India and in international chapters."
    ],
    "results": [
      "All 5 lakh+ JITO members were onboarded onto the platform, creating the organisation's first unified digital membership record spanning all wings and all 70 chapters globally. Chapter administration became significantly more efficient, with event management, communications, and dues collection automated across all locations – from Mumbai and Delhi to Sydney, Dubai, and New Jersey.",
      "Member engagement improved measurably, driven by consistent, automated personalised communication that was previously impossible at scale. JITO's national and international leadership gained real-time data visibility into chapter health, membership growth, and engagement across all wings. The platform positioned JITO as a digitally forward-looking organisation among its member base of Indian business leaders and entrepreneurs."
    ]
  },
  {
    "slug": "orion-gametes",
    "photo": "assets/work/orion-gametes.png",
    "photoAlt": "The Orion Gametes website on a desktop screen, with its Become a Sperm Donor and Make an Impact egg donor pages",
    "name": "Orion Gametes",
    "sector": "Healthcare",
    "illus": "clinic",
    "client": "A fertility clinic based in London",
    "platform": "Responsive web platform",
    "scale": "Built to UK HFEA requirements",
    "chips": [
      "Donor search",
      "Compliance checks",
      "Secure checkout"
    ],
    "metaTitle": "Orion Gametes Fertility Donor Platform, UK – Case Study | Kaizen Infotech Solutions Pvt. Ltd.",
    "metaDesc": "Orion Gametes by Kaizen Infotech Solutions Pvt. Ltd.: a verified, regulation-aware fertility donor search and compliance platform for a London clinic, built in India.",
    "keywords": [
      "fertility donor platform",
      "donor search engine",
      "HFEA compliance",
      "UK fertility clinic",
      "healthcare web platform"
    ],
    "title": "Orion Gametes – Fertility Donor Management Platform",
    "place": "London, United Kingdom",
    "tagline": "A verified, regulation-compliant donor marketplace for a fertility clinic operating under UK regulatory standards.",
    "summary": "Fertility donor search and compliance platform for a fertility clinic based in London, United Kingdom",
    "about": [
      "Orion Gametes is a fertility donor management platform built for a fertility clinic based in London, United Kingdom. The platform serves prospective parents and fertility clinics navigating the sensitive, regulated process of donor selection – a process that in the UK must comply with strict guidelines set by the Human Fertilisation and Embryology Authority (HFEA).",
      "Kaizen Infotech Solutions was engaged to design and develop the entire platform from scratch – delivering a marketplace-style web application that enables verified donor search, regulatory compliance tracking, and secure client-to-donor-category transactions entirely online. This marks one of Kaizen Infotech's international deployments, with the platform built in India and operated in the United Kingdom."
    ],
    "why": [
      "For prospective parents exploring fertility treatment in the United Kingdom, donor selection was a time-consuming, emotionally taxing process. There was no centralised digital platform where parents could search, filter, compare, and shortlist donors against their specific requirements while also verifying that donor data met UK regulatory requirements. Clinics managed donor records through internal systems not accessible to clients, requiring multiple consultations and significant back-and-forth before a suitable match could be identified.",
      "The sensitivity of the information involved – covering medical history, genetic traits, ethnicity, blood group, and regulatory compliance status – meant that any platform handling this data needed enterprise-grade security, careful privacy controls, and ongoing compliance verification against UK standards. Building such a platform required deep understanding of both the regulatory environment and the user experience needs of clients in what is often an already stressful personal situation."
    ],
    "built": [
      "Kaizen Infotech developed Orion Gametes as a secure, full-featured web platform with a marketplace architecture designed around the specific needs of UK-based fertility donor selection. The donor search engine enables prospective parents to filter and sort donors by age, blood group, ethnicity, medical history, genetic traits, physical characteristics, and education level – with ranking and shortlisting capabilities so clients can compare multiple profiles side by side.",
      "All donor profiles on the platform carry verified data, with ongoing compliance checks conducted against UK regulatory requirements to ensure that only eligible donors are displayed to clients. This continuous compliance verification – a critical requirement under UK fertility regulations – is managed automatically by the platform, reducing the administrative burden on the clinic while ensuring regulatory integrity.",
      "Secure, role-based client and donor profile management ensures that sensitive personal and medical data is accessible only to authorised users. Email and WhatsApp notification systems keep clients informed at every stage – from profile matching and shortlisting to transaction confirmations. The platform supports direct purchase of donor categories online, with a secure checkout process, enabling clients to progress their fertility journey without requiring in-person appointments for administrative steps.",
      "The platform is fully responsive and accessible across desktop, tablet, and smartphone – important for clients who may be researching and making decisions from multiple devices over an extended period."
    ],
    "results": [
      "Orion Gametes transformed the donor-selection experience for clients of the London-based fertility clinic. What previously required multiple clinic consultations and significant waiting time became a structured, self-directed digital process that clients could navigate at their own pace from any device. Verified donor data and built-in compliance checking gave clients confidence in the accuracy and regulatory validity of the information they were reviewing.",
      "The platform reduced the administrative workload on clinic staff by automating match presentation, compliance verification, and transaction processing. Client satisfaction improved due to the more transparent, less stressful experience of a well-designed digital tool in what is an inherently personal and emotionally significant journey. The project demonstrated Kaizen Infotech's capability to deliver internationally deployable, regulation-aware software from India."
    ]
  },
  {
    "slug": "agni-foundation",
    "photo": "assets/work/agni-foundation.webp",
    "photoAlt": "The AGNI Foundation mobile app with Find Member, Member Near Me, Upcoming Events and Announcements, beside pages from the AGNI website",
    "name": "AGNI Foundation",
    "sector": "Community",
    "illus": "event",
    "client": "AGNI Foundation – Agarwal Generation Next International",
    "platform": "Android, iOS and website",
    "scale": "Members in India and abroad",
    "chips": [
      "Member directory",
      "Events calendar",
      "Growth analytics"
    ],
    "metaTitle": "AGNI Foundation Community App – Case Study | Kaizen Infotech Solutions Pvt. Ltd.",
    "metaDesc": "The AGNI Foundation app and website by Kaizen Infotech Solutions Pvt. Ltd.: a global member directory, events calendar, and growth analytics for Agarwal Generation Next International.",
    "keywords": [
      "cross-platform mobile app",
      "community engagement platform",
      "member networking",
      "events calendar",
      "admin dashboard"
    ],
    "title": "AGNI Foundation – Agarwal Generation Next International",
    "place": "Global · India",
    "tagline": "A cross-platform mobile app and website connecting AGNI members worldwide for networking, growth, and community engagement.",
    "summary": "Cross-platform mobile app and website for global member networking and community engagement",
    "about": [
      "AGNI Foundation – Agarwal Generation Next International – is a global community organisation focused on the empowerment, networking, and professional growth of its members. With a membership base spanning India and international locations, AGNI needed a unified digital platform to replace fragmented communication and provide members with a consistent, feature-rich experience across mobile and web.",
      "Kaizen Infotech Solutions developed the AGNI Foundation platform as a cross-platform mobile application (Android and iOS) and website, delivering a comprehensive member engagement ecosystem that combined networking tools, event management, analytics, and admin workflows in a single integrated product."
    ],
    "why": [
      "AGNI Foundation's growing global membership had no unified digital home. Members across India and internationally were connected through informal channels – WhatsApp groups, email lists, and scattered social media – with no structured platform for directory access, event participation, or engagement tracking. This made it impossible for the organisation to measure member activity, identify engaged versus inactive members, or run structured engagement programmes at scale.",
      "Chapter administration was handled manually, with no digital tools for managing roles, tracking milestones, or generating reports on organisational growth. Events were announced informally with no digital RSVP, attendance tracking, or post-event follow-up systems. For an organisation built around professional empowerment and networking, the absence of a professional digital platform was both a credibility gap and an operational limitation."
    ],
    "built": [
      "Kaizen Infotech built the AGNI Foundation platform as a fully integrated mobile and web product, with a consistent experience across Android, iOS, and browser. The global member directory provides a searchable, filterable listing of all AGNI members with professional profiles, contact information, location, and chapter affiliation – enabling members to network with one another directly through the platform.",
      "Real-time community update feeds keep members informed about organisation news, member achievements, and announcements without relying on informal social media channels. The events calendar supports event creation, digital invitations, member RSVPs, automated reminders, attendance tracking, and post-event reports – giving AGNI a professional events management capability for both Indian and international chapters.",
      "Role-based analytics and growth-tracking reports give AGNI's leadership detailed insights into member engagement, chapter growth, and participation trends. Chapter administrators can access custom dashboards showing metrics relevant to their specific chapter. Member spotlights and milestone celebration features – highlighting achievements, work anniversaries, and personal milestones – drive community engagement by recognising members publicly within the platform.",
      "An admin dashboard with custom workflow tools allows AGNI's administrators to manage roles, approve memberships, configure chapters, and generate reports – with all actions tracked and auditable. The architecture supports future expansion as AGNI adds new chapters and membership categories."
    ],
    "results": [
      "The AGNI Foundation platform gave the organisation a professional, permanent digital home for its global membership. Members across India and international locations were connected on a single platform, eliminating the fragmentation of informal channels and providing a structured, branded experience befitting a professional community organisation.",
      "Leadership gained data-driven visibility into member engagement and chapter growth for the first time – enabling evidence-based decisions about where to invest in community development. Event management became faster, more organised, and more measurable. Member spotlights and milestone features increased peer-to-peer recognition and strengthened the community fabric of the organisation. AGNI Foundation now operates with a modern digital infrastructure commensurate with its professional membership and growth ambitions."
    ]
  },
  {
    "slug": "zfunds",
    "photo": "assets/work/zfunds.webp",
    "photoAlt": "The Zfunds login screen on a phone, beside the Zfunds website home page and its sign-up form with KYC fields",
    "name": "Zfunds",
    "sector": "Social Impact",
    "illus": "aid",
    "client": "Zfunds – NGO fund-matching and aid platform",
    "platform": "Secure web portal",
    "scale": "Applicants, NGOs and funders across India",
    "chips": [
      "Digital KYC",
      "Application tracking",
      "NGO matching"
    ],
    "metaTitle": "Zfunds NGO Fund-Matching Platform – Case Study | Kaizen Infotech Solutions Pvt. Ltd.",
    "metaDesc": "Zfunds by Kaizen Infotech Solutions Pvt. Ltd.: a secure portal connecting people across India who need financial aid with NGOs, government schemes, grants, and funders.",
    "keywords": [
      "NGO fund-matching platform",
      "financial aid platform",
      "digital KYC",
      "application tracking",
      "NGO and funder directory"
    ],
    "title": "Zfunds – NGO Fund-Matching and Aid Platform",
    "place": "Pan-India",
    "tagline": "Connecting underprivileged individuals across India with NGOs, government schemes, grants, and financial aid on one platform.",
    "summary": "Digital portal connecting underprivileged individuals across India with NGOs, grants, and financial aid",
    "about": [
      "Zfunds is a digital platform built to solve one of India's most persistent welfare delivery challenges: connecting people who urgently need financial assistance – for medical treatment, education, or other critical needs – with the NGOs, government schemes, and funders who can help them. The platform serves as a centralised marketplace for financial aid, bringing together aid-seekers, NGOs, and funders on a transparent, structured digital infrastructure.",
      "Kaizen Infotech Solutions designed and built the Zfunds platform from the ground up, delivering a secure web portal that digitises the entire aid-application and fund-matching process for both applicants and NGO partners across India."
    ],
    "why": [
      "Millions of underprivileged individuals and families across India who qualify for financial assistance – whether for critical medical treatment, children's education, or disaster recovery – have historically had no structured way to identify, apply to, and receive support from the NGOs and government schemes available to them. The process was fragmented across dozens of unconnected organisations, each with their own application formats, documentation requirements, and timelines. Applicants often did not know which NGOs to approach, let alone how to submit the right documents or track their application.",
      "On the NGO side, organisations working in the financial aid space had no shared visibility into the pool of pending applicants, making it impossible to match the right beneficiary with the right funding source efficiently. Manual application handling – physical forms, in-person verification, manual documentation review – consumed large amounts of staff time for NGOs, limiting the number of beneficiaries they could serve. The absence of a centralised, digital application-to-disbursement pathway was directly limiting the reach and speed of financial aid for India's most vulnerable populations."
    ],
    "built": [
      "Kaizen Infotech built Zfunds as a secure, multi-sided digital platform serving applicants, NGOs, and funders simultaneously. The fund-request portal allows individuals seeking assistance to register, complete a guided digital KYC process, upload supporting documentation (medical records, income proof, education certificates, identity documents), and submit their aid request – all from a single digital interface without visiting any office.",
      "Once submitted, applications become visible to all registered NGOs on the platform in a structured, searchable format – allowing NGOs to browse pending aid requests filtered by category, geography, urgency, and required funding amount. This shared visibility eliminates the information silos that previously prevented efficient matching between applicants and funders. An NGO and funder directory with filtering tools helps applicants identify the most relevant organisations for their specific situation.",
      "Real-time application tracking gives applicants visibility into where their request stands at every stage – from submission and review to approval and disbursement – with automated status updates sent via SMS and email. Two-way communication tools allow NGOs and applicants to exchange information and clarifications directly through the platform without exchanging personal contact details. Secure document management ensures that sensitive personal and financial data is stored, transmitted, and accessed only by authorised parties.",
      "A reporting and analytics dashboard gives NGOs and platform administrators data on application volumes, funding gaps, geographic distribution of need, and disbursement timelines – enabling evidence-based programme planning and donor reporting."
    ],
    "results": [
      "Zfunds reduced the time between an aid application and its first review by NGOs from days or weeks to hours, by eliminating the manual hand-off processes that had characterised the previous fragmented system. Applicants across India – including those in smaller towns and rural areas – gained a structured, accessible pathway to financial assistance that did not require in-person visits or knowledge of which specific NGOs to approach.",
      "NGOs gained shared visibility into the applicant pool for the first time, enabling more efficient matching and reducing duplication of outreach efforts. The platform's secure document management and digital KYC reduced the administrative overhead of application review significantly. Sensitive personal and financial data – medical records, income documents, identity proof – is handled securely and in compliance with applicable data protection requirements.",
      "Zfunds represents a meaningful application of digital infrastructure to social welfare delivery, demonstrating how well-designed technology can directly expand access to financial aid for India's most vulnerable populations."
    ]
  }
];

module.exports = { WORK_DOC, PROJECTS };

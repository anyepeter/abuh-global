/**
 * All website content for ABUH GLOBAL LTD lives here.
 * Edit this file to update text without touching the layout components.
 * Source: ABUH GLOBAL LTD Business Plan, September 2026.
 */

export const company = {
  name: "ABUH GLOBAL LTD",
  shortName: "ABUH Global",
  tagline: "People • Products • Possibilities",
  headline: "Connecting Cameroonian enterprise to global opportunity",
  manager: "Chi Desmond Che",
  location: "Ngomharm, Bamenda",
  region: "North West Region, Cameroon",
  phoneDisplay: "+237 671 640 069",
  phoneHref: "tel:+237671640069",
  whatsapp: "237671640069",
  // Orders from the Shop page go to this number
  shopPhoneDisplay: "+852 9711 1217",
  shopPhoneHref: "tel:+85297111217",
  shopWhatsapp: "85297111217",
  activity: "Import & export • General commerce • Business services",
} as const;

export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Shop", href: "/shop" },
  { label: "How it works", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const heroCommitments = [
  { value: "2", unit: "working days", label: "to reply to every eligible enquiry" },
  { value: "5", unit: "working days", label: "to a written, scoped proposal" },
  { value: "2–3", unit: "options", label: "compared supplier options per brief, where available" },
] as const;

export const pillars = [
  {
    key: "people",
    title: "People",
    text: "Trusted relationships and capable entrepreneurs. One accountable contact who knows your business and answers for every step.",
  },
  {
    key: "products",
    title: "Products",
    text: "Fit-for-purpose sourcing with clear costs and documentation, so you know what you are buying, from whom, and what it really costs to land.",
  },
  {
    key: "possibilities",
    title: "Possibilities",
    text: "Useful market intelligence, partnerships and learning that turn global connections into local growth.",
  },
] as const;

export const services = [
  {
    key: "sourcing",
    status: "Available now",
    title: "Sourcing mandates",
    summary:
      "We find, check and compare suppliers for the products your business needs, then give you a clear recommendation before any money moves.",
    deliverables: [
      "A written sourcing brief agreed with you",
      "2–3 supplier options where available",
      "Side-by-side quote comparison",
      "Supplier due-diligence notes",
      "Estimated landed-cost components",
      "Your written approval before any purchase",
    ],
    note: "Our fee is always quoted separately from goods, freight, duties and clearing.",
  },
  {
    key: "business",
    status: "Available now",
    title: "Business service projects",
    summary:
      "Fixed-scope support that helps growing businesses operate professionally and compete beyond their immediate market.",
    deliverables: [
      "Market scans and basic market research",
      "Procurement processes and supplier files",
      "Proposal and tender support",
      "Basic business documentation",
      "Scope, timetable and revisions agreed in writing",
    ],
    note: "Every project has a defined output, timetable and price before work starts.",
  },
  {
    key: "knowledge",
    status: "Coming soon",
    title: "Knowledge exchange",
    summary:
      "Practical workshops and expert sessions that bring international insight to entrepreneurs, associations and business groups.",
    deliverables: [
      "Short, focused workshops",
      "A clear learning outcome for every session",
      "Expert speakers and peer exchange",
      "Participant feedback after each event",
    ],
    note: "Register your interest and we will tell you when the first sessions open.",
  },
] as const;

export const processSteps = [
  { title: "Share your need", text: "Tell us what you want to buy or achieve, your budget, timing and who decides." },
  { title: "Scope & quote", text: "We send a written proposal with deliverables, timeline and our fee within five working days." },
  { title: "Written acceptance", text: "Nothing starts and nothing is committed to a supplier until you approve in writing." },
  { title: "Research & sourcing", text: "We check suppliers, compare offers and estimate the full landed cost, or deliver the agreed project work." },
  { title: "Your review", text: "You see the evidence, ask questions and choose. Any change in cost needs your approval." },
  { title: "Delivery & follow-up", text: "Final deliverable, invoice and receipt, then an outcome review so the next order is even easier." },
] as const;

export const audiences = [
  {
    key: "retail",
    title: "Retailers & distributors",
    job: "Find reliable suppliers, compare quotes and estimate the full import cost before committing.",
    offer: "Supplier search & quote comparison",
  },
  {
    key: "sme",
    title: "Growing SMEs & startups",
    job: "Stronger proposals, organised supplier files, basic market research and better systems.",
    offer: "Fixed-scope business services",
  },
  {
    key: "groups",
    title: "Associations & entrepreneur groups",
    job: "Access practical international insight and learn alongside peers.",
    offer: "Workshops & expert sessions",
  },
] as const;

export const comparisons = [
  {
    instead: "Sourcing it yourself online",
    risk: "Hours of searching, unclear sellers and surprise costs at the border.",
    abuh: "We save your management time, compare total costs and keep evidence on every supplier.",
  },
  {
    instead: "Informal agents & personal contacts",
    risk: "Fast, but rarely written down, priced openly or followed up.",
    abuh: "Written scope, a transparent fee, a full paper trail and delivery follow-up.",
  },
  {
    instead: "Going straight to a freight forwarder",
    risk: "Great at moving goods, but the buying decision is left to you.",
    abuh: "We own the brief and supplier selection, then work with qualified logistics and clearing partners.",
  },
  {
    instead: "Hiring a specialist consultant",
    risk: "Deep expertise, often priced and packaged for large firms.",
    abuh: "Practical packages built around sourcing and small-business execution.",
  },
] as const;

export const landedCost = [
  { label: "Goods", share: 58 },
  { label: "Freight", share: 14 },
  { label: "Duties & taxes", share: 16 },
  { label: "Clearing", share: 6 },
  { label: "ABUH fee", share: 6, highlight: true },
] as const;

export const standards = [
  { title: "Verified suppliers", text: "We document identity, registration where applicable, references, specifications, payment terms and red flags before we recommend anyone." },
  { title: "Your approval first", text: "A written acceptance point comes before any commitment to a supplier. Every quote, invoice and delivery record is archived by client and project." },
  { title: "Client money kept separate", text: "Any advance you pay is recorded in a client ledger, reconciled to invoices and never used as operating cash. Unused amounts are refunded under your signed terms." },
  { title: "Compliance checked per product", text: "We check the rules for each product and route before we quote, and work with qualified customs and logistics professionals where required." },
  { title: "Honest timelines", text: "We give you a realistic lead-time range, not a promise we can't control. Quotes carry validity periods for currency and freight changes." },
  { title: "Your data respected", text: "We ask your permission before sharing information internationally, and before using any project as a case study." },
] as const;

export const faqs = [
  {
    q: "Do you sell products from stock?",
    a: "No. ABUH works as your sourcing agent and adviser. We find and assess suppliers on your instruction, and you approve every purchase in writing. This keeps you in control and keeps our advice independent.",
  },
  {
    q: "How are your fees charged?",
    a: "Each engagement has its own written quote. Our fee is always shown separately from the cost of goods, freight, duties, taxes and clearing, so you can see exactly what you pay us and what you pay to third parties.",
  },
  {
    q: "Do you handle customs clearance?",
    a: "We are not a licensed customs broker. We check import requirements for your product and route before quoting, then work alongside qualified customs and logistics professionals. Each agreement states clearly who is the importer of record and who pays duties.",
  },
  {
    q: "Can you guarantee a delivery date?",
    a: "We don't promise dates that depend on shipping lines, ports and permits. We give you a realistic lead-time range up front and keep you informed at every stage.",
  },
  {
    q: "Do you only work in Bamenda?",
    a: "Our base is Ngomharm, Bamenda, and we serve nearby business networks in person. We also work remotely with businesses elsewhere in Cameroon wherever communication and documentation can be managed well.",
  },
  {
    q: "What do I need to start a brief?",
    a: "A description of the product or result you need, your rough budget, your timing and who makes the final decision. Send it through the form below or on WhatsApp and we will reply within two working days.",
  },
] as const;

export const companyFacts = [
  { label: "Based in", value: `${company.location}, Cameroon` },
  { label: "We serve", value: "Bamenda in person, all of Cameroon remotely" },
  { label: "What we do", value: "Sourcing, business services, knowledge exchange" },
  { label: "Response time", value: "Within 2 working days" },
  { label: "Call or WhatsApp", value: company.phoneDisplay },
] as const;

export const serviceOptions = [
  "Sourcing mandate",
  "Business service project",
  "Knowledge exchange / workshop",
  "Not sure yet",
] as const;

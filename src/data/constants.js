import exp2 from '../images/seeta.png'
import educ1 from '../images/muk.png'
import rental from '../images/rental.png'
import car from '../images/car.jpeg'
import travel from '../images/travel.jpeg'
import app from '../images/app.webp'
import pham from '../images/pham.jpeg'
import quickDuukaImg from '../images/quickduuka.webp'
import footballImg from '../images/football.webp'
import ecommerceImg from '../images/ecommerce.webp'
import schoolbookImg from '../images/schoolbook.webp'
import seetaleagueImg from '../images/seetaleague.webp'
import airqoBeaconImg from '../images/airqo-beacon.webp'
import aibosImg from '../images/aibos.webp'
import shopmanagerImg from '../images/hawali.webp'
import mastersSalonImg from '../images/master.webp'
import rimsImg from '../images/rims.webp'
import quickRentalsImg from '../images/quickrentals.webp'
import abasajjaConstructionImg from '../images/abasajja-construction.webp'
import casaModaImg from '../images/casamoda.webp'
import starlightImg from '../images/starlight.webp'
import egpImg from '../images/egp.webp'
import growosImg from '../images/growos.webp'

export const Bio = {
  name: "Kasasa Livingstone Trevor",
  roles: [
    "AI Agent Developer",
    "Full Stack Software Engineer",
    "System Builder for Hire",
    "Web & Mobile App Developer",
    "AI & Data Engineer",
  ],
  tagline:
    "I build reliable AI agents, web systems and mobile apps for businesses, teams and governments.",
  description:
    "By day I work on Uganda's national e-procurement platform and on AI agents for a UK company. I also build and run my own SaaS products and business systems for shops, salons and landlords.",
  github: "https://github.com/kasasa22",
  resume:
    "https://drive.google.com/file/d/1rBxzZJEy5_Us8qnqsTOpvE50iGbkZw0L/view?usp=sharing",
  gitlab: "https://gitlab.com/kasasa22",
  linkedin: "https://linkedin.com/in/kasasatrevor",
  twitter: "https://twitter.com/KasasaLivingstone",
  insta: "https://www.instagram.com/kasasatrevor/",
  facebook: "https://www.facebook.com/trevor/",
  email: "kasasatrevor25@gmail.com",
  phone: "+256704967769",
  location: "Kampala, Uganda",
};

export const stats = [
  { value: "1,700+", label: "Commits merged to a national government platform" },
  { value: "15", label: "Live products and sites I built or contributed to" },
  { value: "240+", label: "API endpoints in my own SaaS, Quick Duuka" },
  { value: "4+", label: "Years building software" },
];

export const services = [
  {
    id: 0,
    title: "Custom Web Systems",
    description:
      "Enterprise dashboards, admin panels, multi-tenant SaaS and internal tools built with Vue.js, React, Next.js on Laravel or FastAPI: role-based access, audit trails, reporting.",
    tech: ["Vue.js", "React", "Next.js", "Laravel", "FastAPI"],
  },
  {
    id: 1,
    title: "Mobile Apps (iOS + Android)",
    description:
      "Cross-platform React Native and Expo apps, and installable web apps that keep working offline, with secure sign-in and a shared design system.",
    tech: ["React Native", "Expo", "TypeScript", "PWA"],
  },
  {
    id: 2,
    title: "APIs & Backend Systems",
    description:
      "REST APIs with clean architecture, RBAC, queued jobs, event pipelines and rate limiting. Modeled schemas, indexed queries, and battle-tested deployments.",
    tech: ["Laravel", "FastAPI", "Node.js", "PostgreSQL"],
  },
  {
    id: 3,
    title: "AI & Data Pipelines",
    description:
      "Agentic AI with LangGraph and LiteLLM, LLM safety testing against prompt injection, RAG, Neo4j graph analysis, ETL with Apache Airflow, and multimodal AI pipelines on GCP and Kubernetes.",
    tech: ["LangGraph", "Python", "FastAPI", "Neo4j", "Airflow"],
  },
];

// Icon sources: cdn.simpleicons.org is a very reliable universal source that returns
// full-color SVGs by slug. Devicon jsdelivr CDN is the fallback for icons that
// simpleicons renders poorly on dark backgrounds.
const si = (slug, color) => `https://cdn.simpleicons.org/${slug}${color ? `/${color}` : ""}`;
const dev = (name, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

export const skills = [
  {
    title: "Languages",
    skills: [
      { name: "Python", image: dev("python") },
      { name: "TypeScript", image: dev("typescript") },
      { name: "JavaScript", image: dev("javascript") },
      { name: "PHP", image: dev("php") },
      { name: "SQL", image: dev("mysql") },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "Vue.js", image: dev("vuejs") },
      { name: "React", image: dev("react") },
      { name: "Next.js", image: si("nextdotjs", "ffffff") },
      { name: "React Native", image: dev("react") },
      { name: "Tailwind CSS", image: si("tailwindcss") },
      { name: "D3.js / Three.js", image: si("d3dotjs", "F9A03C") },
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      { name: "Laravel", image: si("laravel", "FF2D20") },
      { name: "FastAPI", image: si("fastapi", "009688") },
      { name: "Node.js", image: dev("nodejs") },
      { name: "Express.js", image: si("express", "ffffff") },
      { name: "NestJS", image: si("nestjs", "E0234E") },
      { name: "Django", image: si("django", "ffffff") },
      { name: "Kafka", image: si("apachekafka", "ffffff") },
    ],
  },
  {
    title: "Databases & Data",
    skills: [
      { name: "PostgreSQL", image: dev("postgresql") },
      { name: "Neo4j", image: si("neo4j", "4581C3") },
      { name: "Supabase", image: si("supabase", "3ECF8E") },
      { name: "Firestore", image: si("firebase", "FFCA28") },
      { name: "Redis", image: dev("redis") },
      { name: "Apache Airflow", image: si("apacheairflow", "017CEE") },
    ],
  },
  {
    title: "AI / LLM",
    skills: [
      { name: "LangGraph", image: si("langchain", "ffffff") },
      { name: "Ollama", image: si("ollama", "ffffff") },
      { name: "Google Gemini", image: si("googlegemini", "8E75B2") },
      { name: "PyTorch", image: si("pytorch", "EE4C2C") },
      { name: "Dify", image: si("openai", "10A37F") },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "GCP (Cloud Run, Pub/Sub)", image: si("googlecloud", "4285F4") },
      { name: "Docker", image: dev("docker") },
      { name: "Kubernetes", image: dev("kubernetes") },
      { name: "ArgoCD", image: si("argo", "EF7B4D") },
      { name: "GitLab CI", image: si("gitlab", "FC6D26") },
      { name: "Terraform", image: si("terraform", "7B42BC") },
      { name: "Nginx", image: si("nginx", "009639") },
      { name: "Git / GitHub", image: dev("git") },
    ],
  },
  {
    title: "Testing & Security",
    skills: [
      { name: "Playwright", image: dev("playwright") },
      { name: "PHPUnit", image: dev("php") },
      { name: "Pytest", image: si("pytest", "0A9EDC") },
      { name: "OAuth2 / OIDC", image: si("openid", "F78C40") },
      { name: "SOC 2 / UK GDPR", image: si("letsencrypt", "ffffff") },
    ],
  },
];

// Each role: one-line summary, headline numbers, then achievements grouped by theme.
export const experiences = [
  {
    id: 4,
    role: "AI Agent Developer (Full Stack)",
    company: "Grow Factory",
    via: "via BO-SMART",
    place: "Remote, UK",
    date: "Oct 2026 - Present",
    url: "https://growfactory.ai",
    summary:
      "I build product features across GrowOS, an agentic AI workspace, and Grow Talent, an AI hiring platform, from the database and API to the interface.",
    metrics: [
      { value: "~20", label: "microservices on Kubernetes" },
      { value: "12", label: "repositories with merged work" },
    ],
    highlights: [
      { theme: "Support desk", text: "Rebuilt the customer support portal and extended its API with service-level clocks that pause and restart, duplicate ticket merging, saved replies, a notification inbox and analytics." },
      { theme: "Analytics", text: "Built job site insights across three codebases: an embedded widget records visits, a NestJS service stores and counts them, and recruiters see the results in the Next.js app." },
      { theme: "AI scoring", text: "Designed the screens that explain an AI assessment: score rings, a five-step work-style scale and the quotes behind each result." },
      { theme: "Data privacy", text: "Built admin-only, audited candidate export to JSON and PDF with nested secrets removed, and deletion that also hides the candidate's applications and interviews." },
      { theme: "Documents", text: "Replaced the browser's PDF preview with an in-app pdf.js viewer: zoom, page navigation, selectable text and keyboard shortcuts." },
      { theme: "Hiring flow", text: "Improved job drafts, offers, application filters and hiring trend charts across the recruitment screens and API." },
    ],
    skills: ["Next.js", "NestJS", "FastAPI", "TypeScript", "Python", "PostgreSQL", "Supabase", "Kubernetes"],
  },
  {
    id: 0,
    role: "Full Stack Software Engineer",
    company: "HoneyComb Technologies",
    via: "e-GP 2.0, Government of Uganda",
    place: "Kampala, hybrid",
    date: "Aug 2025 - Present",
    url: "https://egp.go.ug",
    summary:
      "I am one of the main contributors to the platform Uganda's public entities, suppliers and oversight bodies use to run government procurement. I work across the Vue interface and the services behind it.",
    metrics: [
      { value: "1,700+", label: "commits merged" },
      { value: "10", label: "repositories" },
      { value: "2nd", label: "largest contributor to the main interface" },
    ],
    highlights: [
      { theme: "Interface", text: "Led the oversight workspace in Vue 3 and Pinia: assigning auditors to entities and procurement files, delegation, clarification requests, dashboards and an audit trail." },
      { theme: "File directory", text: "Created the procurement file directory, one place to follow a purchase from plan through requisition, solicitation and evaluation to contract." },
      { theme: "Service trust", text: "Designed and built public-key request signing between three services, so calls made without a user are verified and cannot be replayed." },
      { theme: "Shared editing", text: "Built conflict protection for bidding documents, so officers working on the same document cannot silently overwrite each other." },
      { theme: "Public funds", text: "Built the flow that returns money to the procurement plan when a lot is cancelled, using locks and settlement records so retries stay safe." },
      { theme: "Contracts", text: "Extended amendments, change orders, terminations and call-off orders with supplier review, committee voting and donor approval, and built their screens in both portals." },
    ],
    skills: ["Vue 3", "Vuetify", "Pinia", "Laravel 13", "PHP 8.4", "Node.js", "PostgreSQL", "PHPUnit"],
  },
  {
    id: 1,
    role: "Software Engineer",
    company: "AIBOS-UG",
    place: "Kampala",
    date: "Dec 2024 - Mar 2026",
    url: "https://aibos.co.jp/ja",
    summary:
      "I built AI systems that check claims across text, images, audio and video, and trace how misinformation spreads.",
    metrics: [
      { value: "1,000+", label: "social URLs processed weekly" },
      { value: "40%", label: "less misinformation reach (team result)" },
    ],
    highlights: [
      { theme: "AI", text: "Deployed agents with Dify and Ollama, and multimodal fact-checking with Google Gemini and PyTorch." },
      { theme: "Pipelines", text: "Engineered FastAPI ingestion with multi-tier rate limiting, job lifecycle tracking and dead-letter queues." },
      { theme: "Graphs", text: "Built Neo4j analysis that finds influencers, bot networks and clusters, and shows how fast a claim travels." },
      { theme: "Interfaces", text: "Shipped a React Native app and interactive network graphs in Next.js, D3.js and Three.js." },
      { theme: "Cloud", text: "Ran services on Cloud Run, Pub/Sub and Firestore, with Terraform across staging and production." },
    ],
    skills: ["Python", "FastAPI", "Neo4j", "Gemini API", "React Native", "Next.js", "GCP", "Terraform"],
  },
  {
    id: 2,
    role: "Software Engineer (Volunteer)",
    company: "AirQo",
    place: "Kampala",
    date: "Jan 2025 - Sep 2025",
    url: "https://airqo.net/home",
    summary:
      "I was the main developer of Beacon, a monitoring platform that shows which air-quality devices have stopped reporting or are likely to fail.",
    metrics: [
      { value: "Hourly", label: "device health scoring" },
      { value: "3", label: "layers: pipelines, API and dashboard" },
    ],
    highlights: [
      { theme: "Pipelines", text: "Built Airflow pipelines that load device details and sensor readings from AirQo's API into PostgreSQL, with timeouts, retries and duplicate checks." },
      { theme: "Device health", text: "Wrote jobs that score uptime and data completeness, and flag risk from battery, signal and uptime trends." },
      { theme: "Platform API", text: "Built the Beacon service in AirQo's shared API repository with FastAPI and SQLModel, covering devices, sites and data transmission." },
      { theme: "Dashboard", text: "Built the device list, map, device detail and site analytics pages in Next.js." },
    ],
    skills: ["Python", "Apache Airflow", "FastAPI", "PostgreSQL", "dbt", "Next.js"],
  },
  {
    id: 3,
    role: "Software Engineering Intern",
    company: "DICTS, Makerere University",
    place: "Kampala",
    date: "May 2024 - Sep 2024",
    url: "https://dicts.mak.ac.ug",
    summary: "I helped rebuild the single sign-on that Makerere University logs in with.",
    metrics: [
      { value: "10,000+", label: "sign-in requests a day" },
      { value: "80%", label: "faster page loads" },
      { value: "6 → 2", label: "clicks to log in" },
    ],
    highlights: [
      { theme: "Backend", text: "Refactored the authentication APIs for reliability under daily load." },
      { theme: "Accounts", text: "Redesigned webmail creation, student validation and recovery with stricter checks." },
      { theme: "Mobile", text: "Raised successful mobile logins from 45% to 90%." },
    ],
    skills: ["PHP", "Laravel", "MySQL", "API design"],
  },
];

export const education = [
  {
    id: 0,
    img: educ1,
    school: "Makerere University",
    date: "Jan 2021 - May 2025",
    grade: "Graduated May 2025",
    desc: "Bachelor of Science in Software Engineering at Makerere University, gaining deep expertise in software development, computer science fundamentals, distributed systems and problem-solving through coursework and industry projects.",
    degree: "Bachelor of Science in Software Engineering",
  },
  {
    id: 1,
    img: exp2,
    school: "Seeta High School",
    date: "Feb 2015 - Nov 2020",
    grade: "16 points (UACE)",
    desc: "Completed both UCE and UACE, excelling in Mathematics, Physics and Computer Studies as the foundation for a career in software.",
    degree: "UCE and UACE Certificate",
  },
];

// Architecture diagrams (Mermaid syntax) rendered inside project detail pages.
export const architectureDiagrams = {
  quickDuuka: `graph TD
    M["Merchant (web and mobile)"] --> N[Nginx]
    C["Shopper (marketplace)"] --> N
    N --> API["FastAPI (240+ endpoints)"]
    API --> PG[(PostgreSQL 16)]
    API <-->|payments and payouts| MM[Mobile money provider]
    API --> SMS[SMS and email]
    R[QuickRentals] -->|billing| API`,
  aibos: `graph LR
    S["Social Sources (1000+ URLs/week)"] --> Ing[FastAPI Ingestion]
    Ing --> DLQ[Dead-letter Queue]
    Ing --> PS[Pub/Sub]
    PS --> W1[Workers on Cloud Run]
    W1 --> G["Google Gemini API (multimodal)"]
    W1 --> Neo[(Neo4j Graph DB)]
    Neo --> Dash["Next.js Dashboard (D3.js / Three.js)"]
    W1 --> FS[(Firestore)]
    Dash --> User["👤 Analyst"]`,
  airqo: `graph TD
    A["AirQo device API"] --> ETL["Airflow pipelines"]
    ETL --> PG[(PostgreSQL)]
    PG --> H["Hourly health scoring"]
    H --> PG
    PG --> DBT["dbt reporting models"]
    PG --> API["FastAPI service"]
    API --> D["Next.js dashboard"]`,
};

export const projects = [
  {
    id: 16,
    flagship: true,
    title: "e-GP 2.0",
    subtitle: "Uganda's National e-Procurement Platform",
    role: "Full-stack developer, one of the main contributors",
    status: "Live at egp.go.ug and in active development.",
    date: "Aug 2025 - Present",
    description: "The system public entities, suppliers and oversight bodies in Uganda use to plan, tender, award and manage government contracts.",
    fullDescription: `Government procurement moves public money through many hands: the entity that plans a purchase, the suppliers who bid, the committees that evaluate and the bodies that audit. e-GP 2.0 puts that whole chain on one platform, split into services that each own a stage.

It is built by several teams. About half of my work is in the main interface, where I am the second-largest contributor and led the oversight screens. The rest is in the services behind it, mostly contract management, oversight, bidding documents and solicitation.`,
    image: egpImg,
    metrics: [
      { value: "1,700+", label: "commits merged" },
      { value: "10", label: "repositories" },
      { value: "2nd", label: "largest contributor to the main interface" },
    ],
    tags: ["Vue 3", "Laravel 13", "Node.js", "PostgreSQL", "Pinia", "Vuetify"],
    category: "government",
    webapp: "https://egp.go.ug",
    liveLinks: [{ label: "Live Site", url: "https://egp.go.ug" }],
    features: [
      { title: "Oversight Workspace", description: "Led this area of the interface: assigning auditors and investigators to entities and procurement files, assignment periods, delegation, clarification requests, dashboards and exports." },
      { title: "Procurement File Directory", description: "Created the screen that follows a purchase from plan through requisition, solicitation and evaluation to contract, later backed by a register in the Planning service." },
      { title: "Signed Service Requests", description: "Designed and built public-key request signing between the Solicitation, Requisition and Planning services, with expiry and replay checks." },
      { title: "Conflict-Safe Editing", description: "Built protection for shared bidding documents, in the API and the interface: a save from an older copy is refused and names who saved last." },
      { title: "Contract Workflows", description: "Extended amendments, change orders, terminations and call-off orders with supplier review, committee voting and donor no-objection, plus the screens in both portals." },
      { title: "Contract Documents", description: "Created the feature that builds a contract from the tender and the winning bid, and extended a colleague's signing ledger to supplier and officer signatures." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Vue 3", "Vuetify", "Pinia", "Vite"] },
      { category: "Backend", technologies: ["Laravel 13", "PHP 8.4", "Node.js", "Express"] },
      { category: "Database", technologies: ["PostgreSQL"] },
      { category: "Testing", technologies: ["PHPUnit", "Vitest", "Jest"] },
    ],
    challenges: [
      "Several officers edit one bidding document at once: saves are checked against the version each person started from, and clashes are refused with a clear message.",
      "Cancelling a lot has to return its money exactly once, even when a job is retried: the flow uses row locks and settlement records across two services.",
      "Background calls have no signed-in user to check, so each one carries a signature the receiving service can verify.",
    ],
    outcomes: [
      "1,700+ commits merged across 10 repositories",
      "Lead contributor to the oversight area, in both the interface and its service",
    ],
  },
  {
    id: 17,
    flagship: true,
    title: "GrowOS & Grow Talent",
    subtitle: "Agentic AI Workspace and Hiring Platform",
    role: "AI agent developer, full stack",
    status: "GrowOS is live in beta at growfactory.ai.",
    date: "Oct 2026 - Present",
    description: "A UK platform where AI agents take on business work, including an agent that helps companies write roles and hire.",
    fullDescription: `GrowOS interviews a business about how it runs, then builds AI agents to take on the work that slows it down. Grow Talent applies the same idea to recruitment.

I work across the recruitment API, the embedded job widgets and the main app, and I rebuilt the support portal that staff use to help customers.`,
    image: growosImg,
    metrics: [
      { value: "~20", label: "microservices" },
      { value: "12", label: "repositories with merged work" },
    ],
    tags: ["Next.js", "NestJS", "FastAPI", "TypeScript", "Supabase", "Kubernetes"],
    category: "ai",
    webapp: "https://growfactory.ai",
    liveLinks: [{ label: "Live Site", url: "https://growfactory.ai" }],
    features: [
      { title: "Support Platform", description: "Rebuilt the Next.js staff portal and extended the FastAPI ticket service with service levels, duplicate merging, saved replies, satisfaction ratings, exports and analytics." },
      { title: "Job Site Insights", description: "Visits and applications recorded by an embeddable widget, counted by the API and shown to recruiters by period." },
      { title: "Candidate Scoring Screens", description: "CV and compatibility scores, a five-step work-style scale and the quotes that support each result." },
      { title: "Candidate Data Export", description: "Admin-only, audited export to JSON or a PDF report, with sensitive keys removed from nested data." },
      { title: "In-App PDF Viewer", description: "Built on pdf.js so CVs look the same in every browser, with zoom, fit modes and keyboard control." },
      { title: "Hiring Trends", description: "An area chart with selectable date ranges and totals for each period." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Next.js", "TypeScript", "pdf.js"] },
      { category: "Backend", technologies: ["NestJS", "Drizzle", "FastAPI"] },
      { category: "Database", technologies: ["PostgreSQL", "Supabase"] },
      { category: "Platform", technologies: ["Kubernetes", "ArgoCD", "Prometheus"] },
    ],
    challenges: [
      "Measuring resolution time fairly: the clock pauses while a ticket waits on the customer and restarts if it is reopened",
      "Counting job site visits from a widget that runs on other companies' websites",
    ],
    outcomes: [
      "Merged work in 12 repositories across the frontend, APIs, widgets and support tools",
    ],
  },
  {
    id: 0,
    title: "Quick Duuka",
    subtitle: "Multi-Tenant SaaS Platform for Merchants",
    role: "Lead developer and operator",
    date: "Aug 2025 - Present",
    description: "A business platform for shops in East Africa: sales, stock, expenses, installments and a shared online marketplace with mobile money payments.",
    fullDescription: `Quick Duuka helps small businesses run their shop and sell online. Owners manage stock, sales, staff and branches, and can list products on a marketplace where one customer order can span several shops.

I run the platform and wrote about 90% of its current codebase. Two colleagues contributed early on, including the first backend scaffold.`,
    image: quickDuukaImg,
    tags: ["FastAPI", "Vue 3", "React Native", "PostgreSQL", "Mobile Money", "Docker"],
    category: "saas",
    github: "https://github.com/kasasa22",
    webapp: "https://app.quickduuka.com/login",
    liveLinks: [
      { label: "Merchant App", url: "https://app.quickduuka.com/login" },
      { label: "Marketplace", url: "https://shop.quickduuka.com/marketplace" },
      { label: "Landing", url: "https://www.quickduuka.com/" },
    ],
    diagramKey: "quickDuuka",
    features: [
      { title: "Mobile Money and Payouts", description: "Marketplace checkout and subscriptions paid by mobile money, with payouts split per shop. Every callback is checked with the provider and applied only once." },
      { title: "Installment Sales", description: "Payment schedules, guarantors, document capture, customer e-signing and PDF agreements." },
      { title: "Branches and Shared Stock", description: "Owners run several shops, each branch keeps its own stock, and branch staff stay locked to their branch." },
      { title: "Public Marketplace", description: "Shoppers browse across shops with one cart, which splits into an order per shop with prices set by the server." },
      { title: "Vehicle Dealership Module", description: "Cost per vehicle and a 13-step sale wizard that ends in a signed agreement as a PDF." },
      { title: "Merchant Mobile App", description: "A React Native and Expo app with 31 screens for sales, products, finances, expenses and reports. A colleague wired its first API connection." },
    ],
    techStack: [
      { category: "Backend", technologies: ["FastAPI", "Python", "SQLAlchemy 2", "Alembic"] },
      { category: "Web", technologies: ["Vue 3", "Vuetify 3", "Pinia", "PWA"] },
      { category: "Mobile", technologies: ["React Native 0.81", "Expo SDK 54", "TypeScript"] },
      { category: "Database", technologies: ["PostgreSQL 16"] },
      { category: "DevOps", technologies: ["Docker Compose", "Nginx", "GitHub Actions"] },
    ],
    challenges: [
      "Payment callbacks can be repeated or forged: each one is re-checked with the provider and applied under a row lock.",
      "One customer order can involve many shops, each owed a different amount after fees.",
    ],
    outcomes: [
      "Live web apps, marketplace and API with 240+ endpoints",
      "Its billing also runs QuickRentals, a separate product for landlords",
    ],
  },
  {
    id: 15,
    title: "RIMS",
    subtitle: "National Research & Innovation Management System",
    role: "Full-stack developer, team of three",
    status: "Live at rims.interlet.net.",
    date: "Nov 2026 - Present",
    description: "A national platform linking universities, regional innovation hubs, innovators, researchers, industry and funders in Uganda, built for Interlet Limited and the Ministry of ICT.",
    fullDescription: `RIMS gives government a coordinating layer over the national research and innovation ecosystem: regional innovation hubs, programmes, accreditation, judging and national directories on one shared record that belongs to the innovator.

I joined an existing Django and React codebase and built the Innovators Workspace module, then extended the hub, governance and account modules my teammates had started.`,
    image: rimsImg,
    tags: ["Django 6", "DRF", "React", "PostgreSQL", "GitHub Actions"],
    category: "web app",
    github: "https://github.com/kasasa22",
    webapp: "https://rims.interlet.net",
    liveLinks: [{ label: "Live Site", url: "https://rims.interlet.net" }],
    features: [
      { title: "Innovators Workspace", description: "Built the whole module, backend and screens: hub applications, team roles, projects, documents, meetings, funding, reports and portfolio." },
      { title: "Sign-in and Sessions", description: "Google and Microsoft sign-in over OpenID Connect, email-code sign-in for event attendees, sessions users can review and revoke, and optional two-step sign-in." },
      { title: "Meetings and Calendar", description: "Project meetings with invitations and reminders, and a personal calendar with a private subscription feed." },
      { title: "Reports", description: "Project, portfolio and team reports in Excel, PDF and Word, limited to what the reader is allowed to see." },
      { title: "Hub Admissions", description: "Extended approvals with stage time limits, overdue alerts and applicant tracking." },
      { title: "Automated Delivery", description: "Set up GitHub Actions to test every pull request and deploy the main branch." },
    ],
    techStack: [
      { category: "Backend", technologies: ["Django 6", "Django REST Framework", "Python"] },
      { category: "Frontend", technologies: ["React 18", "Vite", "Tailwind CSS"] },
      { category: "Database", technologies: ["PostgreSQL 16"] },
      { category: "Testing & Delivery", technologies: ["Playwright", "GitHub Actions"] },
    ],
    challenges: [
      "Letting the workspace act on hub data without tying the modules together: they meet through plain-data contracts with a permission check on every call.",
      "Stopping two reviewers from deciding the same approval stage at once, using row locks.",
    ],
    outcomes: [
      "Sole author of the Innovators Workspace module",
      "Pull requests are tested and deployed automatically",
    ],
  },
  {
    id: 14,
    title: "Masters Salon: Busiines Platform",
    subtitle: "Salon POS + Modular Financial Ledger",
    role: "Lead developer, with Brian Angoda",
    date: "2026 - Present",
    description: "A salon management system running on Busiines, a platform where several businesses post income and expenses to one shared ledger the owner can follow.",
    fullDescription: `Masters Salon is the first business on Busiines, a platform for owners who run more than one business. Each business works its own way, but its income and expenses land in one shared ledger, so the owner sees the whole picture.

Brian Angoda set up the initial architecture, the app shell and the first screens. I took over from there: the ledger, most of the backend, the reports, a second business module and production deployment.`,
    image: mastersSalonImg,
    tags: ["Vue 3", "Laravel 12", "PostgreSQL", "Redis", "Docker", "Vuetify", "Sanctum"],
    category: "saas",
    github: "https://github.com/kasasa22/busiines-platform",
    webapp: "https://masterssalon.shop/login",
    liveLinks: [
      { label: "Live App", url: "https://masterssalon.shop/login" },
      { label: "GitHub Repo", url: "https://github.com/kasasa22/busiines-platform" },
    ],
    features: [
      { title: "Central Ledger", description: "Sales, expenses, rent and commission payouts post through one service that writes the entry and updates the balance in a single transaction." },
      { title: "Salon Backend", description: "Payments, commissions, expenses, products, staff housing, mobile money closing and weekly cash close." },
      { title: "Second Business Module", description: "Jobs from quotation through purchasing and delivery to invoice, with PDF documents and staff cash advances." },
      { title: "Approval Engine", description: "Approval steps depend on amount, margin or service line. Approvers can delegate, and nobody can approve their own request." },
      { title: "Reports", description: "Seven report pages covering daily, monthly and yearly figures, services and staff performance." },
      { title: "One-Script Deployment", description: "Builds the containers, runs migrations, checks the site is up and can redeploy an earlier version." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Vue 3", "Vuetify", "Pinia", "ApexCharts"] },
      { category: "Backend", technologies: ["Laravel 12", "PHP", "Sanctum"] },
      { category: "Database", technologies: ["PostgreSQL", "Redis"] },
      { category: "DevOps", technologies: ["Docker Compose", "Nginx"] },
    ],
    challenges: [
      "Older salon records were missing from the new ledger: a command with a dry-run mode posts them without changing account balances.",
      "Recording each payment's commission, material cost and what the salon keeps.",
    ],
    outcomes: [
      "Live at masterssalon.shop",
      "A second business now runs on the same ledger",
    ],
  },
  {
    id: 13,
    title: "ShopManager",
    subtitle: "Multi-Branch Retail & Repair OS",
    role: "Solo developer, end to end",
    status: "Live for Hawali Phone Services at hawaliphoneservicecenter.com.",
    date: "2026 - Present",
    description: "A shop system for phone repair and accessories businesses: sales that work offline, repairs, stock across branches and a storefront customers can install.",
    fullDescription: `ShopManager runs the till, the repair desk and the stock room for a phone business with several branches. Customers get their own side: browse, order, request a repair and follow it on one tracking page.

I designed and built it alone. Pages and server actions query the database directly, so there is no separate data API to maintain.`,
    image: shopmanagerImg,
    tags: ["Next.js 16", "React 19", "Prisma", "PostgreSQL", "TypeScript", "PWA", "Tailwind"],
    category: "saas",
    github: "https://github.com/kasasa22/Multi-Branch-Business-Management-Platform",
    webapp: "https://hawaliphoneservicecenter.com",
    liveLinks: [
      { label: "Live Site", url: "https://hawaliphoneservicecenter.com" },
      { label: "GitHub Repo", url: "https://github.com/kasasa22/Multi-Branch-Business-Management-Platform" },
    ],
    features: [
      { title: "Offline Sales", description: "Sales queue in the browser when the internet drops and sync every 15 seconds. Each sale carries its own ID, so nothing is recorded twice." },
      { title: "Repair Workflow", description: "Customers approve or reject quotes online. Delivery writes the sale, its lines and the payment in one transaction." },
      { title: "Tamper-Evident Audit Log", description: "A PostgreSQL trigger links every entry to the one before it with a hash, and other triggers reject edits and deletes." },
      { title: "Branch Stock Transfers", description: "Request, approval, dispatch and receipt, with stock returned if a transfer is cancelled on the way." },
      { title: "Stock Counts", description: "Compares what was counted with what should be there, corrects the stock and reports losses by branch." },
      { title: "Discount Rules", description: "Offers based on cart size, lifetime spend or number of purchases, recalculated by the server at checkout." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", technologies: ["Server Actions", "Auth.js", "Prisma 6"] },
      { category: "Database", technologies: ["PostgreSQL"] },
      { category: "Offline", technologies: ["Dexie", "IndexedDB", "Service Worker"] },
    ],
    challenges: [
      "Selling through internet cuts without duplicate or lost sales",
      "Reducing eight repair statuses to four on existing data, with every record mapped to its new status",
    ],
    outcomes: [
      "Live for a phone repair and accessories shop in Uganda",
      "50+ server actions covering sales, repairs, stock and customers",
    ],
  },
  {
    id: 18,
    title: "QuickRentals",
    subtitle: "Rental Management SaaS for Landlords",
    role: "Builder and operator",
    status: "Live at rentals.quickduuka.com.",
    date: "2026 - Present",
    description: "Landlords manage branches, houses, tenants, invoices, rent payments and expenses from a phone or computer. Part of the Quick Duuka family.",
    fullDescription: `Landlords with several properties often track rent in notebooks and messages. QuickRentals puts every branch, house and tenant in one place, sends the invoices each month and shows what each property really earns.

It runs as its own Laravel application and shares billing with Quick Duuka through an internal service API.`,
    image: quickRentalsImg,
    tags: ["Laravel 13", "PostgreSQL", "PWA", "Mobile Money", "SMS"],
    category: "saas",
    webapp: "https://rentals.quickduuka.com",
    liveLinks: [{ label: "Live Site", url: "https://rentals.quickduuka.com" }],
    features: [
      { title: "Automatic Rent Cycle", description: "On the first of each month every active tenant with a house gets one itemised invoice. Recording a payment emails a receipt with the remaining balance." },
      { title: "Shared Billing", description: "Plans, trials and mobile money payments run through Quick Duuka. If billing is unreachable, landlords keep working." },
      { title: "Landlord Isolation", description: "Records are scoped to their landlord, and branch staff only see their own branch." },
      { title: "Owner-Defined Roles", description: "Owners build roles from 37 permissions that control which sections and actions each person gets." },
      { title: "Sign-up Protection", description: "Bot traps, rate limits and emailed codes screen new accounts before billing starts." },
    ],
    techStack: [
      { category: "Backend", technologies: ["Laravel 13", "PHP 8.3"] },
      { category: "Frontend", technologies: ["Blade", "Bootstrap 5", "PWA"] },
      { category: "Database", technologies: ["PostgreSQL"] },
      { category: "Messaging", technologies: ["SMTP", "Africa's Talking"] },
    ],
    challenges: ["Keeping house occupancy correct as tenants move: it follows the tenant record, and a nightly job repairs any drift."],
    outcomes: ["Live in production with subscription billing through Quick Duuka"],
  },
  {
    id: 21,
    title: "Casa Moda Collections",
    subtitle: "Men's Fashion Online Shop & Management",
    role: "Solo developer, end to end",
    status: "Live at casamodacollections.shop.",
    date: "Nov 2026 - Present",
    description:
      "An online shop for a men's fashion store in Kyanja, Kampala. Customers browse and order on WhatsApp, and the owner runs the catalogue from an admin area.",
    fullDescription: `Casa Moda sells formal wear, smart casual and shoes from its shop in Kyanja. The website shows the collection by category, with sizes, colours and prices, and turns a choice into a ready-to-send WhatsApp order.

Behind it is a management area where the owner and staff add products, upload photos, organise collections and control who has access. The shop installs on a phone like an app and still opens when the connection drops.`,
    image: casaModaImg,
    tags: ["Next.js 16", "Prisma", "Supabase", "Tailwind CSS", "PWA"],
    category: "web app",
    webapp: "https://www.casamodacollections.shop",
    liveLinks: [{ label: "Live Site", url: "https://www.casamodacollections.shop" }],
    features: [
      { title: "WhatsApp Ordering", description: "Customers pick a size and colour, then send the order as a pre-filled WhatsApp message." },
      { title: "Product Management", description: "Create, edit, hide and search products. Photos are compressed in the browser and uploaded straight to storage." },
      { title: "Owner and Staff Accounts", description: "Staff manage the catalogue and only owners manage the team. A password change signs that person out on every device." },
      { title: "Installable Shop", description: "A service worker adds offline support and an install prompt suited to each device." },
      { title: "Local Search", description: "Structured data for the store and each product, with an automatic sitemap, helps shoppers in Kampala find it." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Next.js 16", "React", "Tailwind CSS 4", "shadcn/ui"] },
      { category: "Data", technologies: ["Prisma", "Supabase Postgres", "Supabase Storage"] },
      { category: "Hosting", technologies: ["Vercel"] },
    ],
    challenges: ["Sharing one database project with other sites safely: the shop has its own schema and photo storage, and a guard script blocks commands that could reset the rest."],
    outcomes: ["Live and presenting a real shop's collection online"],
  },
  {
    id: 20,
    title: "Starlight Homes",
    subtitle: "Short-Stay Booking Website, Kampala",
    role: "Solo developer, end to end",
    status: "Live at starlight-homes.vercel.app.",
    date: "Dec 2026",
    description:
      "Guests see live availability for furnished homes in Kyanja and Bukoto, get a total for their dates and book on WhatsApp.",
    fullDescription: `Starlight Homes rents furnished apartments and studios by the night. Each stay has its own page with photos, prices, house rules and a live calendar, and booking opens a pre-filled WhatsApp message.

Owners and staff manage stays, photos and bookings from an admin area. A saved booking removes those nights from the public calendar straight away.`,
    image: starlightImg,
    tags: ["Next.js 16", "Prisma", "Supabase", "Tailwind CSS"],
    category: "web app",
    webapp: "https://starlight-homes.vercel.app",
    liveLinks: [{ label: "Live Site", url: "https://starlight-homes.vercel.app" }],
    features: [
      { title: "Live Calendar", description: "Booked and free nights per stay, without exposing guest names or phone numbers." },
      { title: "WhatsApp Booking", description: "Dates and total are worked out on the page, then sent as a ready-to-go message." },
      { title: "Owner Admin", description: "Stays, photos, bookings and blocked dates managed without a developer." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Next.js 16", "React 19", "Tailwind CSS 4"] },
      { category: "Data", technologies: ["Prisma", "Supabase Postgres", "Supabase Storage"] },
      { category: "Hosting", technologies: ["Vercel"] },
    ],
    challenges: ["Preventing double bookings when two admins save at once: each booking re-checks for overlaps inside a serializable transaction."],
    outcomes: ["Live, with bookings sent through WhatsApp"],
  },
  {
    id: 19,
    title: "Abasajja Construction",
    subtitle: "House Plans Catalogue & Company Website",
    role: "Sole developer of the Laravel site",
    status: "Live at abasajjaconstructioncompany.com.",
    date: "Mar - Aug 2026",
    description: "A construction company's website where clients browse ready house plans by size, style and category, then ask for a quote or a custom design.",
    fullDescription: `Abasajja Construction designs and builds homes in Uganda. The site lets clients search ready-made house plans, choose a package and send an itemised enquiry on WhatsApp.

I rebuilt it in Laravel, starting from the branding and page ideas of an earlier React version by another developer.`,
    image: abasajjaConstructionImg,
    tags: ["Laravel 12", "Filament", "Tailwind CSS", "Docker"],
    category: "web app",
    webapp: "https://www.abasajjaconstructioncompany.com",
    liveLinks: [{ label: "Live Site", url: "https://www.abasajjaconstructioncompany.com" }],
    features: [
      { title: "Plan Search", description: "Instant filters for category, bedrooms, budget and size, which the menus can open already set." },
      { title: "Enquiry Cart", description: "Clients collect plan packages and send them as one WhatsApp message." },
      { title: "Admin Area", description: "The team manages its gallery, blog, staff profiles and testimonials in Filament." },
    ],
    techStack: [
      { category: "Backend", technologies: ["Laravel 12", "PHP 8.3", "Filament 5"] },
      { category: "Frontend", technologies: ["Blade", "Alpine.js", "Tailwind CSS 4"] },
      { category: "Hosting", technologies: ["Docker", "Nginx"] },
    ],
    challenges: ["Keeping large project photos sharp and well framed across phones and desktops"],
    outcomes: [
      "Live at abasajjaconstructioncompany.com",
    ],
  },
  {
    id: 1,
    title: "SchoolBooks",
    subtitle: "School Management Platform",
    role: "Full-stack developer on a team, diocese features",
    status: "Live at schoolbooks.app.",
    date: "Mar - Jun 2026",
    description:
      "A school management platform used in Uganda. I joined the team to build the side that lets a diocese oversee all of its schools.",
    fullDescription: `SchoolBooks was already running when I joined: other developers built the core school system from 2022. A diocese runs many schools, and it needed one place to see them all.

I created the diocese dashboard and wrote much of the API behind it, then added messaging between schools and their diocese. A teammate has since extended the dashboard.`,
    image: schoolbookImg,
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Docker"],
    category: "saas",
    github: "https://github.com/kasasa22",
    webapp: "https://schoolbooks.app/",
    liveLinks: [
      { label: "Main App", url: "https://schoolbooks.app/" },
      { label: "Diocese Portal", url: "https://uecd.schoolbooks.app/" },
    ],
    features: [
      { title: "Diocese Dashboard", description: "Created the portal where a diocese follows enrolment, attendance, teachers, class performance and exam results across its schools." },
      { title: "Bulk School Registration", description: "Register many schools from one Excel template. Each school is saved in its own transaction, and rows that fail are reported." },
      { title: "School and Diocese Messaging", description: "Inbox, compose and message details in the school app, with the endpoints and database fields behind them." },
      { title: "Lesson Plans and Resources", description: "Diocese staff review and approve lesson plans, one by one or in bulk, and share teaching resources by class and subject." },
      { title: "Fairer Report Card Ranking", description: "Updated the ranking to compare average aggregate and subjects attempted, so a student who sat fewer papers is not placed higher by mistake." },
      { title: "Automated Deployment", description: "Added Docker images and GitHub Actions deployment for the API, both web apps and the database migrations." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["React", "Ant Design", "Vite", "Recharts"] },
      { category: "Backend", technologies: ["Node.js", "Express", "Sequelize"] },
      { category: "Database", technologies: ["PostgreSQL", "Laravel migrations"] },
      { category: "DevOps", technologies: ["Docker", "Nginx", "GitHub Actions"] },
    ],
    challenges: [
      "Adding a level above the school to a system designed around single schools",
      "Registering many schools at once without one bad row blocking the rest",
    ],
    outcomes: [
      "Diocese dashboard merged and extended by the team",
      "Four codebases set up to deploy automatically from their main branch",
    ],
  },
  {
    id: 2,
    title: "Seeta League",
    subtitle: "Alumni Football League Platform",
    role: "Sole developer",
    status: "Live at seetaleague.org.",
    date: "Oct 2025 - Aug 2026",
    description: "The website and management system for an alumni football league: fixtures, results, standings, player profiles, statistics and team registration.",
    fullDescription: `Seeta League runs a football championship for former students. Fans follow fixtures, results and the table, captains register their squads, and organisers run the season from an admin area.

The interface began from a generated starter project. I built the league system on top of it and moved it from one season to several.`,
    image: seetaleagueImg,
    tags: ["Next.js", "Supabase", "PostgreSQL", "TypeScript", "Tailwind CSS"],
    category: "web app",
    github: "https://github.com/kasasa22",
    webapp: "https://www.seetaleague.org/",
    liveLinks: [{ label: "Live Site", url: "https://www.seetaleague.org/" }],
    features: [
      { title: "Automatic Standings", description: "A PostgreSQL trigger rebuilds the season's table whenever a result is added, edited or deleted." },
      { title: "Captain Registration", description: "Captains register their team and players with logos and photos, with a deadline for player registration." },
      { title: "Statistics Centre", description: "Top scorers, assists, clean sheets, form, points progression and player comparison." },
      { title: "Multiple Seasons", description: "Past seasons stay viewable while a new one runs." },
      { title: "AI-Drafted Match Reports", description: "Reports and round-ups drafted from recorded results and scorers." },
      { title: "League Administration", description: "Score and event entry, finances, messaging, activities and PDF export, controlled by roles." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", technologies: ["Supabase", "PostgreSQL", "Row-Level Security"] },
      { category: "Hosting", technologies: ["Vercel"] },
    ],
    challenges: [
      "Keeping every season's table correct when old results are edited",
    ],
    outcomes: [
      "Live and covering several seasons of the league",
    ],
  },
  {
    id: 4,
    title: "AirQo Beacon",
    subtitle: "Air-Quality Device Monitoring",
    role: "Main developer, small team",
    date: "Jan 2025 - Sep 2025",
    description: "A monitoring platform for AirQo's air-quality devices: it collects their readings, scores their health and shows which ones need attention.",
    fullDescription: `AirQo measures air quality through devices spread across many locations, and a device that stops reporting leaves a gap in the data. Beacon collects status and readings, works out how healthy each device is and flags the ones at risk.

I was the main developer of the first version, then built its backend service inside AirQo's own shared API repository.`,
    image: airqoBeaconImg,
    tags: ["Python", "Apache Airflow", "FastAPI", "PostgreSQL", "Next.js"],
    category: "data",
    github: "https://github.com/kasasa22",
    webapp: "https://airqo.net/products/beacon",
    liveLinks: [{ label: "AirQo Beacon Product", url: "https://airqo.net/products/beacon" }],
    diagramKey: "airqo",
    features: [
      { title: "Data Pipelines", description: "Airflow jobs load device details and readings into PostgreSQL, with timeouts, retries and duplicate checks." },
      { title: "Device Health Scoring", description: "Hourly jobs score uptime and data completeness, and flag risk from battery, signal and uptime trends." },
      { title: "Fault Detection", description: "Checks find devices that stopped sending data, changed status or went inactive." },
      { title: "Beacon API", description: "A FastAPI and SQLModel service covering devices, sites, data transmission and network performance." },
      { title: "Dashboard Pages", description: "Device list, map, device details and site analytics in Next.js." },
    ],
    techStack: [
      { category: "Data", technologies: ["Python", "Apache Airflow", "dbt"] },
      { category: "API", technologies: ["FastAPI", "SQLModel"] },
      { category: "Database", technologies: ["PostgreSQL"] },
      { category: "Frontend", technologies: ["Next.js", "TypeScript"] },
    ],
    challenges: [
      "Handling missing and repeated sensor readings, and showing times consistently in East Africa Time",
      "Turning battery, signal and uptime trends into a simple risk level for each device",
    ],
    outcomes: [
      "Backend service merged into AirQo's shared API repository",
    ],
  },
  {
    id: 5,
    title: "AIBOS Fact-Verification Platform",
    role: "Software engineer",
    subtitle: "Multimodal AI Fact-Check + Misinformation Graph",
    date: "Dec 2024 - Mar 2026",
    description:
      "AI agents and multimodal (text, image, audio, video) fact-verification with a Neo4j misinformation graph on GCP: 40% reduction in misinformation reach.",
    fullDescription: `A production AI platform combining LLM agents (Dify + Ollama), the Google Gemini API and PyTorch for multimodal fact verification. Ingestion pipelines process 1,000+ social media URLs weekly, and Neo4j network analysis maps misinformation propagation, influencer and bot clusters. Deployed on GCP with Terraform-managed infrastructure.`,
    image: aibosImg,
    tags: ["Python", "FastAPI", "Ollama", "Gemini", "Neo4j", "GCP", "Terraform"],
    category: "ai",
    github: "https://github.com/kasasa22",
    webapp: "https://aibos.co.jp/ja",
    liveLinks: [{ label: "AIBOS", url: "https://aibos.co.jp/ja" }],
    diagramKey: "aibos",
    features: [
      { title: "AI Agents", description: "Deployed AI agents using Dify + Ollama with custom LLM models for task automation." },
      { title: "Multimodal Fact-Check", description: "Text, image, audio and video verification pipelines using Google Gemini + PyTorch." },
      { title: "Misinformation Graph", description: "Neo4j-based network analysis for influencer/bot detection and cluster propagation mapping." },
      { title: "Cloud Native", description: "FastAPI microservices on GCP Cloud Run with Pub/Sub, Firestore, Cloud Tasks; infra as code via Terraform." },
    ],
    techStack: [
      { category: "AI", technologies: ["Ollama", "Dify", "Google Gemini", "PyTorch"] },
      { category: "Backend", technologies: ["FastAPI", "Python", "Clean Architecture"] },
      { category: "Data", technologies: ["Neo4j", "Firestore"] },
      { category: "Cloud", technologies: ["GCP Cloud Run", "Pub/Sub", "Cloud Tasks", "Terraform"] },
      { category: "Frontend", technologies: ["Next.js", "D3.js", "Three.js", "React Native"] },
    ],
    challenges: [
      "Processing thousands of multimodal URLs weekly with rate limiting and DLQs",
      "Modeling misinformation propagation as a graph analysis problem",
    ],
    outcomes: [
      "40% reduction in misinformation reach across monitored networks",
      "1,000+ URLs processed weekly through the pipeline",
    ],
  },
  {
    id: 6,
    title: "Football Team Management System",
    subtitle: "Club Payments and Records",
    role: "Main developer, full stack",
    date: "2025",
    description: "A club management app for players, fees and match days, with payment reports that carry each player's unpaid balance forward.",
    fullDescription: `Football clubs collect annual, monthly, pitch and match-day fees, often on paper. This system records who has paid, carries arrears into the next month and gives the treasurer reports to print.

The interface began from a generated starter project. I built the backend, database and reporting.`,
    image: footballImg,
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Docker"],
    category: "web app",
    github: "https://github.com/kasasa22",
    webapp: "",
    liveLinks: [],
    features: [
      { title: "Arrears Carried Forward", description: "Monthly and pitch fee reports include each player's unpaid balance from earlier months." },
      { title: "Fees per Player", description: "Annual, monthly, pitch and match-day fees set for each player, with upcoming and overdue payments on the dashboard." },
      { title: "Reports", description: "Annual, monthly, pitch, match-day and daily reports with search, filters and a print layout." },
      { title: "Roles", description: "Admin, manager, treasurer and viewer accounts." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Next.js 15", "React 19", "TypeScript"] },
      { category: "Backend", technologies: ["FastAPI", "SQLAlchemy 2"] },
      { category: "Database", technologies: ["PostgreSQL 15"] },
      { category: "DevOps", technologies: ["Docker Compose"] },
    ],
    challenges: [
      "Fees differ by player and by type, so balances are worked out per person",
    ],
    outcomes: [
      "Later rebuilt as a single Next.js application",
    ],
  },
  {
    id: 7,
    title: "Shop Inventory & Cash Management",
    subtitle: "Stock, Debtors and Daily Cash",
    role: "Solo developer, end to end",
    date: "Nov 2025 - Feb 2026",
    description: "A back-office system for a shop: sales and stock, profit, debtors and creditors, banking and a daily cash report.",
    fullDescription: `At the end of the day a shop owner needs one answer: does the cash match the sales? This system records sales, debts, expenses and bank deposits, then works out how much cash should be there.`,
    image: ecommerceImg,
    tags: ["Vue 3", "Pinia", "Supabase", "Tailwind CSS", "PostgreSQL"],
    category: "web app",
    github: "https://github.com/kasasa22",
    webapp: "https://e-commerce-website-one-ashen.vercel.app/",
    liveLinks: [{ label: "Live Demo", url: "https://e-commerce-website-one-ashen.vercel.app/" }],
    features: [
      { title: "Daily Cash Report", description: "Carries the opening balance forward and works out expected cash, to compare with what was counted." },
      { title: "Debtors and Creditors", description: "Part payments, running balances and payment history." },
      { title: "Sales, Stock and Profit", description: "Each sale checks stock, reduces it and records the profit. Editing a past sale puts the original stock back first." },
      { title: "Roles in the Database", description: "Superadmin, admin and seller access applied in the app and by PostgreSQL policies." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["Vue 3", "Pinia", "Tailwind CSS", "Vite"] },
      { category: "Backend", technologies: ["Supabase", "PostgreSQL", "Row-Level Security"] },
    ],
    challenges: [
      "Correcting a past sale without corrupting stock or profit",
    ],
    outcomes: [
      "Covers sales, debts, expenses and banking in one place",
    ],
  },
  {
    id: 8,
    title: "Rental Management System",
    subtitle: "Property Management Solution",
    role: "Contributor, team of three",
    date: "Apr - Sep 2024",
    description: "A property rental system in PHP. I reworked its screens and reports on top of an existing application.",
    fullDescription: `The core application was written by a colleague in 2023. I redesigned the main screens so they work on phones, built the reports page and prepared the Docker setup.`,
    image: rental,
    tags: ["PHP", "JavaScript", "AJAX", "MySQL"],
    category: "web app",
    github: "https://github.com/kasasa22/Rental_Management_system.git",
    webapp: "",
    liveLinks: [],
    features: [
      { title: "Interface Rework", description: "Tenant, payment, expense, house and user screens redesigned with layouts that work on phones." },
      { title: "Reports Page", description: "One page linking the payment, balance and expense reports." },
      { title: "Docker Setup", description: "An image and compose file for running the application." },
    ],
    techStack: [
      { category: "Backend", technologies: ["PHP", "MySQL"] },
      { category: "Frontend", technologies: ["jQuery", "Bootstrap"] },
      { category: "DevOps", technologies: ["Docker"] },
    ],
    challenges: [
      "Improving an existing PHP system without rewriting it",
    ],
    outcomes: [
      "A consistent interface across the main screens",
    ],
  },
  {
    id: 9,
    title: "Car Sales Management System",
    subtitle: "Dealership Management Platform",
    role: "Solo developer",
    date: "2024",
    description: "A dealership system for vehicle stock, full and installment sales, and profit on each car.",
    fullDescription: `A car's real profit depends on more than its price: repairs, parking and broker fees all eat into it. This system tracks those costs per vehicle alongside full and installment sales. The interface uses a Bootstrap admin template.`,
    image: car,
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    category: "web app",
    github: "https://github.com/kasasa22/Car_management.git",
    webapp: "",
    liveLinks: [],
    features: [
      { title: "Sales in One Step", description: "A sale is recorded, the car is marked as sold and the activity is logged in one transaction." },
      { title: "Installments", description: "Each payment reduces the balance on both the sale and the vehicle." },
      { title: "Profit per Vehicle", description: "A monthly report covering purchase price, expenses, parking and broker fees." },
    ],
    techStack: [
      { category: "Backend", technologies: ["Laravel 11", "PHP 8.2"] },
      { category: "Frontend", technologies: ["Blade", "Bootstrap"] },
      { category: "Database", technologies: ["MySQL"] },
    ],
    challenges: [
      "Keeping sale and vehicle balances in step as installments come in",
    ],
    outcomes: [
      "Shows the true cost and profit of each car",
    ],
  },
  {
    id: 10,
    title: "Pharmacy Management System",
    subtitle: "Healthcare Inventory Solution",
    date: "2023",
    description:
      "Pharmacy operations: inventory, expiry tracking, cashier and sales reporting for a Kampala pharmacy.",
    fullDescription: `Comprehensive pharmacy operations for a private pharmacy in Kampala: inventory control, sales tracking and detailed reporting.`,
    image: pham,
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    category: "web app",
    github: "https://github.com/kasasa22/pharmacy.git",
    webapp: "",
    liveLinks: [],
    features: [
      { title: "Inventory Management", description: "Stock levels, expiry dates, low-stock alerts." },
      { title: "Cashier System", description: "POS with transaction tracking and receipt generation." },
      { title: "Sales Reporting", description: "Daily, weekly, monthly sales reports with profit analysis." },
    ],
    techStack: [
      { category: "Backend", technologies: ["PHP", "MySQL"] },
      { category: "Frontend", technologies: ["JavaScript", "Bootstrap"] },
    ],
    challenges: ["Expiry date tracking with alerts"],
    outcomes: ["Improved inventory visibility"],
  },
  {
    id: 11,
    title: "Tours and Travel Website",
    subtitle: "Travel Booking Platform",
    role: "Solo developer, from a template",
    date: "2024",
    description: "A marketing website for a tour company, adapted from a Bootstrap template with the company's branding, services and packages.",
    fullDescription: `A website for a local tour company. I adapted a ready-made Bootstrap template with its branding, services, tour packages and photo gallery, and wrote the contact form that emails enquiries to the team.`,
    image: travel,
    tags: ["HTML", "CSS", "JavaScript", "PHP"],
    category: "web app",
    github: "https://github.com/kasasa22/PleasureSafarTours.git",
    webapp: "",
    liveLinks: [],
    features: [
      { title: "Tour Packages", description: "An overview of the company's trips and services." },
      { title: "Contact Form", description: "Checks each enquiry and emails it to the company." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["HTML", "CSS", "JavaScript"] },
      { category: "Backend", technologies: ["PHP"] },
    ],
    challenges: [
      "Fitting the company's own content into a template",
    ],
    outcomes: [
      "A complete marketing site for the company",
    ],
  },
  {
    id: 12,
    title: "Weather App",
    subtitle: "Real-time Weather Forecasts",
    date: "2024",
    description:
      "ReactJS weather app pulling real-time forecasts, current conditions and multi-day predictions from Rapid API.",
    fullDescription: `A modern weather application built with ReactJS integrating Rapid API for real-time, accurate weather information for any location globally.`,
    image: app,
    tags: ["ReactJS", "Rapid API", "JavaScript"],
    category: "web app",
    github: "https://github.com/kasasa22/Weather-App.git",
    webapp: "",
    liveLinks: [],
    features: [
      { title: "Real-time Weather", description: "Current temperature, humidity and wind speed." },
      { title: "Location Search", description: "Search any city worldwide for local conditions." },
      { title: "Forecasts", description: "Multi-day forecasts with detailed predictions." },
    ],
    techStack: [
      { category: "Frontend", technologies: ["ReactJS", "CSS"] },
      { category: "API", technologies: ["Rapid API"] },
    ],
    challenges: ["API rate limit handling"],
    outcomes: ["Reliable weather info access"],
  },
];

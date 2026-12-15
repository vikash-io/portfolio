export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  featured: boolean;
  summary: string;
  overview: string;
  problem: string;
  approach: string;
  architecture: string[];
  implementedFeatures: string[];
  techStack: string[];
  githubUrl?: string;
  metricNote?: string;
  importantNote?: string;
  sceneType:
    | "incidentdesk"
    | "datadrifters"
    | "itzu"
    | "sovereign-ai"
    | "twincare"
    | "aura"
    | "kickback";
  palette: {
    bg: string;
    accent: string;
  };
}

export interface SkillDiscipline {
  id: string;
  index: string;
  title: string;
  statement: string;
  items: string[];
  accentHex: string;
}

export interface ExperienceRecord {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  department?: string;
  duration: string;
  current: boolean;
  technologies: string[];
  description: string;
}

export interface AchievementRecord {
  id: string;
  index: string;
  title: string;
  context: string;
  note?: string;
}

export const IDENTITY = {
  name: "Vikash",
  monogram: "VIKASH",
  creativeConcept: "THE FUTURE IS BUILT, NOT IMAGINED.",
  heroHeadline: "I build intelligent systems and turn ambitious ideas into reality.",
  heroRole: "AI Developer. Software Engineer. Technology Builder.",
  heroIntro:
    "I explore artificial intelligence, engineer software products and experiment with technology that solves real problems.",
  location: "Coimbatore, Tamil Nadu, India",
  college: "KPR Institute of Engineering and Technology",
  shortCollege: "KPRIET",
  degree: "B.E. Computer Science and Engineering",
  graduationYear: "2029",
  cgpa: "8.9",
  email: "vikash12lokesh@gmail.com",
  github: "https://github.com/vikash-io",
  linkedin: "https://www.linkedin.com/in/vikash-l-ba295a420/",
  reflexLabs: "https://www.reflexlabs.ai/",
  story: [
    "I am Vikash, a Computer Science and Engineering student in Coimbatore driven by a simple conviction: the best way to understand technology is to build it from first principles.",
    "My work sits at the intersection of artificial intelligence, full-stack software engineering, and physical hardware. Whether designing a hybrid retrieval engine over legal judgments, enforcing production incident workflows, or prototyping an ESP32 companion device, I care deeply about architecture, clarity, and real-world utility.",
    "I enjoy dissecting ambiguous problems, researching practical solutions, and carrying ideas all the way from rough sketch to working system.",
  ],
  timeline: [
    {
      period: "2025 — 2029",
      title: "B.E. Computer Science and Engineering",
      place: "KPR Institute of Engineering and Technology (KPRIET)",
      detail: "Maintaining an 8.9 CGPA while building AI, full-stack, and embedded systems outside the classroom.",
    },
    {
      period: "Jan — Feb 2026",
      title: "Software Team Intern",
      place: "Roots, Ganapathy Main Branch",
      detail: "Four-week internship inside the Software Team working across Power BI, HRMS, and SAP enterprise environments.",
    },
    {
      period: "2026",
      title: "24-Hour National Hackathon & Competitive Builds",
      place: "Karunya University · AIC RISE · Code'O Clock",
      detail: "Placed 5th at Karunya University's 24-hour national hackathon and shipped Team Data Drifters at HACKNEX 2026.",
    },
    {
      period: "Current",
      title: "AI Developer Intern",
      place: "Reflex Labs",
      detail: "Building and iterating on applied AI systems at Reflex Labs.",
    },
  ],
} as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "incidentdesk",
    index: "01",
    title: "IncidentDesk",
    subtitle: "Controlled Production Incident Management",
    category: "Full-Stack Engineering",
    year: "2026",
    status: "67/67 Tests Passing",
    featured: true,
    metricNote: "67/67 tests passing in latest reported local test run",
    summary:
      "A full-stack MERN incident management platform that replaces chaotic chat-room outage coordination with an enforced lifecycle, clear ownership, and an immutable audit trail.",
    overview:
      "IncidentDesk gives engineering teams a structured operational backbone when production breaks. Every incident receives an owner, moves through a server-enforced state machine, records every step on a timeline, and tracks response metrics.",
    problem:
      "Small engineering teams often coordinate outages in informal chat groups—ownership becomes unclear, history disappears, incidents are closed without confirmed fixes, and teams have no reliable measure of response speed.",
    approach:
      "Designed a strict backend state machine where transitions cannot be skipped, paired with role-aware authentication, timeline logging, and automated test coverage across the API and workflows.",
    architecture: [
      "Server-enforced lifecycle: OPEN → ACKNOWLEDGED → INVESTIGATING → RESOLVED, with invalid jumps returning 409 INVALID_TRANSITION.",
      "Mandatory resolution notes when closing an incident and a required reason when reopening.",
      "Chronological audit timeline and response-time metrics surfaced on the team dashboard.",
    ],
    implementedFeatures: [
      "Enforced incident state transitions",
      "Authentication and authorization",
      "Timeline audit logging",
      "Response metrics dashboard",
      "Automated test suite (67/67 passing)",
    ],
    techStack: ["MERN Stack", "JavaScript", "REST APIs", "Auth & RBAC", "Automated Testing"],
    githubUrl: "https://github.com/vikash-io/incident-desk1",
    sceneType: "incidentdesk",
    palette: { bg: "#101218", accent: "#4c6ef5" },
  },
  {
    slug: "datadrifters",
    index: "02",
    title: "DataDrifters",
    subtitle: "Privacy-First Civil Legal AI & Citation Verifier",
    category: "AI / Legal Technology",
    year: "2026",
    status: "HACKNEX 2026 Build",
    featured: true,
    summary:
      "A locally deployable civil legal AI platform that ingests case PDFs, detects contradictions, drafts grounded legal documents, and strips any claim it cannot verify against source text.",
    overview:
      "Built by Team Data Drifters for HACKNEX 2026, DataDrifters combines hybrid retrieval (BM25 + dense embeddings with Reciprocal Rank Fusion) and a pure-Python citation validator so every generated fact carries a clickable chunk ID and exact source quote.",
    problem:
      "General-purpose LLMs hallucinate citations, dates, and statutory sections—an unacceptable failure mode in legal workflows where sensitive case files also demand privacy-first deployment.",
    approach:
      "Paired offline-capable hybrid retrieval (ChromaDB + BM25 with graceful fallback) with a deterministic Python claim validator that checks quotes, names, numbers, dates, sections, and Acts before anything reaches the user.",
    architecture: [
      "PyMuPDF text extraction with selective OCR only for scanned pages.",
      "Hybrid retrieval fusing BM25 keyword search and dense embeddings via RRF + reranking.",
      "Pure-Python citation and claim verifier enforcing exact quote grounding.",
      "Contradiction detection and missing-information confidence report prior to drafting.",
    ],
    implementedFeatures: [
      "Offline / privacy-first RAG pipeline",
      "Hybrid ChromaDB + BM25 retrieval",
      "Grounded drafting (bail applications, notices, affidavits)",
      "Contradiction & missing-info report",
      "Verified RAG Q&A with clickable citations",
    ],
    techStack: ["Python", "ChromaDB", "BM25", "Machine Learning", "RAG", "LLMs"],
    githubUrl: "https://github.com/vikash-io/legal-assistant-",
    sceneType: "datadrifters",
    palette: { bg: "#11131a", accent: "#d97706" },
  },
  {
    slug: "itzu",
    index: "03",
    title: "itzu / Goofy by Bloop",
    subtitle: "ESP32 Companion Hardware & Digital Showroom",
    category: "Hardware / Product Development",
    year: "2026",
    status: "In Development",
    featured: true,
    summary:
      "An interactive ESP32-based companion device developed under Bloop, paired with an interactive digital showroom exploring expressive hardware behaviors and product finishes.",
    overview:
      "itzu (featuring Product 01: Goofy under the Bloop brand) bridges embedded firmware experimentation with consumer product design—combining an ESP32 hardware concept with an interactive web showroom.",
    problem:
      "Designing a tangible companion product requires iterating simultaneously on physical form, embedded responsiveness, connectivity, and how the product feels before committing to manufacturing.",
    approach:
      "Built parallel tracks: ESP32 hardware/firmware experimentation for companion interactions alongside a Next.js + Framer Motion digital showroom demonstrating expressions, Bluetooth audio, Wi-Fi photo frames, and finishes.",
    architecture: [
      "ESP32 microcontroller hardware integration and firmware experimentation.",
      "Interactive digital showroom built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
      "Ongoing industrial design and manufacturing feasibility research under Bloop.",
    ],
    implementedFeatures: [
      "ESP32 hardware & firmware prototyping",
      "Interactive digital showroom",
      "Animated companion expressions & device states",
      "Finish and hardware concept exploration",
    ],
    techStack: ["ESP32", "Embedded Systems", "TypeScript", "Next.js", "Framer Motion"],
    githubUrl: "https://github.com/vikash-io/itzu",
    sceneType: "itzu",
    palette: { bg: "#141216", accent: "#e09f3e" },
  },
  {
    slug: "sovereign-ai",
    index: "04",
    title: "Sovereign AI",
    subtitle: "Local LLM Execution & Independent AI Infrastructure",
    category: "AI / Local Infrastructure",
    year: "2026",
    status: "Research & Experimentation",
    featured: false,
    summary:
      "An exploration of running capable open-weight language models locally—evaluating Qwen 3 32B and Gemma 3 for independent, privacy-oriented AI workflows.",
    overview:
      "Sovereign AI investigates how far local open-weight models can go without cloud inference dependencies, focusing on practical model experimentation and private execution.",
    problem:
      "Relying exclusively on hosted cloud APIs introduces latency, recurring cost, and data-governance trade-offs for sensitive personal or enterprise workflows.",
    approach:
      "Benchmarked and experimented with Qwen 3 32B and Gemma 3 locally, studying prompt behavior and self-hosted inference ergonomics.",
    architecture: [
      "Local open-weight model execution with Qwen 3 32B and Gemma 3.",
      "Privacy-oriented prompt and inference experimentation independent of third-party APIs.",
    ],
    implementedFeatures: [
      "Local LLM execution experiments",
      "Qwen 3 32B & Gemma 3 evaluation",
      "Privacy-oriented workflow design",
    ],
    techStack: ["Qwen 3 32B", "Gemma 3", "Local LLMs", "Prompt Engineering", "Python"],
    sceneType: "sovereign-ai",
    palette: { bg: "#101216", accent: "#94a3b8" },
  },
  {
    slug: "twincare",
    index: "05",
    title: "TwinCare",
    subtitle: "Document-Centric Healthcare Application Prototype",
    category: "AI Application",
    year: "2026",
    status: "Prototype (Backend Ready)",
    featured: false,
    importantNote: "No AI model was connected at the last reported stage.",
    summary:
      "A healthcare application prototype featuring a FastAPI backend structured for PDF and medical image ingestion, paired with a React + TypeScript frontend.",
    overview:
      "TwinCare lays the API and upload foundation for a preventive digital health twin—enabling clinical PDFs and medical images to be ingested cleanly into an AI-ready architecture.",
    problem:
      "Medical records are fragmented across PDFs and images, making structured ingestion a prerequisite before any downstream intelligence can operate reliably.",
    approach:
      "Built a clean FastAPI backend for multipart PDF and image uploads alongside a React, Vite, and TypeScript frontend.",
    architecture: [
      "FastAPI backend handling PDF and image upload pipelines.",
      "React + TypeScript + Tailwind CSS client interface.",
      "Modular AI integration boundary (no AI model connected at the last reported stage).",
    ],
    implementedFeatures: [
      "FastAPI backend",
      "PDF upload support",
      "Image upload support",
      "AI integration architecture",
    ],
    techStack: ["FastAPI", "Python", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/vikash-io/twin-care",
    sceneType: "twincare",
    palette: { bg: "#101418", accent: "#3b82f6" },
  },
  {
    slug: "aura",
    index: "06",
    title: "Aura",
    subtitle: "Completed iOS Application",
    category: "iOS Development",
    year: "2026",
    status: "Completed",
    featured: false,
    summary: "An iOS application project completed from initial concept through working mobile build.",
    overview:
      "Aura is a completed iOS application project focused on clean mobile interface craft and native execution.",
    problem: "Translating an application concept into a complete, cohesive iOS user experience.",
    approach: "Designed and built the iOS application end-to-end.",
    architecture: ["Native iOS application architecture and mobile UI implementation."],
    implementedFeatures: ["Completed iOS application build"],
    techStack: ["iOS Development"],
    sceneType: "aura",
    palette: { bg: "#131118", accent: "#a78bfa" },
  },
  {
    slug: "kickback",
    index: "07",
    title: "KickBack",
    subtitle: "Gamified Ankle Rehabilitation Telemetry System",
    category: "Rehabilitation Technology",
    year: "2026",
    status: "Prototype",
    featured: false,
    summary:
      "A football-themed gamified ankle rehabilitation desktop suite processing wireless ESP32 + MPU6050 6-DOF sensor telemetry into interactive exercises.",
    overview:
      "KickBack transforms repetitive ankle rehabilitation movements into an engaging football-themed desktop experience by streaming real-time 6-DOF IMU telemetry over UDP.",
    problem:
      "Physical rehabilitation routines can feel monotonous, reducing patient consistency and making range-of-motion tracking difficult at home.",
    approach:
      "Combined an ankle-mounted MPU6050 sensor and ESP32 wireless UDP transmitter with a PySide6 + Pygame desktop suite and NumPy complementary filtering.",
    architecture: [
      "ESP32 + MPU6050 6-DOF wireless IMU streaming over asynchronous UDP (QThread).",
      "NumPy complementary filtering, angle estimation, and dynamic ROM calculation.",
      "PySide6 (Qt 6) desktop shell embedding Pygame 2D pitch physics and SQLite session storage.",
    ],
    implementedFeatures: [
      "Wireless UDP telemetry listener",
      "Complementary angle & ROM calculation",
      "PySide6 + Pygame interactive pitch",
      "SQLite session persistence",
    ],
    techStack: ["Python", "ESP32", "MPU6050", "PySide6", "Pygame", "NumPy", "SQLite"],
    githubUrl: "https://github.com/vikash-io/Kickback",
    sceneType: "kickback",
    palette: { bg: "#101414", accent: "#2dd4bf" },
  },
];

export const SKILL_DISCIPLINES: SkillDiscipline[] = [
  {
    id: "ai",
    index: "01",
    title: "Artificial Intelligence",
    statement: "Designing grounded retrieval pipelines, prompt architectures, and local open-weight model workflows.",
    items: [
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "RAG",
      "Qwen",
      "Gemma",
      "Hugging Face",
    ],
    accentHex: "#4c6ef5",
  },
  {
    id: "programming",
    index: "02",
    title: "Programming",
    statement: "Core languages spanning systems foundations, backend services, and interactive web interfaces.",
    items: ["Python", "C", "JavaScript", "HTML", "CSS"],
    accentHex: "#e09f3e",
  },
  {
    id: "frontend",
    index: "03",
    title: "Frontend",
    statement: "Building responsive, motion-rich component interfaces.",
    items: ["React"],
    accentHex: "#60a5fa",
  },
  {
    id: "backend",
    index: "04",
    title: "Backend",
    statement: "Structuring clean, type-safe APIs and server-enforced application workflows.",
    items: ["FastAPI", "REST APIs"],
    accentHex: "#34d399",
  },
  {
    id: "databases",
    index: "05",
    title: "Databases & Retrieval",
    statement: "Combining relational storage with vector and lexical search engines.",
    items: ["PostgreSQL", "Supabase", "ChromaDB", "BM25"],
    accentHex: "#a78bfa",
  },
  {
    id: "hardware",
    index: "06",
    title: "Hardware & Embedded",
    statement: "Bridging physical sensors, microcontrollers, and wireless telemetry with software.",
    items: ["ESP32", "Arduino"],
    accentHex: "#f59e0b",
  },
  {
    id: "tools",
    index: "07",
    title: "Tools & Enterprise",
    statement: "Daily engineering workflows alongside enterprise business systems exposure.",
    items: ["Git", "GitHub", "VS Code", "Google Colab", "Power BI", "SAP", "HRMS"],
    accentHex: "#94a3b8",
  },
];

export const EXPERIENCE: ExperienceRecord[] = [
  {
    id: "reflex-labs",
    role: "AI Developer Intern",
    organization: "Reflex Labs",
    organizationUrl: "https://www.reflexlabs.ai/",
    duration: "Current",
    current: true,
    technologies: ["Artificial Intelligence", "LLMs", "Software Engineering"],
    description:
      "Currently working as an AI Developer Intern at Reflex Labs, building and iterating on applied AI systems.",
  },
  {
    id: "roots",
    role: "Software Team Intern",
    organization: "Roots, Ganapathy Main Branch",
    department: "Software Team",
    duration: "January 2026 – February 2026 (4 weeks)",
    current: false,
    technologies: ["Power BI", "HRMS", "SAP"],
    description:
      "Completed a four-week internship in the software team, gaining exposure to enterprise software environments and business systems.",
  },
];

export const ACHIEVEMENTS: AchievementRecord[] = [
  {
    id: "karunya",
    index: "01",
    title: "5th Place — Karunya University 24-Hour National Hackathon",
    context: "Karunya University · National Hackathon (Hacknex)",
    note: "Recognized among competing teams in a 24-hour national-level build sprint.",
  },
  {
    id: "aic-rise",
    index: "02",
    title: "Participant — AIC RISE",
    context: "AIC RISE",
  },
  {
    id: "code-o-clock",
    index: "03",
    title: "Participant — Code'O Clock",
    context: "Code'O Clock",
  },
];

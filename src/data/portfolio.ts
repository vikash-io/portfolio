export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  group: "Software" | "AI" | "Hardware";
  showOnHome: boolean;
  summary: string;
  overview: string;
  problem: string;
  approach: string;
  architecture: string[];
  implementedFeatures: string[];
  techStack: string[];
  githubUrl?: string;
  importantNote?: string;
  gallery?: [string, string][];
  links?: [string, string][];
  flow?: string[];
}
export const IDENTITY = {
  name: "Vikash",
  location: "Coimbatore, Tamil Nadu, India",
  college: "KPR Institute of Engineering and Technology",
  shortCollege: "KPRIET",
  degree: "B.E. Computer Science and Engineering",
  graduationYear: "2029",
  cgpa: "8.9",
  email: "vikash12lokesh@gmail.com",
  github: "https://github.com/vikash-io",
  linkedin: "https://www.linkedin.com/in/vikash-l-ba295a420/",
};
export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "incidentdesk",
    group: "Software",
    index: "01",
    title: "IncidentDesk",
    subtitle: "Full-stack incident management platform",
    category: "Full-Stack Engineering",
    status: "Full-stack application",
    showOnHome: true,
    summary:
      "IncidentDesk gives an engineering team one place to report an outage, assign an owner and follow the investigation through resolution.",
    overview:
      "A report starts a shared timeline. The team can see who owns the incident, how its status changed and what resolved it.",
    problem:
      "In a busy chat, a handoff can disappear between updates. Closing an incident can be as informal as sending a message.",
    approach:
      "The server checks each transition and requires resolution notes. Reopening a resolved incident requires a reason. If two people try to update the same state, a conditional database write protects the first change.",
    architecture: [
      "React presents the incident list, team dashboard and individual timelines.",
      "Node.js and Express handle API requests, permissions and workflow transitions.",
      "Mongoose connects the API to MongoDB for storage, validation and dashboard aggregation.",
    ],
    implementedFeatures: [
      "Role-based access",
      "Incident ownership and status changes",
      "Timeline and resolution notes",
      "Dashboard with response metrics",
      "Automated workflow tests",
    ],
    techStack: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "REST APIs",
    ],
    githubUrl: "https://github.com/vikash-io/incident-desk1",
    flow: ["Open", "Acknowledged", "Investigating", "Resolved"],
    links: [["Live app", "https://incident-desk1-81k9.vercel.app/"]],
    gallery: [
      ["dashboard.jpg", "Team dashboard"],
      ["incidents-list.jpg", "Incident list"],
      ["incident-resolved.jpg", "Resolved incident timeline"],
    ],
  },
  {
    slug: "datadrifters",
    group: "AI",
    index: "02",
    title: "DataDrifters",
    subtitle: "Privacy-first civil legal AI with offline RAG",
    category: "AI / Legal Technology",
    status: "HACKNEX 2026 Build",
    showOnHome: true,
    summary:
      "DataDrifters helps readers search civil judgments and check an AI-generated answer against the passages it cites.",
    overview:
      "The offline design combines ChromaDB vector search with BM25 keyword matching. A machine learning classifier and citation checks support the retrieval and drafting workflow.",
    problem:
      "A plausible answer can still misquote a judgment. Readers need a way to inspect the underlying passage while keeping case material private.",
    approach:
      "The public HACKNEX build uses Gemini for embeddings, reranking and OCR on scanned pages. It can fall back to BM25 for retrieval. The offline design uses local processing instead.",
    architecture: [
      "Extract text with PyMuPDF and use OCR for scanned pages.",
      "Combine keyword and semantic matches using reciprocal rank fusion.",
      "Check names, dates, numbers and quotations against source passages with a Python validator.",
    ],
    implementedFeatures: [
      "Missing information and contradiction reports",
      "Drafts linked to source passages",
      "Questions and answers with clickable citations",
    ],
    techStack: [
      "Python",
      "ChromaDB",
      "BM25",
      "Machine Learning",
      "RAG",
      "LLMs",
    ],
    githubUrl: "https://github.com/vikash-io/legal-assistant-",
    flow: [
      "Case PDFs",
      "Text extraction",
      "ChromaDB + BM25",
      "Context assembly",
      "AI response",
      "Citation check",
    ],
    importantNote:
      "A research and drafting aid. Readers should review the original judgments.",
  },
  {
    slug: "itzu",
    group: "Hardware",
    index: "03",
    title: "Itzu",
    subtitle: "Interactive ESP32 companion",
    category: "Hardware / Product Development",
    status: "Product concept in development",
    showOnHome: true,
    summary:
      "Itzu is a small ESP32 companion from BLOOP. A screen inside a cat-shaped keychain gives it an expressive face.",
    overview:
      "The project explores how much expression fits on a small display. The firmware repository includes eye animations and display and touch tests.",
    problem:
      "A keychain has little room for input controls, a display and a battery.",
    approach:
      "The first design uses buttons. The second explores a touch display and a different board. Battery capacity for the second version remains open.",
    architecture: [
      "V1 · ESP32-C3 Super Mini, 1.8-inch TFT display, 600 mAh battery, buttons and supporting electronics.",
      "V2 exploration · Waveshare ESP32-C6 Touch LCD 1.47, capacitive touch and a larger battery under consideration.",
    ],
    implementedFeatures: [
      "Animated eye styles",
      "Display and touch test programs",
      "Photo slideshow and now-playing firmware examples",
    ],
    techStack: ["ESP32", "C++", "PlatformIO"],
    githubUrl: "https://github.com/gokulraj381/goofy",
    flow: ["Buttons or touch", "ESP32", "Animated eyes"],
    links: [["Product showcase source", "https://github.com/vikash-io/itzu"]],
    gallery: [
      ["goofy-studio-front.jpg", "Itzu front view"],
      ["goofy-eyes-in-hand.jpg", "Companion in hand"],
      ["goofy-hero-keychain.jpg", "Keychain enclosure"],
      ["looks_cute_amber.png", "Amber eye animation frames"],
    ],
  },
  {
    slug: "twincare",
    group: "Software",
    index: "05",
    title: "TwinCare",
    subtitle: "Healthcare application prototype",
    category: "Healthcare Technology / Full-Stack Application",
    status: "Prototype",
    showOnHome: true,
    summary:
      "A healthcare prototype that brings PDF reports and images into one upload and review flow, built with React and FastAPI.",
    overview:
      "Reports arrive as documents and photos. TwinCare gives both formats the same entry point, with a file picker and drag-and-drop support.",
    problem:
      "How can one interface handle both a PDF report and a photo of the same document?",
    approach:
      "The React interface tracks the upload and displays validation errors. When a report needs review, the user can edit the returned values before confirming them.",
    architecture: [],
    implementedFeatures: [],
    techStack: ["FastAPI", "Python", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/vikash-io/twin-care",
  },
  {
    slug: "sovereign-ai",
    group: "AI",
    index: "04",
    title: "Sovereign AI",
    subtitle: "Local AI and LLM experimentation",
    category: "AI / Local Infrastructure",
    status: "Research & Experimentation",
    showOnHome: false,
    summary: "An exploration of private inference with Qwen 3 32B and Gemma 3.",
    overview:
      "Sovereign AI explores running language models on local hardware.",
    problem: "A hosted model can require sending prompts outside the device.",
    approach:
      "Experiment with local prompts and responses while keeping inference on the device.",
    architecture: [],
    implementedFeatures: [],
    techStack: ["Qwen 3 32B", "Gemma 3", "Local inference"],
    flow: ["Prompt", "Local model", "Response"],
  },
  {
    slug: "moment",
    group: "Software",
    index: "06",
    title: "Moment",
    subtitle: "Completed iOS Application",
    category: "iOS Development",
    status: "Completed",
    showOnHome: false,
    summary: "A completed iOS application.",
    overview: "",
    problem: "",
    approach: "",
    architecture: [],
    implementedFeatures: [],
    techStack: ["iOS"],
  },
  {
    slug: "kickback",
    group: "Hardware",
    index: "07",
    title: "KickBack",
    subtitle: "Rehabilitation-focused platform concept",
    category: "Rehabilitation Technology",
    status: "Concept",
    showOnHome: false,
    summary:
      "KickBack explores football-themed ankle exercises. A desktop prototype translates motion sensor readings into on-screen movement.",
    overview:
      "The prototype connects a wearable sensor to a desktop football pitch. The code includes dribbling and shooting exercises.",
    problem: "How can ankle movements become controls for a football exercise?",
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
    techStack: [
      "Python",
      "ESP32",
      "MPU6050",
      "PySide6",
      "Pygame",
      "NumPy",
      "SQLite",
    ],
    githubUrl: "https://github.com/vikash-io/Kickback",
    importantNote:
      "This project explores interaction design. Clinical outcomes have not been established.",
  },
];
export const SKILL_DISCIPLINES = [
  {
    id: "ai",
    index: "01",
    title: "Artificial Intelligence",
    items: [
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "RAG",
      "Qwen",
      "Gemma",
      "Hugging Face",
    ],
  },
  {
    id: "programming",
    index: "02",
    title: "Programming",
    items: ["Python", "C", "JavaScript", "HTML", "CSS"],
  },
  { id: "frontend", index: "03", title: "Frontend", items: ["React"] },
  {
    id: "backend",
    index: "04",
    title: "Backend",
    items: ["FastAPI", "REST APIs"],
  },
  {
    id: "databases",
    index: "05",
    title: "Databases & Retrieval",
    items: ["PostgreSQL", "Supabase", "ChromaDB", "BM25"],
  },
  {
    id: "hardware",
    index: "06",
    title: "Hardware & Embedded",
    items: ["ESP32", "Arduino"],
  },
  {
    id: "tools",
    index: "07",
    title: "Tools & Enterprise",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Google Colab",
      "Power BI",
      "SAP",
      "HRMS",
    ],
  },
];
export const ACHIEVEMENTS = [
  {
    id: "karunya",
    index: "01",
    title:
      "5th place — Karunya University 24-hour national hackathon (HACKNEX)",
  },
  { id: "aic-rise", index: "02", title: "Participant — AIC RISE" },
  { id: "code-o-clock", index: "03", title: "Participant — Code'O Clock" },
];

// ─── Professional IT / Software Dev Color Palette ───────────────────────────
export const C = {
  bg:   "#050A14",          // deep navy-black
  card: "rgba(8,14,26,0.94)",
  brd:  "rgba(0,212,255,0.15)",
  brdH: "rgba(0,212,255,0.45)",
  pri:  "#00D4FF",          // electric cyan  (primary accent)
  sec:  "#00FF88",          // terminal green (secondary)
  blu:  "#1A6FFF",          // royal blue
  pnk:  "#FF6B35",          // amber-orange   (warning / highlight)
  cyn:  "#00D4FF",          // alias for pri
  grn:  "#00FF88",          // alias for sec
  yel:  "#FFB800",          // golden yellow
  org:  "#FF6B35",          // orange
  txt:  "#E8F4FF",          // cool white
  mid:  "#6B8BA4",          // steel blue-grey
  dim:  "#2A3A50",          // dark steel
};

export const SOCIAL_LINKS = {
  GitHub: "https://github.com/kartikchauhan23803-create",
  LinkedIn: "https://www.linkedin.com/in/kartik-chauhan-a556652b5?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  Twitter: "https://twitter.com/yourusername",
  "Read.cv": "https://read.cv/yourusername",
  Netlify: "https://app.netlify.com/teams/kartikchauhan23803-create/projects",
};

export const TECH_MARQUEE = [
  "React","TypeScript","Node.js","Python","Docker","AWS","GraphQL","Redis",
  "PostgreSQL","Next.js","Vite","Three.js","Kubernetes","CI/CD","Linux",
  "REST API","WebSockets","Microservices","Git","TailwindCSS",
];

export const EXPERIENCE = [
  {
    role: "Lead Frontend Engineer",
    company: "Meta",
    years: "2022 – Present",
    color: C.pri,
    desc: "Leading the 3D spatial computing team building immersive AR/VR web experiences for Meta Quest Browser. Architected the real-time 3D scene-graph rendering engine now serving 3M+ daily active users.",
    tech: ["React","Three.js","WebXR","TypeScript","GraphQL"],
    badge: "↑ 40% render perf.",
  },
  {
    role: "Senior UI Engineer",
    company: "Stripe",
    years: "2020 – 2022",
    color: C.sec,
    desc: "Built the Stripe Dashboard's data-visualization suite from scratch. Designed the real-time transaction-flow animation that became a key differentiator for enterprise clients worldwide.",
    tech: ["React","D3.js","Node.js","TypeScript","Canvas API"],
    badge: "4M+ merchants",
  },
  {
    role: "Frontend Developer",
    company: "Airbnb",
    years: "2018 – 2020",
    color: C.blu,
    desc: "Joined as intern, converted full-time. Built the interactive 3D map experience for Experiences product and led creation of the company-wide design-system component library.",
    tech: ["React","Mapbox GL","CSS-in-JS","Storybook"],
    badge: "200+ components",
  },
];

export const EDUCATION = [
  {
    school: "Shree darshan school",
    focus: "12th commerce",
    years: "20",
    gpa: "3.95",
    icon: "SU",
    color: C.pri,
    thesis: '"Real-time Procedural Animation in Browser-based 3D Environments"',
    awards: [
      "No awards",
    ],
    courses: [
      // "Advanced Computer Graphics",
      // "Human-Computer Interaction",
      // "Machine Learning",
      // "Distributed Systems",
    ],
  },
  {
    school: "Surendranagar University",

    focus: "Frontend & Cloud computing",
    years: "2022 – 2025",
    gpa: "3.92",
    icon: "SU",
    color: C.sec,
    thesis: "Graduated with Distinction · Dean's Honors every semester",
    awards: [
      "No awards ",
    ],
    courses:["B.voc(Hardware & Networking)"]
  },
  // {
  //   school: "Palo Alto High School",
  //   degree: "High School Diploma",
  //   focus: "STEM & Advanced Mathematics",
  //   years: "2010 – 2014",
  //   gpa: "4.0",
  //   icon: "PA",
  //   color: C.yel,
  //   thesis: "National Merit Scholar · AP Calculus BC perfect score",
  //   awards: [
  //     "National Merit Scholar",
  //     "AP Scholar with Distinction",
  //     "Science Olympiad — State Champion",
  //   ],
  //   courses: [
  //     "AP Computer Science",
  //     "AP Calculus BC",
  //     "AP Physics C",
  //     "AP Statistics",
  //   ],
  // },
];

export const CERTS = [
  { name: "AWS Solutions Architect",    issuer: "Amazon Web Services", year: "2023", color: C.yel },
  { name: "Google Cloud Professional",  issuer: "Google Cloud",        year: "2022", color: C.pri },
  { name: "Meta AR Developer",           issuer: "Meta",                year: "2021", color: C.blu },
  { name: "MongoDB Certified Developer", issuer: "MongoDB",             year: "2023", color: C.sec },
];

export const PROJECTS = [
  {
    name: "NexusAI",
    tag: "AI Platform",
    icon: "⬡",
    grad: "linear-gradient(135deg,#00D4FF 0%,#1A6FFF 100%)",
    desc: "A real-time AI collaborative workspace with multi-modal capabilities, stream-based responses, and intelligent code auto-complete built on GPT-4.",
    tech: ["React","Python","FastAPI","GPT-4","WebSockets"],
    live: "#",
    repo: "#",
  },
  {
    name: "Orbit3D",
    tag: "Data Visualization",
    icon: "◉",
    grad: "linear-gradient(135deg,#00FF88 0%,#00D4FF 100%)",
    desc: "An immersive 3D data visualization engine that transforms complex datasets into explorable WebGL universes with live drill-down filtering.",
    tech: ["Three.js","D3.js","TypeScript","React","WebGL"],
    live: "#",
    repo: "#",
  },
  {
    name: "PulseSync",
    tag: "Collaboration",
    icon: "⬢",
    grad: "linear-gradient(135deg,#1A6FFF 0%,#00FF88 100%)",
    desc: "A blazing-fast social collaboration platform featuring live cursors, real-time document editing, and end-to-end encrypted messaging.",
    tech: ["Node.js","Socket.io","Redis","PostgreSQL","Docker"],
    live: "#",
    repo: "#",
  },
  {
    name: "VaultDB",
    tag: "Open Source",
    icon: "◈",
    grad: "linear-gradient(135deg,#FFB800 0%,#FF6B35 100%)",
    desc: "A type-safe, schema-first ORM for TypeScript and Deno with zero-config migrations, full relation support, and edge-runtime compatibility.",
    tech: ["TypeScript","Deno","SQLite","Postgres","Prisma"],
    live: "#",
    repo: "#",
  },
];

export const SKILLS_FRONTEND = [
  { name: "React / Next.js",    pct: 93, color: C.pri },
  { name: "TypeScript",         pct: 88, color: C.sec },
  { name: "Three.js / WebGL",   pct: 85, color: C.blu },
  { name: "CSS / Tailwind",     pct: 91, color: C.yel },
];

export const SKILLS_BACKEND = [
  { name: "Node.js / Express",  pct: 87, color: C.pri },
  { name: "Python / FastAPI",   pct: 82, color: C.sec },
  { name: "AWS / DevOps",       pct: 74, color: C.yel },
  { name: "React Native",       pct: 78, color: C.blu },
];

export const CSS_SKILLS = [
  { label: "Flexbox & Grid",       level: "Expert",   icon: "⊞", color: C.pri },
  { label: "CSS Animations",       level: "Expert",   icon: "◌", color: C.sec },
  { label: "Custom Properties",    level: "Expert",   icon: "⬥", color: C.blu },
  { label: "Responsive Design",    level: "Expert",   icon: "⊡", color: C.yel },
  { label: "CSS-in-JS / Modules",  level: "Advanced", icon: "⬦", color: C.org },
  { label: "Sass / PostCSS",       level: "Advanced", icon: "◇", color: C.pri },
  { label: "CSS Architecture",     level: "Advanced", icon: "⬡", color: C.sec },
  { label: "Design Tokens",        level: "Advanced", icon: "◈", color: C.blu },
];

import avatarImage from "./kc.png";

export const PROFILE = {
  name: "Kartik Chauhan",
  role: "Lead Frontend Engineer @ Meta",
  avatar: avatarImage,
  location: "Gujarat , India",
  email: "kartikchauhan23803@gmail.com",
  availability: "Open to new opportunities",
  languages: "English · Hindi · Gujarati",
  education: "Surendranagar university",
  stats: [
    ["Fresher"],
    ["40+", "Projects"],
    ["15+", "Open Source"],
  ],
  fun: [
    ["🌍", "5 languages spoken"],
    ["🎸", "Generative music art"],
    ["🥾", "12 national parks"],
    ["⌨️", "Custom keyboards"],
    ["🏋️", "Daily gym routine"],
    ["📚", "200+ books read"],
  ],
};

// ============================================================
// SOURCE OF TRUTH — all real content from Vidya's portfolio.
// Nothing here is invented. Edit this file to update the site.
// ============================================================

export const profile = {
  name: "Vidya Kumari",
  handle: "VIDYA.SEC",
  role: "Security Engineer in Training",
  focus: "Security & Backend Engineering",
  location: "Bengaluru, India",
  eyebrow: "SECURITY ENGINEER IN TRAINING",
  bio: [
    "I'm a third-year Information Science student at Dayananda Sagar College of Engineering, splitting my time between offensive security fundamentals, blue-team tooling, and Java DSA — with the goal of becoming a Security Engineer.",
    "My work started with lab-based exploitation (PortSwigger, TryHackMe, OverTheWire) and has shifted toward the defensive side — SIEM, log analysis, and now building my own detection tooling with RepoSentinel, a live credential-leak scanner.",
    "I write about all of it on SecVidya, my blog covering everything from XSS walkthroughs to the move from offense to defense.",
  ],
  roleLine:
    "B.E. Information Science student building toward Security & Backend Engineering roles — hands-on with web app exploitation, and now shipping RepoSentinel, a live credential-leak scanner, as I move deeper into detection engineering and full-stack development.",
  links: {
    email: "mailto:vidya235252@gmail.com",
    github: "https://github.com/vidya235252-crypto",
    linkedin: "https://linkedin.com/in/vidya2508",
    blog: "https://secvidya.hashnode.dev",
  },
  stats: {
    tryhackmeRank: "Top 4%",
    focus: "Security & Backend Engineering",
    location: "Bengaluru, India",
  },
};

export const hud = [
  { label: "SYSTEM STATUS", value: "ONLINE", tone: "ok" },
  { label: "CURRENT FOCUS", value: "SECURITY ENGINEERING", tone: "neutral" },
  { label: "PRIMARY PROJECT", value: "REPOSENTINEL", tone: "neutral" },
  { label: "PROBLEMS SOLVED", value: "150+", tone: "neutral" },
  { label: "THM RANK", value: "TOP 4%", tone: "pink" },
  { label: "STATUS", value: "ACTIVELY BUILDING", tone: "ok" },
];

// Nodes for the hero 3D network — orbit the central "core" (Vidya)
export const heroNodes = [
  { id: "security", label: "Security", href: "#certs" },
  { id: "backend", label: "Backend", href: "#skills" },
  { id: "detection", label: "Detection", href: "#work" },
  { id: "cloud", label: "Cloud", href: "#skills" },
  { id: "dsa", label: "DSA", href: "#dsa" },
  { id: "projects", label: "Projects", href: "#work" },
];

export const skillGroups = [
  {
    label: "Languages",
    skills: ["Java", "Python", "C++", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    label: "Security Tools",
    skills: ["Burp Suite", "OWASP ZAP"],
  },
  {
    label: "Cloud & SOC",
    skills: [
      "AWS (IAM)",
      "Elastic Stack / Kibana",
      "Splunk",
      "SIEM & Log Analysis",
    ],
  },
  {
    label: "Frameworks & DB",
    skills: ["FastAPI", "PostgreSQL", "MySQL", "Java Servlets / JSP", "Git"],
  },
];

export const pipeline = [
  "GitHub Repository",
  "File Discovery",
  "Pattern Detection",
  "Entropy Analysis",
  "Risk / Confidence Scoring",
  "Scan Results",
];

export const featuredProject = {
  name: "RepoSentinel",
  liveUrl: "https://credential-scanner.onrender.com/welcome",
  sourceUrl: "https://github.com/vidya235252-crypto/credential-scanner",
  description:
    "A full-stack web app that scans GitHub repositories for exposed credentials — API keys, AWS keys, Slack tokens, private keys — using regex pattern matching combined with Shannon entropy analysis for unrecognized token formats.",
  features: [
    "GitHub OAuth login + JWT authentication",
    "Explainable confidence & risk scores per finding",
    "Real-time scan progress via WebSockets",
    "Per-user scan history & repo comparison",
    "Remediation suggestions per credential type",
    "Repo hygiene checks (.gitignore, license)",
  ],
  stack: [
    "Python",
    "FastAPI",
    "PostgreSQL",
    "WebSockets",
    "PyJWT",
    "GitHub REST API",
    "Shannon Entropy",
  ],
};

export const otherProjects = [
  {
    name: "Carpooling Coordinator",
    description:
      "Ride booking, cancellation, and real-time map integration with a relational schema and REST backend.",
    stack: ["FastAPI", "MySQL", "Leaflet.js"],
  },
  {
    name: "Hospital Management System",
    description:
      "Patient management, doctor scheduling, and an admin dashboard with Chart.js analytics.",
    stack: ["Java Servlets", "JSP", "JDBC"],
  },
];

export const certifications = [
  {
    name: "TryHackMe — SOC Level 1 Learning Path",
    meta: "65+ Hours · ID: THM-ZUPWQAAVTJ",
    date: "Aug 2026",
  },
  {
    name: "TryHackMe — Pre-Security Learning Path",
    meta: "ID: THM-6a33fa3176febd2978adad57",
    date: "Jun 2026",
  },
  {
    name: "AWS Educate — Getting Started with Security",
    meta: "IAM Fundamentals · 100/100 · Credly Badge",
    date: "Jul 2026",
  },
  {
    name: "Splunk — Intro to Splunk (eLearning)",
    meta: "1 Credit Hour",
    date: "Aug 2026",
  },
  {
    name: "Splunk — Using Fields (eLearning)",
    meta: "1 Credit Hour",
    date: "Aug 2026",
  },
  {
    name: "Cyber Security & Awareness Skill Development",
    meta: "Heartiestmind Technologies, DSCE",
    date: "Mar 2026",
  },
];

export const dsa = {
  problemsSolved: "150+",
  corePatterns: 6,
  patterns: [
    "Two Pointers",
    "Sliding Window",
    "Linked Lists",
    "Monotonic Stacks",
    "Recursion",
    "Trees",
  ],
  note:
    'Worked through two pointers & sliding window, linked lists, monotonic stacks, and recursion & trees — the biggest lesson so far being that most "hard" problems are hard because of edge cases, not one clever trick.',
  leetcodeUrl: "https://leetcode.com/u/vidya-025/",
};

export const blog = {
  name: "SecVidya",
  description:
    "Writeups on XSS, CSRF, SSRF, and Broken Access Control with real PortSwigger walkthroughs — plus notes on moving from offense into SOC/Blue Team work.",
  url: "https://secvidya.hashnode.dev",
  topics: [
    "XSS",
    "CSRF",
    "SSRF",
    "Broken Access Control",
    "PortSwigger walkthroughs",
    "Offensive → defensive security",
  ],
};

// Scripted terminal lines for the portfolio's scan visualization.
// This is clearly a canned demo, not a live scan — see the label in Scanner.jsx.
export const scanScript = [
  { text: "$ reposentinel scan github.com/user/backend-api", tone: "prompt" },
  { text: "→ discovering files...", tone: "dim" },
  { text: "→ running pattern + entropy detection", tone: "dim" },
  { text: "[HIGH] AWS_ACCESS_KEY_ID detected  config/prod.env:14", tone: "crit" },
  { text: "[MED]  high-entropy string flagged  utils/token.js:8", tone: "warn" },
  { text: "[OK]   risk score: 8.2/10 · confidence: 94%", tone: "ok" },
  { text: "status: actively building", tone: "ok" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "certs", label: "Certs" },
  { id: "dsa", label: "DSA" },
  { id: "blog", label: "Blog" },
];

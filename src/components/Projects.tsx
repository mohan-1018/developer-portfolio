"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ArrowUpRight, Star, GitFork } from "lucide-react";
import { FaGithub } from "react-icons/fa";

type Category = "All" | "IoT & Hardware" | "Full-Stack & AI" | "DSA & Web";

interface ProjectItem {
  num: string;
  title: string;
  category: Exclude<Category, "All">;
  summary: string;
  highlights: string[];
  stack: string[];
  github: string;
  demo?: string;
  accent: string;
  badge?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    num: "01",
    title: "AI Motor Health Monitor & Fault Predictor",
    category: "IoT & Hardware",
    badge: "Flagship • Hardware + AI",
    summary:
      "Real-time predictive maintenance rig using ESP32, MPU6050 vibration & DHT22 thermal sensors with a Random Forest classifier, 2D Digital Twin dashboard, and autonomous hardware E-stop safety interlock.",
    highlights: [
      "ESP32 reads MPU6050 (I2C) + DHT22 every 2s & streams Wi-Fi REST telemetry",
      "Random Forest model (100 trees) with 98.4% accuracy & <0.5 ms inference",
      "Autonomous buzzer alert (>8 mm/s) & cutoff (>65°C / >12 mm/s) via L298N",
      "Interactive React 19 dashboard with live speed control, ISO 10816 zones & CSV logs",
    ],
    stack: ["ESP32", "C++", "React 19", "TypeScript", "Python Flask", "Random Forest"],
    github: "https://github.com/mohan-1018/AI-based-Motor-health-monitoring-and-early-fault-prediction",
    accent: "from-sky-500/25 via-cyan-500/10 to-transparent",
  },
  {
    num: "02",
    title: "Smart AI Resume Analyzer & Job Matcher",
    category: "Full-Stack & AI",
    badge: "Gemini AI + Spring Boot",
    summary:
      "Skill-based career planning platform combining a React 19 dashboard with a Java 17 Spring Boot 3.3 backend for ATS scoring, PDFBox parsing, Gemini AI coaching, weighted job matching & JWT auth.",
    highlights: [
      "Apache PDFBox text extraction with deterministic ATS fallback scoring",
      "Server-side Google Gemini AI career insights & interactive chat assistant",
      "Role-based JWT auth (Candidate / Recruiter) with SQLite persistence",
      "Recruiter admin panel, application tracking & ntfy push alerts",
    ],
    stack: ["React 19", "TypeScript", "Java 17", "Spring Boot 3.3", "SQLite", "Gemini AI"],
    github: "https://github.com/mohan-1018/smart-ai-resume-analyzer-job-matcher",
    accent: "from-indigo-500/25 via-violet-500/10 to-transparent",
  },
  {
    num: "03",
    title: "SafeHer — Women's Safety & SOS Platform",
    category: "Full-Stack & AI",
    badge: "Capstone • OOP Architecture",
    summary:
      "Preventive transit safety & emergency SOS web platform with safe-route scoring, live GPS beacons, route deviation alerts (>150 m), camouflage calculator mode, fake call simulator & Spring Boot backend.",
    highlights: [
      "Leaflet + OpenStreetMap interactive routing with safety-score breakdown",
      "Two-touch SOS dispatch, siren alert & ephemeral guardian tracking link",
      "Clean Java OOP backend (Encapsulation, Polymorphism, GlobalExceptionHandler)",
      "Camouflage calculator PIN mode & realistic incoming fake call simulator",
    ],
    stack: ["React 19", "TypeScript", "Java 17", "Spring Boot", "Leaflet", "H2 / MySQL"],
    github: "https://github.com/mohan-1018/safeher-womens-safety-platform",
    accent: "from-rose-500/25 via-pink-500/10 to-transparent",
  },
  {
    num: "04",
    title: "IoT Smart Energy Analytics & Monitoring",
    category: "IoT & Hardware",
    summary:
      "Full-stack energy consumption monitor pairing an ESP32 telemetry node and Python Flask API with React + Chart.js analytics for forecasting, carbon footprint estimation, billing reports & smart alerts.",
    highlights: [
      "ESP32 Wi-Fi node posts live power telemetry JSON to Flask backend",
      "Carbon footprint calculator, energy-saving tips & usage comparisons",
      "Dual User & Official/Utility monitoring portals with CSV data exports",
      "Built-in alert engine, billing summaries & interactive forecasting views",
    ],
    stack: ["ESP32", "Python", "Flask", "React 18", "TypeScript", "Chart.js"],
    github: "https://github.com/mohan-1018/iot-smart-energy-analytics",
    accent: "from-emerald-500/25 via-teal-500/10 to-transparent",
  },
  {
    num: "05",
    title: "Hardware Component Finder",
    category: "DSA & Web",
    badge: "Live Demo",
    summary:
      "Responsive ECE student reference app using an ES6 Map for O(1) lookup across 14+ core electronic modules (Passive, Active, Power, Sensors & MCUs) with dark mode, detail modals & localStorage persistence.",
    highlights: [
      "Instant autocomplete search & category pill filters",
      "Custom add/delete component catalog saved in localStorage",
      "Offline-safe SVG icon fallbacks & XSS-safe textContent rendering",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "ES6 Map", "GitHub Pages"],
    github: "https://github.com/mohan-1018/hardware-component-finder",
    demo: "https://mohan-1018.github.io/hardware-component-finder/",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
  },
  {
    num: "06",
    title: "Stack Palindrome Checker & Generator",
    category: "DSA & Web",
    badge: "Live Demo",
    summary:
      "Multi-language LIFO stack implementation in C, Node.js/Express, Python Flask, and an animated GitHub Pages Push/Pop web visualizer running in O(n) time & space complexity.",
    highlights: [
      "Live animated Push/Pop stack visualization on GitHub Pages",
      "Complete Express REST API (/api/check, /api/generate, /api/history)",
      "Struct-based C stack implementation, Python CLI & API smoke tests",
    ],
    stack: ["C", "Python", "Flask", "Node.js", "Express", "HTML5"],
    github: "https://github.com/mohan-1018/palindrome",
    demo: "https://mohan-1018.github.io/palindrome/",
    accent: "from-cyan-500/20 via-blue-500/10 to-transparent",
  },
];

const CATEGORIES: Category[] = ["All", "IoT & Hardware", "Full-Stack & AI", "DSA & Web"];

interface LiveRepo {
  id: number;
  name: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

export function Projects() {
  const [filter, setFilter] = useState<Category>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [liveRepos, setLiveRepos] = useState<LiveRepo[]>([]);

  useEffect(() => {
    fetch("https://api.github.com/users/mohan-1018/repos?sort=updated&per_page=10")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setLiveRepos(data.filter((r: LiveRepo) => r.name.toLowerCase() !== "mohan-1018").slice(0, 6));
        }
      })
      .catch(() => {});
  }, []);

  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="px-5 md:px-8 py-24 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="mono text-xs uppercase tracking-[0.28em] text-sky-400 mb-2">
              Selected Work
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Things I&apos;ve <span className="gradient-text">Built</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold mono transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20"
                    : "glass hover:border-sky-400/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                layout
                key={project.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
                onClick={() => setSelected(project)}
                className="group relative glass rounded-3xl p-6 flex flex-col h-full cursor-pointer overflow-hidden hover:-translate-y-1.5 hover:border-sky-400/50 transition-all duration-300"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-60 group-hover:opacity-100 transition-opacity`} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="mono text-xs font-bold text-sky-400">
                      {project.num} / {project.category.toUpperCase()}
                    </span>
                    {project.badge && (
                      <span className="text-[10px] mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold tracking-tight mb-3 group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5 flex-grow" style={{ color: "var(--muted)" }}>
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-xs font-semibold text-sky-400 flex items-center gap-1">
                      Inspect details <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="px-2.5 py-1.5 rounded-lg bg-sky-500/15 text-sky-400 hover:bg-sky-500 hover:text-slate-950 transition-colors text-[11px] font-bold mono flex items-center gap-1"
                        >
                          Live <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="p-1.5 rounded-lg glass hover:border-sky-400/60 hover:text-sky-400 transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Live GitHub Strip */}
        {liveRepos.length > 0 && (
          <div className="mt-14 glass rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="mono text-xs font-bold uppercase tracking-wider">
                Live from GitHub (@mohan-1018)
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {liveRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-sky-400/50 text-xs mono transition-colors"
                >
                  <span className="truncate max-w-[170px]">{repo.name}</span>
                  <span className="text-gray-400 flex items-center gap-1">
                    <Star className="w-3 h-3" /> {repo.stargazers_count}
                  </span>
                  <span className="text-gray-400 flex items-center gap-1">
                    <GitFork className="w-3 h-3" /> {repo.forks_count}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-3xl max-w-xl w-full p-7 shadow-2xl border border-sky-400/20"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="mono text-xs font-bold text-sky-400">
                    {selected.num} • {selected.category}
                  </span>
                  <h3 className="text-2xl font-extrabold mt-1 tracking-tight">{selected.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-xl glass hover:border-sky-400/50 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--muted)" }}>
                {selected.summary}
              </p>
              <h4 className="mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
                Key Engineering Highlights
              </h4>
              <ul className="space-y-2 mb-6 text-sm">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                    <span style={{ color: "var(--muted)" }}>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {selected.stack.map((t) => (
                  <span key={t} className="text-xs mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm hover:bg-sky-400 transition-colors"
                >
                  <FaGithub className="w-4 h-4" /> View Source
                </a>
                {selected.demo && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass font-bold text-sm hover:border-sky-400/60 transition-colors"
                  >
                    Open Live Demo <ExternalLink className="w-4 h-4 text-sky-400" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

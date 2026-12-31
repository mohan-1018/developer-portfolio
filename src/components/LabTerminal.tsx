"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal, CornerDownLeft } from "lucide-react";

const RESPONSES: Record<string, string[]> = {
  whoami: [
    "mohanram-c :: B.E. ECE @ M. Kumarasamy College of Engineering, Karur",
    "role       :: Embedded IoT • Applied AI/ML • Full-Stack Developer",
    "status     :: OPEN TO INTERNSHIPS & RESEARCH COLLABORATIONS",
  ],
  projects: [
    "[01] AI Motor Health Monitor       — ESP32 + MPU6050 + Random Forest (98.4%)",
    "[02] Smart AI Resume Analyzer      — React 19 + Spring Boot 3.3 + Gemini AI",
    "[03] SafeHer Safety & SOS Platform — Leaflet + Java 17 Spring Boot + GPS",
    "[04] IoT Smart Energy Analytics    — ESP32 + Flask + Chart.js Forecasting",
    "[05] Hardware Component Finder     — ES6 Map O(1) Lookup (GitHub Pages Live)",
    "[06] Stack Palindrome Suite        — C + Node/Express + Flask + Visualizer",
  ],
  skills: [
    "HARDWARE :: ESP32, Arduino C++, MPU6050, DHT22, L298N, SSD1306 OLED, PWM",
    "AI / ML  :: Random Forest, scikit-learn, Gemini API, PDFBox, Chart.js",
    "WEB/API  :: React 19, Next.js 16, TypeScript, Spring Boot, Flask, Express",
    "DB/AUTH  :: SQLite, MySQL, H2, JWT Auth, Git & GitHub",
  ],
  motor: [
    "connecting to motor-rig-01 (simulated telemetry frame)...",
    "  TEMP      : 32.5 °C     [SAFE < 65.0 °C]",
    "  HUMIDITY  : 53.0 %      [NORMAL]",
    "  VIBRATION : 1.85 mm/s   [ISO 10816 ZONE B — NORMAL]",
    "  AI STATE  : HEALTHY     (98.4% model accuracy, <0.5 ms latency)",
    "  INTERLOCK : ARMED       (auto cutoff on >65°C or >12 mm/s)",
  ],
  contact: [
    "EMAIL    :: mohanramchandrasekaran18@gmail.com",
    "LINKEDIN :: https://www.linkedin.com/in/mohanram-c",
    "GITHUB   :: https://github.com/mohan-1018",
    "LOCATION :: Karur, Tamil Nadu, India",
  ],
  help: [
    "Available commands:",
    "  whoami     — Identity & academic profile",
    "  projects   — List all 6 shipped repositories",
    "  skills     — Hardware, AI/ML & full-stack matrix",
    "  motor      — Live sample telemetry readout from ESP32 rig",
    "  contact    — Email, LinkedIn & GitHub links",
    "  theme      — Toggle obsidian dark / crisp light mode",
    "  clear      — Clear terminal buffer",
  ],
};

const QUICK_CMDS = ["whoami", "projects", "motor", "skills", "contact"];

export default function LabTerminal() {
  const [history, setHistory] = useState<{ cmd: string; out: string[] }[]>([
    {
      cmd: "boot --lab",
      out: [
        "ECE Engineering Lab Shell v2.6 initialized.",
        "Type 'help' or tap a quick command below to inspect my work.",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history]);

  const runCmd = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    if (cmd === "theme") {
      const nextLight = !document.documentElement.classList.contains("light");
      document.documentElement.classList.toggle("light", nextLight);
      localStorage.setItem("portfolio_theme", nextLight ? "light" : "dark");
      setHistory((prev) => [
        ...prev,
        { cmd, out: [`Switched theme -> ${nextLight ? "LIGHT" : "OBSIDIAN DARK"}`] },
      ]);
      setInput("");
      return;
    }
    const out = RESPONSES[cmd] ?? [
      `command not found: '${cmd}'. Try 'help', 'projects', 'motor', or 'contact'.`,
    ];
    setHistory((prev) => [...prev, { cmd, out }]);
    setInput("");
  };

  return (
    <section id="console" className="px-5 md:px-8 py-14 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="glass-strong rounded-3xl overflow-hidden shadow-2xl border border-sky-400/20">
          {/* Terminal Chrome */}
          <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3 bg-black/25">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/85" />
              <span className="w-3 h-3 rounded-full bg-amber-400/85" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/85" />
              <span className="ml-2 mono text-xs flex items-center gap-1.5" style={{ color: "var(--muted)" }}>
                <Terminal className="w-3.5 h-3.5 text-sky-400" />
                mohan@ece-lab — interactive shell
              </span>
            </div>
            <span className="mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              LIVE
            </span>
          </div>

          {/* Output Buffer */}
          <div className="p-5 mono text-xs sm:text-[13px] leading-relaxed h-64 overflow-y-auto space-y-3 bg-[#060a14]/90 text-slate-200">
            {history.map((entry, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">mohan@ece-lab:~$</span>
                  <span className="text-sky-300 font-semibold">{entry.cmd}</span>
                </div>
                <div className="pl-2 mt-1 space-y-0.5 text-slate-300">
                  {entry.out.map((line, i) => (
                    <div key={i} className="whitespace-pre-wrap break-words">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input + Quick Chips */}
          <div className="p-4 border-t border-white/10 bg-black/25 space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCmd(input);
              }}
              className="flex items-center gap-2"
            >
              <span className="mono text-xs text-emerald-400 shrink-0">&gt;</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (try 'motor' or 'projects')..."
                className="flex-1 bg-transparent outline-none mono text-xs sm:text-sm"
                aria-label="Interactive lab terminal command"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-sky-500/15 text-sky-400 hover:bg-sky-500 hover:text-slate-950 transition-colors mono text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                Run <CornerDownLeft className="w-3 h-3" />
              </button>
            </form>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_CMDS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => runCmd(q)}
                  className="px-2.5 py-1 rounded-md text-[11px] mono bg-white/5 border border-white/10 hover:border-sky-400/50 hover:text-sky-400 transition-colors cursor-pointer"
                >
                  $ {q}
                </button>
              ))}
              <button
                type="button"
                onClick={() => runCmd("theme")}
                className="px-2.5 py-1 rounded-md text-[11px] mono bg-white/5 border border-white/10 hover:border-emerald-400/50 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                $ theme
              </button>
              <button
                type="button"
                onClick={() => runCmd("clear")}
                className="px-2.5 py-1 rounded-md text-[11px] mono bg-white/5 border border-white/10 hover:border-rose-400/50 hover:text-rose-400 transition-colors cursor-pointer"
              >
                $ clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

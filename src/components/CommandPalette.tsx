"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, Sun, Moon, Copy, ExternalLink, Terminal, Layers, Cpu, Mail, Download } from "lucide-react";

interface ActionItem {
  label: string;
  group: string;
  hint?: string;
  icon: typeof Search;
  run: () => void;
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const closeAnd = (fn: () => void) => {
    setOpen(false);
    setQuery("");
    fn();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const actions: ActionItem[] = [
    { label: "Jump to Projects (6 builds)", group: "Navigate", hint: "#projects", icon: Layers, run: () => jump("projects") },
    { label: "Open Interactive Lab Terminal", group: "Navigate", hint: "#console", icon: Terminal, run: () => jump("console") },
    { label: "Jump to About & Journey", group: "Navigate", hint: "#about", icon: Cpu, run: () => jump("about") },
    { label: "Jump to Skills Matrix", group: "Navigate", hint: "#skills", icon: Layers, run: () => jump("skills") },
    { label: "Jump to Contact", group: "Navigate", hint: "#contact", icon: Mail, run: () => jump("contact") },
    {
      label: "Toggle Dark / Light Theme",
      group: "Actions",
      hint: "Theme",
      icon: Sun,
      run: () => {
        const next = !document.documentElement.classList.contains("light");
        document.documentElement.classList.toggle("light", next);
        localStorage.setItem("portfolio_theme", next ? "light" : "dark");
      },
    },
    {
      label: copied ? "Email Copied!" : "Copy Email Address",
      group: "Actions",
      hint: "mohanramchandrasekaran18@gmail.com",
      icon: Copy,
      run: () => {
        navigator.clipboard?.writeText("mohanramchandrasekaran18@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      },
    },
    {
      label: "Download Resume (JPG)",
      group: "Actions",
      hint: "/resume.jpg",
      icon: Download,
      run: () => {
        const a = document.createElement("a");
        a.href = `${BASE}/resume.jpg`;
        a.download = "Mohanram_C_Resume.jpg";
        a.click();
      },
    },
    { label: "GitHub Profile (@mohan-1018)", group: "Links", icon: ExternalLink, run: () => window.open("https://github.com/mohan-1018", "_blank") },
    { label: "LinkedIn Profile (mohanram-c)", group: "Links", icon: ExternalLink, run: () => window.open("https://www.linkedin.com/in/mohanram-c", "_blank") },
    { label: "Live Demo: Hardware Component Finder", group: "Links", icon: Moon, run: () => window.open("https://mohan-1018.github.io/hardware-component-finder/", "_blank") },
    { label: "Live Demo: Stack Palindrome Visualizer", group: "Links", icon: Moon, run: () => window.open("https://mohan-1018.github.io/palindrome/", "_blank") },
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? actions.filter((a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q) || (a.hint || "").toLowerCase().includes(q))
    : actions;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-sky-400/30"
          >
            <div className="px-4 py-3.5 border-b border-white/10 flex items-center gap-3">
              <Search className="w-4 h-4 text-sky-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent outline-none text-sm"
              />
              <kbd className="text-[10px] mono px-2 py-0.5 rounded bg-white/10 border border-white/10">ESC</kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-center text-xs mono py-8" style={{ color: "var(--muted)" }}>
                  No matching commands.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => closeAnd(item.run)}
                      className="w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left hover:bg-sky-500/15 transition-colors cursor-pointer group"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-sky-400 shrink-0" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        {item.hint && (
                          <span className="text-[10px] mono hidden sm:inline" style={{ color: "var(--muted)" }}>
                            {item.hint}
                          </span>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-sky-400 transition-opacity" />
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Sun, Moon, FileText, Cpu } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const NAV_LINKS = [
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Journey", href: "#journey" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const [showResume, setShowResume] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio_theme");
    if (saved === "light") {
      document.documentElement.classList.add("light");
      setIsLight(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("portfolio_theme", next ? "light" : "dark");
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-strong py-3 shadow-lg" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#top" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5" />
            </span>
            <span className="font-bold tracking-tight text-base">
              Mohanram<span className="text-sky-400"> C</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1 glass rounded-full px-2 py-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors hover:text-sky-400"
                style={{ color: "var(--muted)" }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              className="flex items-center gap-2 px-3 py-2 rounded-full text-xs mono glass hover:border-sky-400/60 transition-colors cursor-pointer"
              title="Open command palette (Ctrl+K)"
            >
              <span style={{ color: "var(--muted)" }}>Quick Jump</span>
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 border border-white/10 text-sky-400">
                Ctrl K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setShowResume(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold mono glass hover:border-sky-400/60 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              Resume
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full glass flex items-center justify-center hover:border-sky-400/60 transition-colors cursor-pointer"
            >
              {isLight ? <Moon className="w-4 h-4 text-indigo-500" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>
            <a
              href="https://github.com/mohan-1018"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full glass flex items-center justify-center hover:border-sky-400/60 hover:text-sky-400 transition-colors"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohanram-c"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full glass flex items-center justify-center hover:border-sky-400/60 hover:text-sky-400 transition-colors"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full glass flex items-center justify-center"
            >
              {isLight ? <Moon className="w-4 h-4 text-indigo-500" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="w-9 h-9 rounded-full glass flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400"
        />
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-[68px] left-4 right-4 z-40 glass-strong rounded-2xl p-4 shadow-2xl md:hidden flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-sky-500/10"
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setShowResume(true);
              }}
              className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm"
            >
              <FileText className="w-4 h-4" /> View Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {showResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResume(false)}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
                <span className="font-bold text-sm mono">Mohanram_C_Resume.jpg</span>
                <div className="flex items-center gap-2">
                  <a
                    href={`${BASE}/resume.jpg`}
                    download="Mohanram_C_Resume.jpg"
                    className="px-3.5 py-1.5 rounded-lg bg-sky-500 text-slate-950 font-bold text-xs hover:bg-sky-400 transition-colors"
                  >
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowResume(false)}
                    className="p-1.5 rounded-lg glass hover:border-sky-400/50 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="overflow-auto p-4 bg-black/40">
                <img src={`${BASE}/resume.jpg`} alt="Mohanram C Resume" className="w-full h-auto rounded-lg" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

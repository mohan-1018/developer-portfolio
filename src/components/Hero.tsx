"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, Download, ShieldCheck, Cpu } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const ROLES = [
  "Embedded IoT & ESP32 Engineer",
  "AI / ML Systems Builder",
  "Full-Stack Web Developer",
];

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[92vh] pt-28 pb-14 px-5 md:px-8 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass text-xs font-semibold mono"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400">Open to Internships</span>
            <span style={{ color: "var(--muted)" }}>• ECE • IoT • Software</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <p className="text-sm mono uppercase tracking-[0.22em] mb-3" style={{ color: "var(--muted)" }}>
              Hello, I&apos;m
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.03]">
              Mohanram <span className="gradient-text">C</span>
            </h1>

            <div className="h-10 mt-3 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIdx}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="text-lg sm:text-2xl font-semibold text-sky-400 mono"
                >
                  {ROLES[roleIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-base sm:text-lg leading-relaxed max-w-2xl"
            style={{ color: "var(--muted)" }}
          >
            B.E. Electronics &amp; Communication Engineering student at{" "}
            <strong style={{ color: "var(--text)" }}>M. Kumarasamy College of Engineering, Karur</strong>.
            I build real-time hardware + AI systems — from <span className="text-sky-400 font-medium">ESP32 sensor nodes</span> and{" "}
            <span className="text-emerald-400 font-medium">Random Forest fault prediction</span> to{" "}
            <span className="text-indigo-400 font-medium">Spring Boot &amp; React</span> web platforms.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-bold text-sm shadow-lg shadow-sky-500/25 hover:scale-[1.03] active:scale-[0.98] transition-transform"
            >
              Explore Projects
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href={`${BASE}/resume.jpg`}
              download="Mohanram_C_Resume.jpg"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass font-bold text-sm hover:border-sky-400/60 transition-colors"
            >
              <Download className="w-4 h-4 text-sky-400" />
              Resume
            </a>
            <div className="flex items-center gap-2 ml-1">
              <a
                href="https://github.com/mohan-1018"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:border-sky-400/60 hover:text-sky-400 transition-colors"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/mohanram-c"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:border-sky-400/60 hover:text-sky-400 transition-colors"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-72 sm:w-80 md:w-[340px] aspect-[3/4]">
            {/* Rotating subtle aura ring */}
            <div className="absolute -inset-4 rounded-[2.4rem] bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-emerald-500/30 blur-2xl opacity-75" />
            <div className="relative w-full h-full rounded-[2rem] p-[2px] bg-gradient-to-b from-sky-400/70 via-indigo-500/40 to-emerald-400/60 shadow-2xl overflow-hidden">
              <div className="w-full h-full rounded-[1.9rem] overflow-hidden bg-slate-950">
                <img
                  src={`${BASE}/photo.jpg`}
                  alt="Mohanram C — ECE Engineer & Developer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Floating badge top-left */}
            <div className="hidden sm:flex animate-float absolute -left-8 top-10 glass-strong rounded-2xl px-3.5 py-2.5 items-center gap-2.5 shadow-xl">
              <span className="w-8 h-8 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center">
                <Cpu className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold leading-tight">ESP32 + AI</p>
                <p className="text-[10px] mono" style={{ color: "var(--muted)" }}>Digital Twin</p>
              </div>
            </div>

            {/* Floating badge bottom-right */}
            <div className="hidden sm:flex animate-float absolute -right-6 bottom-8 glass-strong rounded-2xl px-3.5 py-2.5 items-center gap-2.5 shadow-xl" style={{ animationDelay: "1.4s" }}>
              <span className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold leading-tight">6 Shipped Repos</p>
                <p className="text-[10px] mono" style={{ color: "var(--muted)" }}>@mohan-1018</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

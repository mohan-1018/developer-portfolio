"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const EMAIL = "mohanramchandrasekaran18@gmail.com";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="px-5 md:px-8 py-28">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-[2rem] p-10 md:p-14 text-center relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[240px] bg-sky-500/20 blur-3xl rounded-full" />
          <div className="relative z-10">
            <p className="mono text-xs uppercase tracking-[0.28em] text-emerald-400 mb-3">
              Open for Opportunities
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Let&apos;s Build Something <span className="gradient-text">Real</span>.
            </h2>
            <p className="text-base max-w-xl mx-auto mb-8" style={{ color: "var(--muted)" }}>
              Looking for internships, embedded IoT projects, full-stack collaborations, or research discussions.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-bold text-sm shadow-lg shadow-sky-500/25 hover:scale-[1.03] transition-transform"
              >
                <Mail className="w-4 h-4" /> Send Email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass font-bold text-sm hover:border-sky-400/60 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-sky-400" /> Copy Email
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs mono" style={{ color: "var(--muted)" }}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-400" /> Karur, Tamil Nadu, India
              </span>
              <a href="https://www.linkedin.com/in/mohanram-c" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
                linkedin.com/in/mohanram-c
              </a>
              <a href="https://github.com/mohan-1018" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
                github.com/mohan-1018
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-5 md:px-8 py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs mono" style={{ color: "var(--muted)" }}>
          © {new Date().getFullYear()} Mohanram C • Built with Next.js &amp; Framer Motion
        </p>
        <div className="flex items-center gap-5" style={{ color: "var(--muted)" }}>
          <a href="https://github.com/mohan-1018" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-sky-400 transition-colors">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/mohanram-c" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-sky-400 transition-colors">
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a href={`mailto:${EMAIL}`} aria-label="Email" className="hover:text-sky-400 transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-32 relative">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-6xl font-extrabold tracking-tighter mb-8">
            Let's <span className="gradient-text">Innovate</span> Together.
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            Open for interesting projects, internships, and research
            collaborations. Let's build something amazing.
          </p>
          <a
            href="mailto:mohanramchandrasekaran18@gmail.com"
            className="inline-block px-12 py-5 rounded-full bg-white text-black font-extrabold text-xl hover:scale-110 transition-transform shadow-2xl shadow-white/10"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-6 py-12 border-t border-white/5 relative z-10 bg-black/40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-gray-500 text-sm mono">
          &copy; {new Date().getFullYear()} Mohan Ram. Crafted with passion.
        </p>
        <div className="flex gap-8 text-gray-500">
          <a
            href="https://github.com/mohan-1018"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white hover:scale-110 transition-all"
          >
            <FaGithub className="w-6 h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/mr-mohanram-chandrasekaran-3a282a41a"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white hover:scale-110 transition-all"
          >
            <FaLinkedin className="w-6 h-6" />
          </a>
          <a
            href="mailto:mohanramchandrasekaran18@gmail.com"
            className="hover:text-white hover:scale-110 transition-all"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
}

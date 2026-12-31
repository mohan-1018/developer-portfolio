"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, User } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden flex items-center"
    >
      {/* Starfield Parallax Effect */}
      {isMounted && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {[...Array(100)].map((_, i) => {
            const speed = (i % 5 + 1) * 20;
            return (
              <motion.div
                key={i}
                className="star"
                initial={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: Math.random(),
                  width: Math.random() * 2 + 1,
                  height: Math.random() * 2 + 1,
                }}
                animate={{
                  x: (mousePosition.x - 0.5) * speed,
                  y: (mousePosition.y - 0.5) * speed,
                }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
              />
            );
          })}
        </div>
      )}

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>
            Available for Internships
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-8xl font-extrabold leading-none mb-6 tracking-tighter"
          >
            Hi, I'm <span className="gradient-text">Mohan Ram.</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl lg:text-2xl font-light text-gray-300 mb-8 max-w-lg"
          >
            Electronics & Communication Engineering Student |{" "}
            <span className="text-blue-400 font-medium">Software Developer</span> | AI & Data Analytics Enthusiast
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 mb-8 max-w-lg"
          >
            Building innovative solutions by combining engineering, programming, and intelligent technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#projects"
              className="px-8 py-4 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-2 transition-all hover:scale-105 hover:bg-blue-700 shadow-xl shadow-blue-500/20 overflow-hidden group"
            >
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/resume.jpg"
              target="_blank"
              rel="noopener noreferrer"
              download="Mohan_Ram_Resume.jpg"
              className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-bold flex items-center gap-2 transition-all hover:border-blue-500/50 hover:bg-blue-500/5"
            >
              <Download className="w-5 h-5" />
              Resume
            </a>
          </motion.div>
        </div>

        {/* Animated Avatar / Abstract Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-80 h-80 lg:w-[500px] lg:h-[500px] animate-pulse [animation-duration:4s]">
            <div className="absolute inset-0 rounded-full border border-blue-500/20 animate-pulse"></div>
            <div className="absolute inset-4 rounded-full border border-purple-500/10 animate-spin [animation-duration:15s]"></div>

            <div className="absolute inset-8 circuit-animate opacity-20 pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-full h-full text-blue-400">
                <path
                  d="M10 50 Q 50 10 90 50 Q 50 90 10 50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
                <circle cx="50" cy="50" r="2" fill="currentColor" />
                <path
                  d="M50 10 L50 30 M50 70 L50 90 M10 50 L30 50 M70 50 L90 50"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </svg>
            </div>

            <div className="absolute inset-10 rounded-full overflow-hidden glass border-2 border-white/10 p-2 shadow-inner bg-gradient-to-br from-blue-900/20 to-purple-900/20">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center overflow-hidden relative">
                <img 
                  src="/photo.jpg" 
                  alt="Mohan Ram" 
                  className="w-full h-full object-cover z-20 absolute inset-0"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/30 to-transparent z-10"></div>
                <User className="w-32 h-32 text-white/20 z-0 absolute" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

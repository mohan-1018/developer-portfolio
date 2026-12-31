"use client";

import { motion } from "framer-motion";
import { Code, BrainCircuit, Cpu, Cloud, Wrench, Briefcase } from "lucide-react";

export function About() {
  return (
    <section id="about" className="px-6 py-20 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-8 md:p-12 rounded-3xl glow-border"
        >
          <span className="mono text-blue-400 text-xs uppercase tracking-[0.3em] mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl font-extrabold tracking-tighter mb-6">
            Bridging Hardware & Software
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            I am an Electronics and Communication Engineering undergraduate with a
            strong interest in software development, Artificial Intelligence,
            Machine Learning, Data Analytics, Cloud Computing, and Web
            Development.
          </p>
          <p className="text-gray-400 leading-relaxed text-lg">
            I enjoy learning new technologies and building projects that combine
            electronics with modern software solutions. My goal is to become a
            skilled software engineer capable of developing impactful applications
            that solve real-world problems.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const skillCategories = [
  {
    title: "Programming & Web",
    icon: <Code className="w-8 h-8 text-blue-400" />,
    skills: ["Python", "Java", "JavaScript", "TypeScript", "React", "Next.js", "HTML5/CSS3"],
    color: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] border-blue-500/20",
  },
  {
    title: "AI & Data",
    icon: <BrainCircuit className="w-8 h-8 text-purple-400" />,
    skills: ["Artificial Intelligence", "Machine Learning", "Data Analytics", "Data Science", "PyTorch"],
    color: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] border-purple-500/20",
  },
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="w-8 h-8 text-mint-400" style={{ color: "var(--accent-mint)" }} />,
    skills: ["AWS (Learning)", "Cloud Computing", "DevOps Basics", "Docker"],
    color: "group-hover:shadow-[0_0_30px_rgba(45,212,191,0.3)] border-teal-500/20",
  },
  {
    title: "Tools & Core Core",
    icon: <Wrench className="w-8 h-8 text-yellow-400" />,
    skills: ["Git & GitHub", "VS Code", "Figma", "Electronics Prototyping"],
    color: "group-hover:shadow-[0_0_30px_rgba(250,204,21,0.3)] border-yellow-500/20",
  },
];

export function Skills() {
  return (
    <section id="skills" className="px-6 py-20 bg-black/40">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="mono text-blue-400 text-xs uppercase tracking-[0.3em] mb-2 block">
            Expertise
          </span>
          <h2 className="text-4xl font-extrabold tracking-tighter mb-4">
            Technical Arsenal
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Mastering the tools that power the modern web and intelligent systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass p-8 rounded-3xl group transition-all duration-500 hover:-translate-y-2 border ${cat.color}`}
            >
              <div className="mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 tracking-tight">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400 group-hover:text-gray-200 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

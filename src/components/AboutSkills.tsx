"use client";

import { motion } from "framer-motion";
import { Cpu, Brain, Code2, Layers, GraduationCap, Zap, Rocket } from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Embedded & Hardware",
    icon: Cpu,
    color: "text-sky-400",
    items: ["ESP32", "Arduino C++", "MPU6050 (I2C)", "DHT22", "L298N Driver", "SSD1306 OLED", "PWM Control"],
  },
  {
    title: "AI / ML & Data",
    icon: Brain,
    color: "text-emerald-400",
    items: ["Random Forest", "scikit-learn", "Google Gemini API", "Apache PDFBox", "Chart.js", "Predictive Maintenance"],
  },
  {
    title: "Full-Stack & Backend",
    icon: Layers,
    color: "text-indigo-400",
    items: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS", "Java Spring Boot", "Python Flask", "Node / Express", "SQLite / MySQL"],
  },
  {
    title: "Languages & Tools",
    icon: Code2,
    color: "text-amber-400",
    items: ["Python", "Java 17", "C / C++", "JavaScript", "SQL", "Git & GitHub", "Leaflet", "JWT Auth"],
  },
];

const JOURNEY = [
  {
    icon: Zap,
    period: "Review-II • ECB1204",
    title: "AI Motor Health Monitor Prototype",
    org: "Analog Integrated Circuits Lab • MKCE",
    desc: "Built & presented a working ESP32 + MPU6050 + DHT22 + L298N + OLED prototype with Random Forest classification, 2D Digital Twin dashboard, and autonomous hardware cutoff.",
  },
  {
    icon: Rocket,
    period: "2026 • Full-Stack & AI Builds",
    title: "6 Public Engineering Repositories",
    org: "GitHub (@mohan-1018)",
    desc: "Shipped SafeHer (Spring Boot + Leaflet), Smart AI Resume Analyzer (Gemini AI + PDFBox), IoT Smart Energy Analytics, Hardware Component Finder, Stack Palindrome Visualizer & this portfolio.",
  },
  {
    icon: GraduationCap,
    period: "Undergraduate Degree",
    title: "B.E. Electronics & Communication Engineering",
    org: "M. Kumarasamy College of Engineering, Karur",
    desc: "Focused on bridging core electronics & embedded systems with modern software engineering, IoT telemetry, and applied machine learning.",
  },
];

export function About() {
  return (
    <section id="about" className="px-5 md:px-8 py-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <p className="mono text-xs uppercase tracking-[0.28em] text-sky-400 mb-2">About Me</p>
          <h2 className="text-4xl font-extrabold tracking-tight mb-5">
            Bridging <span className="gradient-text">Hardware &amp; Software</span>
          </h2>
          <p className="text-base leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
            I&apos;m <strong style={{ color: "var(--text)" }}>Mohanram C</strong>, an ECE engineering student who loves turning real-world sensor signals into intelligent, interactive software systems.
          </p>
          <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            Whether it&apos;s reading MEMS vibration from an <span className="text-sky-400 font-medium">MPU6050</span>, training a <span className="text-emerald-400 font-medium">Random Forest</span> classifier, or architecting a <span className="text-indigo-400 font-medium">Spring Boot + React</span> platform, I care about building systems that actually run, demo cleanly, and solve practical problems.
          </p>
        </motion.div>

        {/* Journey Timeline */}
        <div id="journey" className="lg:col-span-7 space-y-5">
          {JOURNEY.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 flex gap-4 hover:border-sky-400/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="mono text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                    {step.period}
                  </span>
                  <h3 className="text-lg font-bold mt-0.5">{step.title}</h3>
                  <p className="text-xs mono mb-2" style={{ color: "var(--muted)" }}>
                    {step.org}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="px-5 md:px-8 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="mono text-xs uppercase tracking-[0.28em] text-sky-400 mb-2">Tech Stack</p>
          <h2 className="text-4xl font-extrabold tracking-tight">
            Skills &amp; <span className="gradient-text">Tools</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((group, i) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="glass rounded-3xl p-6 hover:border-sky-400/40 transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${group.color}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-bold text-base">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs mono px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-sky-400/40 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

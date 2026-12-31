import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SignalCanvas from "@/components/SignalCanvas";
import CommandPalette from "@/components/CommandPalette";
import LabTerminal from "@/components/LabTerminal";
import { About, Skills } from "@/components/AboutSkills";
import { Projects } from "@/components/Projects";
import { Contact, Footer } from "@/components/ContactFooter";

const STATS = [
  { value: "6", label: "Public GitHub Repos", color: "text-sky-400" },
  { value: "2", label: "Live Web Demos", color: "text-emerald-400" },
  { value: "98.4%", label: "ML Fault Accuracy", color: "text-indigo-400" },
  { value: "4", label: "Core Tech Domains", color: "text-amber-400" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen pcb-bg">
      <SignalCanvas />
      <CommandPalette />
      <Navbar />

      <div className="relative z-10">
        <Hero />

        {/* Verified Real Stats Strip */}
        <section className="px-5 md:px-8 pb-6">
          <div className="max-w-7xl mx-auto glass rounded-3xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className={`text-3xl sm:text-4xl font-extrabold mb-1 tracking-tight ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-[11px] uppercase tracking-widest mono" style={{ color: "var(--muted)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Projects />
        <LabTerminal />
        <About />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

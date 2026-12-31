import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { About, Skills } from "@/components/AboutSkills";
import { Projects } from "@/components/Projects";
import { Contact, Footer } from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Scroll Progress Bar could be added here as a fixed div mapped to framer-motion useScroll */}
      
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        
        {/* Quick Stats Block (Moved directly into main layout for flow) */}
        <section className="px-6 py-12 relative z-10">
          <div className="max-w-7xl mx-auto glass rounded-3xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-extrabold text-blue-400 mb-1">25+</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 font-mono">GitHub Repos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-purple-400 mb-1">12+</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 font-mono">Projects Built</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-mint-400 mb-1" style={{ color: "var(--accent-mint)" }}>850+</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 font-mono">Code Commits</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-yellow-400 mb-1">45+</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 font-mono">Stars Earned</div>
            </div>
          </div>
        </section>

        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}

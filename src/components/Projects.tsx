"use client";

import { motion } from "framer-motion";
import { ExternalLink, Activity, Layout, Star, GitFork } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useEffect, useState } from "react";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
}

export function Projects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const GITHUB_USERNAME = "mohan-1018";

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data.filter((r: Repo) => r.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase()).slice(0, 6));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching repos", err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="projects" className="px-6 py-20 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4"
        >
          <div>
            <span className="mono text-blue-400 text-xs uppercase tracking-[0.3em] mb-2 block">
              Selected Work
            </span>
            <h2 className="text-5xl font-extrabold tracking-tighter">
              Featured Projects
            </h2>
          </div>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-gray-400 hover:text-white transition-all glass px-4 py-2 rounded-full"
          >
            <FaGithub className="w-5 h-5" />
            View GitHub Profile
            <ExternalLink className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Hardcoded Featured Project (as requested) */}
        <div className="grid md:grid-cols-2 gap-10 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative h-[500px] rounded-[2rem] overflow-hidden glass border border-white/5 transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)] hover:border-blue-500/50"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
            <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-blue-900/30 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Activity className="text-[12rem] text-white/5 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700" />
            </div>

            <div className="absolute bottom-0 left-0 w-full p-10 z-20">
              <div className="flex gap-2 mb-4 flex-wrap">
                <span className="px-3 py-1 rounded-full glass text-[10px] mono text-blue-400">
                  PYTHON
                </span>
                <span className="px-3 py-1 rounded-full glass text-[10px] mono text-blue-400">
                  JAVASCRIPT
                </span>
                <span className="px-3 py-1 rounded-full glass text-[10px] mono text-blue-400">
                  HTML/CSS
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-4 tracking-tight group-hover:text-blue-400 transition-colors">
                Energy Consumption Monitor
              </h3>
              <p className="text-gray-400 mb-8 max-w-sm text-sm leading-relaxed">
                Developed a dashboard for monitoring and visualizing energy consumption using Python and web technologies. The dashboard enables efficient tracking, visualization, and analysis of power usage.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://github.com/mohan-1018/iot-smart-energy-analytics"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Smart Energy Analytics on GitHub"
                  className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative h-[500px] rounded-[2rem] overflow-hidden glass border border-white/5 transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(167,139,250,0.3)] hover:border-purple-500/50"
          >
             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Layout className="text-[12rem] text-white/5 group-hover:scale-110 transition-all duration-700" />
            </div>

            <div className="absolute bottom-0 left-0 w-full p-10 z-20">
              <h3 className="text-3xl font-bold mb-4 tracking-tight group-hover:text-purple-400 transition-colors">
                AI Motor Health Monitor
              </h3>
              <p className="text-gray-400 mb-8 max-w-sm text-sm">
                IoT predictive maintenance with ESP32, MPU6050 &amp; DHT22, Random Forest fault prediction, 2D Digital Twin dashboard, and auto E-stop safety interlock.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://github.com/mohan-1018/AI-based-Motor-health-monitoring-and-early-fault-prediction"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View AI Motor Health Monitor on GitHub"
                  className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* GitHub Live Repositories */}
        <h3 className="text-2xl font-bold mb-6 tracking-tighter">Recent GitHub Activity</h3>
        
        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 glass rounded-2xl animate-pulse bg-white/5"></div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, idx) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl hover:-translate-y-1 transition-transform group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-bold group-hover:text-blue-400 transition-colors truncate">
                    {repo.name}
                  </h4>
                  <div className="flex items-center gap-2 shrink-0">
                    {repo.homepage && (
                      <a href={repo.homepage} target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="text-gray-500 hover:text-blue-400">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" className="text-gray-500 hover:text-white">
                      <FaGithub className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mb-6 flex-grow line-clamp-3">
                  {repo.description || "No description provided."}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
                  <div className="flex gap-3">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {repo.stargazers_count}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {repo.forks_count}</span>
                  </div>
                  {repo.topics?.[0] && <span className="glass px-2 py-1 rounded-full">{repo.topics[0]}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

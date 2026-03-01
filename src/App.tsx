/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Terminal, 
  Cpu, 
  MessageSquare, 
  CheckCircle2, 
  ArrowRight,
  ChevronRight,
  Target,
  Layers,
  Sparkles,
  Mail,
  Globe,
  Menu,
  X,
  Brain
} from 'lucide-react';

const ComparisonTable = () => {
  const data = [
    { aspect: "learning time", traditional: "18-36 months (1.5-3 years)", vibe: "1-4 weeks" },
    { aspect: "prerequisites", traditional: "CS fundamentals, strong math/logic", vibe: "Basic computer literacy, clear communication" },
    { aspect: "entry barrier", traditional: "HIGH - Steep learning curve", vibe: "LOW - Beginner friendly" },
    { aspect: "core skills", traditional: "JavaScript, React, Node.js, Git, Testing", vibe: "Prompt engineering, web concepts, troubleshooting" },
    { aspect: "daily practice", traditional: "4-6 hours minimum", vibe: "2-3 hours to become proficient" },
    { aspect: "time to first app", traditional: "6-12 months", vibe: "4 hours (same day!)" },
    { aspect: "code understanding", traditional: "Deep - Write every line yourself", vibe: "Conceptual - AI generates, you direct" },
  ];

  return (
    <div className="overflow-x-auto rounded-sm border border-white/[0.05] bg-white/[0.01] backdrop-blur-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/[0.05] bg-white/[0.02]">
            <th className="p-6 font-sans text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold">Aspect</th>
            <th className="p-6 font-sans text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold">Traditional Coding</th>
            <th className="p-6 font-sans text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold">Vibe Coding</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.03]">
          {data.map((row, i) => (
            <motion.tr 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="hover:bg-white/[0.02] transition-colors"
            >
              <td className="p-6 font-serif text-lg text-zinc-300 italic">{row.aspect}</td>
              <td className="p-6 text-zinc-500 font-light">{row.traditional}</td>
              <td className="p-6 text-white font-medium">{row.vibe}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const SkillCard = ({ title, items, icon: Icon, active }: { title: string, items: string[], icon: any, active: boolean }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className={`p-8 rounded-sm border transition-all duration-500 ${active ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-transparent border-white/[0.05]'}`}
  >
    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-6 border ${active ? 'border-cred-gold/30 text-cred-gold' : 'border-white/10 text-zinc-500'}`}>
      <Icon className="w-5 h-5" />
    </div>
    <h3 className="text-2xl font-serif text-white mb-6 lowercase">{title}</h3>
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-zinc-500 text-sm font-light">
          <div className="w-1 h-1 rounded-full bg-cred-gold/40 mt-2 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'traditional' | 'vibe'>('vibe');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cred-black text-cred-silver font-sans selection:bg-cred-gold/30 atmospheric-bg">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/[0.05] bg-cred-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-white/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-sans text-[11px] font-bold tracking-[0.3em] text-white uppercase">ARCHITECTS VIBE</span>
          </div>
          
          <div className="hidden md:flex items-center gap-12 text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
            <a href="#comparison" className="hover:text-white transition-colors">comparison</a>
            <a href="#approaches" className="hover:text-white transition-colors">approaches</a>
            <a href="#hybrid" className="hover:text-white transition-colors">hybrid</a>
            <button className="px-6 py-3 border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300">
              JOIN WORKSHOP
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-cred-black pt-24 px-8 md:hidden"
          >
            <div className="flex flex-col gap-8 text-sm font-bold tracking-[0.2em] text-zinc-500 uppercase">
              <a href="#comparison" onClick={() => setIsMenuOpen(false)}>comparison</a>
              <a href="#approaches" onClick={() => setIsMenuOpen(false)}>approaches</a>
              <a href="#hybrid" onClick={() => setIsMenuOpen(false)}>hybrid</a>
              <button className="w-full py-4 border border-white/20 text-white">JOIN WORKSHOP</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block mb-12"
          >
            <span className="text-[10px] font-bold tracking-[0.4em] text-cred-gold uppercase">the future of development</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-[120px] font-serif leading-[0.9] text-white mb-12 lowercase text-gradient"
          >
            crafted for the <br />
            <span className="italic">code-conscious</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="max-w-xl mx-auto text-sm md:text-base text-zinc-500 font-light leading-relaxed mb-16"
          >
            Architects Vibe is a members-only club that enables the 
            trustworthy to make rapid technical progress through the 
            democratization of software creation.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col md:flex-row justify-center gap-6"
          >
            <button className="px-12 py-5 bg-white text-black font-bold text-[11px] tracking-[0.2em] hover:bg-cred-silver transition-all duration-500 uppercase">
              START VIBE CODING
            </button>
            <button className="px-12 py-5 border border-white/20 text-white font-bold text-[11px] tracking-[0.2em] hover:bg-white/5 transition-all duration-500 uppercase">
              LEARN TRADITIONAL
            </button>
          </motion.div>
        </div>
        
        {/* Decorative elements inspired by the pillars in the image */}
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-cred-black to-transparent z-0" />
      </section>

      {/* Comparison Section */}
      <section id="comparison" className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 lowercase">side-by-side comparison</h2>
              <p className="text-zinc-500 font-light">A meticulous breakdown of how the two approaches stack up in the modern landscape.</p>
            </div>
            <div className="flex border border-white/10 p-1">
              <button 
                onClick={() => setActiveTab('traditional')}
                className={`px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ${activeTab === 'traditional' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
              >
                traditional
              </button>
              <button 
                onClick={() => setActiveTab('vibe')}
                className={`px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ${activeTab === 'vibe' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
              >
                vibe coding
              </button>
            </div>
          </div>

          <ComparisonTable />
        </div>
      </section>

      {/* Deep Dive Section */}
      <section id="approaches" className="py-32 px-8 border-t border-white/[0.03]">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'traditional' ? (
              <motion.div 
                key="traditional"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                <SkillCard 
                  title="core knowledge" 
                  icon={Terminal}
                  active={false}
                  items={["JavaScript (ES6+)", "HTML5 Semantic Markup", "CSS3 Flexbox/Grid", "TypeScript Systems"]} 
                />
                <SkillCard 
                  title="frontend ecosystem" 
                  icon={Layers}
                  active={false}
                  items={["React Component Architecture", "State Management (Redux/Zustand)", "Performance Optimization", "Responsive Design"]} 
                />
                <SkillCard 
                  title="backend & devops" 
                  icon={Cpu}
                  active={false}
                  items={["Node.js & Express", "Database Design (SQL/NoSQL)", "CI/CD Pipelines", "Docker Fundamentals"]} 
                />
              </motion.div>
            ) : (
              <motion.div 
                key="vibe"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                <SkillCard 
                  title="prompt engineering" 
                  icon={MessageSquare}
                  active={true}
                  items={["Natural Language Description", "Breaking Down Complex Ideas", "Iterative Refinement", "Requirement Specificity"]} 
                />
                <SkillCard 
                  title="technical awareness" 
                  icon={Target}
                  active={true}
                  items={["UI Element Familiarity", "Responsive Design Concepts", "Common Web Features", "File Type Understanding"]} 
                />
                <SkillCard 
                  title="problem solving" 
                  icon={Brain}
                  active={true}
                  items={["Troubleshooting Mindset", "Reading Error Messages", "Prompt Refinement", "Curiosity to Experiment"]} 
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-20 p-12 border border-white/[0.05] bg-white/[0.01]">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div>
                <h3 className="text-3xl font-serif text-white mb-10 lowercase">total time investment</h3>
                <div className="space-y-10">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-zinc-500 font-serif italic text-xl">1</div>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-600 uppercase mb-1">traditional</p>
                      <p className="text-xl text-white font-light">18-36 months</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 border border-cred-gold/30 flex items-center justify-center text-cred-gold font-serif italic text-xl">2</div>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.2em] text-cred-gold/60 uppercase mb-1">vibe coding</p>
                      <p className="text-xl text-cred-gold font-light">1-4 weeks</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-cred-gold/5 blur-2xl rounded-full" />
                <div className="relative p-8 border border-white/10 bg-black">
                  <h4 className="font-bold text-white text-[10px] tracking-[0.2em] uppercase mb-6 flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-cred-gold" />
                    entry barrier
                  </h4>
                  <p className="text-zinc-500 text-sm font-light leading-relaxed italic">
                    "Traditional coding requires deep computer science fundamentals. 
                    Vibe coding democratizes creation—no programming background required, 
                    just the ability to articulate your vision."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hybrid Approach Section */}
      <section id="hybrid" className="py-32 px-8 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 lowercase">the hybrid approach</h2>
            <p className="text-zinc-500 font-light max-w-xl mx-auto">The synthesis of speed and depth. Use AI as an accelerator while cultivating technical mastery.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] border border-white/[0.05]">
            {[
              { title: "start with vibe", desc: "Build apps quickly to understand core concepts and see immediate results." },
              { title: "learn gradually", desc: "Dive deeper into specific areas like CSS or React only when you need to customize." },
              { title: "ai accelerator", desc: "Let AI handle the repetitive boilerplate while you focus on business logic." },
              { title: "ask ai to explain", desc: "Use LLMs as a 24/7 tutor to explain the code they generate for you." }
            ].map((item, i) => (
              <div key={i} className="p-10 bg-cred-black hover:bg-white/[0.02] transition-colors group">
                <h4 className="text-white font-serif text-xl mb-4 lowercase group-hover:text-cred-gold transition-colors">{item.title}</h4>
                <p className="text-zinc-500 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <footer className="py-32 px-8 border-t border-white/[0.05] bg-cred-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-32 items-start mb-32">
            <div>
              <h2 className="text-5xl md:text-6xl font-serif text-white mb-10 lowercase leading-tight">
                ready to join the <br />
                <span className="italic text-cred-gold">vibe-conscious?</span>
              </h2>
              <p className="text-zinc-500 font-light mb-12 leading-relaxed">
                Join our 4-hour intensive workshop and build your first AI-powered web application. 
                Exclusivity meets rapid progress.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-zinc-400 text-sm font-light">
                  <Mail className="w-4 h-4 text-zinc-600" />
                  lakshminarayanan@architectsvibe.com
                </div>
                <div className="flex items-center gap-4 text-zinc-400 text-sm font-light">
                  <Globe className="w-4 h-4 text-zinc-600" />
                  architectsvibe.com
                </div>
              </div>
            </div>
            <div className="p-10 border border-white/10 bg-white/[0.01]">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="border-b border-white/10 pb-2">
                  <label className="block text-[10px] font-bold tracking-[0.2em] text-zinc-600 uppercase mb-4">full name</label>
                  <input type="text" className="w-full bg-transparent text-white font-light focus:outline-none placeholder:text-zinc-800" placeholder="John Doe" />
                </div>
                <div className="border-b border-white/10 pb-2">
                  <label className="block text-[10px] font-bold tracking-[0.2em] text-zinc-600 uppercase mb-4">email address</label>
                  <input type="email" className="w-full bg-transparent text-white font-light focus:outline-none placeholder:text-zinc-800" placeholder="john@example.com" />
                </div>
                <button className="w-full py-5 bg-white text-black font-bold text-[10px] tracking-[0.2em] hover:bg-cred-silver transition-all duration-500 uppercase">
                  RESERVE MY SPOT
                </button>
              </form>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/[0.05] text-[10px] font-bold tracking-[0.2em] text-zinc-700 uppercase">
            <p>© 2026 Architects Vibe. crafted for the code-conscious.</p>
            <div className="flex gap-12 mt-8 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">privacy</a>
              <a href="#" className="hover:text-white transition-colors">terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

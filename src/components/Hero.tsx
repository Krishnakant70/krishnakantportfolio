import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background to-background" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-start space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Available for Opportunities
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight">
              Hi, I'm <br />
              <span className="text-gradient">Krishnakant Prajapati</span>
            </h1>

            <div className="text-xl md:text-2xl text-slate-300 font-light flex flex-wrap gap-2 items-center">
              <span>Java Developer</span>
              <span className="text-primary hidden md:inline">•</span>
              <span>Full Stack Explorer</span>
              <span className="text-primary hidden md:inline">•</span>
              <span>AI/ML Enthusiast</span>
            </div>

            <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
              Dedicated Computer Science Engineering student specializing in AI/ML. 
              Passionate about building scalable software, solving complex algorithms, 
              and creating modern digital experiences.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="w-48 h-12 bg-primary flex items-center justify-center rounded-xl font-bold text-white shadow-lg shadow-primary/20 hover:brightness-110 transition-all hover:-translate-y-1"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="w-12 h-12 border border-slate-700 hover:border-slate-500 flex items-center justify-center rounded-xl text-slate-300 hover:text-white transition-all hover:-translate-y-1"
                aria-label="Contact Me"
              >
                <Mail size={20} />
              </a>
            </div>

            <div className="flex items-center gap-6 pt-8 border-t border-white/10 w-full max-w-md">
              <a href="https://github.com/Krishnakant70" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/krishnakant-prajapati-23124a2b4" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#0a66c2] transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="mailto:shrikantprajapati533@gmail.com" className="text-slate-400 hover:text-red-400 transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex justify-center relative"
          >
            {/* Glowing orb behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/20 to-secondary/20 blur-[100px] rounded-full z-0" />
            
            <div className="relative z-10 w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/50 shadow-[0_0_40px_rgba(59,130,246,0.3)] group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
              {/* Replace the src below with the actual uploaded black shirt profile image path, e.g., /krishna-black-shirt.jpg */}
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Krishnakant Prajapati"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Decorative elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-4 top-20 glass px-4 py-3 rounded-2xl border border-white/10 flex items-center gap-3 z-20"
            >
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" opacity="0.8"><path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Specialization</p>
                <p className="text-sm text-white font-bold">AI & ML</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-8 bg-surface/80 border-t border-white/5">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xl font-bold font-heading text-white tracking-widest flex items-center gap-2">
            <span className="text-primary">&lt;</span>
            KP
            <span className="text-primary">/&gt;</span>
          </div>

          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} Krishnakant Prajapati. All rights reserved.
          </p>

          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all focus:outline-none"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Code } from 'lucide-react';

const projects = [
  {
    title: "Language Detection Tool",
    description: "Built a robust tool utilizing natural language processing for multilingual text classification and machine learning-based predictions.",
    tags: ["Python", "NLP", "Machine Learning"],
    github: "https://github.com/Krishnakant70",
    demo: "#",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "DSA Visualizer",
    description: "An interactive educational platform designed for step-by-step learning and visualization of complex sorting algorithms and data structures.",
    tags: ["Java", "JavaFX"],
    github: "https://github.com/Krishnakant70",
    demo: "#",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Competitive Programming Tracker",
    description: "A dynamic dashboard integrating APIs to track CodeChef statistics and monitor real-time problem-solving performance.",
    tags: ["React.js", "APIs", "Tailwind"],
    github: "https://github.com/Krishnakant70",
    demo: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Premium Portfolio Website",
    description: "A fully responsive, corporate-style personal portfolio featuring modern micro-interactions, glassmorphism UI, and dark mode aesthetics.",
    tags: ["React.js", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/Krishnakant70",
    demo: "#",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 bg-surface/30 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-primary uppercase mb-3"
          >
            Showcase
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-white text-center"
          >
            Featured Projects
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group glass-card rounded-3xl overflow-hidden border border-white/5 hover:border-primary/30 transition-colors"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/60 group-hover:bg-transparent transition-colors z-10 mix-blend-multiply" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span 
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-white/5 text-primary rounded-full border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h4 className="text-2xl font-bold font-heading text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-sky-400 group-hover:to-indigo-500 transition-all">
                  {project.title}
                </h4>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-8 h-16">
                  {project.description}
                </p>
                
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors"
                  >
                    <Github size={18} />
                    <span>Source Code</span>
                  </a>
                  {project.demo !== '#' && (
                    <a 
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors ml-4"
                    >
                      <ExternalLink size={18} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

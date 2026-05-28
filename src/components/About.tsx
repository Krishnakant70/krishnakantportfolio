import React from 'react';
import { motion } from 'motion/react';
import { Code2, BrainCircuit, GraduationCap, Award } from 'lucide-react';

const stats = [
  {
    icon: <Code2 className="text-sky-400" size={24} />,
    value: "700+",
    label: "CodeChef Problems",
  },
  {
    icon: <Award className="text-violet-400" size={24} />,
    value: "Multiple",
    label: "Certifications",
  },
  {
    icon: <GraduationCap className="text-green-400" size={24} />,
    value: "8.13",
    label: "CGPA",
  },
  {
    icon: <BrainCircuit className="text-amber-400" size={24} />,
    value: "AI/ML",
    label: "Specialization",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-surface/30 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-primary uppercase mb-3"
          >
            About Me
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-white text-center"
          >
            Crafting code, solving problems.
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="glass-card p-2 rounded-2xl relative z-10 mx-auto max-w-sm">
              {/* Replace src with formal blazer image */ }
              <img 
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Krishnakant Professional"
                className="rounded-xl w-full h-[450px] object-cover"
              />
            </div>
            
            {/* Background decorative elements */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-2xl -z-10 rounded-full" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p>
                I am a pre-final year B.Tech Computer Science Engineering student with a strong 
                interest in <strong className="text-white font-medium">Java and Data Structures & Algorithms</strong>. 
                My passion lies in scalable software development and creating impactful technology solutions.
              </p>
              <p>
                Currently exploring the depths of Full Stack Development and AI/ML, I maintain a 
                strong analytical and problem-solving mindset. I am actively seeking real-world 
                projects and internship opportunities to apply my knowledge in a structured corporate environment.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="mb-4 bg-white/5 p-3 rounded-full group-hover:scale-110 group-hover:bg-white/10 transition-all">
                    {stat.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-1">{stat.value}</h4>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

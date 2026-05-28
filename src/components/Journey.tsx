import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Activity, BookOpen, Users } from 'lucide-react';

const timeline = [
  {
    title: "Building Full Stack Projects",
    description: "Developing scalable applications using React, Node.js, and modern databases.",
    icon: <Briefcase size={20} />,
    type: "journey"
  },
  {
    title: "Exploring AI/ML & NLP",
    description: "Diving deep into Machine Learning algorithms and natural language processing models.",
    icon: <BookOpen size={20} />,
    type: "journey"
  },
  {
    title: "Student Coordinator — Brain Byte",
    description: "Organized and coordinated the 'Brain Byte' technical event, managing teams and schedules.",
    icon: <Users size={20} />,
    type: "leadership"
  },
  {
    title: "Member — Developer Club, TIT",
    description: "Active contributor to the developer club, participating in workshops and collaborative projects.",
    icon: <Users size={20} />,
    type: "leadership"
  },
  {
    title: "Competitive Programming",
    description: "Solved 700+ questions on CodeChef, mastering algorithms and data structures.",
    icon: <Activity size={20} />,
    type: "leadership"
  },
  {
    title: "Started with Java",
    description: "Began the programming journey with Java, building a strong object-oriented foundation.",
    icon: <BookOpen size={20} />,
    type: "journey"
  }
];

export default function Journey() {
  return (
    <section id="journey" className="relative py-24 bg-surface/30 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-primary uppercase mb-3"
          >
            Experience
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-white text-center"
          >
            Journey & Leadership
          </motion.h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent md:-translate-x-px" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex items-center justify-between md:justify-normal ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-16px] md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-surface border-4 border-primary flex items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                </div>

                {/* Content Card */}
                <div className="ml-8 md:ml-0 md:w-[45%]">
                  <div className="glass p-6 rounded-2xl hover:border-primary/30 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${item.type === 'leadership' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                        {item.icon}
                      </div>
                      <h4 className="text-lg font-bold text-white leading-tight">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

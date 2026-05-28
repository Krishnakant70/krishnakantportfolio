import React from 'react';
import { motion } from 'motion/react';

const skillCategories = [
  {
    title: "Programming",
    items: [
      { name: "Java", level: 90 },
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "SQL", level: 85 },
      { name: "NLP", level: 75 },
    ]
  },
  {
    title: "Frontend",
    items: [
      { name: "HTML & CSS", level: 90 },
      { name: "React.js", level: 85 },
      { name: "Tailwind CSS", level: 85 },
    ]
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
    ]
  },
  {
    title: "Core & Tools",
    items: [
      { name: "Data Structures & Algorithms", level: 90 },
      { name: "AI & ML", level: 80 },
      { name: "Git & GitHub", level: 85 },
    ]
  }
];

const softSkills = [
  "Problem Solving",
  "Analytical Thinking",
  "Leadership",
  "Communication",
  "Team Collaboration"
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-primary uppercase mb-3"
          >
            Technical Arsenal
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-white text-center"
          >
            Skills & Proficiency
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
              className="glass-card p-8 rounded-3xl"
            >
              <h4 className="text-xl font-heading font-semibold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-primary rounded-full"></span>
                {category.title}
              </h4>
              <div className="space-y-6">
                {category.items.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-slate-200">{skill.name}</span>
                      <span className="text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full relative"
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-[2px] -skew-x-12 animate-pulse" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-6">Soft Skills</p>
          <div className="flex flex-wrap justify-center gap-4 text-slate-300">
            {softSkills.map((skill, index) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 glass rounded-full font-medium text-sm border-white/5 hover:border-primary/30 hover:text-white transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

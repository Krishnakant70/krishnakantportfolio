import React from 'react';
import { motion } from 'motion/react';
import { BadgeCheck } from 'lucide-react';

const certifications = [
  {
    title: "SAP Certified",
    subtitle: "Back-End Developer — ABAP Cloud",
    issuer: "SAP",
    date: "2024",
  },
  {
    title: "SAP Certified",
    subtitle: "Generative AI Developer",
    issuer: "SAP",
    date: "2024",
  },
  {
    title: "Microsoft Certified",
    subtitle: "Azure Fundamentals",
    issuer: "Microsoft",
    date: "2023",
  },
  {
    title: "Programming in Java",
    subtitle: "NPTEL Online Certification",
    issuer: "MHRD, Govt. of India",
    date: "2023",
  },
  {
    title: "Cybersecurity Essentials",
    subtitle: "Cisco Networking Academy",
    issuer: "Cisco",
    date: "2023",
  },
  {
    title: "DSA Workshop",
    subtitle: "Data Structures & Algorithms",
    issuer: "MANIT Bhopal",
    date: "2022",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-primary uppercase mb-3"
          >
            Credentials
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-white text-center"
          >
            Certifications & Training
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.subtitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform border border-white/5 hover:border-primary/20"
            >
              <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 group-hover:text-primary transition-all duration-500">
                <BadgeCheck size={32} />
              </div>
              <div className="relative z-10">
                <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">
                  {cert.issuer}
                </p>
                <h4 className="text-xl font-bold font-heading text-white mb-1">
                  {cert.title}
                </h4>
                <p className="text-sm text-slate-400 font-medium h-10">
                  {cert.subtitle}
                </p>
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Issued {cert.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

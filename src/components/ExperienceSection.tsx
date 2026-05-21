'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES, EDUCATION } from '@/utils/constants';
import GitHubStats from '@/components/GitHubStats';
import CountUp from '@/components/CountUp';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden">
      <div className="absolute right-0 bottom-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="section-label">04 / Experience</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight heading-gradient mt-5">
            Where I&apos;ve worked
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-12 xl:gap-16">

          {/* Timeline */}
          <div>
            <p className="text-[10px] text-slate-700 uppercase tracking-widest font-mono font-bold mb-8">Professional Experience</p>

            <div className="relative">
              {/* Timeline rail — draws itself on scroll */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ transformOrigin: 'top' }}
                className="absolute left-[10px] top-4 bottom-4 w-px bg-gradient-to-b from-indigo-500/60 via-violet-500/30 to-transparent"
              />

              <div className="space-y-8">
                {EXPERIENCES.map((exp, i) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative pl-9"
                  >
                    {/* Node */}
                    <motion.div
                      whileHover={{ scale: 1.3, boxShadow: '0 0 20px rgba(99,102,241,0.6)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="absolute left-0 top-0.5 w-[21px] h-[21px] rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25"
                    >
                      <div className="w-[7px] h-[7px] rounded-full bg-white/90" />
                    </motion.div>

                    <div className="card p-5 hover:border-indigo-500/30 transition-all duration-300">
                      {/* Company badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          {exp.company}
                        </span>
                        <span className="text-[10px] text-slate-700 font-mono bg-white/[0.03] px-2 py-1 rounded">
                          {exp.period}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-white mb-2">{exp.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed mb-4">{exp.description}</p>

                      <ul className="space-y-1.5 mb-4">
                        {exp.achievements.map((item, ai) => (
                          <li key={ai} className="flex items-start gap-2 text-[13px] text-slate-400">
                            <span className="text-indigo-500 mt-0.5 flex-shrink-0 font-bold">›</span>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.04]">
                        {exp.technologies.map(tech => (
                          <span key={tech} className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-slate-700 border border-white/[0.05] font-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education + Stats */}
          <div>
            <p className="text-[10px] text-slate-700 uppercase tracking-widest font-mono font-bold mb-8">Education</p>

            <div className="space-y-4 mb-8">
              {EDUCATION.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="card p-5 relative overflow-hidden group hover:-translate-y-0.5 transition-transform duration-300"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-violet-600 opacity-70 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className="text-[13px] font-bold text-white leading-snug">{edu.degree}</h4>
                    <span className="text-[11px] text-indigo-400 font-mono font-black flex-shrink-0">{edu.gpa}</span>
                  </div>
                  <p className="text-xs text-slate-500">{edu.institution}</p>
                  <p className="text-[10px] text-slate-700 mt-1 font-mono">{edu.year}</p>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <div className="mb-8">
                <GitHubStats />
              </div>

              <p className="text-[10px] text-slate-700 uppercase tracking-widest font-mono font-bold mb-4">At a glance</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { to: 2, suffix: '+', decimals: 0, label: 'Projects', color: 'text-indigo-400' },
                  { to: 3, suffix: '', decimals: 0, label: 'Certs', color: 'text-violet-400' },
                  { to: 2, suffix: '', decimals: 0, label: 'Internships', color: 'text-teal-400' },
                  { to: 8.49, suffix: '', decimals: 2, label: 'CGPA', color: 'text-amber-400' },
                ].map(({ to, suffix, decimals, label, color }) => (
                  <div key={label} className="card p-4 text-center hover:-translate-y-0.5 transition-transform duration-300">
                    <CountUp to={to} suffix={suffix} decimals={decimals} className={`text-xl font-black font-mono ${color}`} />
                    <p className="text-[10px] text-slate-700 uppercase tracking-wider mt-1 font-mono">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

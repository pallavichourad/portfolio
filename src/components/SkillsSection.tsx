'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '@/utils/constants';

const CATEGORIES = [
  { key: 'Full-Stack',   label: 'Full-Stack Development',   tagClass: 'tag-fs', dot: 'bg-indigo-400', desc: 'Web apps, APIs, databases & UI' },
  { key: 'AI/ML',        label: 'Machine Learning & AI',     tagClass: 'tag-ml', dot: 'bg-violet-400', desc: 'Models, pipelines & data analysis' },
  { key: 'Tools',        label: 'Developer Tools',            tagClass: 'tag-tl', dot: 'bg-teal-400',   desc: 'IDEs, version control & productivity' },
  { key: 'Cloud/DevOps', label: 'Cloud & Infrastructure',    tagClass: 'tag-cl', dot: 'bg-amber-400',  desc: 'AWS services & deployment' },
];

export default function SkillsSection() {
  const grouped = SKILLS.reduce((acc, s) => {
    (acc[s.category] ??= []).push(s);
    return acc;
  }, {} as Record<string, typeof SKILLS>);

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden">
      <div className="absolute right-0 top-1/3 w-[450px] h-[450px] bg-violet-700/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <span className="section-label">02 / Skills</span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight heading-gradient mt-5">
              Technical expertise
            </h2>
          </div>
          <p className="text-slate-600 text-sm max-w-xs text-right hidden sm:block font-mono">
            {SKILLS.length} skills across {CATEGORIES.length} domains
          </p>
        </motion.div>

        <div className="space-y-8">
          {CATEGORIES.map((cat, ci) => {
            const skills = grouped[cat.key] ?? [];
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: ci * 0.08 }}
                className="card p-6 relative overflow-hidden group"
              >
                <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${cat.dot} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="pl-2">
                  <div className="flex items-center gap-2.5 mb-5">
                    <motion.div
                      animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: ci * 0.6, ease: 'easeInOut' }}
                      className={`w-2 h-2 rounded-full ${cat.dot} flex-shrink-0`}
                    />
                    <h3 className="text-sm font-bold text-white">{cat.label}</h3>
                    <span className="text-slate-700 text-[11px] font-mono ml-1">— {cat.desc}</span>
                    <span className="ml-auto text-[10px] text-slate-700 font-mono">{skills.length} skills</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, si) => (
                      <motion.span
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.82 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.28, delay: ci * 0.05 + Math.min(si * 0.045, 0.38) }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className={`text-xs px-3 py-1.5 rounded-lg font-medium cursor-default ${cat.tagClass}`}
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

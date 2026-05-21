'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION, CERTIFICATIONS } from '@/utils/constants';

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

const facts: { label: string; value: React.ReactNode }[] = [
  { label: 'Location', value: 'Bangalore, India' },
  {
    label: 'Status',
    value: (
      <span className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block flex-shrink-0" />
        Open to work
      </span>
    ),
  },
  { label: 'Degree', value: 'MCA — KLE Institute of Technology' },
  { label: 'Email', value: 'pallavichourad185@gmail.com' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[350px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">

        {/* Header */}
        <motion.div {...reveal()} className="mb-16">
          <span className="section-label">01 / About</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight heading-gradient mt-5">
            Who I am
          </h2>
        </motion.div>

        {/* Pull quote */}
        <motion.blockquote
          {...reveal(0.08)}
          className="text-xl sm:text-2xl font-semibold text-slate-300 leading-snug border-l-2 border-indigo-500 pl-5 mb-14 max-w-3xl"
        >
          Full-stack developer &amp; ML practitioner — I turn ideas into scalable products
          and messy data into clear insights.
        </motion.blockquote>

        <div className="grid lg:grid-cols-[1fr_340px] gap-12 xl:gap-16">

          {/* Bio */}
          <motion.div {...reveal(0.12)} className="space-y-5">
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              I have a strong foundation in{' '}
              <span className="text-white font-semibold">Java, Python, and modern web technologies</span>.
              I build responsive, performant web applications and have hands-on experience applying
              machine learning to real-world datasets.
            </p>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              On the ML side, I work with{' '}
              <span className="text-white font-semibold">Scikit-learn, TensorFlow, and PyTorch</span>,
              with solid data-analysis skills in NumPy, Pandas, and Matplotlib/Seaborn.
              I&apos;m experienced in database design, RESTful APIs, and SDLC best practices.
            </p>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              I care deeply about writing clean, maintainable code and building things that actually work
              for real users — not just on localhost.
            </p>

            {/* Facts grid */}
            <div className="grid grid-cols-2 gap-3 pt-5">
              {facts.map(({ label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.12 + i * 0.07 }}
                  whileHover={{ y: -3 }}
                  className="card p-4"
                >
                  <p className="text-[10px] text-slate-600 uppercase tracking-widest mb-1 font-mono">{label}</p>
                  <p className="text-sm text-slate-300 leading-snug">{value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Education + Certs */}
          <motion.div {...reveal(0.18)} className="space-y-8">

            {/* Education */}
            <div>
              <p className="text-[10px] text-slate-600 uppercase tracking-widest font-mono font-bold mb-4">Education</p>
              <div className="space-y-3">
                {EDUCATION.map(edu => (
                  <div key={edu.id} className="card p-4 relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-indigo-500 to-violet-600 rounded-l-xl opacity-70 group-hover:opacity-100 transition-opacity" />
                    <div className="pl-3">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="text-[13px] font-bold text-white leading-snug">{edu.degree}</h4>
                        <span className="text-[11px] text-indigo-400 font-mono font-bold flex-shrink-0">{edu.gpa}</span>
                      </div>
                      <p className="text-xs text-slate-500">{edu.institution}</p>
                      <p className="text-[11px] text-slate-700 mt-0.5 font-mono">{edu.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <p className="text-[10px] text-slate-600 uppercase tracking-widest font-mono font-bold mb-4">Certifications</p>
              <div className="space-y-2">
                {CERTIFICATIONS.map(cert => (
                  <div key={cert.id} className="flex items-center gap-3 py-2.5 border-b border-white/[0.04] last:border-0">
                    <div className="w-6 h-6 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium leading-tight">{cert.title}</p>
                      <p className="text-[11px] text-slate-600 font-mono mt-0.5">{cert.issuer} · {cert.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

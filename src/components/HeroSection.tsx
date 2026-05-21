'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from '@/components/CountUp';

const roles = ['Software Engineer', 'Full-Stack Developer', 'ML Engineer', 'Problem Solver'];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex(i => (i + 1) % roles.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-grid">
      {/* Breathing glow orbs */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-[10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-700/8 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-12 xl:gap-20 items-center">

          {/* ── Left: staggered text ── */}
          <motion.div variants={container} initial="hidden" animate="show">

            <motion.div variants={fadeUp} className="mb-8">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border border-emerald-500/20 bg-emerald-500/5 text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to full-time &amp; internship roles
              </span>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="text-sm text-slate-500 font-mono mb-3 tracking-widest">Hello, I&apos;m —</p>
              <h1 className="text-[3.8rem] sm:text-7xl md:text-[5.5rem] lg:text-[4.5rem] xl:text-[5.5rem] font-black tracking-tight leading-[0.95] mb-6 heading-gradient">
                Pallavi C
              </h1>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-7 h-9">
              <div className="w-5 h-[2px] bg-indigo-500 flex-shrink-0" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="text-lg sm:text-xl font-semibold text-indigo-400 tracking-wide"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p variants={fadeUp} className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-lg mb-10">
              Full-stack developer &amp; ML practitioner from Bangalore. I build scalable web
              applications and data-driven solutions using Java, Python, and modern frameworks.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(99,102,241,0.45)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold rounded-xl text-sm shadow-lg shadow-indigo-500/20 transition-colors duration-200"
              >
                View My Work
              </motion.button>
              <motion.a
                href="/Pallavi_Resume.pdf"
                download="Pallavi_C_Resume.pdf"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3 border border-white/10 hover:border-indigo-400/40 hover:bg-indigo-500/5 text-slate-300 hover:text-white font-semibold rounded-xl text-sm transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a2 2 0 002 2h14a2 2 0 002-2v-3" />
                </svg>
                Download CV
              </motion.a>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-6">
              {[
                { label: 'GitHub', href: 'https://github.com/pallavichourad' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pallavi-chourad' },
                { label: 'Email', href: 'mailto:pallavichourad185@gmail.com' },
              ].map(({ label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="text-xs text-slate-600 hover:text-indigo-400 transition-colors font-mono tracking-wide"
                >
                  {label} ↗
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: floating code card ── */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            className="hidden lg:block"
          >
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: 'easeOut' }}
            >
              <div className="flex justify-end mb-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/8 border border-emerald-500/15 rounded-full px-3 py-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                  status: available
                </span>
              </div>

              <div className="rounded-xl border border-white/8 bg-[#080816] overflow-hidden shadow-2xl shadow-indigo-950/50">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5 bg-[#06060f]">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 text-[11px] text-slate-600 font-mono">pallavi.py</span>
                </div>

                <div className="p-5 font-mono text-[13px] leading-7 space-y-0.5">
                  <p><span className="code-keyword">class </span><span className="code-class">Developer</span><span className="text-slate-300">:</span></p>
                  <p className="pl-5"><span className="code-prop">name</span><span className="text-slate-300">     = </span><span className="code-string">&quot;Pallavi C&quot;</span></p>
                  <p className="pl-5"><span className="code-prop">location</span><span className="text-slate-300">  = </span><span className="code-string">&quot;Bangalore, India&quot;</span></p>
                  <p className="pl-5">
                    <span className="code-prop">stack</span><span className="text-slate-300">    = </span>
                    <span className="code-list">[</span><span className="code-string">&quot;Python&quot;</span><span className="text-slate-500">, </span><span className="code-string">&quot;Java&quot;</span><span className="text-slate-500">, </span><span className="code-string">&quot;React&quot;</span><span className="code-list">]</span>
                  </p>
                  <p className="pl-5">
                    <span className="code-prop">focus</span><span className="text-slate-300">    = </span>
                    <span className="code-list">[</span><span className="code-string">&quot;Full-Stack&quot;</span><span className="text-slate-500">, </span><span className="code-string">&quot;ML&quot;</span><span className="code-list">]</span>
                  </p>
                  <p className="pl-5"><span className="code-prop">available</span><span className="text-slate-300"> = </span><span className="code-bool">True</span></p>
                  <p className="text-slate-700">&#160;</p>
                  <p><span className="code-comment"># Currently pursuing MCA</span></p>
                  <p><span className="code-comment"># @ KLE Institute of Technology</span></p>
                  <p className="text-slate-700">&#160;</p>
                  <p>
                    <span className="text-slate-500">p</span>
                    <span className="text-slate-300"> = </span>
                    <span className="code-class">Developer</span>
                    <span className="text-slate-300">()</span>
                    <span className="cursor-blink text-indigo-400 ml-0.5">|</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-3">
                {[
                  { to: 2, suffix: '+', decimals: 0, l: 'Projects' },
                  { to: 2, suffix: '', decimals: 0, l: 'Internships' },
                  { to: 8.49, suffix: '', decimals: 2, l: 'CGPA' },
                ].map(({ to, suffix, decimals, l }, i) => (
                  <motion.div
                    key={l}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
                    whileHover={{ y: -3 }}
                    className="card px-3 py-3 text-center"
                  >
                    <CountUp to={to} suffix={suffix} decimals={decimals} className="text-lg font-black text-white leading-none" />
                    <p className="text-[10px] text-slate-600 uppercase tracking-widest mt-1 font-mono">{l}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-700"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}



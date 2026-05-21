'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent pointer-events-none" />
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[600px] h-[400px] bg-indigo-700/6 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label justify-center inline-flex mb-6">05 / Contact</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight heading-gradient mt-5 mb-6">
            Let&apos;s work together
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-slate-500 text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
        >
          I&apos;m open to full-time roles and internship opportunities. If you&apos;re building something
          interesting or have a role that fits, I&apos;d love to hear from you.
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mb-10"
        >
          <motion.a
            href="mailto:pallavichourad185@gmail.com"
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(99,102,241,0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold rounded-xl text-sm sm:text-base transition-colors duration-200 shadow-lg shadow-indigo-500/25"
          >
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            pallavichourad185@gmail.com
            <span className="opacity-70">&#8594;</span>
          </motion.a>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10"
        />

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="flex items-center justify-center gap-8"
        >
          {[
            { label: 'GitHub', href: 'https://github.com/pallavichourad' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pallavi-chourad' },
          ].map(({ label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="text-sm font-mono text-slate-600 hover:text-indigo-400 transition-colors tracking-wide"
            >
              {label} &#8599;
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

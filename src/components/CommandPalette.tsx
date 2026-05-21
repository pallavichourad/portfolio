'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Cmd {
  id: string;
  label: string;
  description?: string;
  group: string;
  icon: React.ReactNode;
  action: () => void;
}

const SearchIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const ChevronIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);
const ExtIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);
const DownIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a2 2 0 002 2h14a2 2 0 002-2v-3" />
  </svg>
);
const CopyIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);
const MailIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const GhIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);
const LiIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.25-.129.599-.129.948v5.419h-3.554s.047-8.733 0-9.637h3.554v1.364c.428-.659 1.191-1.599 2.897-1.599 2.116 0 3.704 1.383 3.704 4.356v5.516zM5.337 9.433c-1.144 0-1.915-.758-1.915-1.704 0-.951.765-1.705 1.959-1.705 1.188 0 1.912.754 1.937 1.705 0 .946-.749 1.704-1.981 1.704zm1.581 11.019H3.806V9.815h3.112v10.637zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
);

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setCursor(0);
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    close();
  }, [close]);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText('pallavichourad185@gmail.com');
    setCopied(true);
    setTimeout(() => { setCopied(false); close(); }, 1200);
  }, [close]);

  const COMMANDS: Cmd[] = useMemo(() => [
    { id: 'about',      label: 'About',       description: 'Who I am',              group: 'Navigate', icon: <ChevronIcon />, action: () => scrollTo('about') },
    { id: 'skills',     label: 'Skills',      description: 'Technical expertise',   group: 'Navigate', icon: <ChevronIcon />, action: () => scrollTo('skills') },
    { id: 'projects',   label: 'Projects',    description: 'Featured work',         group: 'Navigate', icon: <ChevronIcon />, action: () => scrollTo('projects') },
    { id: 'experience', label: 'Experience',  description: "Where I've worked",     group: 'Navigate', icon: <ChevronIcon />, action: () => scrollTo('experience') },
    { id: 'contact',    label: 'Contact',     description: "Let's work together",   group: 'Navigate', icon: <ChevronIcon />, action: () => scrollTo('contact') },
    { id: 'github',     label: 'GitHub',      description: 'github.com/pallavichourad',       group: 'Links', icon: <GhIcon />,   action: () => { window.open('https://github.com/pallavichourad', '_blank'); close(); } },
    { id: 'linkedin',   label: 'LinkedIn',    description: 'linkedin.com/in/pallavi-chourad', group: 'Links', icon: <LiIcon />,   action: () => { window.open('https://www.linkedin.com/in/pallavi-chourad', '_blank'); close(); } },
    { id: 'email',      label: 'Send Email',  description: 'pallavichourad185@gmail.com',     group: 'Links', icon: <MailIcon />, action: () => { window.location.href = 'mailto:pallavichourad185@gmail.com'; close(); } },
    { id: 'resume',     label: 'Download Resume', description: 'Get PDF resume',              group: 'Actions', icon: <DownIcon />, action: () => { const a = document.createElement('a'); a.href = '/Pallavi_Resume.pdf'; a.download = 'Pallavi_C_Resume.pdf'; a.click(); close(); } },
    { id: 'copy',       label: copied ? '✓ Copied!' : 'Copy Email', description: 'pallavichourad185@gmail.com', group: 'Actions', icon: <CopyIcon />, action: copyEmail },
  ], [scrollTo, close, copyEmail, copied]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); setOpen(o => !o); }
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [close]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 60);
  }, [open]);

  const filtered = useMemo(() => {
    if (!query.trim()) return COMMANDS;
    const q = query.toLowerCase();
    return COMMANDS.filter(c =>
      c.label.toLowerCase().includes(q) ||
      (c.description?.toLowerCase().includes(q) ?? false) ||
      c.group.toLowerCase().includes(q)
    );
  }, [COMMANDS, query]);

  const groups = useMemo(() => {
    const map: Record<string, Cmd[]> = {};
    filtered.forEach(c => { (map[c.group] ??= []).push(c); });
    return Object.entries(map);
  }, [filtered]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setCursor(c => Math.min(c + 1, filtered.length - 1)); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setCursor(c => Math.max(c - 1, 0)); }
      if (e.key === 'Enter' && filtered[cursor]) filtered[cursor].action();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, filtered, cursor]);

  useEffect(() => setCursor(0), [query]);

  let flatIdx = 0;

  return (
    <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={close}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            />
            <div className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -16 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="w-full max-w-lg pointer-events-auto"
              >
                <div className="rounded-2xl border border-white/10 bg-[#0b0b1a]/98 shadow-2xl shadow-black/80 overflow-hidden">
                  <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.06]">
                    <span className="text-slate-500 flex-shrink-0"><SearchIcon /></span>
                    <input
                      ref={inputRef}
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      placeholder="Search commands, sections, links..."
                      className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 outline-none"
                    />
                    <kbd className="hidden sm:inline-flex text-[10px] text-slate-600 bg-white/[0.04] border border-white/[0.06] rounded-md px-1.5 py-0.5 font-mono flex-shrink-0">ESC</kbd>
                  </div>

                  <div className="max-h-[360px] overflow-y-auto overscroll-contain p-2">
                    {groups.length === 0 ? (
                      <div className="py-10 text-center">
                        <p className="text-sm text-slate-600">No results for &ldquo;{query}&rdquo;</p>
                      </div>
                    ) : groups.map(([group, items]) => (
                      <div key={group} className="mb-3 last:mb-0">
                        <p className="px-3 pb-1.5 text-[10px] font-bold text-slate-600 uppercase tracking-widest font-mono">{group}</p>
                        {items.map(cmd => {
                          const idx = flatIdx++;
                          const active = idx === cursor;
                          return (
                            <button
                              key={cmd.id}
                              onClick={cmd.action}
                              onMouseEnter={() => setCursor(idx)}
                              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors duration-100 ${
                                active ? 'bg-indigo-500/15 border border-indigo-500/20' : 'hover:bg-white/[0.04]'
                              }`}
                            >
                              <span className={`flex-shrink-0 transition-colors ${active ? 'text-indigo-400' : 'text-slate-600'}`}>
                                {cmd.icon}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className={`text-sm font-medium leading-tight ${active ? 'text-white' : 'text-slate-300'}`}>{cmd.label}</p>
                                {cmd.description && (
                                  <p className="text-[11px] text-slate-600 mt-0.5 truncate">{cmd.description}</p>
                                )}
                              </div>
                              {active && (
                                <kbd className="text-[10px] text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded px-1.5 py-0.5 font-mono flex-shrink-0">↵</kbd>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-5 px-4 py-2.5 border-t border-white/[0.05] text-[10px] text-slate-700 font-mono">
                    <span>↑↓ navigate</span>
                    <span>↵ select</span>
                    <span>esc close</span>
                    <span className="ml-auto opacity-50">⌘K</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
  );
}

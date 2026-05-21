'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import CountUp from '@/components/CountUp';

interface Stats { repos: number; followers: number; stars: number; error?: boolean; }

function StatCard({ value, label, icon, delay }: { value: number; label: string; icon: React.ReactNode; delay: number }) {
  return (
    <motion.a
      href="https://github.com/pallavichourad"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3 }}
      className="card p-4 text-center block"
    >
      <div className="flex justify-center mb-1.5 text-slate-600">{icon}</div>
      <CountUp to={value} className="text-xl font-black font-mono text-white leading-none" />
      <p className="text-[10px] text-slate-600 uppercase tracking-wider mt-1 font-mono">{label}</p>
    </motion.a>
  );
}

function SkeletonCard() {
  return (
    <div className="card p-4 text-center">
      <div className="flex justify-center mb-1.5">
        <div className="w-4 h-4 rounded bg-white/[0.06] animate-pulse" />
      </div>
      <div className="h-5 w-8 bg-white/[0.08] rounded mx-auto mb-1.5 animate-pulse" />
      <div className="h-2 w-10 bg-white/[0.04] rounded mx-auto animate-pulse" />
    </div>
  );
}

const RepoIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1V7zM3 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4zM13 5a2 2 0 012-2h2a2 2 0 012 2v2M13 11h8M13 17h8" />
  </svg>
);
const StarIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);
const FollowerIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export default function GitHubStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/github')
      .then(r => r.json())
      .then(setStats)
      .catch(() => setStats({ repos: 0, followers: 0, stars: 0, error: true }));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-[10px] text-slate-700 uppercase tracking-widest font-mono font-bold">GitHub</p>
        <motion.a
          href="https://github.com/pallavichourad"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 2 }}
          className="text-[10px] text-indigo-500 hover:text-indigo-400 font-mono transition-colors"
        >
          @pallavichourad ↗
        </motion.a>
      </div>
      {stats === null ? (
        <div className="grid grid-cols-3 gap-3">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          <StatCard value={stats.repos}     label="Repos"     icon={<RepoIcon />}     delay={0} />
          <StatCard value={stats.stars}     label="Stars"     icon={<StarIcon />}     delay={0.06} />
          <StatCard value={stats.followers} label="Followers" icon={<FollowerIcon />} delay={0.12} />
        </div>
      )}
    </div>
  );
}

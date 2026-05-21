'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050f]"
        >
          {/* Spinning ring + logo */}
          <div className="relative flex items-center justify-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[72px] h-[72px] rounded-full"
              style={{
                border: '2.5px solid transparent',
                borderTopColor: '#6366f1',
                borderRightColor: 'rgba(99,102,241,0.3)',
                borderBottomColor: 'rgba(99,102,241,0.08)',
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.38, ease: [0.34, 1.56, 0.64, 1] }}
              className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center text-white text-sm font-black shadow-lg shadow-indigo-500/40"
            >
              PC
            </motion.div>
          </div>

          {/* Progress bar */}
          <div className="w-28 h-[2px] bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.3, ease: 'easeInOut', delay: 0.15 }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="mt-5 text-[10px] text-slate-700 font-mono tracking-[0.25em] uppercase"
          >
            loading
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

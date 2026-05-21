'use client';

import React, { useEffect, useRef } from 'react';

export default function ScrollIndicator() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const pct =
        (window.scrollY /
          (document.documentElement.scrollHeight - window.innerHeight)) *
        100;
      ref.current.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 h-[2px] z-[60] transition-[width] duration-75 ease-out"
      style={{
        width: '0%',
        background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
        boxShadow: '0 0 8px rgba(99,102,241,0.7), 0 0 20px rgba(99,102,241,0.3)',
      }}
    />
  );
}

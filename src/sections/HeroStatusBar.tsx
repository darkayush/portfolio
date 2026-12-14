import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const KEY = 'portfolio:last-login';

// Formats like the macOS terminal: "Tue Dec 15 02:09".
const fmt = (d: Date) => {
  const day = d.toLocaleDateString('en-US', { weekday: 'short' });
  const mon = d.toLocaleDateString('en-US', { month: 'short' });
  const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
  return `${day} ${mon} ${d.getDate()} ${time}`;
};

// A returning visitor sees their previous visit; a first-time visitor sees now.
const readLast = (): { text: string; first: boolean } => {
  try {
    const prev = window.localStorage.getItem(KEY);
    if (prev) return { text: fmt(new Date(Number(prev))), first: false };
  } catch {
    /* storage blocked */
  }
  return { text: fmt(new Date()), first: true };
};

export const HeroStatusBar: React.FC = () => {
  const [last] = useState(readLast);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* storage blocked */
    }
  }, []);

  const sep = <span aria-hidden className="hidden md:inline text-black/25">//</span>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      className="mb-8 md:mb-6 flex flex-col gap-2 border-b border-black/[0.08] pb-3 font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.08em] text-black/55 md:flex-row md:items-center md:justify-between"
    >
      <a
        href="#contact"
        className="group inline-flex items-center gap-2.5 self-start hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-70 motion-safe:animate-ping" />
          <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        Open to Summer &apos;26 internships
      </a>
      {sep}
      <span>
        Gurugram, IN<span className="hidden sm:inline"> [28.4595° N, 77.0266° E]</span>
      </span>
      {sep}
      <span title={last.first ? 'This is your first visit' : 'When you last visited this site'}>
        {last.first ? `First visit · ${last.text}` : `Last visit: ${last.text}`}
      </span>
    </motion.div>
  );
};

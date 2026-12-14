import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { MILESTONES } from '../data';


/* ---------- The room ---------- */

const Desk = () => (
  <svg viewBox="0 -90 600 360" className="h-auto w-full" aria-hidden>
    <defs>
      <linearGradient id="ms-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#e9e9e9" />
      </linearGradient>
      <linearGradient id="ms-chair" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4a4a4a" />
        <stop offset="0.5" stopColor="#262626" />
        <stop offset="1" stopColor="#111111" />
      </linearGradient>
      <linearGradient id="ms-pot" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#f6c7a6" />
        <stop offset="0.5" stopColor="#e7a37a" />
        <stop offset="1" stopColor="#b86b45" />
      </linearGradient>
      <radialGradient id="ms-floor" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#000" stopOpacity="0.14" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* floor shadow */}
    <ellipse cx="300" cy="262" rx="290" ry="26" fill="url(#ms-floor)" />

    {/* table legs (A-frames) */}
    <g stroke="#cfcfcf" strokeWidth="9" strokeLinecap="round">
      <path d="M118 46 L88 270 M118 46 L150 270 M482 46 L452 270 M482 46 L514 270" />
    </g>
    <g stroke="#fbfbfb" strokeWidth="6" strokeLinecap="round">
      <path d="M118 46 L88 270 M118 46 L150 270 M482 46 L452 270 M482 46 L514 270" />
    </g>
    <g stroke="#d4d4d4" strokeWidth="2" strokeLinecap="round" opacity="0.8">
      <path d="M121 46 L153 270 M485 46 L517 270" />
    </g>

    {/* table top */}
    <rect x="40" y="34" width="520" height="14" rx="2" fill="url(#ms-top)" />
    <rect x="40" y="46" width="520" height="3" fill="#d6d6d6" />

    {/* plant */}
    <g transform="translate(445 0)">
      <ellipse cx="0" cy="33" rx="16" ry="3" fill="#000" opacity="0.12" />
      <path d="M-15 6 L15 6 L11 32 C5 35 -5 35 -11 32 Z" fill="url(#ms-pot)" />
      <ellipse cx="0" cy="6" rx="15" ry="3" fill="#c97f57" />
      <g fill="#3b82c4">
        <path d="M0 4 C-2 -30 -6 -55 0 -82 C8 -55 4 -30 0 4Z" />
        <path d="M0 0 C-14 -18 -38 -26 -50 -46 C-26 -44 -10 -30 0 0Z" opacity="0.92" />
        <path d="M0 0 C14 -18 38 -24 52 -42 C28 -42 10 -28 0 0Z" opacity="0.92" />
        <path d="M0 -14 C-10 -30 -30 -42 -36 -66 C-16 -56 -6 -40 0 -14Z" fill="#5aa0dc" />
        <path d="M0 -14 C10 -30 28 -40 34 -64 C14 -54 4 -40 0 -14Z" fill="#2f6fa8" />
      </g>
    </g>

    {/* chair, in front of the table */}
    <g>
      <path d="M264 226 L232 272 M336 226 L368 272 M300 232 L300 272" stroke="#1d1d1d" strokeWidth="4.5" strokeLinecap="round" />
      {/* shell back, seen from behind: wide shoulders tapering to the seat */}
      <path
        d="M192 34 C192 14 238 6 300 6 C362 6 408 14 408 34 C408 76 394 146 372 196 C362 220 334 232 300 232 C266 232 238 220 228 196 C206 146 192 76 192 34 Z"
        fill="url(#ms-chair)"
      />
      <path d="M206 30 C222 18 258 14 300 14" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="4" strokeLinecap="round" />
      <path d="M392 60 C388 120 376 168 360 200" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="6" strokeLinecap="round" />
    </g>
  </svg>
);

type M = (typeof MILESTONES)[number];

// Picture frame: dark moulding, an off-white mat, then the print behind a bevelled window.
const FRAME =
  'absolute inset-0 rounded-[3px] p-[8px] bg-[linear-gradient(145deg,#3d3631_0%,#1c1917_45%,#2c2723_100%)] shadow-[0_2px_5px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.5)]';
const MAT = 'relative block h-full w-full bg-[#f8f6f1] p-[10px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.35)]';
const ART = 'relative block h-full w-full overflow-hidden bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),inset_0_1px_2px_rgba(0,0,0,0.12)]';

const Poster: React.FC<{ m: M; flipped: boolean; onFlip: () => void; reduce: boolean }> = ({
  m,
  flipped,
  onFlip,
  reduce,
}) => {
  const scale = ('imageScale' in m && m.imageScale) || 1;
  const face: React.CSSProperties = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' };

  return (
    <button
      type="button"
      onClick={onFlip}
      aria-pressed={flipped}
      aria-label={`${m.title}: ${flipped ? 'show the poster' : 'read the details'}`}
      className="group relative shrink-0 snap-center w-[180px] sm:w-[214px] lg:w-[232px] aspect-[3/4] [perspective:1200px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink rounded-[6px]"
    >
      {/* soft shadow cast on the wall */}
      <span
        aria-hidden
        className="absolute inset-x-3 -bottom-5 h-10 rounded-[50%] bg-black/25 blur-xl transition-all duration-500 group-hover:-bottom-7 group-hover:bg-black/20"
      />
      <motion.span
        className="relative block h-full w-full transition-transform duration-500 group-hover:-translate-y-1.5"
        style={{ transformStyle: 'preserve-3d' }}
        animate={reduce ? undefined : { rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* front */}
        <span
          style={face}
          className={`${FRAME} transition-opacity ${reduce && flipped ? 'opacity-0' : 'opacity-100'}`}
        >
          <span className={MAT}>
            <span className={ART}>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[72%] [mask-image:linear-gradient(to_bottom,transparent,black_38%)]"
                style={{ background: m.tint }}
              />
              <span className="absolute inset-x-0 bottom-0 flex h-[62%] items-center justify-center">
                <img
                  src={m.image}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain"
                  style={{ height: `${74 * scale}%`, width: `${80 * scale}%` }}
                />
              </span>
              <span className="relative block px-2.5 pt-4 text-center">
                <span className="block text-[17px] sm:text-[19px] font-light leading-tight tracking-tight text-ink/75">{m.title}</span>
                <span className="mt-1 block text-[10.5px] sm:text-[11px] leading-snug text-black/45">{m.role}</span>
              </span>
            </span>
          </span>
        </span>

        {/* back */}
        <span
          style={{ ...face, transform: reduce ? undefined : 'rotateY(180deg)' }}
          className={`${FRAME} ${reduce ? (flipped ? 'opacity-100' : 'opacity-0') : ''}`}
        >
          <span className={MAT}>
            <span className={`${ART} flex flex-col p-3 text-left`}>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink">{m.badge}</span>
              <span className="mt-1.5 text-[16px] font-semibold leading-tight text-ink">{m.title}</span>
              <span className="mt-0.5 text-[10.5px] text-black/45">{m.role}</span>
              <span className="mt-2.5 text-[11.5px] leading-relaxed text-black/60">{m.desc}</span>
              <span className="mt-auto font-mono text-[9.5px] text-black/35">tap to flip back ↺</span>
            </span>
          </span>
        </span>
      </motion.span>
    </button>
  );
};

const today = () => new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' });

export const Milestones: React.FC = () => {
  const reduce = !!useReducedMotion();
  const [flipped, setFlipped] = useState<number | null>(null);
  const [date] = useState(today);

  return (
    <section id="milestones" className="px-6 sm:px-10 py-24 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <FadeIn y={20}>
          <p className="eyebrow">Milestones</p>
        </FadeIn>

        <FadeIn y={30} className="mt-8">
          <div className="relative h-[640px] sm:h-[740px] overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#eeeeee_0%,#e7e7e7_58%,#f0f0f0_100%)]">
            {/* light from a window on the left, and a soft glow on the wall */}
            <div aria-hidden className="absolute inset-y-0 left-0 w-[22%] bg-gradient-to-r from-white/70 to-transparent" />
            <div aria-hidden className="absolute left-1/2 top-[8%] h-[60%] w-[80%] -translate-x-1/2 rounded-[50%] bg-white/50 blur-3xl" />

            {/* top strip */}
            <div className="relative flex items-center justify-between px-6 sm:px-10 pt-6 font-mono text-[10.5px] sm:text-[11px] text-black/40">
              <span>
                {date}
                <span className="hidden sm:inline"> · {MILESTONES.length} frames on the wall</span>
              </span>
              <span>tap a frame to flip it</span>
            </div>

            {/* the wall of frames */}
            <div className="relative mt-10 sm:mt-12 flex snap-x snap-mandatory gap-8 sm:gap-10 overflow-x-auto px-6 sm:px-10 pt-2 pb-20 lg:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {MILESTONES.map((m, i) => (
                <Poster
                  key={m.title}
                  m={m}
                  reduce={reduce}
                  flipped={flipped === i}
                  onFlip={() => setFlipped((f) => (f === i ? null : i))}
                />
              ))}
            </div>

            {/* desk, plant and chair */}
            <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 w-[380px] sm:w-[520px] -translate-x-1/2 translate-y-[6%]">
              <Desk />
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  );
};

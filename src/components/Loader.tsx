import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type Lenis from 'lenis';

/*
 * Intro loader: one continuous black stroke. It enters as a line from the left
 * edge, writes "ayush" in cursive in the middle, and leaves as a line to the
 * right edge. The head draws left to right, then the tail follows, so the name
 * un-writes in the same direction and ends as a short line at the right.
 */

// "ayush" as one single-stroke cubic path, in local units: baseline y = 0,
// x-height about -45, ascender about -118, descender about +74. Each segment
// is [c1x, c1y, c2x, c2y, x, y]; the pen starts at (0, 0).
const LETTERS: number[][] = [
  // a: lead-in climbs the left side, goes over the top, then the bowl retraces it
  [6, -8, 6, -26, 16, -36],
  [24, -44, 38, -44, 44, -38],
  [36, -46, 14, -44, 10, -26],
  [6, -6, 24, 2, 36, -14],
  [40, -22, 43, -32, 45, -42],
  [43, -24, 42, -8, 46, -2],
  [50, 4, 60, 0, 66, -8],
  // y
  [70, -24, 74, -40, 78, -44],
  [76, -28, 76, -10, 86, -4],
  [96, 2, 104, -20, 106, -44],
  [106, -10, 106, 30, 98, 58],
  [92, 74, 76, 72, 80, 56],
  [86, 36, 110, 10, 130, -6],
  // u
  [134, -20, 136, -36, 138, -44],
  [136, -24, 138, -6, 148, -2],
  [158, 2, 166, -24, 168, -44],
  [166, -24, 166, -8, 170, -2],
  [174, 2, 182, 0, 188, -6],
  // s
  [192, -20, 196, -36, 200, -46],
  [204, -30, 218, -22, 212, -6],
  [208, 4, 190, 2, 186, -6],
  [192, -2, 202, 0, 212, -4],
  // h
  [222, -12, 236, -62, 240, -100],
  [242, -118, 226, -118, 228, -96],
  [230, -60, 226, -20, 224, 0],
  [230, -30, 246, -48, 256, -40],
  [264, -32, 258, -8, 262, -2],
  [266, 4, 276, 0, 284, -6],
  [290, -10, 296, 0, 306, 0],
];
const WORD_W = 306;
const SLANT = 0.16;

const buildPath = (w: number, h: number) => {
  const scale = Math.min(w * (w < 640 ? 0.7 : 0.5), 460) / WORD_W;
  const ox = w / 2 - (WORD_W * scale) / 2;
  const oy = h / 2 + 20 * scale;
  // SLANT leans the letters right like handwriting.
  const pt = (x: number, y: number) => `${(ox + (x - y * SLANT) * scale).toFixed(1)} ${(oy + y * scale).toFixed(1)}`;
  const curves = LETTERS.map((s) => `C ${pt(s[0], s[1])} ${pt(s[2], s[3])} ${pt(s[4], s[5])}`).join(' ');
  return { d: `M 0 ${oy.toFixed(1)} L ${pt(0, 0)} ${curves} L ${w} ${oy.toFixed(1)}`, stroke: Math.max(2, 3.2 * scale) };
};

const DRAW_S = 2.9;

export const Loader: React.FC = () => {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(!!reduce);
  const [size] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const { d, stroke } = useMemo(() => buildPath(size.w, size.h), [size]);

  // Hold the page still while the loader is up.
  useEffect(() => {
    if (done) return;
    const lenis = (window as unknown as { lenis?: Lenis }).lenis;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      document.documentElement.style.overflow = prev;
      lenis?.start();
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading"
          className="fixed inset-0 z-[100] bg-white"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden>
            <motion.path
              d={d}
              fill="none"
              stroke="#111111"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1 1"
              initial={{ strokeDashoffset: 1 }}
              animate={{ strokeDashoffset: [1, 0, 0, -0.96] }}
              transition={{ duration: DRAW_S, times: [0, 0.58, 0.72, 1], ease: [0.65, 0, 0.35, 1] }}
              onAnimationComplete={() => setDone(true)}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

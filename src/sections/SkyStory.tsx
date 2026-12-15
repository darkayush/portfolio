import React, { useEffect, useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';

/**
 * Scroll-driven day -> dusk -> night -> dawn -> day scene.
 * The section is tall; its inner stage is sticky, and every layer is driven by scroll progress (0..1).
 */

// Deterministic pseudo-random so stars stay put between renders.
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const rand = seeded(42);
const STARS = Array.from({ length: 150 }, () => ({
  x: rand() * 100,
  y: rand() * 78,
  size: rand() < 0.85 ? 1 + rand() * 1.4 : 2.2 + rand() * 1.2,
  dur: 2 + rand() * 4,
  delay: rand() * 5,
  min: 0.15 + rand() * 0.35,
}));

// Constellation shaped like "</>"
const CONSTELLATION = [
  'M60 20 L20 60 L60 100',
  'M130 105 L170 15',
  'M240 20 L280 60 L240 100',
];
const CONSTELLATION_DOTS = [
  [60, 20], [20, 60], [60, 100], [130, 105], [170, 15], [240, 20], [280, 60], [240, 100],
];

// Sky colour keyframes
// 0 -> 1 between a and b, clamped. Function-form transforms keep opacity off
// the native scroll timeline, which ignores clamping here.
const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));

const STOPS = [0, 0.1, 0.2, 0.3, 0.56, 0.68, 0.78, 0.9, 1];
const SKY_TOP = ['#fdeee4', '#f6d2c0', '#6a5a93', '#070b1f', '#070b1f', '#2b2552', '#f2a98b', '#fde8da', '#ffffff'];
const SKY_BOTTOM = ['#f9d2b6', '#f0aa88', '#c27ba0', '#141a3a', '#141a3a', '#7a4a78', '#ffd3a6', '#fff6ef', '#ffffff'];

// Fake clock: 17:30 at the start, 06:30 next day at the end.
const toClock = (p: number) => {
  const mins = Math.round(17.5 * 60 + p * 13 * 60) % (24 * 60);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const h12 = ((h + 11) % 12) + 1;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

const Mountains: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const back = useTransform(p, [0.6, 0.8], ['60%', '0%']);
  const mid = useTransform(p, [0.62, 0.8], ['75%', '0%']);
  const front = useTransform(p, [0.64, 0.8], ['90%', '0%']);
  const opacity = useTransform(p, (v) => ramp(v, 0.6, 0.66));

  return (
    <motion.div style={{ opacity }} className="absolute inset-x-0 bottom-0 h-[42vh] pointer-events-none">
      <motion.svg style={{ y: back }} className="absolute bottom-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <path
          d="M0 260 L120 190 L240 230 L380 130 L520 210 L660 150 L800 220 L960 110 L1100 200 L1240 150 L1440 230 L1440 400 L0 400Z"
          fill="#e7a8a3"
          opacity="0.55"
        />
      </motion.svg>
      <motion.svg style={{ y: mid }} className="absolute bottom-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <path
          d="M0 300 L160 220 L300 270 L460 180 L620 280 L780 200 L900 250 L1060 170 L1220 260 L1340 220 L1440 260 L1440 400 L0 400Z"
          fill="#9a6f8f"
          opacity="0.8"
        />
      </motion.svg>
      <motion.svg style={{ y: front }} className="absolute bottom-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id="frontRidge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4c3a5c" />
            <stop offset="1" stopColor="#2a2238" />
          </linearGradient>
        </defs>
        <path
          d="M0 340 L120 290 L260 330 L420 250 L560 320 L700 280 L860 340 L1000 270 L1160 330 L1300 290 L1440 320 L1440 400 L0 400Z"
          fill="url(#frontRidge)"
        />
      </motion.svg>
    </motion.div>
  );
};

const Birds: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const x = useTransform(p, [0.7, 1], ['-15vw', '115vw']);
  const y = useTransform(p, [0.7, 1], ['0vh', '-12vh']);
  const opacity = useTransform(p, [0.7, 0.74, 0.95, 1], [0, 1, 1, 0]);
  const bird = (dx: number, dy: number, s: number, delay: number) => (
    <svg
      key={`${dx}-${dy}`}
      className="bird absolute"
      style={{ left: dx, top: dy, width: 26 * s, animationDelay: `${delay}s` }}
      viewBox="0 0 26 10"
    >
      <path d="M1 8 Q7 1 13 7 Q19 1 25 8" fill="none" stroke="#2a2238" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
  return (
    <motion.div style={{ x, y, opacity }} className="absolute top-[30vh] left-0 w-40 h-20 pointer-events-none">
      {bird(0, 20, 1, 0)}
      {bird(38, 0, 0.8, 0.25)}
      {bird(64, 30, 0.7, 0.5)}
    </motion.div>
  );
};

export const SkyStory: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // 0 -> 1 while the section scrolls up into view, before it pins.
  const { scrollYProgress: entry } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  // White veil over the dusk sky that lifts as the section enters, so the
  // sunset starts warming up right after About instead of once pinned.
  const veil = useTransform(entry, (v) => Math.min(1, Math.max(0, 1 - (v - 0.15) / 0.6)));

  const top = useTransform(p, STOPS, SKY_TOP);
  const bottom = useTransform(p, STOPS, SKY_BOTTOM);
  const background = useTransform([top, bottom], ([t, b]) => `linear-gradient(180deg, ${t} 0%, ${b} 100%)`);

  // Stars, moon, constellation
  const starsOpacity = useTransform(p, [0.16, 0.3, 0.58, 0.7], [0, 1, 1, 0]);
  const starsY = useTransform(p, [0, 1], ['0px', '-80px']);
  const moonX = useTransform(p, [0.22, 0.66], ['8vw', '30vw']);
  const moonY = useTransform(p, [0.22, 0.44, 0.66], ['22vh', '10vh', '20vh']);
  const moonOpacity = useTransform(p, [0.22, 0.3, 0.58, 0.66], [0, 1, 1, 0]);
  const draw = useTransform(p, [0.34, 0.48], [0, 1]);
  const constOpacity = useTransform(p, [0.32, 0.36, 0.56, 0.62], [0, 1, 1, 0]);

  // Sun at dawn
  const sunY = useTransform(p, [0.64, 0.86], ['30vh', '0vh']);
  const sunOpacity = useTransform(p, (v) => ramp(v, 0.62, 0.7));

  // Copy
  // Visible from the start, so the scene never scrolls in as an empty white screen.
  // Function form on purpose: the keyframe form gets hardware-accelerated with a
  // native scroll timeline, which left this text faintly visible at night.
  const t0 = useTransform(p, (v) => (v <= 0.12 ? 1 : Math.max(0, 1 - (v - 0.12) / 0.06)));
  const t0y = useTransform(p, [0, 0.18], [0, -40]);
  const t1 = useTransform(p, [0.3, 0.36, 0.52, 0.58], [0, 1, 1, 0]);
  const t1y = useTransform(p, [0.3, 0.58], [40, -40]);
  // Dawn copy stays up to the end, so Experience follows it without a blank screen.
  const t2 = useTransform(p, (v) => ramp(v, 0.74, 0.79));
  const t2y = useTransform(p, [0.74, 0.86], [40, 0]);
  // The scene's lower half melts into white for the seam with Experience.
  const seam = useTransform(p, (v) => ramp(v, 0.84, 0.93));
  const clockOpacity = useTransform(p, (v) => 1 - ramp(v, 0.88, 0.94));

  // Clock + label colour
  const clock = useTransform(p, toClock);
  const labelColor = useTransform(
    p,
    [0, 0.16, 0.24, 0.66, 0.74, 0.92, 1],
    ['#6b6b6b', '#6b6b6b', '#c9cbe0', '#c9cbe0', '#f3e6ef', '#f3e6ef', '#6b6b6b'],
  );

  // Tell the navbar when it is night
  const setSky = (v: number) => {
    const night = v > 0.18 && v < 0.7;
    const root = document.documentElement;
    if (night && root.dataset.sky !== 'night') root.dataset.sky = 'night';
    if (!night && root.dataset.sky === 'night') delete root.dataset.sky;
  };
  useMotionValueEvent(p, 'change', setSky);
  useEffect(() => () => void delete document.documentElement.dataset.sky, []);

  return (
    <section ref={ref} id="story" aria-label="From dusk to dawn" className="relative h-[460vh]">
      {/* Soft seam with the white section above; scrolls away once the sky pins. */}
      <div className="absolute inset-x-0 top-0 h-[28vh] z-10 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <motion.div style={{ background }} className="sticky top-0 h-[100lvh] w-full overflow-hidden">
        <motion.div
          style={{ opacity: veil }}
          className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_55%,rgba(255,255,255,0.6)_100%)] pointer-events-none"
        />
        {/* Stars */}
        <motion.div style={{ opacity: starsOpacity, y: starsY }} className="absolute inset-0 pointer-events-none">
          {STARS.map((s, i) => (
            <span
              key={i}
              className="star"
              style={
                {
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.size,
                  height: s.size,
                  '--dur': `${s.dur}s`,
                  '--delay': `${s.delay}s`,
                  '--min': s.min,
                  boxShadow: s.size > 2 ? '0 0 6px rgba(255,255,255,0.8)' : undefined,
                } as React.CSSProperties
              }
            />
          ))}
          <span className="shooting-star" style={{ top: '14%', left: '78%' }} />
          <span className="shooting-star" style={{ top: '6%', left: '52%', animationDelay: '3.6s' }} />
        </motion.div>

        {/* Moon */}
        <motion.div style={{ x: moonX, y: moonY, opacity: moonOpacity }} className="absolute top-0 left-0">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20">
            <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,245,220,0.22),transparent_65%)]" />
            <div
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: 'inset -14px 10px 0 0 #f6f1dd', transform: 'rotate(-20deg)' }}
            />
          </div>
        </motion.div>

        {/* Constellation </> */}
        <motion.svg
          style={{ opacity: constOpacity }}
          viewBox="0 0 300 120"
          className="absolute right-[6vw] top-[12vh] w-[200px] sm:w-[280px] pointer-events-none"
        >
          {CONSTELLATION.map((d) => (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke="rgba(200,210,255,0.55)"
              strokeWidth="1"
              style={{ pathLength: draw }}
            />
          ))}
          {CONSTELLATION_DOTS.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" fill="#ffffff" style={{ filter: 'drop-shadow(0 0 4px #fff)' }} />
          ))}
        </motion.svg>

        {/* Sun */}
        <div className="absolute inset-x-0 top-[56vh] flex justify-center pointer-events-none">
          <motion.div style={{ y: sunY, opacity: sunOpacity }} className="relative w-[26vh] h-[26vh] rounded-full">
            <div className="absolute -inset-[35%] rounded-full bg-[radial-gradient(circle,rgba(255,200,150,0.5),transparent_60%)]" />
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,#fff3d6,#ffb77d_70%)]" />
          </motion.div>
        </div>

        <Mountains p={p} />
        <Birds p={p} />
        <motion.div
          style={{ opacity: seam }}
          className="absolute inset-x-0 bottom-0 h-[50%] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,#ffffff_55%)] pointer-events-none"
        />

        {/* Copy: dusk */}
        <motion.div style={{ opacity: t0, y: t0y }} className="absolute inset-0 flex items-start justify-center px-6 pt-[16vh] sm:pt-[18vh] pointer-events-none">
          <p className="font-serif italic text-ink text-center text-4xl sm:text-6xl leading-tight max-w-3xl">
            Most of my best work
            <br />
            starts after sunset.
          </p>
        </motion.div>

        {/* Copy: night */}
        <motion.div style={{ opacity: t1, y: t1y }} className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none">
          <div className="text-center max-w-3xl">
            <p className="font-serif italic text-white/90 text-4xl sm:text-6xl leading-none">When the city sleeps,</p>
            <h2 className="mt-3 text-white font-bold tracking-[-0.03em] text-4xl sm:text-6xl">I think in systems.</h2>
            <p className="mt-7 text-[15px] sm:text-[17px] leading-relaxed text-[#c9cbe0] max-w-xl mx-auto">
              Late nights are where the architecture happens: tracing how one click travels from a React button,
              through an API, into an encrypted bucket and back. Seeing the whole system is how I find what could
              break before it does.
            </p>
          </div>
        </motion.div>

        {/* Copy: dawn */}
        <motion.div style={{ opacity: t2, y: t2y }} className="absolute inset-0 flex items-start justify-center px-6 pt-[22vh] pointer-events-none">
          <div className="text-center max-w-3xl">
            <h2 className="text-ink font-bold tracking-[-0.03em] text-4xl sm:text-6xl">Then I ship it by sunrise.</h2>
            <p className="mt-2 font-serif italic text-[#4b3a4a] text-3xl sm:text-5xl">Clean. Secure. Fast.</p>
            <p className="mt-6 text-[15px] sm:text-[17px] leading-relaxed text-[#5a4a58] max-w-lg mx-auto">
              Good software feels effortless to the person using it. The complexity stays on my side of the screen.
            </p>
          </div>
        </motion.div>

        {/* Clock */}
        <motion.div
          style={{ color: labelColor, opacity: clockOpacity }}
          className="absolute left-6 sm:left-10 bottom-[calc(100lvh-100svh+1.5rem)] sm:bottom-[calc(100lvh-100svh+2rem)] font-mono text-xs tracking-wider tabular-nums z-10"
        >
          <motion.span>{clock}</motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
};

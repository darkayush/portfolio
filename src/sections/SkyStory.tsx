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

type RidgeSpec = {
  seed: number;
  width: number;
  height: number;
  samples: number;
  /** Baseline height (0 = top of SVG, height = bottom). */
  baseY: number;
  /** Maximum peak height above baseY. */
  amp: number;
  /** Subtle dip near the center so the rising sun frames naturally in a saddle. */
  valleyDepth: number;
  /** Main ridge frequency and roughness. */
  freq: number;
  rough: number;
  /** Macro peak anchors: [normalized x (0..1), peak height factor (0..1)]. */
  peaks: Array<[number, number, number]>;
};

const hashNoise = (seed: number, x: number) => {
  const s = Math.sin(x * 127.1 + seed * 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

const valueNoise = (seed: number, x: number) => {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return hashNoise(seed, i) * (1 - u) + hashNoise(seed, i + 1) * u;
};

/** Ridged multi-octave noise: produces sharp natural crests and soft concave valleys. */
const ridgedFbm = (seed: number, x: number, octaves = 5) => {
  let sum = 0;
  let amp = 0.52;
  let freq = 1;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    const n = valueNoise(seed + o * 19.3, x * freq);
    const ridge = 1 - Math.abs(n * 2 - 1);
    sum += ridge * ridge * amp;
    norm += amp;
    amp *= 0.48;
    freq *= 2.15;
  }
  return sum / norm;
};

const sampleRidge = (spec: RidgeSpec): Array<[number, number]> => {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= spec.samples; i++) {
    const t = i / spec.samples;
    const x = t * spec.width;

    // Shape macro peaks so the silhouette has believable sweeping alpine massing
    let macro = 0.08;
    for (const [px, ph, pw] of spec.peaks) {
      const d = (t - px) / pw;
      const g = Math.exp(-d * d * 2.1);
      macro = Math.max(macro, ph * g);
    }

    // Gentle valley carve around x = 0.5 so the sunrise glows between ranges
    const centerDist = (t - 0.5) / 0.27;
    const valley = 1 - spec.valleyDepth * Math.exp(-centerDist * centerDist);

    const detail = ridgedFbm(spec.seed, t * spec.freq, 6);
    const fine = (ridgedFbm(spec.seed + 71, t * spec.freq * 2.6, 4) - 0.48) * spec.rough;
    const h = Math.max(0.04, macro * (0.56 + 0.5 * detail) * valley + fine);
    const y = Math.max(24, Math.min(spec.height - 6, spec.baseY - h * spec.amp));
    pts.push([Number(x.toFixed(1)), Number(y.toFixed(1))]);
  }
  return pts;
};

const toRidgePath = (pts: Array<[number, number]>, width: number, height: number) =>
  `M0 ${height} L${pts.map(([x, y]) => `${x} ${y}`).join(' L')} L${width} ${height} Z`;

const toCrestStroke = (pts: Array<[number, number]>) =>
  `M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}`;

/**
 * Generates triangular/curved lit-face shading polygons on the flanks facing the
 * center sun (x = width * 0.5). Peaks cast realistic light and shadow ribs downslope.
 */
const buildLightRibs = (pts: Array<[number, number]>, width: number, height: number) => {
  const sunX = width * 0.5;
  const lit: string[] = [];
  const shadow: string[] = [];

  for (let i = 3; i < pts.length - 3; i++) {
    const [x, y] = pts[i];
    // Find genuine local summits (crest higher than neighbours)
    if (y <= pts[i - 1][1] && y <= pts[i - 2][1] && y < pts[i + 1][1] && y <= pts[i + 2][1]) {
      const leftIdx = Math.max(0, i - 6 - ((i * 7) % 5));
      const rightIdx = Math.min(pts.length - 1, i + 6 + ((i * 5) % 5));
      const [lx, ly] = pts[leftIdx];
      const [rx, ry] = pts[rightIdx];
      const baseX = x + (x < sunX ? 18 : -18);
      const baseY = Math.min(height, y + 140 + ((i * 13) % 50));
      const leftFace = `M${x} ${y} L${lx} ${ly} L${Math.min(lx + (x - lx) * 0.55, baseX)} ${baseY} L${baseX} ${baseY} Z`;
      const rightFace = `M${x} ${y} L${rx} ${ry} L${Math.max(rx - (rx - x) * 0.55, baseX)} ${baseY} L${baseX} ${baseY} Z`;

      if (x < sunX) {
        lit.push(rightFace);
        shadow.push(leftFace);
      } else {
        lit.push(leftFace);
        shadow.push(rightFace);
      }
    }
  }
  return { lit, shadow };
};

const M_W = 1600;
const M_H = 420;

const RIDGE_FAR = sampleRidge({
  seed: 11,
  width: M_W,
  height: M_H,
  samples: 180,
  baseY: 365,
  amp: 255,
  valleyDepth: 0.34,
  freq: 6.2,
  rough: 0.08,
  peaks: [
    [0.06, 0.7, 0.13],
    [0.19, 0.88, 0.14],
    [0.34, 0.68, 0.11],
    [0.5, 0.36, 0.16],
    [0.67, 0.72, 0.12],
    [0.83, 0.86, 0.14],
    [0.96, 0.66, 0.12],
  ],
});

const RIDGE_MID_FAR = sampleRidge({
  seed: 29,
  width: M_W,
  height: M_H,
  samples: 180,
  baseY: 382,
  amp: 245,
  valleyDepth: 0.4,
  freq: 7.4,
  rough: 0.09,
  peaks: [
    [0.11, 0.85, 0.13],
    [0.28, 0.94, 0.11],
    [0.42, 0.56, 0.1],
    [0.58, 0.58, 0.1],
    [0.73, 0.92, 0.12],
    [0.9, 0.8, 0.13],
  ],
});

const RIDGE_MID = sampleRidge({
  seed: 53,
  width: M_W,
  height: M_H,
  samples: 170,
  baseY: 398,
  amp: 222,
  valleyDepth: 0.46,
  freq: 8.6,
  rough: 0.085,
  peaks: [
    [0.04, 0.78, 0.12],
    [0.22, 0.88, 0.12],
    [0.38, 0.68, 0.09],
    [0.63, 0.72, 0.09],
    [0.79, 0.94, 0.12],
    [0.97, 0.74, 0.12],
  ],
});

const RIDGE_NEAR = sampleRidge({
  seed: 87,
  width: M_W,
  height: M_H,
  samples: 160,
  baseY: 414,
  amp: 192,
  valleyDepth: 0.52,
  freq: 9.2,
  rough: 0.08,
  peaks: [
    [0.09, 0.88, 0.14],
    [0.29, 0.72, 0.11],
    [0.5, 0.34, 0.12],
    [0.71, 0.76, 0.12],
    [0.91, 0.92, 0.14],
  ],
});

const RIDGE_FRONT = sampleRidge({
  seed: 131,
  width: M_W,
  height: M_H,
  samples: 150,
  baseY: 422,
  amp: 145,
  valleyDepth: 0.56,
  freq: 8.0,
  rough: 0.075,
  peaks: [
    [0.02, 0.82, 0.16],
    [0.2, 0.68, 0.13],
    [0.41, 0.4, 0.11],
    [0.62, 0.44, 0.12],
    [0.83, 0.74, 0.14],
    [0.99, 0.86, 0.14],
  ],
});

const RIBS_MID_FAR = buildLightRibs(RIDGE_MID_FAR, M_W, M_H);
const RIBS_MID = buildLightRibs(RIDGE_MID, M_W, M_H);
const RIBS_NEAR = buildLightRibs(RIDGE_NEAR, M_W, M_H);
const RIBS_FRONT = buildLightRibs(RIDGE_FRONT, M_W, M_H);

const Mountains: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const far = useTransform(p, [0.58, 0.82], ['38%', '0%']);
  const midFar = useTransform(p, [0.6, 0.82], ['48%', '0%']);
  const mid = useTransform(p, [0.61, 0.82], ['60%', '0%']);
  const near = useTransform(p, [0.63, 0.82], ['74%', '0%']);
  const front = useTransform(p, [0.65, 0.82], ['88%', '0%']);
  const opacity = useTransform(p, (v) => ramp(v, 0.58, 0.66));

  return (
    <motion.div style={{ opacity }} className="absolute inset-x-0 bottom-0 h-[48vh] pointer-events-none">
      {/* Shared SVG gradients (kept rendered at 0×0 so Safari/Firefox resolve url(#...) cleanly) */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden focusable="false">
        <defs>
          <linearGradient id="mt-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f5cbbd" stopOpacity="0.88" />
            <stop offset="0.55" stopColor="#e5b3ae" stopOpacity="0.92" />
            <stop offset="1" stopColor="#d9a5a8" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="mt-midfar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d59ca3" />
            <stop offset="0.55" stopColor="#b98395" />
            <stop offset="1" stopColor="#9c6c88" />
          </linearGradient>
          <linearGradient id="mt-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a0708e" />
            <stop offset="0.55" stopColor="#7a5376" />
            <stop offset="1" stopColor="#5a3f62" />
          </linearGradient>
          <linearGradient id="mt-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5e4366" />
            <stop offset="0.5" stopColor="#412f4f" />
            <stop offset="1" stopColor="#2c223c" />
          </linearGradient>
          <linearGradient id="mt-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#352642" />
            <stop offset="0.6" stopColor="#231a2f" />
            <stop offset="1" stopColor="#16111f" />
          </linearGradient>
          {/* Sunrise warm rim lighting across central crests */}
          <linearGradient id="mt-rim-soft" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffd7ba" stopOpacity="0.1" />
            <stop offset="0.32" stopColor="#ffe1c4" stopOpacity="0.45" />
            <stop offset="0.5" stopColor="#fff0d8" stopOpacity="0.72" />
            <stop offset="0.68" stopColor="#ffe1c4" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ffd7ba" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="mt-rim-warm" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f5b89e" stopOpacity="0.06" />
            <stop offset="0.38" stopColor="#ffd2b0" stopOpacity="0.32" />
            <stop offset="0.5" stopColor="#ffe8c8" stopOpacity="0.52" />
            <stop offset="0.62" stopColor="#ffd2b0" stopOpacity="0.32" />
            <stop offset="1" stopColor="#f5b89e" stopOpacity="0.06" />
          </linearGradient>
          {/* Low valley mist bands */}
          <linearGradient id="mt-mist-warm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffdfcb" stopOpacity="0" />
            <stop offset="0.52" stopColor="#ffe6d4" stopOpacity="0.46" />
            <stop offset="1" stopColor="#f5c9b8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="mt-mist-rose" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4cad0" stopOpacity="0" />
            <stop offset="0.55" stopColor="#f2c4c4" stopOpacity="0.32" />
            <stop offset="1" stopColor="#5e4366" stopOpacity="0" />
          </linearGradient>
          {/* Soft atmospheric sunrise scatter wrapping around the sun pass */}
          <radialGradient id="mt-sun-scatter" cx="50%" cy="28%" r="48%">
            <stop offset="0" stopColor="#ffead2" stopOpacity="0.48" />
            <stop offset="0.45" stopColor="#f7bfa3" stopOpacity="0.22" />
            <stop offset="1" stopColor="#f7bfa3" stopOpacity="0" />
          </radialGradient>
          {/* Gentle feather so ridge relief looks painterly & atmospheric, not low-poly */}
          <filter id="mt-rib-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <clipPath id="clip-far">
            <path d={toRidgePath(RIDGE_FAR, M_W, M_H)} />
          </clipPath>
          <clipPath id="clip-midfar">
            <path d={toRidgePath(RIDGE_MID_FAR, M_W, M_H)} />
          </clipPath>
          <clipPath id="clip-mid">
            <path d={toRidgePath(RIDGE_MID, M_W, M_H)} />
          </clipPath>
          <clipPath id="clip-near">
            <path d={toRidgePath(RIDGE_NEAR, M_W, M_H)} />
          </clipPath>
          <clipPath id="clip-front">
            <path d={toRidgePath(RIDGE_FRONT, M_W, M_H)} />
          </clipPath>
        </defs>
      </svg>

      {/* Layer 1: far misty silhouette */}
      <motion.svg
        style={{ y: far }}
        className="absolute bottom-0 w-full h-full"
        viewBox={`0 0 ${M_W} ${M_H}`}
        preserveAspectRatio="xMidYMax slice"
      >
        <path d={toRidgePath(RIDGE_FAR, M_W, M_H)} fill="url(#mt-far)" />
        <rect x="0" y="0" width={M_W} height={M_H} fill="url(#mt-sun-scatter)" clipPath="url(#clip-far)" />
        <path
          d={toCrestStroke(RIDGE_FAR)}
          fill="none"
          stroke="url(#mt-rim-soft)"
          strokeWidth="1.2"
          strokeLinejoin="round"
          opacity="0.55"
        />
      </motion.svg>

      {/* Haze band behind mid-far range */}
      <motion.div
        style={{ y: far }}
        className="absolute inset-x-0 bottom-[18%] h-[34%] bg-[linear-gradient(180deg,rgba(255,234,216,0)_0%,rgba(255,222,202,0.44)_50%,rgba(255,222,202,0)_100%)]"
      />

      {/* Layer 2: distant alpine ridge with feathered relief */}
      <motion.svg
        style={{ y: midFar }}
        className="absolute bottom-0 w-full h-full"
        viewBox={`0 0 ${M_W} ${M_H}`}
        preserveAspectRatio="xMidYMax slice"
      >
        <path d={toRidgePath(RIDGE_MID_FAR, M_W, M_H)} fill="url(#mt-midfar)" />
        <g clipPath="url(#clip-midfar)" filter="url(#mt-rib-soft)">
          {RIBS_MID_FAR.lit.map((d, i) => (
            <path key={`mfl-${i}`} d={d} fill="#ffdfc8" opacity="0.28" />
          ))}
          {RIBS_MID_FAR.shadow.map((d, i) => (
            <path key={`mfs-${i}`} d={d} fill="#5e3e63" opacity="0.22" />
          ))}
        </g>
        <rect x="0" y="0" width={M_W} height={M_H} fill="url(#mt-sun-scatter)" clipPath="url(#clip-midfar)" opacity="0.65" />
        <path
          d={toCrestStroke(RIDGE_MID_FAR)}
          fill="none"
          stroke="url(#mt-rim-soft)"
          strokeWidth="1"
          strokeLinejoin="round"
          opacity="0.45"
        />
        <rect x="0" y="245" width={M_W} height="150" fill="url(#mt-mist-warm)" />
      </motion.svg>

      {/* Layer 3: mid range */}
      <motion.svg
        style={{ y: mid }}
        className="absolute bottom-0 w-full h-full"
        viewBox={`0 0 ${M_W} ${M_H}`}
        preserveAspectRatio="xMidYMax slice"
      >
        <path d={toRidgePath(RIDGE_MID, M_W, M_H)} fill="url(#mt-mid)" />
        <g clipPath="url(#clip-mid)" filter="url(#mt-rib-soft)">
          {RIBS_MID.lit.map((d, i) => (
            <path key={`ml-${i}`} d={d} fill="#f4bfa6" opacity="0.24" />
          ))}
          {RIBS_MID.shadow.map((d, i) => (
            <path key={`ms-${i}`} d={d} fill="#2a1c3a" opacity="0.32" />
          ))}
        </g>
        <rect x="0" y="0" width={M_W} height={M_H} fill="url(#mt-sun-scatter)" clipPath="url(#clip-mid)" opacity="0.4" />
        <rect x="0" y="285" width={M_W} height="130" fill="url(#mt-mist-rose)" />
      </motion.svg>

      {/* Layer 4: near shadow ridge */}
      <motion.svg
        style={{ y: near }}
        className="absolute bottom-0 w-full h-full"
        viewBox={`0 0 ${M_W} ${M_H}`}
        preserveAspectRatio="xMidYMax slice"
      >
        <path d={toRidgePath(RIDGE_NEAR, M_W, M_H)} fill="url(#mt-near)" />
        <g clipPath="url(#clip-near)" filter="url(#mt-rib-soft)">
          {RIBS_NEAR.lit.map((d, i) => (
            <path key={`nl-${i}`} d={d} fill="#c890a0" opacity="0.2" />
          ))}
          {RIBS_NEAR.shadow.map((d, i) => (
            <path key={`ns-${i}`} d={d} fill="#181124" opacity="0.38" />
          ))}
        </g>
        <rect x="0" y="0" width={M_W} height={M_H} fill="url(#mt-sun-scatter)" clipPath="url(#clip-near)" opacity="0.22" />
      </motion.svg>

      {/* Layer 5: foreground dark silhouette */}
      <motion.svg
        style={{ y: front }}
        className="absolute bottom-0 w-full h-full"
        viewBox={`0 0 ${M_W} ${M_H}`}
        preserveAspectRatio="xMidYMax slice"
      >
        <path d={toRidgePath(RIDGE_FRONT, M_W, M_H)} fill="url(#mt-front)" />
        <g clipPath="url(#clip-front)" filter="url(#mt-rib-soft)">
          {RIBS_FRONT.lit.map((d, i) => (
            <path key={`fl-${i}`} d={d} fill="#7e5a74" opacity="0.16" />
          ))}
          {RIBS_FRONT.shadow.map((d, i) => (
            <path key={`fs-${i}`} d={d} fill="#0c0814" opacity="0.4" />
          ))}
        </g>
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
    <motion.div style={{ x, y, opacity }} className="absolute top-[58vh] left-0 w-40 h-20 pointer-events-none">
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

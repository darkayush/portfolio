import type Lenis from 'lenis';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type TargetAndTransition,
} from 'framer-motion';
import { Download, FileText, X } from 'lucide-react';
import { LINKS, RESUME_PDF } from '../data';
import curlyArrow from '../assets/curly-arrow.png';
import { MiniResume } from './MiniResume';
import { sideSlot } from './heroLayout';

/*
 * Hero "resume printer".
 *
 * idle -> morphing -> printing -> printed -> shredding -> closing -> idle
 *
 * The two hero buttons morph (shared layout) into a small dark printer, a
 * resume sheet feeds out of its slot, and Download / close controls appear.
 * Closing pops a shredder up under the sheet, feeds the sheet through it,
 * then morphs the printer back into the buttons and hands focus back.
 */

type Phase = 'idle' | 'morphing' | 'printing' | 'printed' | 'shredding' | 'closing';

const ease = [0.22, 1, 0.36, 1] as const;
const MORPH_S = 0.45;
const PRINT_S = 1.4;
const SHRED_S = 1.8;
const STRIPS = 10;
const STRIP_GAP = 1.5;

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
};

const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

// Scroll just enough that [top, bottom] (viewport px) is on screen, without
// pushing `top` under the fixed navbar.
const NAV_CLEARANCE = 92;
const reveal = (top: number, bottom: number, reduce: boolean) => {
  const delta = Math.min(bottom + 20 - window.innerHeight, top - NAV_CLEARANCE);
  if (delta <= 0) return;
  const lenis = (window as unknown as { lenis?: Lenis }).lenis;
  // Go through Lenis when it runs, or it snaps the page back to its own position.
  if (lenis) lenis.scrollTo(window.scrollY + delta, reduce ? { immediate: true } : { duration: 0.8 });
  else window.scrollBy({ top: delta, behavior: reduce ? 'auto' : 'smooth' });
};

const Sheet: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div className="relative overflow-hidden bg-white" style={{ width: w, height: h }}>
    <MiniResume width={w} />
  </div>
);

/** One shredded strip: a vertical slice of the sheet that drifts apart as it falls. */
const Strip: React.FC<{ i: number; w: number; h: number; base: MotionValue<number> }> = ({ i, w, h, base }) => {
  const sw = w / STRIPS;
  const mid = (STRIPS - 1) / 2;
  const jitter = ((i * 37) % 7) - 3; // fixed, uneven lengths
  const y = useTransform(base, (v) => v + jitter);
  // Strips fan out a little the further they have fallen.
  const x = useTransform(base, (v) => (i - mid) * Math.max(0, v + h) * 0.012);
  const rotate = useTransform(base, (v) => ((i % 2 ? 1 : -1) * Math.max(0, v + h)) / 90);
  return (
    <motion.div
      className="absolute top-0 overflow-hidden bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
      style={{ left: i * (sw + STRIP_GAP), width: sw, height: h, y, x, rotate, transformOrigin: 'top center' }}
    >
      <div className="absolute top-0" style={{ left: -i * sw }}>
        <Sheet w={w} h={h} />
      </div>
    </motion.div>
  );
};

// Reaction clips (Tenor MP4s: a fraction of the GIF size, same animation).
const REACTIONS = {
  print: 'https://media.tenor.com/xCv9kpxFGEYAAAPo/anya-forger.mp4',
  shred: 'https://media.tenor.com/GP9ZOFx_4XkAAAPo/spy-family-anya.mp4',
} as const;


const Reaction: React.FC<{ kind: keyof typeof REACTIONS; show: boolean; size: number; reduce: boolean }> = ({
  kind,
  show,
  size,
  reduce,
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  // Restart the clip each time it appears.
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    if (show) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else v.pause();
  }, [show, reduce]);
  const src = REACTIONS[kind];
  return (
    <motion.video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      initial={false}
      animate={show ? { opacity: 1, scale: 1, rotate: kind === 'print' ? 3 : -2 } : { opacity: 0, scale: 0.85, rotate: 0 }}
      transition={{ duration: reduce ? 0 : 0.3, ease }}
      className="absolute top-0 left-0 max-w-none rounded-xl bg-[#f1f1f1] object-cover shadow-[0_14px_30px_-14px_rgba(0,0,0,0.45)] ring-4 ring-white pointer-events-none"
      // Both clips share one square box; wide clips are zoomed to fill it.
      style={{ width: size, height: size }}
    />
  );
};

export const HeroResumePrinter: React.FC<{ onOpenChange?: (open: boolean) => void }> = ({ onOpenChange }) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [shredderOut, setShredderOut] = useState(false);
  const phaseRef = useRef<Phase>('idle');
  const timers = useRef<number[]>([]);
  const resumeBtnRef = useRef<HTMLButtonElement>(null);
  const downloadRef = useRef<HTMLAnchorElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef(false);
  const shredY = useMotionValue(0);

  const reduce = useReducedMotion() ?? false;
  const compact = useMediaQuery('(max-width: 639px)');
  // From md up the sheet hangs over the empty space below the hero text, when
  // there is enough of it. Otherwise (small or short screens) it reserves its
  // space and pushes the content below down smoothly. Decided on each open.
  const wide = useMediaQuery('(min-width: 768px)');
  const [overlay, setOverlay] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const PRINTER_W = compact ? 200 : 230;
  const PRINTER_H = compact ? 32 : 36;
  const PAPER_W = compact ? 124 : 150;
  const PAPER_H = Math.round((PAPER_W * 11) / 8.5); // US Letter, like the PDF
  const ZONE_W = PAPER_W + 40;
  const CONTROLS_H = 52;
  // Shredder geometry, measured from the printer slot.
  const GAP = 10;
  const SHREDDER_H = compact ? 30 : 34;
  const SHREDDER_TOP = PAPER_H + GAP;
  const BITE = SHREDDER_TOP + SHREDDER_H / 2; // the sheet vanishes behind the shredder here
  const STRIPS_TOP = SHREDDER_TOP + SHREDDER_H;
  const STRIPS_H = 64;
  // Everything from the printer's top to where the strips have faded out.
  const EXTENT = PRINTER_H - 3 + STRIPS_TOP + STRIPS_H * 0.6;
  const showWhole = useCallback(() => {
    const top = rootRef.current?.getBoundingClientRect().top;
    if (top !== undefined) reveal(top, top + EXTENT, reduce);
  }, [EXTENT, reduce]);
  const SHRED_END = BITE + STRIPS_H; // sheet gone and strips faded out
  // Top of the strips, relative to the shredder's underside.
  const stripsY = useTransform(shredY, (v) => v - BITE);

  const go = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const finish = useCallback(() => {
    returnFocus.current = true;
    go('closing');
    later(() => go('idle'), reduce ? 0 : MORPH_S * 1000);
  }, [go, later, reduce]);

  const open = () => {
    if (phaseRef.current !== 'idle') return;
    const root = rootRef.current;
    const section = root?.closest('section');
    if (wide && root && section) {
      // Space below the button row, plus the next section's top padding.
      const free = section.getBoundingClientRect().bottom - root.getBoundingClientRect().bottom + 96;
      setOverlay(free >= STRIPS_TOP + STRIPS_H / 2);
    } else setOverlay(false);
    // Bring the whole print + shred area on screen up front.
    showWhole();
    go('morphing');
    later(() => go('printing'), reduce ? 0 : MORPH_S * 1000);
  };

  const close = useCallback(() => {
    if (phaseRef.current !== 'printed') return;
    if (reduce) return finish();
    setShredderOut(false);
    go('shredding');
  }, [go, finish, reduce]);

  const onFeedDone = () => {
    if (phaseRef.current === 'printing') go('printed');
  };

  // The shred sequence: shredder pops up, sheet is pulled through, shredder leaves.
  useEffect(() => {
    if (phase !== 'shredding') return;
    let alive = true;
    shredY.set(0);
    showWhole();
    (async () => {
      await sleep(420);
      if (!alive) return;
      await animate(shredY, SHRED_END, { duration: SHRED_S, ease: [0.45, 0, 0.8, 1] });
      if (!alive) return;
      setShredderOut(true);
      await sleep(320);
      if (alive) finish();
    })();
    return () => {
      alive = false;
    };
  }, [phase, shredY, SHRED_END, showWhole, finish]);

  // Focus: Download once printed, back to the Resume button after closing.
  useEffect(() => {
    if ((phase === 'closing' || phase === 'idle') && returnFocus.current) {
      returnFocus.current = false;
      resumeBtnRef.current?.focus({ preventScroll: true });
    }
    if (phase !== 'printed') return;
    downloadRef.current?.focus({ preventScroll: true });
    showWhole();
  }, [phase, showWhole]);

  useEffect(() => {
    if (phase !== 'printed') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [phase, close]);

  const showButtons = phase === 'idle' || phase === 'closing';
  const shredding = phase === 'shredding';
  const isOpen = phase !== 'idle' && phase !== 'closing';
  useEffect(() => onOpenChange?.(isOpen), [isOpen, onOpenChange]);
  const morphT = { duration: reduce ? 0 : MORPH_S, ease };

  // A few eased pushes with short pauses, so the feed feels mechanical.
  const feed: TargetAndTransition = reduce
    ? { height: PAPER_H, transition: { duration: 0 } }
    : {
        height: [0, 0.38, 0.38, 0.7, 0.7, 1].map((f) => Math.round(f * PAPER_H)),
        transition: {
          duration: PRINT_S,
          times: [0, 0.27, 0.37, 0.63, 0.72, 1],
          ease: ['easeOut', 'linear', 'easeOut', 'linear', 'easeOut'] as const,
        },
      };

  const pill =
    'bg-white border border-black/10 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.18)] hover:bg-[#F6F6F6] text-ink transition-colors active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink';
  const darkBody = {
    background: 'linear-gradient(180deg, #2b2b2e 0%, #161618 55%, #0a0a0b 100%)',
    boxShadow: '0 10px 22px -10px rgba(0,0,0,0.55), 0 2px 4px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
  };

  const controls = (live: boolean) => (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2" aria-hidden={!live}>
      <a
        ref={live ? downloadRef : undefined}
        href={RESUME_PDF}
        download="Ayush-Sharma-Resume.pdf"
        aria-label="Download resume PDF"
        tabIndex={live ? 0 : -1}
        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${pill}`}
      >
        Download
        <Download className="w-3.5 h-3.5" />
      </a>
      <button
        type="button"
        onClick={live ? close : undefined}
        aria-label="Shred and close resume"
        tabIndex={live ? 0 : -1}
        className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${pill}`}
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  return (
    <LayoutGroup id="hero-resume-printer">
      <div ref={rootRef} className="relative" style={{ minHeight: showButtons ? undefined : PRINTER_H }}>
        <span className="sr-only" aria-live="polite">
          {phase === 'printing'
            ? 'Printing resume'
            : phase === 'printed'
              ? 'Resume printed'
              : shredding
                ? 'Shredding resume'
                : ''}
        </span>

        <AnimatePresence initial={false} mode="popLayout">
          {showButtons ? (
            <motion.div key="buttons" className="flex flex-wrap gap-3">
              <motion.a
                layoutId="say-hi"
                href={LINKS.mail}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={morphT}
                style={{ borderRadius: 24 }}
                className="group inline-flex items-center gap-2 bg-[#F1F1F1] hover:bg-[#E8E8E8] px-7 py-3.5 text-sm font-semibold text-ink transition-colors active:scale-95"
              >
                Say hi
                <span className="inline-block transition-transform group-hover:rotate-12">👋</span>
              </motion.a>
              <div className="relative">
                <motion.button
                  ref={resumeBtnRef}
                  layoutId="printer-shell"
                  type="button"
                  onClick={open}
                  aria-label="Resume: print a preview"
                  aria-disabled={phase !== 'idle'}
                  transition={morphT}
                  style={{ borderRadius: 24, background: '#111111' }}
                  className="group inline-flex items-center gap-2 hover:!bg-black px-7 py-3.5 text-sm font-semibold text-white active:scale-95"
                >
                  <motion.span layout="position" className="inline-flex items-center gap-2">
                    Resume
                    <FileText className="w-4 h-4" />
                  </motion.span>
                </motion.button>

                <motion.div
                  aria-hidden
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.15 } }}
                  transition={{ duration: reduce ? 0 : 0.45, ease, delay: reduce ? 0 : 0.25 }}
                  className="pointer-events-none select-none absolute left-full top-0 hidden sm:block h-full w-[140px]"
                >
                  <img
                    src={curlyArrow}
                    alt=""
                    draggable={false}
                    className="absolute left-2 -top-1.5 w-[34px] max-w-none h-auto -scale-x-100 opacity-85"
                  />
                  <span className="absolute left-[24px] -top-[25px] whitespace-nowrap font-serif italic text-[14px] leading-none text-muted -rotate-2">
                    have a look here
                  </span>
                </motion.div>

                <motion.div
                  aria-hidden
                  initial={{ opacity: 0, y: -2 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.15 } }}
                  transition={{ duration: reduce ? 0 : 0.45, ease, delay: reduce ? 0 : 0.25 }}
                  className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-full mt-1 flex sm:hidden items-center gap-1"
                >
                  <img
                    src={curlyArrow}
                    alt=""
                    draggable={false}
                    className="w-6 h-auto rotate-[-115deg] opacity-80 shrink-0"
                  />
                  <span className="whitespace-nowrap font-serif italic text-[13px] leading-none text-muted -rotate-2">
                    have a look here
                  </span>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="printer" className="relative" style={{ width: PRINTER_W }}>
              {/* reaction clips, to the right of the printer */}
              <div className="absolute z-10" style={{ left: sideSlot(compact).left, top: -4 }}>
                <Reaction kind="print" show={isOpen && !shredding} size={sideSlot(compact).clip} reduce={reduce} />
                {/* hides the moment the sheet is gone, not when the printer closes */}
                <Reaction kind="shred" show={shredding && !shredderOut} size={sideSlot(compact).clip} reduce={reduce} />
              </div>
              {/* printer body (shares layout with the Resume button) */}
              <motion.div
                layoutId="printer-shell"
                transition={morphT}
                className="relative z-30 overflow-hidden"
                style={{ width: PRINTER_W, height: PRINTER_H, borderRadius: 12, ...darkBody }}
                aria-hidden
              >
                {/* paper slot */}
                <span className="absolute left-5 right-5 bottom-[4px] h-[2px] rounded-full bg-black shadow-[0_1px_0_rgba(255,255,255,0.07)]" />
                {/* status LED */}
                <motion.span
                  className="absolute top-[7px] right-[10px] w-[6px] h-[6px] rounded-full bg-[#2ee66b]"
                  style={{ boxShadow: '0 0 6px 1px rgba(46,230,107,0.65)' }}
                  animate={phase === 'printing' && !reduce ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
                  transition={phase === 'printing' && !reduce ? { duration: 0.45, repeat: Infinity } : { duration: 0.2 }}
                />
              </motion.div>

              {/* paper zone, starting at the slot */}
              <div
                ref={zoneRef}
                className={`${overlay ? 'absolute left-1/2 -translate-x-1/2 z-20' : 'relative mx-auto'}`}
                style={{ top: overlay ? PRINTER_H - 3 : undefined, marginTop: overlay ? undefined : -3, width: ZONE_W }}
              >
                {!shredding ? (
                  <div className="flex flex-col items-center">
                    {/* clipped at the slot; grows as the sheet feeds out */}
                    <motion.div
                      className="relative overflow-hidden w-full"
                      initial={{ height: 0 }}
                      animate={phase === 'printing' || phase === 'printed' ? feed : { height: 0 }}
                      onAnimationComplete={onFeedDone}
                    >
                      <a
                        href={RESUME_PDF}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open resume PDF in a new tab"
                        tabIndex={phase === 'printed' ? 0 : -1}
                        onClick={(e) => phase !== 'printed' && e.preventDefault()}
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 block rounded-[2px] border border-black/[0.06] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.3)] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        style={{ cursor: phase === 'printed' ? 'zoom-in' : 'default' }}
                      >
                        <Sheet w={PAPER_W} h={PAPER_H} />
                      </a>
                    </motion.div>

                    {/* controls: only mounted (and focusable) once printed */}
                    <motion.div
                      className="relative w-full"
                      initial={false}
                      animate={{ height: overlay || phase === 'printed' ? CONTROLS_H : 0 }}
                      transition={{ duration: reduce ? 0 : 0.25, ease }}
                    >
                      <AnimatePresence>
                        {phase === 'printed' && (
                          <motion.div
                            key="controls"
                            className="absolute inset-0"
                            initial={reduce ? false : { opacity: 0, scale: 0.85, y: -6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, transition: { duration: 0 } }}
                            transition={{ duration: 0.3, ease }}
                          >
                            {controls(true)}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>
                ) : (
                  <motion.div
                    className="relative"
                    initial={{ height: PAPER_H + CONTROLS_H }}
                    animate={{ height: shredderOut ? 0 : STRIPS_TOP + STRIPS_H }}
                    transition={{ duration: 0.35, ease }}
                    aria-hidden
                  >
                    {/* old controls fade away as the shredder takes their place */}
                    <motion.div
                      className="absolute inset-x-0"
                      style={{ top: PAPER_H, height: CONTROLS_H }}
                      initial={{ opacity: 1, scale: 1 }}
                      animate={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.15 }}
                    >
                      {controls(false)}
                    </motion.div>

                    {/* the sheet, pulled down until it disappears into the shredder */}
                    <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: BITE }}>
                      <motion.div
                        className="absolute left-1/2 top-0 rounded-[2px] border border-black/[0.06] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.3)] overflow-hidden"
                        style={{ y: shredY, marginLeft: -PAPER_W / 2 - 1 }}
                      >
                        <Sheet w={PAPER_W} h={PAPER_H} />
                      </motion.div>
                    </div>

                    {/* shredded strips coming out underneath, fading as they fall */}
                    <div
                      className="absolute inset-x-0 overflow-hidden"
                      style={{
                        top: STRIPS_TOP,
                        height: STRIPS_H,
                        maskImage: 'linear-gradient(to bottom, #000 25%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, #000 25%, transparent 100%)',
                      }}
                    >
                      <motion.div
                        className="absolute top-0 left-1/2"
                        style={{ width: PAPER_W + (STRIPS - 1) * STRIP_GAP, marginLeft: -(PAPER_W + (STRIPS - 1) * STRIP_GAP) / 2 }}
                      >
                        {Array.from({ length: STRIPS }, (_, i) => (
                          <Strip key={i} i={i} w={PAPER_W} h={PAPER_H} base={stripsY} />
                        ))}
                      </motion.div>
                    </div>

                    {/* the shredder */}
                    <AnimatePresence>
                      {!shredderOut && (
                        <motion.div
                          key="shredder"
                          className="absolute left-1/2 z-10"
                          style={{ top: SHREDDER_TOP, width: PAPER_W + 36, marginLeft: -(PAPER_W + 36) / 2, height: SHREDDER_H }}
                          initial={{ opacity: 0, y: -10, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.9 }}
                          transition={{ duration: 0.3, ease, delay: 0.08 }}
                        >
                          <motion.div
                            className="relative w-full h-full overflow-hidden"
                            style={{ borderRadius: 10, ...darkBody }}
                            animate={{ x: [0, -0.8, 0.8, 0] }}
                            transition={{ duration: 0.12, repeat: Infinity, delay: 0.42 }}
                          >
                            {/* feed slot */}
                            <span className="absolute left-4 right-4 top-[5px] h-[2px] rounded-full bg-black shadow-[0_1px_0_rgba(255,255,255,0.08)]" />
                            {/* cutter teeth */}
                            <span
                              className="absolute left-3 right-3 bottom-0 h-[4px] opacity-70"
                              style={{
                                background:
                                  'repeating-linear-gradient(90deg, #3a3a3e 0 3px, #050505 3px 5px)',
                                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                              }}
                            />
                            {/* status LED */}
                            <motion.span
                              className="absolute top-1/2 -translate-y-1/2 right-[9px] w-[6px] h-[6px] rounded-full bg-[#ff4d4d]"
                              style={{ boxShadow: '0 0 6px 1px rgba(255,77,77,0.65)' }}
                              animate={{ opacity: [1, 0.25, 1] }}
                              transition={{ duration: 0.35, repeat: Infinity }}
                            />
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
};

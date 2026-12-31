import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ROLES } from '../data';
import { DevMode } from './DevMode';
import { MiniTerminal } from './MiniTerminal';
import { HeroStatusBar } from './HeroStatusBar';
import { HeroResumePrinter } from './HeroResumePrinter';
import { PhotoDeck } from './PhotoDeck';
import { sideSlot } from './heroLayout';

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

/** Inline highlight for a place or project name: bold text with a coloured underline. */
const Mark: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <span
    className="font-semibold text-ink whitespace-nowrap underline decoration-2 underline-offset-[5px]"
    style={{ textDecorationColor: color }}
  >
    {children}
  </span>
);

const CODE_LINES: React.ReactNode[] = [
  <>
    <span className="text-[#d2a8ff]">const</span> <span className="text-[#e6edf3]">ayush</span> = {'{'}
  </>,
  <>
    {'  '}role: <span className="text-[#a5d6ff]">"full stack"</span>,
  </>,
  <>
    {'  '}stack: [<span className="text-[#a5d6ff]">"react"</span>, <span className="text-[#a5d6ff]">"node"</span>],
  </>,
  <>
    {'  '}security: <span className="text-[#a5d6ff]">"aes-256"</span>,
  </>,
  <>
    {'  '}coffee: <span className="text-[#79c0ff]">Infinity</span>,
  </>,
  <>{'};'}</>,
  <>&nbsp;</>,
  <>
    ayush.<span className="text-[#d2a8ff]">build</span>(<span className="text-[#a5d6ff]">"your idea"</span>);
    <span className="inline-block w-2 h-3.5 bg-white/80 align-middle animate-pulse ml-0.5" />
  </>,
];

/** A draggable code editor window. Click (or Enter) opens developer mode. */
const EditorCard: React.FC<{ onOpen: () => void; cardRef: React.RefObject<HTMLDivElement> }> = ({ onOpen, cardRef }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease, delay: 0.45 }}
    className="relative w-[290px] sm:w-[340px] md:w-[370px] select-none"
  >
    <button
      type="button"
      onClick={onOpen}
      aria-label="Are you a developer? View in developer mode"
      className="group mb-5 flex w-fit items-center rounded-xl border border-black/[0.07] bg-white/80 px-3.5 py-2.5 text-left shadow-[0_10px_24px_-16px_rgba(0,0,0,0.3)] hover:border-ink/40 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <span className="flex-1 leading-tight">
        <span className="block text-[13px] font-semibold text-ink">Are you a developer?</span>
        <span className="block font-mono text-[11.5px] font-semibold text-ink">
          View in developer mode{' '}
          <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </span>
    </button>

    <motion.div initial={{ rotate: 0 }} animate={{ rotate: -3 }} transition={{ duration: 1, ease, delay: 0.45 }} className="relative">
      {/* soft glow behind the window */}
      <div className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(closest-side,rgba(17,17,17,0.12),transparent)] blur-xl" />

      <motion.div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label="ayush.config.ts: view this portfolio in developer mode"
        onTap={onOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen();
          }
        }}
        drag
        dragSnapToOrigin
        dragElastic={0.35}
        whileHover={{ rotate: 1, scale: 1.02 }}
        whileDrag={{ scale: 1.04, rotate: 0, cursor: 'grabbing' }}
        className="group relative rounded-2xl bg-[#0f1115] ring-1 ring-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        {/* title bar with a tab */}
        <div className="flex items-end gap-3 px-3.5 pt-2.5 bg-[#16191f] border-b border-white/5">
          <div className="flex gap-1.5 pb-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="rounded-t-lg bg-[#0f1115] px-3 py-1.5 font-mono text-[10.5px] text-[#c9d1d9] border-t-2 border-white/60">
            ayush.config.ts
          </span>
        </div>

        <div className="flex font-mono text-[10.5px] sm:text-[11.5px] leading-[1.8] py-3.5">
          <div className="pl-3.5 pr-3 text-right text-[#484f58] tabular-nums">
            {CODE_LINES.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <pre className="pr-4 text-[#c9d1d9] whitespace-pre-wrap">
            {CODE_LINES.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </pre>
        </div>

        {/* status bar */}
        <div className="flex items-center justify-between px-3.5 py-1.5 bg-black border-t border-white/10 font-mono text-[10px] text-white/75">
          <span>● main</span>
          <span className="transition-transform group-hover:translate-x-0.5">▶ open in developer mode</span>
        </div>
      </motion.div>
    </motion.div>
  </motion.div>
);

export const Hero: React.FC = () => {
  const [i, setI] = useState(0);
  const [devMode, setDevMode] = useState(false);
  const [printerOpen, setPrinterOpen] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 639px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setCompact(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  // Photo deck geometry. The clip box (right of the printer) is reserved for
  // the reaction clip; the stack sits under it, the row sits under the buttons.
  const slot = sideSlot(compact);
  const stackW = slot.clip;
  const stackY = slot.clip + 22;
  const rowY = 92; // buttons are 48px tall: leaves a ~44px gap above the row
  // Row cards fill the space under the buttons; the stack keeps the clip's size.
  const rowScale = compact ? 1.35 : 1.6;
  const rowMinH = Math.max(stackY + Math.round(stackW * 1.2) + 34, rowY + Math.round(stackW * 1.2 * rowScale) + 16);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeDevMode = useCallback(() => {
    setDevMode(false);
    cardRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative px-6 sm:px-10 pt-24 sm:pt-28 md:pt-[104px] pb-12 md:pb-16">
      <div className="max-w-6xl w-full mx-auto">
        <HeroStatusBar />
      </div>
      <div className="max-w-6xl w-full mx-auto grid md:grid-cols-[1.15fr_1fr] gap-12 md:gap-x-10 md:gap-y-10 items-start">
        {/* Left, top: who I am */}
        <div className="md:col-start-1 md:row-start-1">
          <motion.p {...rise(0.15)} className="font-mono text-[13px] text-muted">
            <span className="text-ink">~/portfolio</span> $ whoami
          </motion.p>

          <motion.h1
            {...rise(0.25)}
            className="mt-4 whitespace-nowrap text-[clamp(2.4rem,10.5vw,4.75rem)] md:text-[clamp(3.5rem,6.2vw,5.25rem)] leading-[0.95] font-extrabold tracking-[-0.05em] text-ink"
          >
            Ayush Sharma<span className="text-ink">.</span>
          </motion.h1>

          <motion.div
            {...rise(0.35)}
            className="mt-6 flex items-center gap-2 font-mono text-sm sm:text-base text-ink"
          >
            <span className="text-ink">→</span>
            <span className="relative h-7 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={i}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="absolute left-0 top-0.5 font-medium"
                >
                  {ROLES[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>
        </div>

        {/* Right: bio + the printer. The space under the buttons is where the sheet prints. */}
        <div className="md:col-start-2 md:row-start-1 md:row-span-2 md:justify-self-end w-full min-w-0 max-w-[440px]">
          <motion.p
            {...rise(0.4)}
            className="text-[15px] sm:text-[16px] leading-[1.75] text-muted"
          >
            Computer Science student at <Mark color="#1C6FA8">BML Munjal University</Mark>, designing intuitive
            interfaces and building scalable backends and secure systems. Previously a frontend developer intern at{' '}
            <Mark color="#5B3FD1">Kalolwala &amp; Associates</Mark>. Lately I&apos;ve been building{' '}
            <Mark color="#10B981">NexLock</Mark>, a zero-knowledge password manager.
          </motion.p>
          <motion.div {...rise(0.5)} className="relative mt-8" style={{ minHeight: rowMinH }}>
            <div className="flex flex-wrap items-start gap-3">
              <HeroResumePrinter onOpenChange={setPrinterOpen} />
            </div>
            {/* Photos: a row under the buttons, gathering into a stack beside the printer while it prints. */}
            <PhotoDeck
              stacked={printerOpen}
              cardW={stackW}
              stackX={slot.left}
              stackY={stackY}
              rowY={rowY}
              rowScale={rowScale}
              reduce={reduceMotion}
            />
          </motion.div>

        </div>

        {/* Left, below: the developer-mode card and the tech stack (after the printer on mobile).
            Side by side from xl, where the column is wide enough; stacked below that. */}
        <div className="md:col-start-1 md:row-start-2 flex flex-col xl:flex-row items-center md:items-start gap-8 xl:gap-7">
          <EditorCard onOpen={() => setDevMode(true)} cardRef={cardRef} />
          <MiniTerminal onDev={() => setDevMode(true)} className="w-full max-w-[370px] h-[300px] min-h-[300px] xl:h-[335px] xl:min-h-[335px] xl:w-[220px] xl:max-w-none shrink-0" />
        </div>
      </div>

      <AnimatePresence>{devMode && <DevMode onClose={closeDevMode} />}</AnimatePresence>
    </section>
  );
};

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { LitHubMockup } from '../components/ProjectMockups';
import { DacExpertMockup, NexLockMockup, NexVaultLiveMockup, SniffuMockup } from './mockups';

const MOCKUPS: Record<string, React.FC> = {
  'DAC Expert System': DacExpertMockup,
  NexLock: NexLockMockup,
  NexVault: NexVaultLiveMockup,
  Sniffu: SniffuMockup,
  LitHub: LitHubMockup,
};

type Project = (typeof PROJECTS)[number];

const CASE_STUDY_ROUTES: Record<string, string> = {
  'DAC Expert System': '#/design/dac-expert-system',
  NexLock: '#/design/nexlock',
  NexVault: '#/design/nexvault',
};

const ProjectCard: React.FC<{ p: Project; className?: string }> = ({ p, className = '' }) => {
  const Mockup = MOCKUPS[p.name];
  const caseStudyHref = CASE_STUDY_ROUTES[p.name];
  return (
    <article
      className={`shrink-0 rounded-[24px] bg-[#F6F6F6] p-3 sm:p-4 grid md:grid-cols-[1.3fr_1fr] gap-4 md:gap-8 items-center ${className}`}
    >
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${p.name}: ${p.cta}`}
        className="group block rounded-[18px] p-3 sm:p-5 h-[240px] sm:h-[34svh] md:h-[52svh] max-h-[460px] overflow-hidden"
        style={{ background: p.panel }}
      >
        <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.015]">
          <Mockup />
        </div>
      </a>

      <div className="px-2 pb-3 md:pb-0 md:pr-6">
        <p className="font-mono text-xs text-muted">
          {p.num} — {p.category}
        </p>
        <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">{p.name}</h3>
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-muted line-clamp-4 md:line-clamp-none">
          {p.desc}
        </p>
        <div className="mt-4 hidden sm:flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink/70">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink border-b border-ink/20 hover:border-ink pb-0.5 transition-colors"
          >
            {p.cta}
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          {caseStudyHref && (
            <a
              href={caseStudyHref}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink border-b border-transparent hover:border-ink/30 pb-0.5 transition-colors"
            >
              UI/UX case study
              <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Header: React.FC<{ current: number }> = ({ current }) => (
  <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 flex items-end justify-between gap-6">
    <div>
      <p className="eyebrow">Projects</p>
      <p className="mt-3 text-xl sm:text-2xl text-ink">Things I&apos;ve designed, built and shipped.</p>
    </div>
    <div className="font-mono text-xs text-muted tabular-nums shrink-0">
      {String(current).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
    </div>
  </div>
);

// Phones and touch tablets swipe the track natively; laptops get the pinned scroll.
const SWIPE_QUERY = '(max-width: 767px), (hover: none) and (max-width: 1279px)';

const useSwipeLayout = () => {
  const [swipe, setSwipe] = useState(() => window.matchMedia(SWIPE_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(SWIPE_QUERY);
    const on = () => setSwipe(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return swipe;
};

/** Touch: a normal-height section with a horizontally swipeable, snapping track. */
const SwipeProjects: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(1);
  const { scrollXProgress } = useScroll({ container: trackRef });

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    cards.forEach((c, i) => {
      if (
        Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) <
        Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - mid)
      )
        best = i;
    });
    setCurrent(best + 1);
  };

  return (
    <section id="projects" className="relative z-10 -mt-[22vh] bg-white pt-24 sm:pt-28 pb-12">
      <Header current={current} />
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar mt-8 flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory overscroll-x-contain scroll-px-6 sm:scroll-px-10 px-6 sm:px-10"
      >
        {PROJECTS.map((p) => (
          <ProjectCard key={p.num} p={p} className="w-[86vw] sm:w-[70vw] max-w-[560px] snap-start" />
        ))}
      </div>
      <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 mt-6">
        <div className="h-px bg-black/10 relative overflow-hidden">
          <motion.div style={{ scaleX: scrollXProgress }} className="absolute inset-0 bg-ink origin-left" />
        </div>
        <p className="mt-3 font-mono text-[11px] text-muted">swipe →</p>
      </div>
    </section>
  );
};

/**
 * Laptop: vertical scroll drives a horizontal track. The section is as tall as
 * the distance the track has to travel, plus one screen; the stage stays pinned.
 */
const PinnedProjects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(1);

  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setCurrent(Math.min(PROJECTS.length, Math.max(1, Math.round(v * (PROJECTS.length - 1)) + 1)));
  });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 -mt-[22vh] bg-white"
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col">
        <div className="pt-24 sm:pt-28">
          <Header current={current} />
        </div>

        <div className="flex-1 flex items-center min-h-0">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-5 sm:gap-8 w-max px-6 sm:px-10 lg:pl-[max(2.5rem,calc((100vw_-_72rem)/2_+_2.5rem))] will-change-transform"
          >
            {PROJECTS.map((p) => (
              <ProjectCard key={p.num} p={p} className="w-[86vw] sm:w-[78vw] max-w-[1040px]" />
            ))}
          </motion.div>
        </div>

        <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 pb-8">
          <div className="h-px bg-black/10 relative overflow-hidden">
            <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-0 bg-ink origin-left" />
          </div>
        </div>
      </div>
    </section>
  );
};

export const Projects: React.FC = () => (useSwipeLayout() ? <SwipeProjects /> : <PinnedProjects />);

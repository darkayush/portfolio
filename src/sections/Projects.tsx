import React, { useLayoutEffect, useRef, useState } from 'react';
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

/**
 * Vertical scroll drives a horizontal track. The section is as tall as the
 * distance the track has to travel, plus one screen; the stage stays pinned.
 */
export const Projects: React.FC = () => {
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
    <section ref={sectionRef} id="projects" className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col">
        <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 pt-24 sm:pt-28 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Projects</p>
            <p className="mt-3 text-xl sm:text-2xl text-ink">Things I&apos;ve designed, built and shipped.</p>
          </div>
          <div className="font-mono text-xs text-muted tabular-nums shrink-0">
            {String(current).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
          </div>
        </div>

        <div className="flex-1 flex items-center min-h-0">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-5 sm:gap-8 w-max px-6 sm:px-10 lg:pl-[max(2.5rem,calc((100vw_-_72rem)/2_+_2.5rem))] will-change-transform"
          >
            {PROJECTS.map((p) => {
              const Mockup = MOCKUPS[p.name];
              return (
                <article
                  key={p.num}
                  className="w-[86vw] sm:w-[78vw] max-w-[1040px] shrink-0 rounded-[24px] bg-[#F6F6F6] p-3 sm:p-4 grid md:grid-cols-[1.3fr_1fr] gap-4 md:gap-8 items-center"
                >
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name}: ${p.cta}`}
                    className="group block rounded-[18px] p-3 sm:p-5 h-[34svh] md:h-[52svh] max-h-[460px] overflow-hidden"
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
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink border-b border-ink/20 hover:border-ink pb-0.5 transition-colors"
                    >
                      {p.cta}
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              );
            })}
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

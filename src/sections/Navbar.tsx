import React, { useEffect, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../data';
import { scrollToId } from './scroll';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
];

const formatIST = () =>
  new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

const SPRING = { type: 'spring', stiffness: 260, damping: 32 } as const;

export const Navbar: React.FC = () => {
  const [time, setTime] = useState(formatIST);
  const [active, setActive] = useState<string | null>(null);
  // One pill at the top of the page; it splits into two once the page scrolls.
  const [split, setSplit] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setSplit(y > 40));

  // Live IST clock
  useEffect(() => {
    const t = setInterval(() => setTime(formatIST()), 15_000);
    return () => clearInterval(t);
  }, []);

  // Highlight the section in view
  useEffect(() => {
    const els = [...NAV.map((n) => n.id), 'story', 'top'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(NAV.some((n) => n.id === e.target.id) ? e.target.id : null);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none"
    >
      <div className={`max-w-6xl mx-auto flex items-center ${split ? 'justify-between' : 'justify-center'}`}>
        {/* Left: mark and local time */}
        <motion.button
          layout={!reduce}
          transition={SPRING}
          onClick={() => scrollToId('top')}
          className={`nav-pill pointer-events-auto backdrop-blur-xl flex items-center gap-2 sm:gap-2.5 p-1.5 pr-3 sm:pr-4 text-left ${
            split ? '' : 'nav-pill--joined-left'
          }`}
          style={{ borderRadius: split ? 16 : '16px 0 0 16px' }}
          aria-label={`Back to top. Local time ${time} IST`}
        >
          <motion.span
            layout={!reduce ? 'position' : false}
            className="nav-badge grid place-items-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl transition-colors duration-500"
          >
            <img src="/logos/mark.png" alt="" className="nav-mark h-[15px] sm:h-4 w-auto transition-[filter] duration-500" />
          </motion.span>
          <motion.span layout={!reduce ? 'position' : false} className="flex items-baseline gap-1 font-mono tabular-nums">
            <span className="text-[14px] sm:text-[17px] font-semibold tracking-tight">{time}</span>
            <span className="nav-sub hidden sm:inline text-[10px]">IST</span>
          </motion.span>
        </motion.button>

        {/* Right: links and call to action */}
        <motion.nav
          layout={!reduce}
          transition={SPRING}
          className={`nav-pill pointer-events-auto backdrop-blur-xl flex items-center gap-0.5 p-1.5 ${
            split ? '' : 'nav-pill--joined-right'
          }`}
          style={{ borderRadius: split ? 16 : '0 16px 16px 0' }}
        >
          {NAV.map((n) => (
            <motion.button
              layout={!reduce ? 'position' : false}
              key={n.id}
              onClick={() => scrollToId(n.id)}
              data-active={active === n.id}
              className="nav-link relative rounded-xl px-1.5 min-[380px]:px-2 sm:px-3 py-1.5 text-[11.5px] sm:text-sm font-medium transition-colors"
            >
              {n.label}
            </motion.button>
          ))}

          <motion.a
            layout={!reduce ? 'position' : false}
            href={LINKS.mail}
            className="nav-cta group ml-0.5 sm:ml-2 inline-flex items-center gap-1 rounded-xl px-2 min-[380px]:px-2.5 sm:px-3.5 py-2 text-[11.5px] sm:text-sm font-semibold whitespace-nowrap active:scale-95 transition-transform"
          >
            Let&apos;s talk
            <ArrowUpRight className="hidden sm:block w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.nav>
      </div>
    </motion.header>
  );
};

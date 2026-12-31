import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LINKS } from '../data';
import { scrollToId } from './scroll';

const NAV = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'design', label: 'UI/UX Design' },
  { id: 'work', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const formatIST = () =>
  new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

const SPRING = { type: 'spring', stiffness: 260, damping: 32 } as const;

type NavbarProps = {
  /** True when a dedicated case-study page is currently displayed. */
  isCaseStudy?: boolean;
  /** Optional handler to exit a case-study route and scroll to a section. */
  onNavigate?: (id: string) => void;
};

export const Navbar: React.FC<NavbarProps> = ({ isCaseStudy = false, onNavigate }) => {
  const [time, setTime] = useState(formatIST);
  const [active, setActive] = useState<string>('top');
  const [menuOpen, setMenuOpen] = useState(false);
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

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Highlight the section in view when on the main portfolio page
  useEffect(() => {
    if (isCaseStudy) {
      setActive('design');
      return;
    }
    const ids = [...NAV.map((n) => n.id), 'story', 'capabilities', 'milestones'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          if (NAV.some((n) => n.id === e.target.id)) {
            setActive(e.target.id);
          } else if (e.target.id === 'story') {
            setActive('about');
          } else if (e.target.id === 'capabilities' || e.target.id === 'milestones') {
            setActive('work');
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isCaseStudy]);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      scrollToId(id);
    }
  };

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
          onClick={() => handleNav('top')}
          className={`nav-pill pointer-events-auto backdrop-blur-xl flex items-center gap-2 sm:gap-2.5 p-1.5 pr-3 sm:pr-4 text-left ${
            split ? '' : 'nav-pill--joined-left'
          }`}
          style={{ borderRadius: split ? 16 : '16px 0 0 16px' }}
          aria-label={`Back to home. Local time ${time} IST`}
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
          aria-label="Primary navigation"
          className={`nav-pill pointer-events-auto backdrop-blur-xl flex items-center gap-0.5 p-1.5 ${
            split ? '' : 'nav-pill--joined-right'
          }`}
          style={{ borderRadius: split ? 16 : '0 16px 16px 0' }}
        >
          {/* Desktop inline links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV.map((n) => (
              <motion.button
                layout={!reduce ? 'position' : false}
                key={n.id}
                type="button"
                onClick={() => handleNav(n.id)}
                data-active={active === n.id}
                className="nav-link relative rounded-xl px-2.5 xl:px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors"
              >
                {n.label}
              </motion.button>
            ))}
          </div>

          {/* Mobile / tablet quick links + menu toggle */}
          <div className="flex lg:hidden items-center gap-0.5">
            <button
              type="button"
              onClick={() => handleNav('design')}
              data-active={active === 'design'}
              className="nav-link relative hidden sm:inline-flex rounded-xl px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors"
            >
              UI/UX Design
            </button>
            <button
              type="button"
              onClick={() => handleNav('projects')}
              data-active={active === 'projects'}
              className="nav-link relative hidden sm:inline-flex rounded-xl px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="nav-link inline-flex items-center justify-center rounded-xl w-8 h-8 transition-colors"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

          <motion.a
            layout={!reduce ? 'position' : false}
            href={LINKS.mail}
            className="nav-cta group ml-1 sm:ml-2 inline-flex items-center gap-1 rounded-xl px-2.5 sm:px-3.5 py-2 text-[12px] sm:text-[13px] font-semibold whitespace-nowrap active:scale-95 transition-transform"
          >
            Let&apos;s talk
            <ArrowUpRight className="hidden sm:block w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.nav>
      </div>

      {/* Mobile & tablet dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduce ? 0.1 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="nav-pill pointer-events-auto lg:hidden max-w-sm mx-auto mt-2.5 rounded-2xl p-2 backdrop-blur-xl shadow-[0_20px_48px_-16px_rgba(17,17,17,0.28)]"
          >
            <div className="grid grid-cols-1 gap-0.5">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => handleNav(n.id)}
                  data-active={active === n.id}
                  className="mobile-nav-item flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors"
                >
                  <span>{n.label}</span>
                  {n.id === 'design' && (
                    <span className="font-mono text-[10px] uppercase tracking-wider opacity-65">3 studies</span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

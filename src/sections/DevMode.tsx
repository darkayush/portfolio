import type Lenis from 'lenis';
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bug,
  ChevronDown,
  ChevronRight,
  Files,
  GitBranch,
  LayoutGrid,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import { EMAIL, EXPERIENCE, LINKS, MILESTONES, PHONE, PROJECTS, RESUME_PDF, ROLES, SKILLS } from '../data';

/*
 * "Developer mode": the whole portfolio as a dark, macOS-style code editor.
 * Every file is generated from data.ts, so it never drifts from the site.
 */

/* ------------------------------------------------------------------ */
/* Tokens and a tiny TS serializer                                     */
/* ------------------------------------------------------------------ */

const C = {
  kw: '#569cd6',
  key: '#9cdcfe',
  str: '#ce9178',
  num: '#b5cea8',
  punc: '#d4d4d4',
  type: '#4ec9b0',
  fn: '#dcdcaa',
  com: '#6a9955',
  ctl: '#c586c0',
  head: '#569cd6',
  bullet: '#6796e6',
  link: '#4fc1ff',
} as const;

type Tok = { t: string; c: string; bold?: boolean; href?: string };
type Line = Tok[];

const tk = (t: string, c: string, extra: Partial<Tok> = {}): Tok => ({ t, c, ...extra });
const pad = (n: number) => '  '.repeat(n);

const linkFor = (s: string) => {
  if (/^https?:\/\//.test(s)) return s;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return `mailto:${s}`;
  if (s.endsWith('.pdf')) return s;
  return undefined;
};

/** Serialise a plain value as TypeScript source lines. */
const value = (v: unknown, ind: number, head: Line, tail: string): Line[] => {
  if (Array.isArray(v)) {
    const short = v.every((x) => typeof x === 'string') && JSON.stringify(v).length < 64;
    if (short) {
      const items: Line = [];
      v.forEach((x, i) => {
        if (i) items.push(tk(', ', C.punc));
        items.push(tk(`'${x}'`, C.str));
      });
      return [[...head, tk('[', C.punc), ...items, tk(`]${tail}`, C.punc)]];
    }
    return [
      [...head, tk('[', C.punc)],
      ...v.flatMap((x) => value(x, ind + 1, [tk(pad(ind + 1), C.punc)], ',')),
      [tk(`${pad(ind)}]${tail}`, C.punc)],
    ];
  }
  if (v && typeof v === 'object') {
    return [
      [...head, tk('{', C.punc)],
      ...Object.entries(v).flatMap(([k, x]) =>
        value(x, ind + 1, [tk(pad(ind + 1), C.punc), tk(k, C.key), tk(': ', C.punc)], ','),
      ),
      [tk(`${pad(ind)}}${tail}`, C.punc)],
    ];
  }
  if (typeof v === 'string') {
    return [[...head, tk(`'${v.replace(/'/g, "\\'")}'`, C.str, { href: linkFor(v) }), tk(tail, C.punc)]];
  }
  return [[...head, tk(String(v), typeof v === 'number' ? C.num : C.kw), tk(tail, C.punc)]];
};

const exportConst = (name: string, type: string, v: unknown): Line[] =>
  value(v, 0, [tk('export const ', C.kw), tk(name, C.key), tk(': ', C.punc), tk(type, C.type), tk(' = ', C.punc)], ';');

const comment = (t: string): Line => [tk(`// ${t}`, C.com)];
const blank: Line = [];

/** Very small markdown colouring: headings, quotes, bullets, links. */
const md = (src: string): Line[] =>
  src.split('\n').map((l) => {
    if (l.startsWith('#')) return [tk(l, C.head, { bold: true })];
    if (l.startsWith('>')) return [tk(l, C.com)];
    const link = l.match(/^- \[(.+)\]\((.+)\)$/);
    if (link) return [tk('- ', C.bullet), tk(`[${link[1]}]`, C.link, { href: link[2] }), tk(`(${link[2]})`, C.str)];
    if (l.startsWith('- ')) return [tk('- ', C.bullet), tk(l.slice(2), C.punc)];
    return [tk(l, C.punc)];
  });

/* ------------------------------------------------------------------ */
/* Files                                                               */
/* ------------------------------------------------------------------ */

type FileDef = { name: string; dir?: string; lang: string; icon: 'ts' | 'md' | 'pdf'; lines?: Line[] };

const buildFiles = (): FileDef[] => [
  {
    name: 'README.md',
    lang: 'Markdown',
    icon: 'md',
    lines: md(
      [
        '# Ayush Sharma',
        '',
        '> Full Stack Developer · Gurugram, India',
        '',
        '## About',
        'Computer Science student at BML Munjal University, building immersive',
        'interfaces, scalable backends and secure systems. Previously a frontend',
        'developer intern at Kalolwala & Associates. Lately building NexVault, encrypted',
        'cloud storage backed by a blockchain.',
        '',
        '## Roles',
        ...ROLES.map((r) => `- ${r}`),
        '',
        '## Links',
        `- [resume.pdf](${RESUME_PDF})`,
        `- [GitHub](${LINKS.github})`,
        `- [LinkedIn](${LINKS.linkedin})`,
        '',
        '## Explore',
        'Open the files in src/ for experience, projects, skills and more.',
      ].join('\n'),
    ),
  },
  {
    name: 'experience.ts',
    dir: 'src',
    lang: 'TypeScript',
    icon: 'ts',
    lines: [
      comment('Where I have worked and studied.'),
      [tk('import type', C.ctl), tk(' { ', C.punc), tk('Role', C.type), tk(' } ', C.punc), tk('from', C.ctl), tk(" './types'", C.str), tk(';', C.punc)],
      blank,
      ...exportConst(
        'experience',
        'Role[]',
        EXPERIENCE.map(({ org, role, period, place, points }) => ({ org, role, period, place, points })),
      ),
    ],
  },
  {
    name: 'projects.ts',
    dir: 'src',
    lang: 'TypeScript',
    icon: 'ts',
    lines: [
      comment('Things I have built. Links open in a new tab.'),
      blank,
      ...exportConst(
        'projects',
        'Project[]',
        PROJECTS.map(({ name, category, desc, tags, url }) => ({ name, category, desc, stack: tags, url })),
      ),
    ],
  },
  {
    name: 'skills.ts',
    dir: 'src',
    lang: 'TypeScript',
    icon: 'ts',
    lines: [
      comment('Tools I reach for.'),
      blank,
      ...exportConst(
        'skills',
        'Record<string, string[]>',
        Object.fromEntries(SKILLS.map((g) => [g.title.replace(/[^A-Za-z]+(.)/g, (_, c: string) => c.toUpperCase()).replace(/^./, (c) => c.toLowerCase()), g.skills])),
      ),
    ],
  },
  {
    name: 'achievements.ts',
    dir: 'src',
    lang: 'TypeScript',
    icon: 'ts',
    lines: [
      comment('Leadership, sport and simulations.'),
      blank,
      ...exportConst(
        'achievements',
        'Milestone[]',
        MILESTONES.map(({ title, role, desc }) => ({ title, role, desc })),
      ),
    ],
  },
  {
    name: 'contact.ts',
    dir: 'src',
    lang: 'TypeScript',
    icon: 'ts',
    lines: [
      comment('Say hi. Every link here is clickable.'),
      blank,
      ...exportConst('contact', 'Contact', {
        email: EMAIL,
        phone: PHONE,
        github: LINKS.github,
        linkedin: LINKS.linkedin,
        x: LINKS.x,
        instagram: LINKS.instagram,
        resume: RESUME_PDF,
      }),
      blank,
      [tk('export function ', C.kw), tk('hire', C.fn), tk('(', C.punc), tk('you', C.key), tk(': ', C.punc), tk('Recruiter', C.type), tk(') {', C.punc)],
      [tk('  return ', C.ctl), tk('you', C.key), tk('.', C.punc), tk('email', C.fn), tk('(', C.punc), tk('contact', C.key), tk('.', C.punc), tk('email', C.key), tk(', ', C.punc), tk("'Let us build something'", C.str), tk(');', C.punc)],
      [tk('}', C.punc)],
    ],
  },
  { name: 'resume.pdf', lang: 'PDF', icon: 'pdf' },
];

const FILES = buildFiles();

const FileIcon: React.FC<{ kind: FileDef['icon'] }> = ({ kind }) =>
  kind === 'ts' ? (
    <span className="w-4 shrink-0 text-[9px] font-bold text-[#3178c6]">TS</span>
  ) : kind === 'md' ? (
    <span className="w-4 shrink-0 text-[11px] font-bold text-[#519aba]">ⓘ</span>
  ) : (
    <span className="w-4 shrink-0 text-[8px] font-bold text-[#f14c4c]">PDF</span>
  );

/* ------------------------------------------------------------------ */
/* Window                                                              */
/* ------------------------------------------------------------------ */

export const DevMode: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const files = FILES;
  const textFiles = files.filter((f) => f.lines);
  const [active, setActive] = useState('README.md');
  const [srcOpen, setSrcOpen] = useState(true);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const file = textFiles.find((f) => f.name === active) ?? textFiles[0];

  const openFile = (f: FileDef) => {
    if (f.icon === 'pdf') window.open(RESUME_PDF, '_blank', 'noopener,noreferrer');
    else setActive(f.name);
  };

  // Pause page scroll, focus the window, close on Esc, keep Tab inside.
  useEffect(() => {
    const lenis = (window as unknown as { lenis?: Lenis }).lenis;
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const els = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [onClose]);

  const crumbs = file.dir ? ['portfolio', file.dir, file.name] : ['portfolio', file.name];

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-6 md:p-10 bg-black/55 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio in developer mode"
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-6xl h-full max-h-[820px] flex flex-col rounded-xl overflow-hidden bg-[#1f1f1f] text-[#cccccc] ring-1 ring-white/10 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.8)] font-sans text-[13px]"
      >
        {/* title bar */}
        <div className="relative flex items-center h-10 px-3 bg-[#181818] border-b border-black/60 shrink-0">
          <div className="flex gap-2 group">
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Exit developer mode"
              className="w-3 h-3 rounded-full bg-[#ff5f57] grid place-items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0078d4]"
            >
              <X className="w-2 h-2 text-black/60 opacity-0 group-hover:opacity-100" strokeWidth={3} />
            </button>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 hidden sm:flex items-center gap-2 w-[38%] max-w-[420px] h-6 rounded-md bg-[#2a2a2a] border border-white/5 px-2 text-[12px] text-[#9d9d9d]">
            <Search className="w-3.5 h-3.5" />
            <span className="truncate mx-auto">ayush-sharma — portfolio</span>
          </div>
          <button
            onClick={onClose}
            className="ml-auto rounded-md px-2.5 py-1 text-[12px] text-[#cccccc] hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0078d4]"
          >
            Exit developer mode
          </button>
        </div>

        <div className="flex flex-1 min-h-0">
          {/* activity bar */}
          <div className="hidden sm:flex flex-col items-center gap-5 w-12 py-3 bg-[#181818] border-r border-black/60 text-[#858585] shrink-0">
            <Files className="w-6 h-6 text-white" strokeWidth={1.5} />
            <Search className="w-6 h-6" strokeWidth={1.5} />
            <GitBranch className="w-6 h-6" strokeWidth={1.5} />
            <Bug className="w-6 h-6" strokeWidth={1.5} />
            <LayoutGrid className="w-6 h-6" strokeWidth={1.5} />
            <div className="mt-auto flex flex-col gap-5">
              <User className="w-6 h-6" strokeWidth={1.5} />
              <Settings className="w-6 h-6" strokeWidth={1.5} />
            </div>
          </div>

          {/* explorer */}
          <nav aria-label="Files" className="hidden md:flex flex-col w-56 bg-[#181818] border-r border-black/60 shrink-0">
            <p className="px-5 h-9 flex items-center text-[11px] tracking-wide text-[#bbbbbb]">EXPLORER</p>
            <p className="px-2 h-6 flex items-center gap-1 text-[11px] font-bold text-[#cccccc]">
              <ChevronDown className="w-4 h-4" /> PORTFOLIO
            </p>
            <div className="mt-0.5">
              {files
                .filter((f) => !f.dir)
                .slice(0, 1)
                .map((f) => (
                  <ExplorerItem key={f.name} f={f} depth={1} active={active === f.name} onOpen={openFile} />
                ))}
              <button
                onClick={() => setSrcOpen((o) => !o)}
                aria-expanded={srcOpen}
                className="w-full flex items-center gap-1 h-[22px] pl-4 pr-2 text-left hover:bg-[#2a2d2e] focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-[#0078d4]"
              >
                {srcOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />} src
              </button>
              {srcOpen &&
                files
                  .filter((f) => f.dir === 'src')
                  .map((f) => (
                    <ExplorerItem key={f.name} f={f} depth={2} active={active === f.name} onOpen={openFile} />
                  ))}
              {files
                .filter((f) => f.icon === 'pdf')
                .map((f) => (
                  <ExplorerItem key={f.name} f={f} depth={1} active={false} onOpen={openFile} />
                ))}
            </div>
          </nav>

          {/* editor */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* tabs: every text file, so small screens can switch without the explorer */}
            <div role="tablist" className="flex h-9 shrink-0 bg-[#181818] overflow-x-auto [scrollbar-width:none]">
              {textFiles.map((f) => (
                <button
                  key={f.name}
                  role="tab"
                  aria-selected={f.name === active}
                  onClick={() => setActive(f.name)}
                  className={`flex items-center gap-1.5 px-3 border-r border-black/50 whitespace-nowrap text-[12.5px] focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-[#0078d4] ${
                    f.name === active
                      ? 'bg-[#1f1f1f] text-white shadow-[inset_0_1px_0_#0078d4]'
                      : 'text-[#9d9d9d] hover:bg-[#1f1f1f]/60'
                  }`}
                >
                  <FileIcon kind={f.icon} />
                  {f.name}
                </button>
              ))}
            </div>

            {/* breadcrumbs */}
            <div className="flex items-center gap-1 h-6 px-4 text-[12px] text-[#9d9d9d] shrink-0">
              {crumbs.map((c, i) => (
                <React.Fragment key={c}>
                  {i > 0 && <ChevronRight className="w-3 h-3" />}
                  <span>{c}</span>
                </React.Fragment>
              ))}
            </div>

            {/* code */}
            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-auto font-mono text-[12px] sm:text-[13px] leading-[1.6] pb-6"
            >
              {file.lines!.map((line, i) => (
                <div key={`${file.name}-${i}`} className="flex hover:bg-white/[0.03]">
                  <span className="w-12 sm:w-14 shrink-0 pr-4 text-right text-[#6e7681] select-none tabular-nums">
                    {i + 1}
                  </span>
                  <span className="flex-1 min-w-0 pr-6 whitespace-pre-wrap break-words">
                    {line.map((t, j) =>
                      t.href ? (
                        <a
                          key={j}
                          href={t.href}
                          target={t.href.startsWith('mailto:') ? undefined : '_blank'}
                          rel="noopener noreferrer"
                          style={{ color: t.c }}
                          className="underline decoration-dotted underline-offset-2 hover:decoration-solid"
                        >
                          {t.t}
                        </a>
                      ) : (
                        <span key={j} style={{ color: t.c, fontWeight: t.bold ? 700 : undefined }}>
                          {t.t}
                        </span>
                      ),
                    )}
                  </span>
                </div>
              ))}
            </div>

            {/* terminal */}
            <div className="hidden md:block h-[92px] shrink-0 border-t border-white/10 bg-[#181818] px-4 py-2 font-mono text-[12px] leading-[1.6]">
              <p className="text-[10.5px] tracking-wide text-[#9d9d9d] mb-1">
                <span className="text-white border-b border-[#0078d4] pb-0.5">TERMINAL</span>
                <span className="ml-5">PROBLEMS</span>
                <span className="ml-5">OUTPUT</span>
              </p>
              <p>
                <span className="text-[#28c840]">ayush@portfolio</span> <span className="text-[#4fc1ff]">~/portfolio</span> % npm run build
              </p>
              <p className="text-[#28c840]">✓ built in 420ms · 0 errors · 0 warnings</p>
            </div>
          </div>
        </div>

        {/* status bar */}
        <div className="flex items-center gap-4 h-6 px-3 shrink-0 bg-[#007acc] text-white text-[11.5px]">
          <span className="flex items-center gap-1">
            <GitBranch className="w-3.5 h-3.5" /> main
          </span>
          <span className="hidden sm:inline">⊗ 0 ⚠ 0</span>
          <span className="ml-auto hidden sm:inline">Ln {file.lines!.length}, Col 1</span>
          <span className="hidden sm:inline">Spaces: 2</span>
          <span className="hidden sm:inline">UTF-8</span>
          <span>{file.lang}</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ExplorerItem: React.FC<{ f: FileDef; depth: number; active: boolean; onOpen: (f: FileDef) => void }> = ({
  f,
  depth,
  active,
  onOpen,
}) => (
  <button
    onClick={() => onOpen(f)}
    aria-label={f.icon === 'pdf' ? 'Open resume.pdf in a new tab' : `Open ${f.name}`}
    className={`w-full flex items-center gap-1.5 h-[22px] pr-2 text-left focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-[#0078d4] ${
      active ? 'bg-[#37373d] text-white' : 'hover:bg-[#2a2d2e]'
    }`}
    style={{ paddingLeft: 8 + depth * 12 }}
  >
    <FileIcon kind={f.icon} />
    {f.name}
  </button>
);

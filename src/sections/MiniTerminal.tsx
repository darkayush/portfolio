import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { EMAIL, LINKS, PROJECTS, RESUME_PDF, TECH_STACK } from '../data';

type Line = { kind: 'cmd' | 'out' | 'err' | 'hint' | 'told'; text: string; href?: string };

const CHIPS = ['help', 'projects', 'skills', 'contact'];

const HELP: Line[] = [
  'whoami     who is this',
  'now        what I am up to',
  'projects   things I built',
  'skills     my stack',
  'contact    say hi',
  'resume     open the PDF',
  'dev        developer mode',
].map((text) => ({ kind: 'out', text }));

const run = (raw: string, onDev?: () => void): Line[] | 'clear' => {
  const cmd = raw.trim().toLowerCase();
  switch (cmd) {
    case '':
      return [];
    case 'help':
    case 'ls':
      return HELP;
    case 'whoami':
      return [{ kind: 'out', text: 'Ayush Sharma: CS @ BMU, full stack + security.' }];
    case 'now':
      return [
        { kind: 'out', text: 'building  NexLock' },
        { kind: 'out', text: 'learning  RAG & system design' },
        { kind: 'out', text: "open to   Summer '26 internships" },
      ];
    case 'projects':
      return PROJECTS.map((p) => ({ kind: 'out', text: `${p.num}  ${p.name}`, href: p.url }));
    case 'skills':
      return TECH_STACK.map((g) => ({ kind: 'out', text: `${g.group.toLowerCase()}: ${g.items.slice(0, 3).join(', ')}` }));
    case 'contact':
      return [
        { kind: 'out', text: EMAIL, href: `mailto:${EMAIL}` },
        { kind: 'out', text: 'linkedin', href: LINKS.linkedin },
        { kind: 'out', text: 'github', href: LINKS.github },
      ];
    case 'resume':
      window.open(RESUME_PDF, '_blank', 'noopener');
      return [{ kind: 'out', text: 'opening resume.pdf…' }];
    case 'dev':
      if (onDev) {
        window.setTimeout(onDev, 250);
        return [{ kind: 'out', text: 'launching developer mode…' }];
      }
      return [{ kind: 'err', text: 'dev: not available here' }];
    case 'clear':
      return 'clear';
    case 'sudo hire-me':
    case 'sudo hire me':
      return [{ kind: 'out', text: 'permission granted ✓ try: contact' }];
    default:
      if (cmd.startsWith('sudo')) return [{ kind: 'err', text: 'nice try. try: sudo hire-me' }];
      return [{ kind: 'err', text: `command not found: ${cmd}. try help` }];
  }
};

export const MiniTerminal: React.FC<{ className?: string; onDev?: () => void }> = ({ className = '', onDev }) => {
  const reduce = useReducedMotion();
  const [lines, setLines] = useState<Line[]>([]);
  // Commands run since the last clear: 1 asks for a clear, 2+ lets it get messy.
  const [uncleared, setUncleared] = useState(0);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const history = useRef<string[]>([]);
  const hIndex = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const messy = uncleared >= 2;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const clear = () => {
    setLines([]);
    setUncleared(0);
    setInput('');
    hIndex.current = -1;
  };

  const exec = (raw: string) => {
    const res = run(raw, onDev);
    if (raw.trim()) history.current.unshift(raw.trim());
    hIndex.current = -1;
    setInput('');
    if (res === 'clear') return clear();
    if (!raw.trim()) return;
    const n = uncleared + 1;
    const extra: Line[] =
      n === 1
        ? [{ kind: 'hint', text: 'psst: hit clear ↗ first, or it gets messy' }]
        : n === 2
          ? [{ kind: 'told', text: "told you it'd look messy 🙃" }]
          : [];
    setUncleared(n);
    setLines((l) => [...l, { kind: 'cmd', text: raw }, ...res, ...extra]);
  };

  // A chip types its command out, then runs it.
  const typeOut = (cmd: string) => {
    if (typing) return;
    if (reduce) return exec(cmd);
    setTyping(true);
    let i = 0;
    const step = () => {
      i += 1;
      setInput(cmd.slice(0, i));
      if (i < cmd.length) timer.current = window.setTimeout(step, 45);
      else
        timer.current = window.setTimeout(() => {
          exec(cmd);
          setTyping(false);
        }, 160);
    };
    step();
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!typing) exec(input);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const h = history.current;
      const next = Math.max(-1, Math.min(h.length - 1, hIndex.current + (e.key === 'ArrowUp' ? 1 : -1)));
      hIndex.current = next;
      setInput(next === -1 ? '' : h[next]);
    }
  };

  return (
    <section
      aria-label="Interactive terminal"
      className={`flex flex-col rounded-2xl transition-[height] ${messy ? '!h-auto' : 'overflow-hidden'} border border-white/[0.06] bg-[#0f1115] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)] font-mono ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-[#16191f] px-3 py-1.5">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate text-[10.5px] text-[#8b949e]">guest@ayush: ~</span>
        <button
          type="button"
          onClick={clear}
          aria-label="Clear terminal"
          className={`ml-auto rounded-md border px-2 py-0 leading-[18px] text-[10.5px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
            uncleared > 0
              ? 'border-white bg-white text-ink'
              : 'border-white/10 bg-white/[0.04] text-[#8b949e] hover:text-[#c9d1d9]'
          }`}
        >
          clear
        </button>
      </div>

      <div
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        className={`min-h-0 flex-1 px-3 pt-2.5 pb-1 text-[11px] leading-[1.55] ${messy ? '' : 'overflow-hidden'}`}
        role="log"
        aria-live="polite"
      >
        {lines.length === 0 && (
          <div className="text-[#8b949e]">
            hi, I am Ayush 👋
            <br />
            type help, or tap a command
          </div>
        )}
        {lines.map((l, i) =>
          l.kind === 'cmd' ? (
            <div key={i} className="mt-1.5 break-words text-[#e6edf3] first:mt-0">
              <span className="text-white/50">~ $</span> {l.text}
            </div>
          ) : (
            <div key={i} className={`whitespace-pre-wrap break-words ${
                l.kind === 'err' || l.kind === 'told' ? 'mt-1 text-[#ff7b72]' : l.kind === 'hint' ? 'mt-1 italic text-white/70' : 'text-[#c9d1d9]'
              }`}>
              {l.href ? (
                <a href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="underline decoration-white/25 underline-offset-2 hover:text-white">
                  {l.text}
                </a>
              ) : l.kind === 'told' ? (
                <>
                  {l.text}{' '}
                  <button type="button" onClick={clear} className="font-semibold underline underline-offset-2 hover:text-white">
                    clear it
                  </button>
                </>
              ) : (
                l.text
              )}
            </div>
          ),
        )}
        <label className="mt-1.5 flex items-center gap-1.5 text-[#e6edf3]">
          <span className="shrink-0 text-white/50">~ $</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => !typing && setInput(e.target.value)}
            onKeyDown={onKey}
            aria-label="Terminal command, type help for a list"
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-[11px] text-[#e6edf3] caret-white outline-none"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] px-3 py-2.5">
        {CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => typeOut(c)}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10.5px] text-[#c9d1d9] hover:border-white/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            {c}
          </button>
        ))}
      </div>
    </section>
  );
};

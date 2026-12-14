import React, { useEffect, useRef, useState } from 'react';
import { FileText, Home, PieChart, RefreshCw, Shield, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/** Scale a fixed-size layout to fit its box, so a mockup reads like a screenshot at any width. */
const useFitScale = (w: number, h: number, fillW = 0.92, fillH = 0.86) => {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setScale(Math.min((width * fillW) / w, (height * fillH) / h));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h, fillW, fillH]);
  return { ref, scale };
};

/* ------------------------------------------------------------------ */
/* NexLock: the "Start your vault" screen of the live app              */
/* ------------------------------------------------------------------ */

const NEX_W = 600;
const NEX_H = 400;

const VAULT_TILES = [
  { img: 'logins', title: 'Logins', sub: 'Website passwords, with a strength check.', view: 'View saved logins', add: 'New login' },
  { img: 'cards', title: 'Cards', sub: 'Payment cards, masked until you reveal them.', view: 'View saved cards', add: 'New card' },
  { img: 'notes', title: 'Secure notes', sub: 'Recovery codes, keys and private notes.', view: 'View saved notes', add: 'New note' },
  { img: 'files', title: 'Files', sub: 'Scans and documents, encrypted before upload.', view: 'View saved files', add: 'New file' },
];

export const NexLockMockup: React.FC = () => {
  const { ref, scale } = useFitScale(NEX_W, NEX_H, 0.94, 0.92);

  return (
    <div
      ref={ref}
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-[14px] bg-[#0b0c0b] font-sans"
    >
      <div
        className="relative shrink-0 flex flex-col px-5 pt-3 text-[#e7e9e7]"
        style={{ width: NEX_W, height: NEX_H, transform: `scale(${scale})` }}
      >
        {/* nav pill */}
        <div className="flex items-center justify-between rounded-full border border-white/[0.08] bg-[#101210] px-4 py-2">
          <span className="flex items-center gap-1.5">
            <img src="/projects/nexlock/mark.svg" alt="" className="h-4 w-4" />
            <span className="text-[13px] font-semibold tracking-tight">nexlock</span>
          </span>
          <span className="flex items-center gap-4 text-[9.5px] text-white/55">
            <span className="relative text-white">
              Vault
              <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] rounded bg-[#57b887]" />
            </span>
            <span>All items</span>
            <span>Favorites</span>
            <span>Security</span>
            <span>Settings</span>
          </span>
          <span className="flex items-center gap-2 text-[9px] text-white/55">
            More ⌄
            <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[8px] font-semibold text-black">
              S
            </span>
          </span>
        </div>

        <p className="mt-4 text-[20px] font-bold tracking-tight">Start your vault</p>
        <p className="mt-0.5 text-[9px] text-white/55">
          Pick what to add first. Everything is encrypted on this device before it is saved.
        </p>

        <div className="mt-3 grid flex-1 grid-cols-2 gap-2.5 pb-4 min-h-0">
          {VAULT_TILES.map((t) => (
            <div
              key={t.img}
              className="flex min-h-0 flex-col overflow-hidden rounded-[8px] border border-white/[0.07] bg-[#0d0e0d]"
            >
              <div className="relative min-h-0 flex-1">
                <img
                  src={`/projects/nexlock/${t.img}.jpg`}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] px-2.5 py-2">
                <span className="min-w-0">
                  <span className="block text-[9.5px] font-semibold">{t.title}</span>
                  <span className="block truncate text-[7px] text-white/45">{t.sub}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  <span className="rounded border border-white/[0.1] px-1.5 py-0.5 text-[6.5px] text-white/75">
                    {t.view} <span className="ml-0.5 rounded-full bg-white/10 px-1 font-mono">0</span>
                  </span>
                  <span className="rounded bg-[#57b887] px-1.5 py-0.5 text-[6.5px] font-semibold text-[#06140c]">
                    + {t.add}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Sniffu: pixel puppy on a macOS desktop, searching by meaning        */
/* ------------------------------------------------------------------ */

const PUP = [
  '..kk........kk..',
  '.kbbk......kbbk.',
  '.kbbbkkkkkkbbbk.',
  '.kbbbbbbbbbbbbk.',
  '..kbbbbbbbbbbk..',
  '..kbbebbbbebbk..',
  '..kbllllllllbk..',
  '..kbllnnnnllbk..',
  '...kllllllllk...',
  '....krrrrrrk....',
  '...kbbbrrbbbk...',
  '..kbbllllllbbk..',
  '..kbllllllllbk..',
  '..kbbkbbbbkbbk..',
  '..kkk.kkkk.kkk..',
];
const PUP_COLORS: Record<string, string> = {
  k: '#2b2118',
  b: '#c8874a',
  l: '#f3d6ad',
  e: '#111111',
  n: '#3a2a20',
  r: '#e04b4b',
};

const PixelPup: React.FC<{ size?: number }> = ({ size = 4 }) => (
  <svg
    width={16 * size}
    height={PUP.length * size}
    viewBox={`0 0 16 ${PUP.length}`}
    shapeRendering="crispEdges"
    aria-hidden
  >
    {PUP.flatMap((row, y) =>
      row
        .split('')
        .map((c, x) =>
          PUP_COLORS[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PUP_COLORS[c]} /> : null,
        ),
    )}
  </svg>
);

const QUERY = 'notes about clouds';
type Phase = 'typing' | 'sniffing' | 'found';

export const SniffuMockup: React.FC = () => {
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState<Phase>('typing');

  useEffect(() => {
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const run = () => {
      if (i <= QUERY.length) {
        setPhase('typing');
        setTyped(QUERY.slice(0, i));
        i += 1;
        timer = setTimeout(run, 85);
      } else {
        setPhase('sniffing');
        timer = setTimeout(() => {
          setPhase('found');
          timer = setTimeout(() => {
            i = 0;
            run();
          }, 3200);
        }, 1300);
      }
    };
    timer = setTimeout(run, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full rounded-[18px] overflow-hidden border border-black/5 bg-[linear-gradient(160deg,#9fd3ff_0%,#d9c6f2_55%,#f7d7e8_100%)] font-sans">
      {/* macOS menu bar */}
      <div className="flex items-center justify-between px-3 h-6 bg-white/40 backdrop-blur text-[10px] text-black/70">
        <div className="flex items-center gap-3">
          <span className="font-semibold">Finder</span>
          <span>File</span>
          <span>Edit</span>
        </div>
        <span className="tabular-nums">Sun 23:41</span>
      </div>

      {/* faint window */}
      <div className="absolute left-[7%] top-[16%] w-[46%] h-[48%] rounded-lg bg-white/45 border border-white/60 shadow-sm">
        <div className="flex gap-1 p-2">
          <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
          <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
          <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        </div>
        <div className="px-3 space-y-1.5">
          {[70, 55, 82, 40].map((w) => (
            <div key={w} className="h-1.5 rounded bg-black/10" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>

      {/* thought cloud */}
      <div className="absolute right-[6%] top-[14%] w-[56%] max-w-[300px]">
        <div className="rounded-[22px] bg-white border-[3px] border-[#2b2118] p-3 shadow-[4px_4px_0_#2b2118]">
          <div className="flex items-center gap-2 rounded-lg bg-[#f4efe8] px-2.5 py-2 font-mono text-[11px] text-[#2b2118]">
            <span className="opacity-50">⌕</span>
            <span className="truncate">{typed}</span>
            {phase === 'typing' && <span className="w-[6px] h-3 bg-[#2b2118] animate-pulse" />}
          </div>
          <div className="mt-2 min-h-[52px]">
            <AnimatePresence mode="wait">
              {phase === 'sniffing' && (
                <motion.p
                  key="sniff"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-[10.5px] text-[#2b2118]/70 pt-1"
                >
                  sniff sniff…
                </motion.p>
              )}
              {phase === 'found' && (
                <motion.div
                  key="found"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-lg border-2 border-[#2b2118]/15 px-2.5 py-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#2b2118] truncate">Meteorology_L4.pdf</span>
                    <span className="font-mono text-[8.5px] uppercase text-[#7a5cc4] shrink-0">related</span>
                  </div>
                  <p className="mt-1 text-[10px] leading-snug text-[#2b2118]/70">
                    …<mark className="bg-[#ffe58a] px-0.5 rounded-sm">cumulus</mark> forms when warm air rises…
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="ml-auto mr-10 mt-1.5 w-3.5 h-3.5 rounded-full bg-white border-[3px] border-[#2b2118]" />
        <div className="ml-auto mr-6 mt-1 w-2.5 h-2.5 rounded-full bg-white border-[2.5px] border-[#2b2118]" />
      </div>

      {/* Sniffu */}
      <motion.div
        className="absolute right-[7%] bottom-[6%]"
        animate={phase === 'sniffing' ? { x: [0, -3, 3, -2, 0], y: [0, 1, 0] } : { y: [0, -3, 0] }}
        transition={{
          repeat: Infinity,
          duration: phase === 'sniffing' ? 0.45 : 1.6,
        }}
      >
        <PixelPup size={4} />
      </motion.div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* DAC Expert System: the sign-in screen of the live app               */
/* ------------------------------------------------------------------ */

const DAC_W = 480;
const DAC_H = 340;

export const DacExpertMockup: React.FC = () => {
  const { ref, scale } = useFitScale(DAC_W, DAC_H);

  return (
    <div
      ref={ref}
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-[14px] bg-[#eef0f6] font-sans"
    >
      {/* soft colour blobs behind the card, as on the live page */}
      <div
        aria-hidden
        className="absolute right-[18%] -top-[12%] h-[38%] aspect-square rounded-full bg-[#8cc0e8] opacity-60 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute left-[26%] -bottom-[16%] h-[34%] aspect-square rounded-full bg-[#f0a27a] opacity-60 blur-2xl"
      />

      <div
        className="relative grid shrink-0 grid-cols-2 overflow-hidden rounded-[12px] bg-white shadow-[0_18px_40px_-18px_rgba(30,30,80,0.35)]"
        style={{ width: DAC_W, height: DAC_H, transform: `scale(${scale})` }}
      >
        {/* left: campus photo */}
        <div className="relative min-w-0 overflow-hidden">
          <img
            src="/projects/dac/campus.jpg"
            alt=""
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,36,90,0.35)_0%,rgba(40,36,90,0.15)_40%,rgba(36,30,86,0.75)_100%)]" />
          <div className="relative flex h-full flex-col px-[8%] pt-[9%] pb-[6%] text-white">
            <div className="flex items-center gap-1.5 self-center">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-white shadow-sm">
                <img src="/projects/dac/tree.png" alt="" className="h-4 w-4 object-contain" />
              </span>
              <span className="leading-tight">
                <span className="block text-[9px] font-semibold">DAC Expert System</span>
                <span className="block text-[5.5px] font-semibold tracking-[0.18em] text-white/80">
                  BML MUNJAL UNIVERSITY
                </span>
              </span>
            </div>
            <div className="mt-auto text-center">
              <p className="text-[12px] sm:text-[13px] font-bold leading-[1.15] tracking-tight">
                Streamline Disciplinary Actions Across Campus.
              </p>
              <p className="mt-1.5 text-[6.5px] leading-snug text-white/85">
                Institutional incident tracking, multi-tier committee escalations, and policy retrieval in one unified
                workspace.
              </p>
            </div>
            <div className="mt-[8%] flex justify-between border-t border-white/25 pt-1.5 text-[5.5px] text-white/80">
              <span>© 2026 BMU</span>
              <span>Disciplinary Portal</span>
            </div>
          </div>
        </div>

        {/* right: sign-in form */}
        <div className="flex min-w-0 flex-col justify-center px-[9%] text-[#1d1b3a]">
          <span className="text-[6.5px] font-bold tracking-[0.16em] text-[#3b3486]">SIGN IN</span>
          <span className="mt-1 text-[15px] sm:text-[17px] font-bold leading-none tracking-tight">Welcome back</span>
          <span className="mt-1.5 text-[6.5px] text-[#6b6a85]">
            Enter your university credentials to access the DAC system.
          </span>

          <span className="mt-3 text-[7px] text-[#3a3955]">Email address</span>
          <span className="mt-1 flex items-center gap-1.5 rounded-md border border-[#e3e3ee] px-2 py-1.5 text-[7px] text-[#9a99b0]">
            <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
            officer@bmu.edu.in
          </span>

          <span className="mt-2 text-[7px] text-[#3a3955]">Password</span>
          <span className="mt-1 flex items-center gap-1.5 rounded-md border border-[#e3e3ee] px-2 py-1.5 text-[7px] text-[#6b6a85]">
            <svg
              viewBox="0 0 24 24"
              className="h-2.5 w-2.5 text-[#9a99b0]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 018 0v3" />
            </svg>
            <span className="tracking-[0.2em]">••••••••</span>
          </span>

          <span className="mt-2.5 flex items-center justify-center gap-1 rounded-md bg-[#3b3486] py-1.5 text-[7.5px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(59,52,134,0.7)]">
            Sign in <span aria-hidden>→</span>
          </span>

          <span className="mt-2 flex items-center gap-2 text-[6px] text-[#a3a2b8]">
            <span className="h-px flex-1 bg-[#ececf3]" />
            or
            <span className="h-px flex-1 bg-[#ececf3]" />
          </span>

          <span className="mt-2 flex items-center justify-center gap-1 self-center rounded-full border border-[#e3e3ee] px-2.5 py-1 text-[7px] text-[#3a3955]">
            <svg viewBox="0 0 24 24" className="h-2.5 w-2.5">
              <path
                fill="#4285F4"
                d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.6a4.8 4.8 0 01-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.5z"
              />
              <path
                fill="#34A853"
                d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7A10 10 0 0012 22z"
              />
              <path fill="#FBBC05" d="M6.2 13.6a6 6 0 010-3.8V7.1H2.7a10 10 0 000 9.2l3.5-2.7z" />
              <path fill="#EA4335" d="M12 5.9c1.5 0 2.9.5 4 1.5l3-3A10 10 0 002.7 7.1l3.5 2.7C7 7.7 9.3 5.9 12 5.9z" />
            </svg>
            Continue with Google
          </span>

          <span className="mt-3 text-center text-[5.5px] text-[#8a89a3]">
            Trouble signing in? Contact the Office of the Dean, Student Welfare.
          </span>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* NexVault: the dashboard of the live app                             */
/* ------------------------------------------------------------------ */

const NV_W = 600;
const NV_H = 400;

const NV_STATS = [
  { icon: PieChart, label: 'Storage', value: '0 KB / 5120.0 MB', bar: true },
  { icon: Upload, label: 'Total Files', value: '0', note: 'No files uploaded yet' },
  { icon: Shield, label: 'Encryption', value: 'Client-side', note: 'Key backup: Backed up' },
];

export const NexVaultLiveMockup: React.FC = () => {
  const { ref, scale } = useFitScale(NV_W, NV_H, 0.94, 0.92);

  return (
    <div
      ref={ref}
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-[14px] bg-black font-sans"
    >
      <div
        className="relative shrink-0 overflow-hidden rounded-[8px] bg-black text-white"
        style={{ width: NV_W, height: NV_H, transform: `scale(${scale})` }}
      >
        {/* top bar */}
        <div className="flex items-center justify-between border-b border-white/15 bg-[#0c0c0c] px-5 py-2.5">
          <span className="flex items-center gap-2">
            <img src="/projects/nexvault/logo.png" alt="" className="h-6 w-6 object-contain" />
            <span className="text-[14px] font-bold tracking-tight">NexVault</span>
          </span>
          <span className="flex items-center gap-4 text-[9.5px] font-semibold">
            <span className="flex items-center gap-1 rounded-md bg-white px-2.5 py-1.5 text-[#57b887]">
              <Home className="h-3 w-3" /> Dashboard
            </span>
            <span className="flex items-center gap-1">
              <Upload className="h-3 w-3" /> Upload File
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-3 w-3" /> Access Control
            </span>
          </span>
          <img src="/projects/nexvault/avatar.jpg" alt="" className="h-7 w-7 rounded-full object-cover" />
        </div>

        <div className="px-8 pt-4">
          <div className="flex items-start justify-between">
            <span>
              <span className="block text-[15px] font-bold">Dashboard</span>
              <span className="block text-[8px] text-white/60">Overview of your NexVault account</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="rounded-md bg-[#111] px-2.5 py-1.5 text-[8.5px]">Manage Access</span>
              <span className="grid h-6 w-6 place-items-center rounded-md border border-white/15">
                <RefreshCw className="h-3 w-3" />
              </span>
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {NV_STATS.map((s) => (
              <div key={s.label} className="rounded-lg bg-[#0e0e0e] px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <s.icon className="h-4 w-4 text-white/85" />
                  <span>
                    <span className="block text-[7.5px] text-white/75">{s.label}</span>
                    <span className="block text-[10.5px] font-bold">{s.value}</span>
                  </span>
                </div>
                {s.bar ? (
                  <div className="mt-2.5 h-1.5 rounded-full bg-[#1c1c1c]" />
                ) : (
                  <div className="mt-2 text-[7.5px] text-white/60">{s.note}</div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-3.5 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="text-[13px] font-bold">My Files</span>
              <span className="rounded-full bg-[#1a1a1a] px-2 py-0.5 text-[7.5px]">0 files</span>
            </span>
            <span className="rounded-md bg-[#57b887] px-2.5 py-1.5 text-[8.5px] font-semibold">+ Upload New File</span>
          </div>

          <div className="mt-2.5 flex h-[118px] flex-col items-center justify-center rounded-lg bg-[#0e0e0e]">
            <FileText className="h-7 w-7 text-white/80" strokeWidth={1.6} />
            <span className="mt-2 text-[8.5px] text-white/85">No files uploaded yet</span>
            <span className="mt-2 rounded-md bg-[#57b887] px-3 py-1.5 text-[8.5px] font-semibold">
              Upload Your First File
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-[2fr_1fr] gap-2.5">
            <div className="rounded-lg bg-[#0e0e0e] px-3 pt-2.5 pb-6">
              <span className="block text-[10px] font-bold">Node health &amp; sync</span>
              <div className="mt-2 flex items-end justify-between text-[8px]">
                <span>
                  <span className="block font-semibold">Replicas: 3</span>
                  <span className="block text-white/60">Online nodes: 3</span>
                </span>
                <span className="text-right">
                  <span className="block text-white/60">Last sync</span>
                  <span className="block font-semibold">2m ago</span>
                </span>
              </div>
            </div>
            <div className="rounded-lg bg-[#0e0e0e] px-3 pt-2.5">
              <span className="block text-[10px] font-bold">Recent Files</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

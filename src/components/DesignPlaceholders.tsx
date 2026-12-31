import React from 'react';
import { ImagePlus, Workflow } from 'lucide-react';
import type { CaseStudyPlaceholder } from '../data/designData';

const RATIO_CLASS: Record<NonNullable<CaseStudyPlaceholder['ratio']>, string> = {
  '16/9': 'aspect-[16/9]',
  '16/10': 'aspect-[16/10]',
  '4/3': 'aspect-[4/3]',
  wide: 'aspect-[16/7] sm:aspect-[21/8]',
};

/**
 * Editorial placeholder frame for Figma screenshots, wireframes, and FigJam diagrams
 * that will be dropped in later. Never mimics fake finished research or mock metrics.
 */
export const PlaceholderFrame: React.FC<{
  slot: CaseStudyPlaceholder;
  className?: string;
}> = ({ slot, className = '' }) => {
  const ratio = slot.ratio ?? '16/10';
  return (
    <div
      className={`group relative ${RATIO_CLASS[ratio]} w-full overflow-hidden rounded-[20px] border border-dashed border-black/15 bg-[#FAFAFA] transition-colors hover:border-black/30 hover:bg-[#F5F5F5] ${className}`}
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(#111111 0.65px, transparent 0.65px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Corner registration marks */}
      <span aria-hidden className="absolute top-3 left-3 h-3 w-3 border-t border-l border-black/25" />
      <span aria-hidden className="absolute top-3 right-3 h-3 w-3 border-t border-r border-black/25" />
      <span aria-hidden className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-black/25" />
      <span aria-hidden className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-black/25" />

      <div className="relative flex h-full flex-col items-center justify-center px-6 py-6 text-center">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.08] bg-white text-ink/55 shadow-[0_6px_16px_-10px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:-translate-y-0.5">
          {slot.label.includes('FLOW') || slot.label.includes('IA') ? (
            <Workflow className="h-4 w-4" />
          ) : (
            <ImagePlus className="h-4 w-4" />
          )}
        </span>
        <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">{slot.label}</span>
        <h4 className="mt-1.5 text-sm sm:text-base font-semibold tracking-tight text-ink">{slot.title}</h4>
        <p className="mt-1.5 max-w-md text-xs sm:text-[13px] leading-relaxed text-muted">{slot.caption}</p>
      </div>
    </div>
  );
};

/**
 * Editable note placeholder for missing text/research findings.
 */
export const EditableNote: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => (
  <div
    className={`rounded-2xl border border-dashed border-black/15 bg-[#FAFAFA] px-5 py-4 font-mono text-[12px] leading-relaxed text-muted ${className}`}
  >
    <span className="mr-2 inline-block rounded bg-black/[0.06] px-1.5 py-0.5 text-[10px] uppercase tracking-[0.08em] text-ink/65">
      Editable
    </span>
    {text}
  </div>
);

/**
 * Minimal monochrome Figma mark (official 5-shape geometric silhouette).
 */
export const FigmaMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 38 57" fill="none" className={className} aria-hidden>
    <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
    <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19Z" fill="#FF7262" />
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
  </svg>
);

/**
 * Minimal FigJam geometric mark.
 */
export const FigJamMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
    <rect x="3" y="3" width="12" height="12" rx="3" fill="#9747FF" />
    <circle cx="23" cy="9" r="6" fill="#1ABCFE" />
    <path d="M3 20.5A3.5 3.5 0 0 1 6.5 17H15v12H6.5A3.5 3.5 0 0 1 3 25.5v-5Z" fill="#0ACF83" />
    <path d="M17 17h12l-6 12-6-12Z" fill="#FFC700" />
  </svg>
);

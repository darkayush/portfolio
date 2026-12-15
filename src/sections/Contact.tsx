import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Phone } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { EMAIL, LINKS, PHONE, RESUME_PDF } from '../data';

const DOCS = [
  { label: 'Resume', href: RESUME_PDF },
];

const SOCIALS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'X / Twitter', href: LINKS.x },
  { label: 'Instagram', href: LINKS.instagram },
];

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = LINKS.mail;
    }
  };

  return (
    <section id="contact" className="px-6 sm:px-10 pt-16 sm:pt-24 pb-10">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn y={20}>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F3F3F3] px-4 py-1.5 text-xs font-medium text-ink/75">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Open to internships, freelance work and collaborations
          </span>
        </FadeIn>

        <FadeIn y={30} delay={0.05}>
          <p className="mt-10 font-serif italic text-4xl sm:text-6xl text-ink/80 leading-none">Let&apos;s talk,</p>
          <h2 className="mt-3 text-4xl sm:text-6xl font-bold tracking-[-0.035em] text-ink leading-[1.05]">
            build something impactful together.
          </h2>
        </FadeIn>

        <FadeIn y={24} delay={0.1}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={copy}
              className="group inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-2 py-2 text-sm sm:text-base font-medium active:scale-95 transition-transform"
            >
              {EMAIL}
              <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-2 text-xs">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </span>
            </button>
            <a
              href={`tel:${PHONE.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#F1F1F1] hover:bg-[#E8E8E8] px-6 py-3.5 text-sm sm:text-base font-medium text-ink transition-colors"
            >
              <Phone className="w-4 h-4" />
              {PHONE}
            </a>
          </div>
        </FadeIn>

        <FadeIn y={20} delay={0.15}>
          <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-medium">
            {[...DOCS, ...SOCIALS].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-muted hover:text-ink transition-colors"
              >
                {l.label}
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </FadeIn>
      </div>

      <footer className="max-w-6xl mx-auto mt-28 pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted">
        <span>© 2026 Ayush Sharma</span>
        <span>Designed &amp; built mostly after sunset.</span>
      </footer>
    </section>
  );
};

import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { CAPABILITIES } from '../data';

export const Capabilities: React.FC = () => (
  <section id="capabilities" className="px-6 sm:px-10 py-24 sm:py-28">
    <div className="max-w-6xl mx-auto">
      <FadeIn y={20}>
        <p className="eyebrow">What I do</p>
      </FadeIn>

      <div className="mt-8 border-t border-black/[0.08]">
        {CAPABILITIES.map((c, i) => (
          <FadeIn key={c.name} y={20} delay={i * 0.04}>
            <div className="group grid grid-cols-[3rem_1fr] sm:grid-cols-[5rem_1fr_1.2fr] gap-x-4 gap-y-1 py-7 sm:py-8 border-b border-black/[0.08] items-baseline">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-lg sm:text-2xl font-semibold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1.5">
                {c.name}
              </h3>
              <p className="col-start-2 sm:col-start-3 text-[15px] leading-relaxed text-muted">{c.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

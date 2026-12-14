import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { EXPERIENCE } from '../data';

export const Work: React.FC = () => (
  <section id="work" className="relative z-10 -mt-[22vh] bg-white px-6 sm:px-10 pt-10 sm:pt-12 pb-24 sm:pb-32">
    <div className="max-w-6xl mx-auto">
      <FadeIn y={20}>
        <p className="eyebrow">Experience</p>
      </FadeIn>

      <div className="mt-10 flex flex-col gap-16 sm:gap-24">
        {EXPERIENCE.map((job) => (
          <div key={job.org} className="grid md:grid-cols-[1.15fr_1fr] gap-8 md:gap-12 items-center">
            <FadeIn y={30}>
              <div
                className="aspect-[16/10] rounded-[20px] flex items-center justify-center overflow-hidden"
                style={{ background: job.tint }}
              >
                {job.logoStyle === 'icon' ? (
                  <img
                    src={job.logo}
                    alt={`${job.org} logo`}
                    className="w-32 h-32 sm:w-44 sm:h-44 rounded-full shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)]"
                    loading="lazy"
                  />
                ) : (
                  <div className="bg-white rounded-[22px] px-8 py-7 sm:px-12 sm:py-10 shadow-[0_24px_50px_-22px_rgba(28,78,143,0.45)]">
                    <img src={job.logo} alt={`${job.org} logo`} className="w-48 sm:w-64 h-auto" loading="lazy" />
                  </div>
                )}
              </div>
            </FadeIn>

            <FadeIn y={30} delay={0.08}>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">{job.org}</h3>
              <p className="mt-1 text-sm text-muted">
                <span className="font-medium text-ink/80">{job.role}</span> · {job.period}
              </p>
              <p className="text-sm text-muted/80">{job.place}</p>
              <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-muted">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-[9px] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: job.ink }} />
                    {pt}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        ))}
      </div>
    </div>
  </section>
);

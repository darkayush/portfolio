import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { SKILLS, STATS } from '../data';

export const About: React.FC = () => (
  <section id="about" className="px-6 sm:px-10 pt-24 sm:pt-32 pb-10 sm:pb-12">
    <div className="max-w-3xl mx-auto">
      <FadeIn y={20}>
        <p className="eyebrow">About</p>
      </FadeIn>

      <div className="mt-8 space-y-6 text-[17px] sm:text-[19px] leading-[1.75] text-muted">
        <FadeIn y={24} delay={0.05}>
          <p>
            I&apos;m a Computer Science student and{' '}
            <strong className="text-ink font-semibold">full stack developer</strong> passionate about building
            immersive digital experiences, scalable backend systems, and secure modern applications.
          </p>
        </FadeIn>
        <FadeIn y={24} delay={0.1}>
          <p>
            From <strong className="text-ink font-semibold">React interfaces</strong> to secure{' '}
            <strong className="text-ink font-semibold">Node.js architectures</strong>, I love transforming ideas into
            systems that are both visually engaging and technically strong.
          </p>
        </FadeIn>
      </div>

      <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5">
        {STATS.map((s, idx) => (
          <FadeIn key={s.label} y={20} delay={0.05 * idx}>
            <div className="rounded-2xl bg-[#F6F6F6] px-4 py-6 sm:px-6 sm:py-7">
              <div className="text-3xl sm:text-5xl font-bold tracking-tight text-ink">{s.value}</div>
              <div className="mt-2 text-xs sm:text-sm text-muted">{s.label}</div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div className="mt-14 grid sm:grid-cols-3 gap-8">
        {SKILLS.map((group, idx) => (
          <FadeIn key={group.title} y={20} delay={0.06 * idx}>
            <h3 className="text-sm font-semibold text-ink">{group.title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-black/[0.08] px-3 py-1 text-[13px] text-ink/75 hover:bg-ink hover:text-white hover:border-ink transition-colors cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Component,
  Github,
  LayoutGrid,
  MousePointerClick,
  Play,
  PenTool,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { FigJamMark, FigmaMark } from '../components/DesignPlaceholders';
import {
  CASE_STUDIES,
  DESIGN_CAPABILITIES,
  DESIGN_PROCESS,
  DESIGN_SKILLS,
  PRIMARY_DESIGN_TOOLS,
  type CaseStudyData,
} from '../data/designData';
import { NEXVAULT_CASE_STUDY } from '../data/nexvaultData';
import { DacExpertMockup, NexLockMockup, NexVaultLiveMockup } from './mockups';

const SKILL_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'UI Design': PenTool,
  'UX Design': Sparkles,
  'Interaction Design': MousePointerClick,
  Wireframing: LayoutGrid,
  Prototyping: Play,
  'Responsive Design': Smartphone,
  'Design Systems': Boxes,
};

const CASE_MOCKUPS: Record<CaseStudyData['id'], React.FC> = {
  'dac-expert-system': DacExpertMockup,
  nexlock: NexLockMockup,
};

const CaseStudyCard: React.FC<{ study: CaseStudyData; reverse?: boolean; onOpen: (id: string) => void }> = ({
  study,
  reverse = false,
  onOpen,
}) => {
  const Mockup = CASE_MOCKUPS[study.id];
  const reduce = useReducedMotion() ?? false;

  return (
    <FadeIn y={28}>
      <article className="group rounded-[28px] border border-black/[0.08] bg-[#F6F6F6] p-3.5 sm:p-5 transition-colors duration-300 hover:border-black/20">
        <div
          className={`grid lg:grid-cols-[1.22fr_1fr] gap-6 lg:gap-10 items-center ${
            reverse ? 'lg:[&>*:first-child]:order-2' : ''
          }`}
        >
          {/* Interactive visual preview panel */}
          <button
            type="button"
            onClick={() => onOpen(study.id)}
            aria-label={`Open ${study.projectName} UI/UX case study`}
            className="relative block w-full text-left rounded-[22px] p-4 sm:p-6 h-[250px] sm:h-[340px] lg:h-[390px] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            style={{ background: study.panel }}
          >
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.02 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <Mockup />
            </motion.div>

            {/* Clear honest status badge */}
            <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/80 border border-black/[0.08] shadow-[0_6px_16px_-10px_rgba(0,0,0,0.3)]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: study.accent }} />
              Existing build · Design exploration
            </span>

            {/* Hover action hint */}
            <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[11.5px] font-semibold text-white opacity-95 transition-transform duration-300 group-hover:translate-x-0.5">
              View case study
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Copy & metadata */}
          <div className={`px-2 pb-2 lg:py-4 ${reverse ? 'lg:pl-5 lg:pr-2' : 'lg:pr-5 lg:pl-2'}`}>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              <span className="font-semibold text-ink">Project {study.num}</span>
              <span aria-hidden>·</span>
              <span>{study.projectName}</span>
            </div>

            <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-[1.15] text-ink">
              {study.title}
            </h3>

            <p className="mt-3.5 text-[15px] leading-relaxed text-muted">{study.description}</p>

            {/* Key facts strip */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
              {study.facts.map((f) => (
                <div
                  key={f.label}
                  className="rounded-xl bg-white border border-black/[0.06] px-3.5 py-2.5"
                >
                  <div className="text-sm sm:text-base font-bold tracking-tight text-ink">{f.value}</div>
                  <div className="mt-0.5 text-[11.5px] leading-snug text-muted">{f.label}</div>
                </div>
              ))}
            </div>

            {/* Design areas */}
            <div className="mt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Design areas explored</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {study.designAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-white border border-black/[0.07] px-2.5 py-1 text-[12px] font-medium text-ink/75"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Placeholder transparency note */}
            <p className="mt-5 font-mono text-[11px] leading-relaxed text-muted/85">
              Includes labelled slots for upcoming Figma screens, wireframes &amp; FigJam flows.
            </p>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpen(study.id)}
                className="group/btn inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-transform active:scale-95 hover:bg-black"
              >
                Read case study
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
              </button>
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/live inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink border-b border-black/15 hover:border-ink pb-0.5 transition-colors"
              >
                Live build
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </FadeIn>
  );
};

const FeaturedNexVaultCard: React.FC<{ onOpen: (id: string) => void }> = ({ onOpen }) => {
  const reduce = useReducedMotion() ?? false;
  return (
    <FadeIn y={28}>
      <article className="group rounded-[30px] border border-black/15 bg-white p-4 sm:p-6 shadow-[0_24px_60px_-34px_rgba(17,17,17,0.28)] transition-colors duration-300 hover:border-black/30">
        <div className="grid lg:grid-cols-[1.28fr_1fr] gap-6 lg:gap-10 items-center">
          {/* Interactive actual screenshot showcase */}
          <button
            type="button"
            onClick={() => onOpen(NEXVAULT_CASE_STUDY.id)}
            aria-label="Open NexVault UI/UX and Product Design case study"
            className="relative block w-full text-left rounded-[22px] p-3 sm:p-5 h-[240px] sm:h-[340px] lg:h-[420px] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            style={{ background: NEXVAULT_CASE_STUDY.panel }}
          >
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.02 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <NexVaultLiveMockup />
            </motion.div>

            <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink border border-black/[0.08] shadow-[0_6px_16px_-10px_rgba(0,0,0,0.3)]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: NEXVAULT_CASE_STUDY.accent }} />
              Featured Case Study
            </span>

            <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[11.5px] font-semibold text-white opacity-95 transition-transform duration-300 group-hover:translate-x-0.5">
              Read 14-step study
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Editorial copy & UX focus */}
          <div className="px-2 pb-2 lg:py-4 lg:pr-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              <span className="font-semibold text-ink">{NEXVAULT_CASE_STUDY.projectName}</span>
              <span aria-hidden>·</span>
              <span>UI/UX &amp; Product Design</span>
            </div>

            <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-ink">
              {NEXVAULT_CASE_STUDY.title}
            </h3>

            <p className="mt-3.5 text-[15px] leading-relaxed text-muted">{NEXVAULT_CASE_STUDY.description}</p>

            {/* Technical / product anchors */}
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {NEXVAULT_CASE_STUDY.highlights.map((h) => (
                <div key={h.label} className="rounded-xl bg-[#F6F6F6] border border-black/[0.06] px-3.5 py-2.5">
                  <div className="text-sm font-bold tracking-tight text-ink">{h.value}</div>
                  <div className="mt-0.5 text-[11.5px] leading-snug text-muted">{h.label}</div>
                </div>
              ))}
            </div>

            {/* Focus areas */}
            <div className="mt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">UX &amp; interface focus</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {NEXVAULT_CASE_STUDY.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-[#F8F8F8] border border-black/[0.08] px-2.5 py-1 text-[11.5px] font-medium text-ink/75"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpen(NEXVAULT_CASE_STUDY.id)}
                className="group/btn inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-transform active:scale-95 hover:bg-black"
              >
                Open case study
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
              </button>
              <a
                href={NEXVAULT_CASE_STUDY.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/live inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink border-b border-black/15 hover:border-ink pb-0.5 transition-colors"
              >
                Live app
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
              </a>
              <a
                href={NEXVAULT_CASE_STUDY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/gh inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink border-b border-black/15 hover:border-ink pb-0.5 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </article>
    </FadeIn>
  );
};

export const DesignSection: React.FC<{ onOpenCaseStudy: (id: string) => void }> = ({ onOpenCaseStudy }) => (
  <section id="design" className="relative bg-white px-6 sm:px-10 py-24 sm:py-32 border-t border-black/[0.06]">
    <div className="max-w-6xl mx-auto">
      {/* 1. Landing intro */}
      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-14 items-end">
        <div>
          <FadeIn y={18}>
            <p className="eyebrow">UI/UX Design</p>
          </FadeIn>
          <FadeIn y={24} delay={0.05}>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.04] text-ink">
              Designing <span className="font-serif italic font-normal">experiences,</span>
              <br />
              not just interfaces.
            </h2>
          </FadeIn>
        </div>

        <FadeIn y={24} delay={0.1}>
          <div className="space-y-4">
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-muted">
              I&apos;m a developer with a strong interest in product design and user experience. I enjoy understanding
              how people interact with digital products, simplifying complex workflows, and creating interfaces that
              feel intuitive, functional, and visually engaging.
            </p>
            <p className="font-serif italic text-xl sm:text-2xl text-ink/85 leading-snug">
              From the first wireframe to the final implementation, I enjoy bringing ideas to life.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* 2. Design capabilities grid (Figma primary + 7 skills) */}
      <div className="mt-14 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {DESIGN_SKILLS.map((skill, idx) => {
          const Icon = SKILL_ICONS[skill.name] ?? Component;
          if (skill.primary) {
            return (
              <FadeIn key={skill.name} y={20} delay={idx * 0.03}>
                <div className="group flex h-full flex-col justify-between rounded-[22px] bg-ink p-5 sm:p-6 text-white shadow-[0_18px_40px_-24px_rgba(17,17,17,0.65)] transition-transform duration-300 hover:-translate-y-0.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">
                      <FigmaMark className="w-5 h-5" />
                    </span>
                    <span className="rounded-full bg-white/12 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/85">
                      {skill.tag}
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold tracking-tight">{skill.name}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/70">{skill.desc}</p>
                  </div>
                </div>
              </FadeIn>
            );
          }

          return (
            <FadeIn key={skill.name} y={20} delay={idx * 0.03}>
              <div className="group flex h-full flex-col justify-between rounded-[22px] border border-black/[0.07] bg-[#F8F8F8] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:bg-white">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-black/[0.08] bg-white text-ink/75 transition-colors group-hover:bg-ink group-hover:text-white group-hover:border-ink">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">{skill.tag}</span>
                </div>
                <div className="mt-6">
                  <h3 className="text-[16px] font-semibold tracking-tight text-ink">{skill.name}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{skill.desc}</p>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>

      {/* 3. Featured UI/UX case studies */}
      <div className="mt-24 sm:mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <FadeIn y={18}>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Featured Case Studies</p>
            </FadeIn>
            <FadeIn y={22} delay={0.05}>
              <h3 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink">
                Product design explorations
              </h3>
            </FadeIn>
          </div>
          <FadeIn y={18} delay={0.08}>
            <p className="max-w-md rounded-2xl border border-dashed border-black/15 bg-[#FAFAFA] px-4 py-3 font-mono text-[11px] leading-relaxed text-muted">
              Note: These are existing engineering projects framed as product-design explorations — not completed
              Figma case studies. Placeholders mark where wireframes and research will be added later.
            </p>
          </FadeIn>
        </div>

        <div className="mt-10 space-y-8 sm:space-y-10">
          <FeaturedNexVaultCard onOpen={onOpenCaseStudy} />

          <div className="pt-4">
            <FadeIn y={16}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-6">
                Additional design explorations
              </p>
            </FadeIn>
            <div className="space-y-8 sm:space-y-10">
              {CASE_STUDIES.map((study, idx) => (
                <CaseStudyCard key={study.id} study={study} reverse={idx % 2 === 1} onOpen={onOpenCaseStudy} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Design process section (01 - 07) */}
      <div className="mt-24 sm:mt-28 pt-16 border-t border-black/[0.08]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <FadeIn y={18}>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Design Process</p>
            </FadeIn>
            <FadeIn y={22} delay={0.05}>
              <h3 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink">
                How I approach a product
              </h3>
            </FadeIn>
          </div>
          <FadeIn y={18} delay={0.08}>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              My intended design workflow from understanding a problem to shipping code — not necessarily completed
              step-by-step for every existing project.
            </p>
          </FadeIn>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[24px] border border-black/[0.08] bg-black/[0.08]">
          {DESIGN_PROCESS.map((stage, idx) => (
            <FadeIn key={stage.num} y={16} delay={idx * 0.03} className="h-full bg-white">
              <div className="group flex h-full flex-col justify-between p-6 sm:p-7 transition-colors hover:bg-[#FAFAFA]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-ink">{stage.num}</span>
                    <span className="rounded-full bg-[#F3F3F3] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted transition-colors group-hover:bg-ink group-hover:text-white">
                      {stage.label}
                    </span>
                  </div>
                  <h4 className="mt-5 text-xl font-semibold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-0.5">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{stage.desc}</p>
                </div>
                <div className="mt-6 h-[2px] w-8 rounded-full bg-black/10 transition-all duration-300 group-hover:w-14 group-hover:bg-ink" />
              </div>
            </FadeIn>
          ))}

          {/* Closing visual tile pairing workflow back to engineering */}
          <FadeIn y={16} delay={0.22} className="h-full bg-[#F6F6F6]">
            <div className="flex h-full flex-col justify-between p-6 sm:p-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Design × Code</span>
              <p className="mt-5 font-serif italic text-2xl leading-snug text-ink/90">
                Thinking like a designer while building with real engineering constraints.
              </p>
              <span className="mt-6 font-mono text-[11px] text-muted">Figma → React</span>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* 5. Figma & design tools */}
      <div className="mt-24 sm:mt-28 pt-16 border-t border-black/[0.08]">
        <div className="grid lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-14 items-start">
          <div>
            <FadeIn y={18}>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Tools &amp; Craft</p>
            </FadeIn>
            <FadeIn y={22} delay={0.05}>
              <h3 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink">
                Figma &amp; design tools
              </h3>
            </FadeIn>
            <FadeIn y={18} delay={0.08}>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                A focused toolkit built around clarity, structure, and turning concepts into interactive, responsive
                interfaces.
              </p>
            </FadeIn>
          </div>

          <div className="space-y-6">
            {/* Primary tools */}
            <div className="grid sm:grid-cols-2 gap-4">
              {PRIMARY_DESIGN_TOOLS.map((tool, idx) => (
                <FadeIn key={tool.id} y={20} delay={idx * 0.05}>
                  <div className="group flex h-full flex-col rounded-[22px] border border-black/[0.08] bg-[#F8F8F8] p-6 transition-all duration-300 hover:bg-white hover:border-black/20">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-black/[0.08] bg-white shadow-[0_6px_16px_-10px_rgba(0,0,0,0.2)]">
                        {tool.id === 'figma' ? (
                          <FigmaMark className="w-6 h-6" />
                        ) : (
                          <FigJamMark className="w-6 h-6" />
                        )}
                      </span>
                      <div>
                        <h4 className="text-lg font-semibold tracking-tight text-ink">{tool.name}</h4>
                        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{tool.role}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-[14px] leading-relaxed text-muted">{tool.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Additional capabilities */}
            <FadeIn y={20} delay={0.1}>
              <div className="rounded-[22px] border border-black/[0.08] bg-white p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                  Additional design capabilities
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {DESIGN_CAPABILITIES.map((cap) => (
                    <span
                      key={cap}
                      className="rounded-full border border-black/[0.09] bg-[#FAFAFA] px-3.5 py-1.5 text-[13px] font-medium text-ink/85 transition-colors hover:bg-ink hover:text-white hover:border-ink cursor-default"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  </section>
);

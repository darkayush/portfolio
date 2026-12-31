import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Compass } from 'lucide-react';
import {
  CASE_STUDIES,
  CASE_STUDY_SECTIONS,
  type CaseStudyData,
} from '../data/designData';
import { EditableNote, PlaceholderFrame } from '../components/DesignPlaceholders';
import { DacExpertMockup, NexLockMockup } from './mockups';
import { scrollToId } from './scroll';

const MOCKUPS: Record<CaseStudyData['id'], React.FC> = {
  'dac-expert-system': DacExpertMockup,
  nexlock: NexLockMockup,
};

const SectionHeading: React.FC<{ id: string; num: string; title: string; intro?: string }> = ({
  id,
  num,
  title,
  intro,
}) => (
  <div id={`cs-${id}`} className="scroll-mt-28">
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
      <span className="font-semibold text-ink">{num}</span>
      <span className="h-px w-8 bg-black/15" aria-hidden />
      <span>{title}</span>
    </div>
    <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink">{title}</h2>
    {intro && <p className="mt-3 max-w-2xl text-[15.5px] leading-[1.75] text-muted">{intro}</p>}
  </div>
);

type Props = {
  study: CaseStudyData;
  onBack: () => void;
  onOpenCaseStudy: (id: string) => void;
};

export const CaseStudyPage: React.FC<Props> = ({ study, onBack, onOpenCaseStudy }) => {
  const [activeSection, setActiveSection] = useState<string>(CASE_STUDY_SECTIONS[0].id);
  const reduce = useReducedMotion() ?? false;
  const Mockup = MOCKUPS[study.id];
  const nextStudy = CASE_STUDIES.find((c) => c.id !== study.id)!;

  // Scroll-spy for the 13-section table of contents
  useEffect(() => {
    const els = CASE_STUDY_SECTIONS.map((s) => document.getElementById(`cs-${s.id}`)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActiveSection(e.target.id.replace(/^cs-/, ''));
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [study.id]);

  return (
    <motion.article
      key={study.id}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-white pt-24 sm:pt-28 pb-20 px-6 sm:px-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            Back to UI/UX Design
          </button>

          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#F6F6F6] hover:bg-ink hover:text-white hover:border-ink px-4 py-1.5 text-xs font-semibold text-ink transition-colors"
          >
            Visit live build
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Hero header */}
        <header className="pt-10 sm:pt-14">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span className="font-semibold text-ink">Case Study {study.num}</span>
            <span aria-hidden>·</span>
            <span>{study.projectName}</span>
            <span aria-hidden>·</span>
            <span
              className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
              style={{ background: study.accentSoft, color: study.id === 'nexlock' ? '#1E6E47' : study.accent }}
            >
              Design Exploration
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-4xl sm:text-5xl md:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.04] text-ink">
            {study.title}
          </h1>

          <p className="mt-5 max-w-2xl text-[16.5px] sm:text-[18px] leading-[1.7] text-muted">
            {study.description}
          </p>

          {/* Honest scope notice */}
          <div className="mt-6 rounded-2xl border border-dashed border-black/15 bg-[#FAFAFA] px-5 py-3.5 font-mono text-[11.5px] leading-relaxed text-muted max-w-3xl">
            <span className="font-semibold text-ink/80">Scope note:</span> {study.overview.statusNote} No user
            interviews, usability tests, or measured UX improvements are fabricated.
          </div>

          {/* Facts strip */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {study.facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-black/[0.07] bg-[#F8F8F8] px-4 py-4 sm:px-5">
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-ink">{f.value}</div>
                <div className="mt-1 text-xs sm:text-[13px] text-muted">{f.label}</div>
              </div>
            ))}
          </div>

          {/* Large hero preview frame */}
          <figure className="mt-10">
            <div
              className="rounded-[26px] border border-black/[0.06] p-4 sm:p-8 h-[280px] sm:h-[420px] md:h-[500px] overflow-hidden"
              style={{ background: study.panel }}
            >
              <Mockup />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
              <span>{study.finalInterface.liveCaption}</span>
              <span>{study.category}</span>
            </figcaption>
          </figure>
        </header>

        {/* Mobile / tablet horizontal jump bar */}
        <div className="lg:hidden mt-10 -mx-6 px-6 sm:-mx-10 sm:px-10">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
            {CASE_STUDY_SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToId(`cs-${s.id}`)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  activeSection === s.id
                    ? 'bg-ink text-white'
                    : 'border border-black/[0.08] bg-[#F8F8F8] text-ink/70 hover:text-ink'
                }`}
              >
                {s.num} {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-column body with sticky Table of Contents */}
        <div className="mt-14 lg:mt-20 grid lg:grid-cols-[256px_1fr] gap-12 lg:gap-14 items-start">
          {/* Desktop sticky TOC */}
          <aside className="hidden lg:block sticky top-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-3">Contents</p>
            <nav aria-label="Case study sections" className="border-l border-black/[0.08] space-y-0.5">
              {CASE_STUDY_SECTIONS.map((s) => {
                const isActive = activeSection === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollToId(`cs-${s.id}`)}
                    className={`-ml-px flex w-full items-center gap-2 border-l-2 py-1.5 pl-3.5 text-left text-[12.5px] transition-colors ${
                      isActive
                        ? 'border-ink font-semibold text-ink'
                        : 'border-transparent text-muted hover:text-ink hover:border-black/25'
                    }`}
                  >
                    <span className="font-mono text-[10px] tabular-nums opacity-65">{s.num}</span>
                    <span className="truncate">{s.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* 13 Sections */}
          <div className="min-w-0 space-y-20 sm:space-y-24">
            {/* 01. Project overview */}
            <section className="space-y-6">
              <SectionHeading id="overview" num="01" title="Project overview" />
              <div className="grid md:grid-cols-[1.4fr_1fr] gap-6">
                <div className="space-y-4 text-[15.5px] leading-[1.8] text-muted">
                  <p>{study.overview.summary}</p>
                  <p>{study.overview.context}</p>
                </div>
                <dl className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-5 space-y-4 text-sm self-start">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Project</dt>
                    <dd className="mt-1 font-semibold text-ink">{study.projectName}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">My role</dt>
                    <dd className="mt-1 text-ink/85">{study.overview.myRole}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Design areas</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {study.designAreas.map((a) => (
                        <span key={a} className="rounded-full bg-white border border-black/[0.06] px-2.5 py-0.5 text-[11.5px] text-ink/75">
                          {a}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* 02. Problem statement */}
            <section className="space-y-6">
              <SectionHeading id="problem" num="02" title="Problem statement" />
              <p className="font-serif italic text-2xl sm:text-[1.75rem] leading-[1.4] text-ink/90 max-w-3xl">
                {study.problem.statement}
              </p>
              <ul className="grid sm:grid-cols-2 gap-3.5">
                {study.problem.points.map((pt, idx) => (
                  <li
                    key={pt}
                    className="rounded-2xl border border-black/[0.07] bg-[#F8F8F8] p-5 text-[14.5px] leading-relaxed text-muted"
                  >
                    <span className="font-mono text-[10px] text-ink/50 block mb-2">
                      FRICTION {String(idx + 1).padStart(2, '0')}
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <EditableNote text={study.problem.placeholder} />
            </section>

            {/* 03. Product objectives */}
            <section className="space-y-6">
              <SectionHeading id="objectives" num="03" title="Product objectives" />
              <div className="grid sm:grid-cols-2 gap-3.5">
                {study.objectives.map((obj, idx) => (
                  <div
                    key={obj}
                    className="flex gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-5"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-ink/50 pt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[14.5px] leading-relaxed text-ink/85">{obj}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04. Target users */}
            <section className="space-y-6">
              <SectionHeading id="target-users" num="04" title="Target users" intro={study.targetUsers.intro} />
              <div className="grid sm:grid-cols-2 gap-4">
                {study.targetUsers.roles.map((r) => (
                  <div key={r.name} className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{r.scope}</span>
                    <h3 className="mt-1.5 text-base font-semibold text-ink">{r.name}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted">{r.access}</p>
                  </div>
                ))}
              </div>
              <EditableNote text={study.targetUsers.placeholder} />
            </section>

            {/* 05. User flows */}
            <section className="space-y-6">
              <SectionHeading id="user-flows" num="05" title="User flows" intro={study.userFlows.intro} />
              <div className="space-y-4">
                {study.userFlows.flows.map((flow) => (
                  <div key={flow.title} className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-ink">{flow.title}</h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                        Structural flow
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {flow.steps.map((step, i) => (
                        <React.Fragment key={step}>
                          <span className="inline-flex items-center gap-2 rounded-xl border border-black/[0.08] bg-[#F6F6F6] px-3 py-2 text-[13px] font-medium text-ink">
                            <span className="font-mono text-[10px] text-muted">{i + 1}</span>
                            {step}
                          </span>
                          {i < flow.steps.length - 1 && (
                            <span aria-hidden className="font-mono text-xs text-black/30">
                              →
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted">{flow.note}</p>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={study.userFlows.placeholder} />
            </section>

            {/* 06. Information architecture */}
            <section className="space-y-6">
              <SectionHeading
                id="information-architecture"
                num="06"
                title="Information architecture"
                intro={study.informationArchitecture.intro}
              />
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                {study.informationArchitecture.nodes.map((node) => (
                  <div key={node.group} className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-ink pb-2.5 border-b border-black/[0.07]">
                      {node.group}
                    </div>
                    <ul className="mt-3 space-y-2 text-[13.5px] text-muted">
                      {node.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-black/30 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={study.informationArchitecture.placeholder} />
            </section>

            {/* 07. Wireframes */}
            <section className="space-y-6">
              <SectionHeading id="wireframes" num="07" title="Wireframes" intro={study.wireframes.intro} />
              <div className="grid sm:grid-cols-2 gap-4">
                {study.wireframes.slots.map((slot) => (
                  <PlaceholderFrame key={slot.title} slot={slot} />
                ))}
              </div>
            </section>

            {/* 08. Visual design */}
            <section className="space-y-6">
              <SectionHeading id="visual-design" num="08" title="Visual design" intro={study.visualDesign.intro} />
              <ul className="space-y-2.5 text-[15px] leading-relaxed text-muted">
                {study.visualDesign.direction.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 rounded-full shrink-0" style={{ background: study.accent }} />
                    {d}
                  </li>
                ))}
              </ul>

              {/* Color swatches */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-3">
                  Palette observed in existing build
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {study.visualDesign.palette.map((c) => (
                    <div key={c.hex} className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white">
                      <div
                        className={`h-16 w-full ${c.border ? 'border-b border-black/[0.06]' : ''}`}
                        style={{ background: c.hex }}
                      />
                      <div className="p-3">
                        <p className="text-[12.5px] font-semibold text-ink">{c.name}</p>
                        <p className="font-mono text-[10.5px] text-muted uppercase">{c.hex}</p>
                        <p className="mt-1 text-[11px] leading-snug text-muted/85">{c.usage}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <EditableNote text={study.visualDesign.typographyNote} />
              {study.visualDesign.slots.map((slot) => (
                <PlaceholderFrame key={slot.title} slot={slot} />
              ))}
            </section>

            {/* 09. Components & design system */}
            <section className="space-y-6">
              <SectionHeading
                id="components"
                num="09"
                title="Components & design system"
                intro={study.components.intro}
              />
              <div className="grid sm:grid-cols-2 gap-3.5">
                {study.components.items.map((item) => (
                  <div key={item.name} className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-5">
                    <h3 className="text-[15px] font-semibold text-ink">{item.name}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{item.purpose}</p>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={study.components.placeholder} />
            </section>

            {/* 10. Final interface */}
            <section className="space-y-6">
              <SectionHeading
                id="final-interface"
                num="10"
                title="Final interface"
                intro={study.finalInterface.intro}
              />
              <figure>
                <div
                  className="rounded-[22px] border border-black/[0.06] p-4 sm:p-6 h-[260px] sm:h-[380px] overflow-hidden"
                  style={{ background: study.panel }}
                >
                  <Mockup />
                </div>
                <figcaption className="mt-2.5 font-mono text-[11px] text-muted">
                  {study.finalInterface.liveCaption}
                </figcaption>
              </figure>
              <div className="grid sm:grid-cols-2 gap-4">
                {study.finalInterface.slots.map((slot) => (
                  <PlaceholderFrame key={slot.title} slot={slot} />
                ))}
              </div>
            </section>

            {/* 11. Interaction & prototyping */}
            <section className="space-y-6">
              <SectionHeading
                id="interaction"
                num="11"
                title="Interaction & prototyping"
                intro={study.interaction.intro}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                {study.interaction.annotations.map((ann) => (
                  <div key={ann.title} className="rounded-2xl border border-black/[0.08] bg-white p-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] ${
                        ann.status === 'Implemented in build'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-[#F3F3F3] text-muted'
                      }`}
                    >
                      {ann.status === 'Implemented in build' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Compass className="w-3 h-3" />
                      )}
                      {ann.status}
                    </span>
                    <h3 className="mt-3 text-[15.5px] font-semibold text-ink">{ann.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{ann.note}</p>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={study.interaction.placeholder} />
            </section>

            {/* 12. Development & implementation */}
            <section className="space-y-6">
              <SectionHeading
                id="implementation"
                num="12"
                title="Development & implementation"
                intro={study.implementation.intro}
              />
              <div className="flex flex-wrap gap-2">
                {study.implementation.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/[0.09] bg-[#F8F8F8] px-3.5 py-1.5 font-mono text-[12px] text-ink/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="space-y-3 rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-6 text-[15px] leading-relaxed text-muted">
                {study.implementation.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-ink shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </section>

            {/* 13. Learnings & improvements */}
            <section className="space-y-6">
              <SectionHeading
                id="learnings"
                num="13"
                title="Learnings & improvements"
                intro={study.learnings.intro}
              />
              <div className="grid sm:grid-cols-2 gap-3.5">
                {study.learnings.nextSteps.map((step, idx) => (
                  <div key={step} className="rounded-2xl border border-black/[0.08] bg-white p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      Next step {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink/85">{step}</p>
                  </div>
                ))}
              </div>
              <EditableNote text={study.learnings.placeholder} />
            </section>
          </div>
        </div>

        {/* Next case study footer */}
        <footer className="mt-24 pt-12 border-t border-black/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[26px] bg-[#F6F6F6] border border-black/[0.07] p-6 sm:p-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Next case study · {nextStudy.num}
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                {nextStudy.projectName}
              </h3>
              <p className="mt-1.5 text-sm sm:text-[15px] text-muted max-w-md">{nextStudy.title}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-ink hover:border-black/25 transition-colors"
              >
                Back to portfolio
              </button>
              <button
                type="button"
                onClick={() => onOpenCaseStudy(nextStudy.id)}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black transition-colors"
              >
                Open {nextStudy.projectName}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </motion.article>
  );
};

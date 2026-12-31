import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, ShieldCheck, Wallet } from 'lucide-react';
import { NEXVAULT_CASE_STUDY as NV } from '../data/nexvaultData';
import { EditableNote, PlaceholderFrame } from '../components/DesignPlaceholders';
import { NexVaultLiveMockup } from './mockups';
import { scrollToId } from './scroll';

const SectionHeading: React.FC<{ id: string; num: string; title: string; intro?: string }> = ({
  id,
  num,
  title,
  intro,
}) => (
  <div id={`nv-${id}`} className="scroll-mt-28">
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
  onBack: () => void;
  onOpenCaseStudy: (id: string) => void;
};

export const NexVaultCaseStudyPage: React.FC<Props> = ({ onBack, onOpenCaseStudy }) => {
  const [activeSection, setActiveSection] = useState<string>(NV.sections[0].id);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const els = NV.sections.map((s) => document.getElementById(`nv-${s.id}`)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id.replace(/^nv-/, ''));
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <motion.article
      key="nexvault-case-study"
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

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={NV.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white hover:border-black/30 px-4 py-1.5 text-xs font-semibold text-ink transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
              <ArrowUpRight className="w-3 h-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={NV.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full bg-ink hover:bg-black px-4 py-1.5 text-xs font-semibold text-white transition-colors"
            >
              Live application
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Hero header */}
        <header className="pt-10 sm:pt-14">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
              <img src={NV.logoImage} alt="" className="h-4 w-4 rounded-sm object-contain invert" />
              {NV.projectName}
            </span>
            <span aria-hidden>·</span>
            <span
              className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
              style={{ background: NV.accentSoft, color: '#14783F' }}
            >
              {NV.badge}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-4xl sm:text-5xl md:text-[3.6rem] font-bold tracking-[-0.035em] leading-[1.05] text-ink">
            {NV.title}
          </h1>

          <p className="mt-5 max-w-2xl text-[16.5px] sm:text-[18px] leading-[1.7] text-muted">
            {NV.description}
          </p>

          <div className="mt-6 rounded-2xl border border-dashed border-black/15 bg-[#FAFAFA] px-5 py-3.5 font-mono text-[11.5px] leading-relaxed text-muted max-w-3xl">
            <span className="font-semibold text-ink/80">Scope note:</span> {NV.overview.statusNote} No user
            research, interviews, usability testing, or measured improvements are fabricated.
          </div>

          {/* Highlights strip */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {NV.highlights.map((h) => (
              <div key={h.label} className="rounded-2xl border border-black/[0.07] bg-[#F8F8F8] px-4 py-4 sm:px-5">
                <div className="text-lg sm:text-xl font-bold tracking-tight text-ink">{h.value}</div>
                <div className="mt-1 text-xs sm:text-[13px] text-muted">{h.label}</div>
              </div>
            ))}
          </div>

          {/* Large actual live app screenshot */}
          <figure className="mt-10">
            <div
              className="rounded-[26px] border border-black/[0.06] p-4 sm:p-8 h-[260px] sm:h-[420px] md:h-[520px] overflow-hidden"
              style={{ background: NV.panel }}
            >
              <NexVaultLiveMockup />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
              <span>{NV.finalScreens.liveCaption}</span>
              <span>nexvault.up.railway.app</span>
            </figcaption>
          </figure>
        </header>

        {/* Mobile jump pills */}
        <div className="lg:hidden mt-10 -mx-6 px-6 sm:-mx-10 sm:px-10">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
            {NV.sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToId(`nv-${s.id}`)}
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

        {/* 2-column body with sticky TOC */}
        <div className="mt-14 lg:mt-20 grid lg:grid-cols-[268px_1fr] gap-12 lg:gap-14 items-start">
          <aside className="hidden lg:block sticky top-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-3">Contents (14)</p>
            <nav aria-label="NexVault case study sections" className="border-l border-black/[0.08] space-y-0.5">
              {NV.sections.map((s) => {
                const isActive = activeSection === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollToId(`nv-${s.id}`)}
                    className={`-ml-px flex w-full items-start gap-2 border-l-2 py-1.5 pl-3.5 text-left text-[12px] leading-snug transition-colors ${
                      isActive
                        ? 'border-ink font-semibold text-ink'
                        : 'border-transparent text-muted hover:text-ink hover:border-black/25'
                    }`}
                  >
                    <span className="font-mono text-[10px] tabular-nums opacity-65 pt-0.5 shrink-0">{s.num}</span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* 14 Sections */}
          <div className="min-w-0 space-y-20 sm:space-y-24">
            {/* 01. Project Overview */}
            <section className="space-y-6">
              <SectionHeading id="overview" num="01" title="Project Overview" />
              <div className="grid md:grid-cols-[1.35fr_1fr] gap-6">
                <div className="space-y-4 text-[15.5px] leading-[1.8] text-muted">
                  <p>{NV.overview.summary}</p>
                  <p>{NV.overview.framing}</p>
                </div>
                <div className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-5 space-y-4 self-start">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Design focus areas</p>
                  <ul className="space-y-2 text-[13.5px] text-ink/80">
                    {NV.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ background: NV.accent }} />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 02. Product Problem and Motivation */}
            <section className="space-y-6">
              <SectionHeading id="problem" num="02" title="Product Problem and Motivation" />
              <p className="font-serif italic text-2xl sm:text-[1.75rem] leading-[1.4] text-ink/90 max-w-3xl">
                {NV.problem.statement}
              </p>
              <ul className="grid sm:grid-cols-2 gap-3.5">
                {NV.problem.points.map((pt, idx) => (
                  <li
                    key={pt}
                    className="rounded-2xl border border-black/[0.07] bg-[#F8F8F8] p-5 text-[14.5px] leading-relaxed text-muted"
                  >
                    <span className="font-mono text-[10px] text-ink/50 block mb-2">
                      CHALLENGE {String(idx + 1).padStart(2, '0')}
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <EditableNote text={NV.problem.placeholder} />
            </section>

            {/* 03. Design Goals */}
            <section className="space-y-6">
              <SectionHeading id="goals" num="03" title="Design Goals" />
              <div className="grid sm:grid-cols-2 gap-4">
                {NV.goals.map((g, idx) => (
                  <div key={g.title} className="rounded-2xl border border-black/[0.08] bg-white p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      Goal {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1.5 text-base font-semibold text-ink">{g.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{g.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04. Information Architecture */}
            <section className="space-y-6">
              <SectionHeading id="ia" num="04" title="Information Architecture" intro={NV.ia.intro} />
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                {NV.ia.groups.map((g) => (
                  <div key={g.title} className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-ink pb-2.5 border-b border-black/[0.07]">
                      {g.title}
                    </div>
                    <ul className="mt-3 space-y-2 text-[13.5px] text-muted">
                      {g.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-black/30 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={NV.ia.placeholder} />
            </section>

            {/* 05. User Flows */}
            <section className="space-y-6">
              <SectionHeading id="flows" num="05" title="User Flows" intro={NV.flows.intro} />
              <div className="space-y-4">
                {NV.flows.items.map((flow) => (
                  <div key={flow.title} className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-ink">{flow.title}</h3>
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
              <PlaceholderFrame slot={NV.flows.placeholder} />
            </section>

            {/* 06. Wireframes */}
            <section className="space-y-6">
              <SectionHeading id="wireframes" num="06" title="Wireframes" intro={NV.wireframes.intro} />
              <div className="grid sm:grid-cols-2 gap-4">
                {NV.wireframes.slots.map((slot) => (
                  <PlaceholderFrame key={slot.title} slot={slot} />
                ))}
              </div>
            </section>

            {/* 07. Dashboard Design */}
            <section className="space-y-6">
              <SectionHeading id="dashboard" num="07" title="Dashboard Design" intro={NV.dashboard.intro} />
              <div className="grid sm:grid-cols-3 gap-4">
                {NV.dashboard.notes.map((n) => (
                  <div key={n.title} className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-5">
                    <h3 className="text-[15px] font-semibold text-ink">{n.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{n.desc}</p>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={NV.dashboard.placeholder} />
            </section>

            {/* 08. File Management Interface */}
            <section className="space-y-6">
              <SectionHeading
                id="file-management"
                num="08"
                title="File Management Interface"
                intro={NV.fileManagement.intro}
              />
              <ul className="grid sm:grid-cols-2 gap-3.5 text-[14.5px] leading-relaxed text-muted">
                {NV.fileManagement.aspects.map((a) => (
                  <li key={a} className="flex items-start gap-3 rounded-2xl border border-black/[0.08] bg-white p-4">
                    <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0" style={{ color: NV.accent }} />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
              <PlaceholderFrame slot={NV.fileManagement.placeholder} />
            </section>

            {/* 09. Upload and Download Interactions */}
            <section className="space-y-6">
              <SectionHeading
                id="upload-download"
                num="09"
                title="Upload and Download Interactions"
                intro={NV.uploadDownload.intro}
              />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {NV.uploadDownload.stages.map((st) => (
                  <div key={st.num} className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-5">
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-semibold text-ink">{st.num}</span>
                      <span className="rounded-full bg-white border border-black/[0.07] px-2 py-0.5 text-muted">
                        {st.tech}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-ink">{st.name}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{st.ux}</p>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={NV.uploadDownload.placeholder} />
            </section>

            {/* 10. Wallet Connection and Sharing Experience */}
            <section className="space-y-6">
              <SectionHeading
                id="wallet-sharing"
                num="10"
                title="Wallet Connection and Sharing Experience"
                intro={NV.walletSharing.intro}
              />
              <div className="grid sm:grid-cols-3 gap-4">
                {NV.walletSharing.principles.map((p) => (
                  <div key={p.title} className="rounded-2xl border border-black/[0.08] bg-white p-5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F3F3F3] text-ink/75">
                      <Wallet className="w-4 h-4" />
                    </span>
                    <h3 className="mt-3 text-[15px] font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{p.desc}</p>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={NV.walletSharing.placeholder} />
            </section>

            {/* 11. Design Components and Visual Language */}
            <section className="space-y-6">
              <SectionHeading
                id="components"
                num="11"
                title="Design Components and Visual Language"
                intro={NV.components.intro}
              />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-3">
                  Palette observed in NexVault live interface
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {NV.components.palette.map((c) => (
                    <div key={c.hex} className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white">
                      <div className="h-16 w-full" style={{ background: c.hex }} />
                      <div className="p-3">
                        <p className="text-[12.5px] font-semibold text-ink">{c.name}</p>
                        <p className="font-mono text-[10.5px] text-muted uppercase">{c.hex}</p>
                        <p className="mt-1 text-[11px] leading-snug text-muted/85">{c.usage}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {NV.components.items.map((item) => (
                  <div key={item.name} className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-5">
                    <h3 className="text-[15px] font-semibold text-ink">{item.name}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
              <PlaceholderFrame slot={NV.components.placeholder} />
            </section>

            {/* 12. Final Interface Screenshots */}
            <section className="space-y-6">
              <SectionHeading
                id="final-screens"
                num="12"
                title="Final Interface Screenshots"
                intro={NV.finalScreens.intro}
              />
              <figure>
                <div
                  className="rounded-[22px] border border-black/[0.06] p-4 sm:p-6 h-[240px] sm:h-[380px] overflow-hidden"
                  style={{ background: NV.panel }}
                >
                  <NexVaultLiveMockup />
                </div>
                <figcaption className="mt-2.5 font-mono text-[11px] text-muted">
                  {NV.finalScreens.liveCaption}
                </figcaption>
              </figure>
              <div className="grid sm:grid-cols-2 gap-4">
                {NV.finalScreens.slots.map((slot) => (
                  <PlaceholderFrame key={slot.title} slot={slot} />
                ))}
              </div>
            </section>

            {/* 13. Development and Implementation */}
            <section className="space-y-6">
              <SectionHeading
                id="implementation"
                num="13"
                title="Development and Implementation"
                intro={NV.implementation.intro}
              />
              <div className="rounded-2xl border border-black/[0.08] bg-[#F8F8F8] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Core technical features</p>
                <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[14.5px] text-ink/85">
                  {NV.implementation.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-ink shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {NV.implementation.stack.map((group) => (
                  <div key={group.group} className="rounded-2xl border border-black/[0.08] bg-white p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{group.group}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-black/[0.08] bg-[#F8F8F8] px-3 py-1 font-mono text-[12px] text-ink/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={NV.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-ink hover:bg-black px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  Open live application
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={NV.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white hover:border-black/30 px-5 py-2.5 text-sm font-semibold text-ink transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View source on GitHub
                  <ArrowUpRight className="w-4 h-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </section>

            {/* 14. Learnings */}
            <section className="space-y-6">
              <SectionHeading id="learnings" num="14" title="Learnings" intro={NV.learnings.intro} />
              <div className="grid sm:grid-cols-2 gap-3.5">
                {NV.learnings.items.map((item, idx) => (
                  <div key={item} className="rounded-2xl border border-black/[0.08] bg-white p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      Takeaway {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink/85">{item}</p>
                  </div>
                ))}
              </div>
              <EditableNote text={NV.learnings.placeholder} />
            </section>
          </div>
        </div>

        {/* Footer links */}
        <footer className="mt-24 pt-12 border-t border-black/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[26px] bg-[#F6F6F6] border border-black/[0.07] p-6 sm:p-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                More design explorations
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                DACexpertsys &amp; NexLock
              </h3>
              <p className="mt-1.5 text-sm sm:text-[15px] text-muted max-w-md">
                Explore additional product-design breakdowns across workflow dashboards and password security.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-ink hover:border-black/25 transition-colors"
              >
                Back to UI/UX
              </button>
              <button
                type="button"
                onClick={() => onOpenCaseStudy('dac-expert-system')}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black transition-colors"
              >
                Open DACexpertsys
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </motion.article>
  );
};

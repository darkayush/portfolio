import React from 'react';
import { FadeIn } from './FadeIn';
import { Trophy, Award, ShieldAlert, Terminal, CheckCircle2 } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: "Smart India Hackathon",
    role: "Leadership Team Coordinator",
    desc: "Coordinated development tracks and led team workflows for national-level software development solutions.",
    badge: "SIH Leader",
    color: "text-amber-400 border-amber-500/20 shadow-amber-500/5 bg-amber-500/5"
  },
  {
    icon: Award,
    title: "Volleyball Team Captain",
    role: "BML Munjal University Varsity Captain",
    desc: "Led the university volleyball team in regional championships, organizing game strategy and weekly drill operations.",
    badge: "Team Captain",
    color: "text-purple-400 border-purple-500/20 shadow-purple-500/5 bg-purple-500/5"
  },
  {
    icon: ShieldAlert,
    title: "Tata Cybersecurity Analyst",
    role: "Simulated Cyber Operations Cert",
    desc: "Completed simulated enterprise security analyses covering threat profiling, network log reviews, and secure code audits.",
    badge: "Simulation",
    color: "text-emerald-400 border-emerald-500/20 shadow-emerald-500/5 bg-emerald-500/5"
  },
  {
    icon: Terminal,
    title: "Accenture Technology",
    role: "Developer Sandbox Simulation",
    desc: "Participated in development tracks testing frontend interfaces, database design queries, and cloud deployment APIs.",
    badge: "100% Score",
    color: "text-cyan-400 border-cyan-500/20 shadow-cyan-500/5 bg-cyan-500/5"
  }
];

export const AchievementsSection: React.FC = () => {
  return (
    <section
      id="achievements"
      className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-24 w-full relative z-20"
    >
      <div className="max-w-5xl mx-auto flex flex-col">
        {/* Title */}
        <div className="mb-16 text-center">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase tracking-tight leading-none text-center"
              style={{ fontSize: 'clamp(3rem, 10vw, 120px)' }}
            >
              Milestones
            </h2>
          </FadeIn>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-left">
          {achievements.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <FadeIn
                key={idx}
                delay={0.1 + idx * 0.1}
                y={30}
                className={`glass-card rounded-[32px] p-6 hover-tilt transition-all duration-300 border border-white/5 hover:border-purple-500/20 flex flex-col justify-between h-full`}
              >
                {/* Upper block */}
                <div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    {/* Circle icon */}
                    <div className="p-3 bg-white/[0.03] rounded-2xl border border-white/5 flex items-center justify-center shrink-0">
                      <IconComponent className="w-6 h-6 text-purple-400" />
                    </div>
                    {/* Badge */}
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-purple-500/10 text-purple-400 border border-purple-500/20 px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-[#D7E2EA]">
                    {item.title}
                  </h3>
                  <span className="text-purple-400/80 font-mono text-xs block mt-1">
                    // {item.role}
                  </span>
                  
                  <p className="text-sm text-[#D7E2EA]/50 font-light mt-4 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom status verify */}
                <div className="flex items-center gap-1.5 mt-6 pt-4 border-t border-white/5 text-[10px] text-purple-400/40 uppercase font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>VERIFIED RECORD</span>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default AchievementsSection;

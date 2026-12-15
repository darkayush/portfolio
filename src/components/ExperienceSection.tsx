import React from 'react';
import { FadeIn } from './FadeIn';
import { Calendar, MapPin, Award, BookOpen } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="services" // keeps capability/navbar scrolling aligned if referencing services, or we can use the proper id in App
      className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-24 w-full relative z-20"
    >
      <div className="max-w-4xl mx-auto flex flex-col">
        {/* Title */}
        <div className="mb-16 text-center">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase tracking-tight leading-none text-center"
              style={{ fontSize: 'clamp(3rem, 10vw, 120px)' }}
            >
              Experience & Education
            </h2>
          </FadeIn>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-purple-500/20 ml-4 sm:ml-8 py-4 flex flex-col gap-12 text-left">
          
          {/* Node 1: Internship */}
          <div className="relative w-full pl-8 sm:pl-12">
            {/* Timeline Node Ring */}
            <div className="absolute left-0 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#0C0C0C] animate-ping" />
            <div className="absolute left-0 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#0C0C0C] z-10" />

            <FadeIn delay={0.15} y={30} className="w-full">
              <div className="glass-card rounded-[32px] p-6 sm:p-8 hover-tilt hover:border-purple-500/30 transition-all duration-300 shadow-[0_0_30px_rgba(182,0,168,0.02)]">
                {/* Header Info */}
                <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                  <div>
                    <span className="text-purple-400 font-bold uppercase tracking-wider text-xs sm:text-sm">
                      Frontend Developer Intern
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black uppercase mt-1 text-[#D7E2EA]">
                      Kalolwala & Associates Pvt. Ltd.
                    </h3>
                  </div>

                  <div className="flex flex-col text-xs sm:text-sm text-[#D7E2EA]/50 font-mono gap-1 text-left sm:text-right">
                    <span className="flex items-center sm:justify-end gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-purple-400/80" />
                      June 2025 – November 2025
                    </span>
                    <span className="flex items-center sm:justify-end gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-purple-400/80" />
                      Kolkata/Gurugram, India
                    </span>
                  </div>
                </div>

                {/* Responsibilities list */}
                <div className="flex flex-col gap-4 text-sm sm:text-base text-[#D7E2EA]/80 font-light">
                  <div className="flex gap-3 items-start">
                    <div className="p-1 bg-purple-500/10 rounded-lg border border-purple-500/20 mt-1">
                      <Award className="w-3.5 h-3.5 text-purple-400" />
                    </div>
                    <p>
                      Built and shipped React-based corporate microsites with clean, semantic code and fluid loading states.
                    </p>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="p-1 bg-purple-500/10 rounded-lg border border-purple-500/20 mt-1">
                      <Award className="w-3.5 h-3.5 text-purple-400" />
                    </div>
                    <p>
                      Maintained high-traffic production websites, resolving bugs and implementing feature requests.
                    </p>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="p-1 bg-purple-500/10 rounded-lg border border-purple-500/20 mt-1">
                      <Award className="w-3.5 h-3.5 text-purple-400" />
                    </div>
                    <p>
                      Integrated GSAP and Framer Motion effects to build immersive, animation-heavy marketing landers.
                    </p>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="p-1 bg-purple-500/10 rounded-lg border border-purple-500/20 mt-1">
                      <Award className="w-3.5 h-3.5 text-purple-400" />
                    </div>
                    <p>
                      Refactored legacy UI components to optimize page responsiveness, load times, and layout shifts.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Node 2: Education */}
          <div className="relative w-full pl-8 sm:pl-12">
            {/* Timeline Node Ring */}
            <div className="absolute left-0 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-500 border-4 border-[#0C0C0C] z-10" />

            <FadeIn delay={0.25} y={30} className="w-full">
              <div className="glass-card rounded-[32px] p-6 sm:p-8 hover-tilt hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.02)]">
                {/* Header Info */}
                <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                  <div>
                    <span className="text-cyan-400 font-bold uppercase tracking-wider text-xs sm:text-sm">
                      B.Tech in Computer Science
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black uppercase mt-1 text-[#D7E2EA]">
                      BML Munjal University
                    </h3>
                  </div>

                  <div className="flex flex-col text-xs sm:text-sm text-[#D7E2EA]/50 font-mono gap-1 text-left sm:text-right">
                    <span className="flex items-center sm:justify-end gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400/80" />
                      2023 – 2027
                    </span>
                    <span className="flex items-center sm:justify-end gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400/80" />
                      Gurugram, India
                    </span>
                  </div>
                </div>

                {/* Academic Highlights */}
                <div className="flex flex-col gap-4 text-sm sm:text-base text-[#D7E2EA]/80 font-light">
                  <div className="flex gap-3 items-start">
                    <div className="p-1 bg-cyan-500/10 rounded-lg border border-cyan-500/20 mt-1">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <p>
                      Specializing in Core Computer Science: Data Structures, Analysis of Algorithms, Database Management Systems, and Web Engineering.
                    </p>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="p-1 bg-cyan-500/10 rounded-lg border border-cyan-500/20 mt-1">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <p>
                      Applying full stack frameworks (MERN stack, Firebase) and security concepts (AES-256 encryption, access control) in academic engineering labs.
                    </p>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="p-1 bg-cyan-500/10 rounded-lg border border-cyan-500/20 mt-1">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <p>
                      Engaging actively in campus leadership and collaborative hackathons (SIH developer team captaincy, athletic sports coordinator).
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};
export default ExperienceSection;

import React from 'react';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';

const stats = [
  { value: "3+", label: "Years Learning" },
  { value: "20+", label: "Projects Completed" },
  { value: "600+", label: "Git Commits" }
];

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React.js", "JavaScript", "GSAP", "Framer Motion", "Tailwind CSS"]
  },
  {
    title: "Backend & DB",
    skills: ["Node.js", "Express.js", "MongoDB", "Firebase", "REST APIs"]
  },
  {
    title: "Languages & Core",
    skills: ["Java", "C++", "AWS S3", "Blockchain Basics", "AES-256 Encryption"]
  }
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-24 bg-[#0C0C0C] w-full overflow-hidden"
    >
      {/* Decorative Floating 3D Corner Items */}
      {/* Top-left: Moon icon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 select-none pointer-events-none opacity-40">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="Moon decor"
            className="w-[100px] sm:w-[130px] md:w-[160px] h-auto"
          />
        </FadeIn>
      </div>

      {/* Bottom-left: 3D object */}
      <div className="absolute bottom-[6%] left-[2%] sm:left-[4%] md:left-[6%] z-0 select-none pointer-events-none opacity-40">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="3D object decor"
            className="w-[80px] sm:w-[110px] md:w-[140px] h-auto"
          />
        </FadeIn>
      </div>

      {/* Top-right: Lego icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 select-none pointer-events-none opacity-40">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="Lego decor"
            className="w-[100px] sm:w-[130px] md:w-[160px] h-auto"
          />
        </FadeIn>
      </div>

      {/* Bottom-right: 3D group */}
      <div className="absolute bottom-[6%] right-[2%] sm:right-[4%] md:right-[6%] z-0 select-none pointer-events-none opacity-40">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="3D group decor"
            className="w-[100px] sm:w-[130px] md:w-[170px] h-auto"
          />
        </FadeIn>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl w-full">
        {/* Title */}
        <div className="mb-10 sm:mb-12">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 10vw, 120px)' }}
            >
              About me
            </h2>
          </FadeIn>
        </div>

        {/* Scroll-revealing Paragraph */}
        <div className="mb-12 sm:mb-16 px-4">
          <AnimatedText
            text="I’m Ayush Sharma, a Computer Science student and full stack developer passionate about building immersive digital experiences, scalable backend systems, and secure modern applications. From React interfaces to secure Node.js architectures, I love transforming ideas into systems that are both visually engaging and technically strong."
            className="text-[#D7E2EA] font-medium leading-relaxed text-center"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.3rem)' }}
          />
        </div>

        {/* Developer Stats Grid */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-xl mb-12 sm:mb-16 px-4">
          {stats.map((stat, idx) => (
            <FadeIn key={idx} delay={0.1 + idx * 0.1} y={20} className="flex flex-col items-center border border-white/5 bg-white/[0.02] p-4 rounded-2xl backdrop-blur">
              <span className="hero-heading font-black text-2xl sm:text-4xl md:text-5xl leading-none">
                {stat.value}
              </span>
              <span className="text-[#D7E2EA]/50 text-[10px] sm:text-xs md:text-sm font-medium uppercase tracking-wider mt-2">
                {stat.label}
              </span>
            </FadeIn>
          ))}
        </div>

        {/* Dynamic Skill Pills */}
        <div className="w-full max-w-2xl flex flex-col gap-6 mb-12 sm:mb-16 px-4 text-left">
          {skillCategories.map((category, catIdx) => (
            <FadeIn key={catIdx} delay={0.2 + catIdx * 0.1} y={25} className="flex flex-col gap-2">
              <h3 className="text-purple-400 font-bold uppercase tracking-wider text-xs sm:text-sm">
                // {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="glass-card px-3.5 py-1.5 rounded-full text-xs sm:text-sm text-[#D7E2EA]/85 hover:text-white hover:border-purple-500/30 transition-all duration-300 hover:shadow-[0_0_12px_rgba(182,0,168,0.15)] hover:scale-105 select-none hover-tilt cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Contact CTA */}
        <FadeIn delay={0.4} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

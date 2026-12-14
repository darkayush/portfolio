import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

const subtitles = [
  "Full Stack Developer",
  "Frontend Engineer",
  "Cybersecurity",
  "Blockchain Developer"
];

export const HeroSection: React.FC = () => {
  const [subIdx, setSubIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSubIdx((prev) => (prev + 1) % subtitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex flex-col justify-between overflow-hidden bg-[#0C0C0C] w-full">
      {/* Background visual depth */}
      <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Navbar */}
      <FadeIn
        delay={0}
        y={-20}
        as="nav"
        className="w-full flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-30"
      >
        <button
          onClick={() => handleScroll('about')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
        >
          About
        </button>
        <button
          onClick={() => handleScroll('services')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
        >
          Capabilities
        </button>
        <button
          onClick={() => handleScroll('projects')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
        >
          Projects
        </button>
        <button
          onClick={() => handleScroll('contact')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
        >
          Contact
        </button>
      </FadeIn>



      {/* Hero Heading & Subtitles */}
      <div className="flex-grow flex flex-col items-center justify-center relative z-0 mt-12 sm:mt-0">
        <div className="w-full overflow-hidden text-center mt-6 sm:mt-4 md:-mt-5">
          <FadeIn
            delay={0.15}
            y={40}
            as="h1"
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[13.5vw] sm:text-[14vw] md:text-[15vw] lg:text-[15.5vw] select-none"
          >
            HI, I&apos;M AYUSH
          </FadeIn>
        </div>

        {/* Animated Subtitle Rotation */}
        <div className="h-20 overflow-hidden mt-3 sm:mt-5 z-20 flex justify-center items-center">
          <FadeIn delay={0.25} y={20}>
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center">
              <span className="text-[#D7E2EA]/50 font-medium tracking-widest uppercase text-xs sm:text-sm md:text-base">
                Ayush Sharma &bull;
              </span>
              <div className="h-12 relative overflow-hidden flex items-center justify-center px-2 min-w-[210px] sm:min-w-[260px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={subIdx}
                    initial={{ y: 22, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -22, opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute font-black tracking-widest uppercase text-xs sm:text-sm md:text-base text-purple-400 bg-purple-500/10 px-3  rounded-full border border-purple-500/20"
                  >
                    {subtitles[subIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20 relative">
        {/* Left description */}
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[200px] sm:max-w-[320px] md:max-w-[420px] lg:max-w-[500px]"
            style={{ fontSize: 'clamp(0.68rem, 1.2vw, 1.15rem)' }}
          >
            I’m Ayush Sharma, a Computer Science student & full stack developer passionate about building immersive digital experiences, scalable backend systems, & secure applications.
          </p>
        </FadeIn>

        {/* Right Button */}
        <FadeIn delay={0.5} y={20} className="flex items-center gap-3">
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

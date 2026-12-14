import React, { useEffect, useRef } from 'react';

const techs = [
  "React", "Node.js", "MongoDB", "Firebase", "GSAP", 
  "Framer Motion", "AWS", "Express", "Ethereum", "JavaScript"
];

export const TechMarquee: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !row1Ref.current || !row2Ref.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.25;

      // Base shift to keep text centered on screen initially
      const baseShiftRow1 = -1600;
      const baseShiftRow2 = -1600;

      const translateX1 = baseShiftRow1 + offset;
      const translateX2 = baseShiftRow2 - offset;

      row1Ref.current.style.transform = `translate3d(${translateX1}px, 0, 0)`;
      row2Ref.current.style.transform = `translate3d(${translateX2}px, 0, 0)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Multiplied lists to support seamless infinite loops
  const row1List = [...techs, ...techs, ...techs, ...techs, ...techs];
  const row2List = [...techs].reverse().concat([...techs].reverse()).concat([...techs].reverse()).concat([...techs].reverse()).concat([...techs].reverse());

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] py-8 sm:py-12 border-y border-white/5 overflow-hidden flex flex-col gap-4 sm:gap-6 w-full relative z-20"
    >
      {/* Row 1 */}
      <div className="w-full overflow-hidden whitespace-nowrap">
        <div
          ref={row1Ref}
          className="flex gap-16 text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-widest text-[#D7E2EA]/10 select-none will-change-transform"
        >
          {row1List.map((item, idx) => (
            <span key={`row1-t-${idx}`} className="flex items-center gap-16">
              <span className="hover:text-purple-400/35 transition-colors duration-300 cursor-default">
                {item}
              </span>
              <span className="text-purple-500/20 font-light">&bull;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Row 2 */}
      <div className="w-full overflow-hidden whitespace-nowrap">
        <div
          ref={row2Ref}
          className="flex gap-16 text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-widest text-[#D7E2EA]/10 select-none will-change-transform"
        >
          {row2List.map((item, idx) => (
            <span key={`row2-t-${idx}`} className="flex items-center gap-16">
              <span className="hover:text-cyan-400/35 transition-colors duration-300 cursor-default">
                {item}
              </span>
              <span className="text-cyan-500/20 font-light">&bull;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
export default TechMarquee;

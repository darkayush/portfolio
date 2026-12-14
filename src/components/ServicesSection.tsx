import React from 'react';
import { FadeIn } from './FadeIn';

const servicesData = [
  {
    num: "01",
    name: "Frontend Development",
    desc: "Modern responsive interfaces using React, GSAP, and Framer Motion."
  },
  {
    num: "02",
    name: "Backend Development",
    desc: "Scalable APIs and server-side systems using Node.js and Express."
  },
  {
    num: "03",
    name: "Full Stack Applications",
    desc: "Complete production-ready applications with frontend, backend, and database integration."
  },
  {
    num: "04",
    name: "UI/UX Engineering",
    desc: "Premium user experiences with animations, interactions, and modern layouts."
  },
  {
    num: "05",
    name: "Security & Cloud",
    desc: "Authentication systems, encrypted storage, Firebase, AWS S3, and secure workflows."
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full relative z-10"
    >
      <div className="max-w-5xl mx-auto flex flex-col">
        {/* Heading */}
        <h2
          className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 text-[#0C0C0C] tracking-tight leading-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Capabilities
        </h2>

        {/* Capabilities Vertical List */}
        <div className="flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {servicesData.map((item, i) => (
            <FadeIn
              key={item.num}
              delay={i * 0.1}
              y={30}
              className="flex items-center gap-6 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)] w-full text-left"
            >
              {/* Left Side: Number */}
              <div
                className="font-black text-[#0C0C0C] leading-none shrink-0 min-w-[60px] sm:min-w-[110px] md:min-w-[140px]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {item.num}
              </div>

              {/* Right Side: Stacked Name + Description */}
              <div className="flex flex-col gap-2">
                <h3
                  className="font-medium uppercase text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ServicesSection;

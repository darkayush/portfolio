import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ProjectCard } from './ProjectCard';
import { FadeIn } from './FadeIn';

const projectsData = [
  {
    num: "01",
    category: "Security / Cloud",
    name: "NexVault",
    desc: "Blockchain-assisted cloud storage system using AWS S3, Ethereum, Node.js, and AES-256 encryption.",
    githubUrl: "https://nexvault.up.railway.app"
  },
  {
    num: "02",
    category: "Admin Dashboard",
    name: "DAC Portal",
    desc: "Disciplinary Action Committee management system for wardens and administrators with role-based workflows and complaint tracking.",
    githubUrl: "https://github.com/darkayush"
  },
  {
    num: "03",
    category: "Full Stack Platform",
    name: "PlaceComm",
    desc: "Placement management platform connecting students and recruiters with application tracking and company management.",
    githubUrl: "https://github.com/darkayush"
  },
  {
    num: "04",
    category: "Mobile Application",
    name: "LitHub",
    desc: "Android-based library management application with Firebase integration and real-time sync.",
    githubUrl: "https://github.com/darkayush"
  }
];

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [translationLimit, setTranslationLimit] = useState(0);

  // Track the vertical scroll progress of the entire multi-viewport section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
  });

  // Calculate translation limit in pixels at runtime (total width of content minus viewport width)
  useEffect(() => {
    if (!scrollRef.current) return;
    const updateLimit = () => {
      const scrollWidth = scrollRef.current!.scrollWidth;
      const viewportWidth = window.innerWidth;
      // Leave a padding buffer at the end so the last card aligns beautifully
      setTranslationLimit(Math.max(0, scrollWidth - viewportWidth));
    };

    // Delay calculation slightly to ensure CSS layouts and rendering are fully computed
    const timeout = setTimeout(updateLimit, 100);

    window.addEventListener('resize', updateLimit);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', updateLimit);
    };
  }, []);

  // Map scroll progress (0 to 1) to horizontal translation (0 to -translationLimit px)
  const x = useTransform(scrollYProgress, [0, 1], [0, -translationLimit]);

  return (
    <div
      ref={sectionRef}
      id="projects"
      className="relative h-[300vh] bg-[#0C0C0C] text-[#D7E2EA] w-full"
    >
      {/* Sticky pinning viewport */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden py-12">
        
        {/* Left-aligned cinematic header */}
        <div className="w-full px-6 sm:px-10 md:px-16 pt-4">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase tracking-tight leading-none"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            >
              Projects
            </h2>
          </FadeIn>
        </div>

        {/* Horizontal track containing all project cards */}
        <div className="flex-grow flex items-center justify-start overflow-hidden w-full my-6">
          <motion.div
            ref={scrollRef}
            style={{ x }}
            className="flex gap-6 sm:gap-8 md:gap-12 px-6 sm:px-10 md:px-16 w-max"
          >
            {projectsData.map((project, index) => (
              <div
                key={project.num}
                className="w-[85vw] sm:w-[75vw] md:w-[68vw] max-w-[960px] h-[58vh] sm:h-[62vh] md:h-[65vh] flex-shrink-0"
              >
                <ProjectCard
                  project={project}
                  index={index}
                  totalCards={projectsData.length}
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Tiny scroll indicator bar at bottom */}
        <div className="w-full px-6 sm:px-10 md:px-16 pb-4">
          <div className="w-full h-[1px] bg-white/10 relative">
            <motion.div 
              style={{ scaleX: scrollYProgress }} 
              className="absolute left-0 top-0 h-full w-full bg-purple-500 origin-left"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectsSection;

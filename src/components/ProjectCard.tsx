import React from 'react';
import { LiveProjectButton } from './LiveProjectButton';
import {
  NexVaultLeftTop, NexVaultLeftBottom, NexVaultMockup,
  DacPortalLeftTop, DacPortalLeftBottom, DacPortalMockup,
  PlaceCommLeftTop, PlaceCommLeftBottom, PlaceCommMockup,
  LitHubLeftTop, LitHubLeftBottom, LitHubMockup
} from './ProjectMockups';

interface Project {
  num: string;
  category: string;
  name: string;
  desc: string;
  githubUrl?: string;
}

interface CardProps {
  project: Project;
  index: number;
  totalCards: number;
}

export const ProjectCard: React.FC<CardProps> = ({ project }) => {
  // Conditional rendering helper for mockup panels
  const renderLeftTop = (num: string) => {
    switch (num) {
      case '01': return <NexVaultLeftTop />;
      case '02': return <DacPortalLeftTop />;
      case '03': return <PlaceCommLeftTop />;
      case '04': return <LitHubLeftTop />;
      default: return null;
    }
  };

  const renderLeftBottom = (num: string) => {
    switch (num) {
      case '01': return <NexVaultLeftBottom />;
      case '02': return <DacPortalLeftBottom />;
      case '03': return <PlaceCommLeftBottom />;
      case '04': return <LitHubLeftBottom />;
      default: return null;
    }
  };

  const renderRight = (num: string) => {
    switch (num) {
      case '01': return <NexVaultMockup />;
      case '02': return <DacPortalMockup />;
      case '03': return <PlaceCommMockup />;
      case '04': return <LitHubMockup />;
      default: return null;
    }
  };

  const handleOpenProject = () => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank');
    }
  };

  return (
    <div className="w-full h-full rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-[#D7E2EA]/10 bg-[#121212]/30 backdrop-blur-xl p-4 sm:p-5 md:p-6 lg:p-8 flex flex-col justify-between hover:border-purple-500/35 transition-all duration-300 group/card relative z-10">
      {/* Top Info Row */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-4 sm:mb-5 md:mb-6 w-full">
        {/* Left Info: Number & Details */}
        <div className="flex items-center gap-3 sm:gap-5 md:gap-6 text-left">
          <span className="hero-heading font-black leading-none text-xl sm:text-3xl md:text-4xl lg:text-5xl select-none group-hover/card:text-purple-400 transition-colors duration-300">
            {project.num}
          </span>
          <div className="flex flex-col max-w-[180px] sm:max-w-[280px] md:max-w-md lg:max-w-xl">
            <span className="text-[#D7E2EA]/45 font-light uppercase tracking-wider text-[8px] sm:text-[10px]">
              {project.category}
            </span>
            <h3 className="text-[#D7E2EA] font-bold uppercase text-xs sm:text-base md:text-lg lg:text-xl mt-0.5">
              {project.name}
            </h3>
            <p className="text-[#D7E2EA]/70 font-light text-[8px] sm:text-[10px] md:text-xs lg:text-sm mt-1 sm:mt-1.5 max-w-sm sm:max-w-md leading-relaxed hidden xs:block">
              {project.desc}
            </p>
          </div>
        </div>
        
        {/* Right Live Button */}
        <LiveProjectButton onClick={handleOpenProject} />
      </div>

      {/* Bottom Row - 2 Column HTML Mockup Grid */}
      <div className="grid grid-cols-10 gap-2 sm:gap-3 w-full flex-grow overflow-hidden">
        {/* Left Column (40% width -> 4 cols) */}
        <div className="col-span-4 flex flex-col gap-2 sm:gap-3 h-full justify-between overflow-hidden">
          <div className="w-full rounded-[14px] sm:rounded-[20px] md:rounded-[26px] overflow-hidden" style={{ height: 'clamp(70px, 10vw, 140px)' }}>
            {renderLeftTop(project.num)}
          </div>
          <div className="w-full rounded-[14px] sm:rounded-[20px] md:rounded-[26px] overflow-hidden flex-grow">
            {renderLeftBottom(project.num)}
          </div>
        </div>

        {/* Right Column (60% width -> 6 cols) */}
        <div className="col-span-6 h-full flex rounded-[14px] sm:rounded-[20px] md:rounded-[26px] overflow-hidden">
          {renderRight(project.num)}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

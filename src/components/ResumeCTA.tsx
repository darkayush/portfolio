import React from 'react';
import { FadeIn } from './FadeIn';
import { Download, Github, Linkedin, Mail, FileText } from 'lucide-react';

export const ResumeCTA: React.FC = () => {
  const links = {
    portfolio: "https://docs.google.com/document/d/1Ytj4S4zBwBRA-9tnNkmhKAaihPDTpQrxd8tEqZGOD60/edit?usp=sharing",
    playbook: "https://docs.google.com/document/d/1ciZLjhM9N8QQamODG5mR6tJedJzxv4Yt_A5aokIExtE/edit?usp=sharing",
    blueprint: "https://docs.google.com/document/d/1RMV9CvbAXjQNejSH8zh3WuU-E_LmiiaJcMvoRN8AjJg/edit?usp=sharing",
    github: "https://github.com/darkayush",
    linkedin: "https://www.linkedin.com/in/ayush-sharma-58666928a/",
    email: "mailto:ayusharma4321@gmail.com?subject=Project%20Inquiry"
  };

  const handleOpenDoc = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <section
      id="resume-cta"
      className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-16 w-full relative z-20"
    >
      <div className="max-w-4xl mx-auto">
        <FadeIn delay={0.15} y={30}>
          <div className="glass-card rounded-[40px] sm:rounded-[50px] p-8 sm:p-12 text-center flex flex-col items-center gap-6 border border-white/5 shadow-[0_0_50px_rgba(182,0,168,0.03)]">
            {/* Tagline */}
            <span className="text-purple-400 font-bold uppercase tracking-widest text-xs">
              // Blueprint Dossier
            </span>

            {/* Title */}
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#D7E2EA] max-w-xl">
              Access credentials & source systems
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#D7E2EA]/50 font-light max-w-lg leading-relaxed mb-4">
              Review my technical resume blueprint, check the engineering playbook, inspect project specifications, or audit repository servers.
            </p>

            {/* Buttons Row */}
            <div className="flex flex-wrap justify-center items-center gap-4 w-full">
              {/* Portfolio Resume - Gradient Button */}
              <button
                onClick={() => handleOpenDoc(links.portfolio)}
                className="rounded-full text-white font-medium uppercase tracking-widest px-8 py-3.5 text-xs sm:text-sm flex items-center gap-2 active:scale-95 transition-transform"
                style={{
                  background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                  boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
                  outline: '2px solid white',
                  outlineOffset: '-3.3px',
                }}
              >
                <Download className="w-4 h-4" />
                Resume Dossier
              </button>

              {/* Engineering Playbook - Outline */}
              <button
                onClick={() => handleOpenDoc(links.playbook)}
                className="rounded-full border-2 border-[#D7E2EA]/85 text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs flex items-center gap-2 hover:bg-[#D7E2EA]/10 transition-colors duration-200 active:scale-95"
              >
                <FileText className="w-4 h-4 text-purple-400" />
                Playbook
              </button>

              {/* Change Blueprint - Outline */}
              <button
                onClick={() => handleOpenDoc(links.blueprint)}
                className="rounded-full border-2 border-[#D7E2EA]/85 text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs flex items-center gap-2 hover:bg-[#D7E2EA]/10 transition-colors duration-200 active:scale-95"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                Blueprint
              </button>

              {/* GitHub - Outline */}
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-[#D7E2EA]/85 text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs flex items-center gap-2 hover:bg-[#D7E2EA]/10 transition-colors duration-200 active:scale-95"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>

              {/* LinkedIn - Outline */}
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-[#D7E2EA]/85 text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs flex items-center gap-2 hover:bg-[#D7E2EA]/10 transition-colors duration-200 active:scale-95"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>

              {/* Contact Mail - Outline */}
              <a
                href={links.email}
                className="rounded-full border-2 border-[#D7E2EA]/85 text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs flex items-center gap-2 hover:bg-[#D7E2EA]/10 transition-colors duration-200 active:scale-95"
              >
                <Mail className="w-4 h-4" />
                Contact
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
export default ResumeCTA;

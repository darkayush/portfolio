import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { Github, Linkedin, Twitter, Mail, Copy, Check } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = "ayusharma4321@gmail.com";
  const phone = "+91 63964 91906";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section
      id="contact"
      className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 pt-24 pb-16 w-full relative z-20"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* Availability Pulse Badge */}
        <FadeIn delay={0.1} y={20} className="mb-8">
          <div className="glass-card py-1.5 px-4 rounded-full flex items-center gap-2.5 text-xs text-emerald-400 font-mono border border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.08)] select-none">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Open to internships, freelance work, and collaborations.</span>
          </div>
        </FadeIn>

        {/* Heading */}
        <FadeIn delay={0.2} y={30} className="mb-12">
          <h2
            className="hero-heading font-black uppercase tracking-tight leading-none text-center max-w-2xl"
            style={{ fontSize: 'clamp(2rem, 7vw, 75px)' }}
          >
            Let&apos;s build something impactful together.
          </h2>
        </FadeIn>

        {/* Interactive Copy Email & Contact Info */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl mb-16 justify-center">
          {/* Email Copy Card */}
          <FadeIn delay={0.3} y={35} className="w-full max-w-md">
            <button
              onClick={handleCopyEmail}
              className="w-full glass-card p-4 rounded-3xl flex justify-between items-center group border border-white/5 hover:border-purple-500/20 transition-all duration-300 shadow-[0_0_30px_rgba(182,0,168,0.01)]"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-purple-500/10 rounded-2xl border border-purple-500/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex flex-col text-left font-mono">
                  <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-wider">// Send Transmission</span>
                  <span className="text-xs sm:text-sm font-bold text-[#D7E2EA] group-hover:text-purple-400 transition-colors duration-200">
                    {emailAddress}
                  </span>
                </div>
              </div>

              {/* Copy Action Icon */}
              <div className="p-2 bg-white/[0.03] group-hover:bg-purple-500/10 rounded-xl border border-white/5 group-hover:border-purple-500/20 flex items-center justify-center transition-all duration-200">
                {copied ? (
                  <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-bold">
                    <Check className="w-4 h-4" />
                    <span>COPIED</span>
                  </div>
                ) : (
                  <Copy className="w-4 h-4 text-[#D7E2EA]/40 group-hover:text-purple-400" />
                )}
              </div>
            </button>
          </FadeIn>

          {/* Phone Card */}
          <FadeIn delay={0.35} y={35} className="w-full max-w-xs">
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="w-full glass-card p-4 rounded-3xl flex justify-start items-center gap-3 border border-white/5 hover:border-cyan-500/20 transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.01)] group"
            >
              <div className="p-2.5 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="flex flex-col text-left font-mono">
                <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-wider">// Call Directly</span>
                <span className="text-xs sm:text-sm font-bold text-[#D7E2EA] group-hover:text-cyan-400 transition-colors duration-200">
                  {phone}
                </span>
              </div>
            </a>
          </FadeIn>
        </div>

        {/* Social Icons Row */}
        <FadeIn delay={0.4} y={20} className="w-full flex justify-center gap-6 mb-16">
          <a
            href="https://github.com/darkayush"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl text-[#D7E2EA]/50 hover:text-purple-400 hover:border-purple-500/20 hover:scale-110 active:scale-95 transition-all duration-200"
            title="GitHub"
          >
            <Github className="w-5 h-5 sm:w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/ayush-sharma-58666928a/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl text-[#D7E2EA]/50 hover:text-purple-400 hover:border-purple-500/20 hover:scale-110 active:scale-95 transition-all duration-200"
            title="LinkedIn"
          >
            <Linkedin className="w-5 h-5 sm:w-6" />
          </a>
          <a
            href="https://x.com/ayushsh27656863?s=11h" // kept placeholder Twitter or let's point to Twitter home or mock
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl text-[#D7E2EA]/50 hover:text-purple-400 hover:border-purple-500/20 hover:scale-110 active:scale-95 transition-all duration-200"
            title="Twitter / X"
          >
            <Twitter className="w-5 h-5 sm:w-6" />
          </a>
        </FadeIn>

        {/* Footer */}
        <div className="w-full border-t border-white/5 pt-8 text-[11px] text-[#D7E2EA]/30 font-mono flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>© 2026 Ayush Sharma — Engineered with creativity and code.</span>
          <span>SECURE. SCALABLE. CINEMATIC.</span>
        </div>
      </div>
    </section>
  );
};
export default ContactSection;

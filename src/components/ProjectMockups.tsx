import React, { useState, useEffect } from 'react';
import { Shield, Lock, Cpu, Server, FileText, CheckCircle2, AlertTriangle, Users, BookOpen, RefreshCw, BarChart2, Briefcase } from 'lucide-react';

// ==========================================
// 1. NEXVAULT MOCKUPS (Security & Cloud)
// ==========================================

export const NexVaultMockup: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  
  useEffect(() => {
    const defaultLogs = [
      "[SYS] AWS S3 bucket initialized: secure-vault-prod",
      "[SYS] Blockchain sync established on Ethereum mainnet",
      "[AES] Key generation complete. Key length: 256-bit",
      "[SEC] AES-256 encrypting user file: confidential_resume.pdf",
      "[SEC] Cyphertext block: 8f2b7a9e1d5c3f... verification hash matched",
      "[SYS] AWS storage upload successful. Transaction hash: 0x7f23a...e89b",
    ];
    
    let index = 0;
    setLogs([defaultLogs[0]]);
    const interval = setInterval(() => {
      index = (index + 1) % defaultLogs.length;
      setLogs(prev => {
        const next = [...prev, defaultLogs[index]];
        if (next.length > 5) next.shift(); // Keep last 5 lines
        return next;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col justify-between font-mono text-left text-xs bg-black/60 p-4 border border-emerald-500/20 rounded-[28px] sm:rounded-[36px] md:rounded-[48px] overflow-hidden text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.05)]">
      {/* Top Header */}
      <div className="flex justify-between items-center border-b border-emerald-500/20 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="font-bold tracking-widest text-[10px] sm:text-xs">NEXVAULT SECURE SHELL</span>
        </div>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
          <div className="w-2 h-2 rounded-full bg-emerald-500/20" />
        </div>
      </div>

      {/* Terminal Content */}
      <div className="flex-grow flex flex-col gap-1.5 overflow-hidden">
        {logs.map((log, idx) => (
          <div key={idx} className="opacity-95 leading-relaxed text-[9px] sm:text-[11px] whitespace-pre-wrap">
            {log}
          </div>
        ))}
      </div>

      {/* Footer System Status */}
      <div className="flex justify-between items-center border-t border-emerald-500/20 pt-2 mt-3 text-[9px] sm:text-[10px] text-emerald-500/60">
        <span>ENCRYPTION: AES-GCM</span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          LEDGER NODE: CONNECTED
        </span>
      </div>
    </div>
  );
};

export const NexVaultLeftTop: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-emerald-950/20 border border-emerald-500/10 p-4 rounded-[28px] sm:rounded-[36px] text-center gap-2 shadow-[inset_0_0_15px_rgba(16,185,129,0.02)]">
      <div className="p-3 bg-emerald-500/10 rounded-full border border-emerald-500/20">
        <Lock className="w-6 h-6 text-emerald-400 animate-bounce" />
      </div>
      <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px] sm:text-xs">AES-256 Standard</span>
      <span className="text-xs text-[#D7E2EA]/50 font-light max-w-[150px]">Cryptographic file locking before storage.</span>
    </div>
  );
};

export const NexVaultLeftBottom: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center bg-black/40 border border-emerald-500/10 p-4 rounded-[28px] sm:rounded-[36px] text-left gap-1">
      <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
        <Cpu className="w-4 h-4" />
        <span>S3 BUCKET MAP</span>
      </div>
      <div className="flex flex-col gap-1 mt-2 text-[10px] font-mono text-[#D7E2EA]/50">
        <div>Root: s3://nexvault-ledger-bucket</div>
        <div className="text-emerald-500/70">&bull; /encrypted-blocks (14.2 GB)</div>
        <div>&bull; /metadata-hashes (3.1 MB)</div>
        <div>&bull; /audit-logs (95 KB)</div>
      </div>
    </div>
  );
};

// ==========================================
// 2. DAC PORTAL MOCKUPS (Admin Dashboard)
// ==========================================

export const DacPortalMockup: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-between bg-black/60 p-4 border border-blue-500/20 rounded-[28px] sm:rounded-[36px] md:rounded-[48px] overflow-hidden text-left text-xs text-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.05)]">
      {/* Top Header bar */}
      <div className="flex justify-between items-center border-b border-blue-500/20 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Server className="w-4 h-4 text-blue-400" />
          <span className="font-bold tracking-widest text-[10px] sm:text-xs text-[#D7E2EA]">DAC ADMIN PORTAL</span>
        </div>
        <div className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded text-[9px] uppercase font-bold border border-blue-500/30">
          Warden Role
        </div>
      </div>

      {/* Body: Mock workflow cards */}
      <div className="flex-grow flex flex-col gap-2 overflow-hidden justify-center">
        <div className="bg-blue-950/20 border border-blue-500/20 p-2.5 rounded-xl flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            <div className="flex flex-col">
              <span className="text-[#D7E2EA] font-medium text-[10px] sm:text-xs">Case #892: Curfew Violation</span>
              <span className="text-[9px] text-[#D7E2EA]/40">Hostel Block C &bull; Room 304</span>
            </div>
          </div>
          <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold uppercase">
            In Review
          </span>
        </div>

        <div className="bg-blue-950/10 border border-blue-500/10 p-2.5 rounded-xl flex justify-between items-center">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <div className="flex flex-col">
              <span className="text-[#D7E2EA] font-medium text-[10px] sm:text-xs">Case #891: Noise Complaint</span>
              <span className="text-[9px] text-[#D7E2EA]/40">Hostel Block A &bull; Room 102</span>
            </div>
          </div>
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold uppercase">
            Resolved
          </span>
        </div>
      </div>

      {/* Footer bar */}
      <div className="flex justify-between items-center border-t border-blue-500/20 pt-2 mt-3 text-[9px] sm:text-[10px] text-blue-500/60 font-mono">
        <span>ACTIVE LOGS: 18</span>
        <span>ROLE-BASED FLOW: VALIDATED</span>
      </div>
    </div>
  );
};

export const DacPortalLeftTop: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-blue-950/20 border border-blue-500/10 p-4 rounded-[28px] sm:rounded-[36px] text-center gap-2 shadow-[inset_0_0_15px_rgba(59,130,246,0.02)]">
      <div className="p-3 bg-blue-500/10 rounded-full border border-blue-500/20">
        <AlertTriangle className="w-6 h-6 text-blue-400 animate-pulse" />
      </div>
      <span className="text-blue-400 font-bold uppercase tracking-wider text-[10px] sm:text-xs">Disciplinary Hub</span>
      <span className="text-xs text-[#D7E2EA]/50 font-light max-w-[150px]">Structured timelines for complaint reviews.</span>
    </div>
  );
};

export const DacPortalLeftBottom: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center bg-black/40 border border-blue-500/10 p-4 rounded-[28px] sm:rounded-[36px] text-left gap-2 font-mono">
      <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
        <Users className="w-4 h-4" />
        <span>ROLE HIERARCHY</span>
      </div>
      <div className="flex flex-col gap-1 text-[9px] text-[#D7E2EA]/50">
        <div className="flex justify-between"><span>Admin</span> <span className="text-blue-400 font-bold">Write/Review</span></div>
        <div className="flex justify-between"><span>Warden</span> <span className="text-blue-400/80">Log Cases</span></div>
        <div className="flex justify-between"><span>Student</span> <span className="text-blue-400/60">View Appeal</span></div>
      </div>
    </div>
  );
};

// ==========================================
// 3. PLACECOMM MOCKUPS (Placement Platform)
// ==========================================

export const PlaceCommMockup: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-between bg-black/60 p-4 border border-purple-500/20 rounded-[28px] sm:rounded-[36px] md:rounded-[48px] overflow-hidden text-left text-xs text-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.05)]">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-purple-500/20 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <BarChart2 className="w-4 h-4 text-purple-400" />
          <span className="font-bold tracking-widest text-[10px] sm:text-xs text-[#D7E2EA]">PLACECOMM PANEL</span>
        </div>
        <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30">
          94% Placed
        </span>
      </div>

      {/* Body: Applicant Table Mock */}
      <div className="flex-grow flex flex-col gap-2 overflow-hidden justify-center text-[10px]">
        <div className="border border-purple-500/10 rounded-lg overflow-hidden bg-black/20">
          {/* Header Row */}
          <div className="bg-purple-950/20 p-2 flex justify-between font-bold border-b border-purple-500/10 text-purple-300">
            <span className="w-1/3">Student</span>
            <span className="w-1/3">Company</span>
            <span className="w-1/3 text-right">Status</span>
          </div>
          {/* Rows */}
          <div className="p-2 flex justify-between border-b border-purple-500/5 text-[#D7E2EA]/85">
            <span className="w-1/3">Ayush K.</span>
            <span className="w-1/3">Microsoft</span>
            <span className="w-1/3 text-right text-emerald-400 font-medium">Selected</span>
          </div>
          <div className="p-2 flex justify-between text-[#D7E2EA]/80">
            <span className="w-1/3">Rohan S.</span>
            <span className="w-1/3">Google</span>
            <span className="w-1/3 text-right text-purple-400 font-medium">Interview</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center border-t border-purple-500/20 pt-2 mt-3 text-[9px] sm:text-[10px] text-purple-500/60 font-mono">
        <span>COMPANIES: 45+ ACTIVE</span>
        <span>RECRUITER ACCESS: ACTIVE</span>
      </div>
    </div>
  );
};

export const PlaceCommLeftTop: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-purple-950/20 border border-purple-500/10 p-4 rounded-[28px] sm:rounded-[36px] text-center gap-2 shadow-[inset_0_0_15px_rgba(168,85,247,0.02)]">
      <div className="p-3 bg-purple-500/10 rounded-full border border-purple-500/20">
        <Briefcase className="w-6 h-6 text-purple-400 animate-pulse" />
      </div>
      <span className="text-purple-400 font-bold uppercase tracking-wider text-[10px] sm:text-xs">Recruitment Hub</span>
      <span className="text-xs text-[#D7E2EA]/50 font-light max-w-[150px]">Student tracking & recruiter templates.</span>
    </div>
  );
};

export const PlaceCommLeftBottom: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center bg-black/40 border border-purple-500/10 p-4 rounded-[28px] sm:rounded-[36px] text-left gap-1">
      <div className="text-purple-400 font-bold text-xs flex items-center gap-1">
        <span>STATS SUMMARY</span>
      </div>
      <div className="text-[10px] text-[#D7E2EA]/50 font-mono flex flex-col gap-0.5 mt-1">
        <div>Highest Package: 42 LPA</div>
        <div>Median Package: 10 LPA</div>
        <div>Top Partner: AWS, Google</div>
      </div>
    </div>
  );
};

// ==========================================
// 4. LITHUB MOCKUPS (Mobile App)
// ==========================================

export const LitHubMockup: React.FC = () => {
  return (
    <div className="w-full h-full flex justify-center items-center bg-black/40 border border-cyan-500/10 rounded-[28px] sm:rounded-[36px] md:rounded-[48px] p-4 relative overflow-hidden shadow-[0_0_25px_rgba(6,182,212,0.03)]">
      {/* Mobile Shell Frame */}
      <div className="w-[140px] sm:w-[170px] h-[220px] sm:h-[260px] border-4 border-cyan-500/30 rounded-2xl bg-black/90 p-2 flex flex-col justify-between text-left font-sans shadow-lg shadow-cyan-500/10">
        {/* Mobile Header */}
        <div className="flex justify-between items-center border-b border-cyan-500/20 pb-1 text-[8px] sm:text-[9px] text-[#D7E2EA]">
          <span className="font-bold flex items-center gap-0.5">
            <BookOpen className="w-2.5 h-2.5 text-cyan-400" />
            LitHub Mobile
          </span>
          <div className="flex items-center gap-1">
            <RefreshCw className="w-2.5 h-2.5 text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="text-[7px] text-cyan-500/70">Sync</span>
          </div>
        </div>

        {/* Mobile Book List Mock */}
        <div className="flex-grow flex flex-col gap-1.5 justify-center py-2">
          {/* Card Book 1 */}
          <div className="bg-cyan-950/20 border border-cyan-500/20 p-1.5 rounded-lg flex justify-between items-center text-[7px] sm:text-[8px]">
            <div className="flex flex-col">
              <span className="text-[#D7E2EA] font-bold">Introduction to Cryptography</span>
              <span className="text-[#D7E2EA]/50 mt-0.5">ID: #B921 &bull; Due: June 4</span>
            </div>
            <span className="text-cyan-400 font-bold bg-cyan-500/10 px-1 py-0.5 rounded text-[6px]">Active</span>
          </div>

          {/* Card Book 2 */}
          <div className="bg-cyan-950/10 border border-cyan-500/10 p-1.5 rounded-lg flex justify-between items-center text-[7px] sm:text-[8px]">
            <div className="flex flex-col">
              <span className="text-[#D7E2EA] font-bold">Clean Code Patterns</span>
              <span className="text-[#D7E2EA]/50 mt-0.5">ID: #B104 &bull; Returned</span>
            </div>
            <span className="text-emerald-400 font-bold bg-emerald-500/10 px-1 py-0.5 rounded text-[6px]">Done</span>
          </div>
        </div>

        {/* Mobile Navbar */}
        <div className="flex justify-around items-center border-t border-cyan-500/20 pt-1 text-[7px] sm:text-[8px] text-cyan-500/50">
          <span className="text-cyan-400 font-bold">Home</span>
          <span>Search</span>
          <span>Profile</span>
        </div>
      </div>

      {/* Floating Firebase badge next to phone */}
      <div className="absolute top-[8%] right-[8%] glass-card py-1 px-2.5 rounded-full flex items-center gap-1 border border-cyan-500/20 shadow-md shadow-cyan-500/5 text-[9px] text-[#D7E2EA]">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span>Firebase Sync</span>
      </div>
    </div>
  );
};

export const LitHubLeftTop: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-cyan-950/20 border border-cyan-500/10 p-4 rounded-[28px] sm:rounded-[36px] text-center gap-2 shadow-[inset_0_0_15px_rgba(6,182,212,0.02)]">
      <div className="p-3 bg-cyan-500/10 rounded-full border border-cyan-500/20">
        <BookOpen className="w-6 h-6 text-cyan-400 animate-bounce" />
      </div>
      <span className="text-cyan-400 font-bold uppercase tracking-wider text-[10px] sm:text-xs">Android Library</span>
      <span className="text-xs text-[#D7E2EA]/50 font-light max-w-[150px]">Android cataloguing app with Firestore.</span>
    </div>
  );
};

export const LitHubLeftBottom: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center bg-black/40 border border-cyan-500/10 p-4 rounded-[28px] sm:rounded-[36px] text-left gap-1">
      <div className="text-cyan-400 font-bold text-xs flex items-center gap-1 font-mono">
        <span>FIREBASE DB NODE</span>
      </div>
      <div className="text-[10px] text-[#D7E2EA]/50 font-mono flex flex-col gap-0.5 mt-1">
        <div>/books-inventory/ (read-write)</div>
        <div>/issued-records/ (read-only)</div>
        <div>Sync Latency: &lt;12ms</div>
      </div>
    </div>
  );
};

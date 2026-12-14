import React from 'react';

/*
 * A copy of public/resume/Ayush_Sharma_Resume.pdf, laid out at a fixed
 * "paper" width (BASE_W) and scaled down to the sheet's size. Text stays
 * crisp at any scale. Keep it in step with the PDF when the PDF changes.
 */

const BASE_W = 612; // US Letter at 72 dpi, like the PDF
const BASE_H = 792;

const serif = '"Palatino Linotype", Palatino, "Book Antiqua", "TeX Gyre Pagella", Georgia, serif';
const LINK = '#1a1a8f';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mt-[5px]">
    {/* Small caps with a full-size first letter on every word, like the PDF */}
    <h2 className="font-semibold tracking-[0.02em] border-b border-black pb-[1px] mb-[3px]">
      {title.split(' ').map((w, i) => (
        <React.Fragment key={w}>
          {i > 0 && ' '}
          <span className="text-[14px]">{w[0]}</span>
          <span className="uppercase text-[10.5px]">{w.slice(1)}</span>
        </React.Fragment>
      ))}
    </h2>
    {children}
  </section>
);

const Entry: React.FC<{
  title: React.ReactNode;
  date?: string;
  sub?: string;
  place?: string;
  points?: string[];
}> = ({ title, date, sub, place, points }) => (
  <div className="mb-[2px]">
    <div className="flex items-baseline justify-between">
      <p className="text-[10.5px] font-bold">{title}</p>
      {date && <p className="shrink-0 pl-2 text-[8px] italic">{date}</p>}
    </div>
    {(sub || place) && (
      <div className="flex items-baseline justify-between -mt-[1px]">
        <p className="text-[8px] italic">{sub}</p>
        {place && <p className="text-[8.5px]">{place}</p>}
      </div>
    )}
    {points && (
      <ul className="mt-[1px] text-[9.6px] leading-[1.26]">
        {points.map((p) => (
          <li key={p} className="pl-[16px] -indent-[8px]">
            ◦ {p}
          </li>
        ))}
      </ul>
    )}
  </div>
);

export const MiniResume: React.FC<{ width: number }> = ({ width }) => (
  <div
    aria-hidden
    className="absolute top-0 left-0 origin-top-left bg-white px-[42px] pt-[16px] text-[#111] select-none"
    style={{ width: BASE_W, height: BASE_H, transform: `scale(${width / BASE_W})`, fontFamily: serif }}
  >
    <h1 className="text-center text-[28px] font-bold leading-none">Ayush Sharma</h1>
    <p className="mt-[7px] text-center text-[9.5px]">
      +91-6396491906 <span className="mx-[4px]">|</span>
      <span style={{ color: LINK }}>ayusharma4321@gmail.com</span> <span className="mx-[4px]">|</span>
      <span style={{ color: LINK }}>LinkedIn</span> <span className="mx-[4px]">|</span>
      <span style={{ color: LINK }}>GitHub</span>
    </p>

    <Section title="Experience">
      <Entry
        title="Kalolwala & Associates Pvt. Ltd."
        date="Jun 2025 – Jul 2025"
        sub="Frontend Developer Intern"
        place="Kolkata / Gurugram"
        points={[
          'Built 15+ responsive websites with React, turning design files into working pages for desktop and mobile.',
          'Added Lenis, GSAP, and Framer Motion to improve scrolling, page transitions, and animations.',
          'Updated and maintained the company’s existing website through Hostinger, making changes to page content, layout, and UI.',
        ]}
      />
    </Section>

    <Section title="Projects">
      <Entry
        title="DACexpertsys: Disciplinary Action Committee Management System"
        date="2026"
        sub="React 19, Vite, Node.js, Express 5, PostgreSQL, Supabase, Gemini, Groq"
        points={[
          'Built and deployed a university case-management system with 5 user roles and a 4-step approval process from Warden to Admin.',
          'Added group incident reporting for 2–50 students, case histories, notifications, and meeting scheduling.',
          'Added 1,658 student records, around 5,000 cases, and 21,000+ timeline events to PostgreSQL; set up 48 policy rules.',
          'Built a RAG chatbot using PostgreSQL, pgvector, and Gemini; added Groq for Hindi-to-English voice input and penalty suggestions.',
        ]}
      />
      <Entry
        title="NexLock: Zero-Knowledge Password Manager"
        date="2026"
        sub="React, TypeScript, Node.js, Express, PostgreSQL, Prisma, Solidity, Ethereum"
        points={[
          'Built a password manager that encrypts passwords and files in the browser before saving them to the server.',
          'Added vault-change checks using signed Merkle roots, linked activity logs, and Ethereum blockchain records.',
          'Implemented 2FA, passkey login, secure sessions, a phishing-aware Chrome extension, team sharing, and encrypted file storage.',
          'Tested the app with 31 security checks, 20 integrity checks, and 19 browser end-to-end checks.',
        ]}
      />
      <Entry
        title="Sniffu: Local AI-Powered Desktop File Search Companion"
        date="2026"
        sub="Tauri 2, Rust, React 19, TypeScript, SQLite, ONNX Runtime"
        points={[
          'Built a macOS desktop pet with pixel-art animations, a draggable window, and a built-in file search.',
          'Added local indexing for TXT, MD, PDF, and DOCX files, with keyword search and on-device meaning-based search.',
          'Combined both search methods to improve results while keeping file content and search queries on the device.',
        ]}
      />
    </Section>

    <Section title="Leadership Experience">
      <Entry title="Lead – Judges & Public Relations, Smart India Hackathon" date="2025" sub="BML Munjal University" />
      <Entry title="Captain – Volleyball Team" date="Apr 2025 – Present" sub="BML Munjal University" />
    </Section>

    <Section title="Education">
      <Entry
        title="BML Munjal University, School of Engineering and Technology"
        date="2023 – 2027"
        sub="B.Tech in Computer Science"
        place="Gurugram, India"
      />
    </Section>

    <Section title="Technical Skills">
      <div className="text-[9.6px] leading-[1.26]">
        <p>
          <b>Languages:</b> C++, Java, JavaScript, Python, Bash, HTML, CSS
        </p>
        <p>
          <b>Frameworks &amp; Libraries:</b> React, Node.js, Express.js, Vite, Tailwind CSS, GSAP, Framer Motion
        </p>
        <p>
          <b>Databases &amp; Tools:</b> PostgreSQL, pgvector, MongoDB, MySQL, Firebase, Supabase, AWS S3, Git
        </p>
        <p>
          <b>Technologies &amp; Concepts:</b> REST APIs, JWT Authentication, RAG, Google Gemini, Groq, Ethereum, AES
          Encryption, Responsive Web Design
        </p>
      </div>
    </Section>

    <Section title="Certifications">
      <div className="text-[9.5px] font-bold leading-[1.35]" style={{ color: LINK }}>
        <p>Tata Group – Cybersecurity Analyst Job Simulation</p>
        <p>Accenture UK – Developer and Technology Job Simulation</p>
      </div>
    </Section>
  </div>
);

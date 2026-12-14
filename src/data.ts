// Single source of truth for portfolio content.

export const EMAIL = 'ayusharma4321@gmail.com';
export const PHONE = '+91 63964 91906';

export const LINKS = {
  resume: 'https://docs.google.com/document/d/1Ytj4S4zBwBRA-9tnNkmhKAaihPDTpQrxd8tEqZGOD60/edit?usp=sharing',
  github: 'https://github.com/darkayush',
  linkedin: 'https://www.linkedin.com/in/ayush-sharma-58666928a/',
  x: 'https://x.com/ayushsh27656863?s=11h',
  instagram: 'https://www.instagram.com/iiiyouuushhh/',
  mail: `mailto:${EMAIL}?subject=Project%20Inquiry`,
};

// Served from /public: the hero printer downloads and opens this PDF.
export const RESUME_PDF = '/resume/Ayush_Sharma_Resume.pdf';

export const ROLES = ['Full Stack Developer', 'Frontend Engineer', 'Cybersecurity', 'Blockchain Developer'];

export const STATS = [
  { value: '3+', label: 'Years learning' },
  { value: '20+', label: 'Projects completed' },
  { value: '600+', label: 'Git commits' },
];

// Technical skills, as listed on the resume PDF.
export const TECH_STACK = [
  { group: 'Languages', color: '#F25C2A', items: ['C++', 'Java', 'JavaScript', 'Python', 'Bash', 'HTML', 'CSS'] },
  {
    group: 'Frameworks',
    color: '#5B3FD1',
    items: ['React', 'Node.js', 'Express.js', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
  },
  {
    group: 'Data & Tools',
    color: '#1C6FA8',
    items: ['PostgreSQL', 'pgvector', 'MongoDB', 'MySQL', 'Firebase', 'Supabase', 'AWS S3', 'Git'],
  },
  {
    group: 'Concepts',
    color: '#10B981',
    items: ['REST APIs', 'JWT Auth', 'RAG', 'Google Gemini', 'Groq', 'Ethereum', 'AES Encryption', 'Responsive Design'],
  },
];

export const SKILLS = [
  { title: 'Frontend', skills: ['React.js', 'JavaScript', 'GSAP', 'Framer Motion', 'Tailwind CSS'] },
  { title: 'Backend & DB', skills: ['Node.js', 'Express.js', 'MongoDB', 'Firebase', 'REST APIs'] },
  { title: 'Languages & Core', skills: ['Java', 'C++', 'AWS S3', 'Blockchain Basics', 'AES-256 Encryption'] },
];

export const EXPERIENCE = [
  {
    logo: '/logos/kalolwala.png',
    logoStyle: 'icon',
    tint: '#FFF5CC',
    ink: '#E0A800',
    org: 'Kalolwala & Associates Pvt. Ltd.',
    role: 'Full Stack Intern',
    period: 'Jun 2025 — Nov 2025',
    place: 'Kolkata / Gurugram, India',
    points: [
      'Built and shipped React-based corporate microsites with clean, semantic code and fluid loading states.',
      'Maintained high-traffic production websites, resolving bugs and implementing feature requests.',
      'Integrated GSAP and Framer Motion effects to build immersive, animation-heavy marketing landers.',
      'Refactored legacy UI components to optimize page responsiveness, load times, and layout shifts.',
    ],
  },
  {
    logo: '/logos/bmu.png',
    logoStyle: 'wordmark',
    tint: '#E6F0FA',
    ink: '#1C4E8F',
    org: 'BML Munjal University',
    role: 'B.Tech in Computer Science',
    period: '2023 — 2027',
    place: 'Gurugram, India',
    points: [
      'Core Computer Science: Data Structures, Analysis of Algorithms, Database Management Systems, and Web Engineering.',
      'Applying full stack frameworks (MERN stack, Firebase) and security concepts (AES-256 encryption, access control) in engineering labs.',
      'Active in campus leadership and hackathons: SIH developer team captaincy and athletic sports coordinator.',
    ],
  },
];

export const PROJECTS = [
  {
    num: '01',
    name: 'DAC Expert System',
    category: 'Admin Dashboard',
    desc: 'Disciplinary Action Committee management system for wardens and administrators with role-based workflows and complaint tracking.',
    tags: ['RBAC', 'Dashboards', 'Workflows'],
    url: 'https://dacexpertsys.up.railway.app',
    cta: 'Visit live site',
    panel: 'linear-gradient(145deg, #e4e7f1 0%, #d9dcea 100%)',
  },
  {
    num: '02',
    name: 'NexLock',
    category: 'Zero-knowledge password manager',
    desc: 'Passwords, cards, notes and files are encrypted in the browser (Argon2id, AES-256-GCM) before they reach the server. Each vault fingerprint is signed and anchored on Ethereum, so tampering or rollback is caught by your own browser.',
    tags: ['Argon2id', 'AES-256-GCM', 'Ethereum', 'WebAuthn', 'Chrome extension'],
    url: 'https://nexlock-production.up.railway.app',
    cta: 'Visit live site',
    panel: 'linear-gradient(145deg, #0B1A10 0%, #060B07 100%)',
  },
  {
    num: '03',
    name: 'NexVault',
    category: 'Security / Cloud',
    desc: 'Blockchain-assisted cloud storage system using AWS S3, Ethereum, Node.js, and AES-256 encryption.',
    tags: ['AWS S3', 'Ethereum', 'Node.js', 'AES-256'],
    url: 'https://nexvault.up.railway.app',
    cta: 'Visit live site',
    panel: 'linear-gradient(145deg, #101312 0%, #070807 100%)',
  },
  {
    num: '04',
    name: 'Sniffu',
    category: 'macOS desktop companion',
    desc: 'A pixel-art puppy that lives on your desktop and finds files from plain-language questions. Keyword search (SQLite FTS5) and on-device search by meaning (MiniLM embeddings) are merged, and nothing leaves your Mac.',
    tags: ['Tauri', 'Rust', 'React', 'SQLite FTS5', 'ONNX'],
    url: 'https://github.com/darkayush',
    cta: 'View on GitHub',
    panel: 'linear-gradient(160deg, #BFE3FF 0%, #F4D9F0 100%)',
  },
  {
    num: '05',
    name: 'LitHub',
    category: 'Mobile Application',
    desc: 'Android-based library management application with Firebase integration and real-time sync.',
    tags: ['Android', 'Firebase', 'Realtime'],
    url: 'https://github.com/darkayush',
    cta: 'View on GitHub',
    panel: 'linear-gradient(145deg, #3A250C 0%, #1C1207 100%)',
  },
];

export const CAPABILITIES = [
  { name: 'Frontend Development', desc: 'Modern responsive interfaces using React, GSAP, and Framer Motion.' },
  { name: 'Backend Development', desc: 'Scalable APIs and server-side systems using Node.js and Express.' },
  { name: 'Full Stack Applications', desc: 'Complete production-ready applications with frontend, backend, and database integration.' },
  { name: 'UI/UX Engineering', desc: 'Premium user experiences with animations, interactions, and modern layouts.' },
  { name: 'Security & Cloud', desc: 'Authentication systems, encrypted storage, Firebase, AWS S3, and secure workflows.' },
];

export const MILESTONES = [
  {
    title: 'Smart India Hackathon',
    image: '/logos/milestones/sih-2025.png',
    tint: 'linear-gradient(160deg, #fde7d4 0%, #f6efe6 50%, #d9efdf 100%)', // brain orange to green
    role: 'Leadership Team Coordinator',
    desc: 'Coordinated development tracks and led team workflows for national-level software development solutions.',
    badge: 'SIH Leader',
    emoji: '🏆',
  },
  {
    title: 'Volleyball Team Captain',
    image: '/logos/milestones/volleyball.png',
    imageScale: 0.7, // square logos read bigger than wide ones
    tint: 'linear-gradient(160deg, #dde4ff 0%, #eef0fb 50%, #fdf0c8 100%)', // ball blue to yellow
    role: 'BML Munjal University Varsity Captain',
    desc: 'Led the university volleyball team in regional championships, organizing game strategy and weekly drills.',
    badge: 'Team Captain',
    emoji: '🏐',
  },
  {
    title: 'Tata Cybersecurity Analyst',
    image: '/logos/milestones/tata.png',
    imageScale: 0.7, // square logos read bigger than wide ones
    tint: 'linear-gradient(160deg, #f1f4fb 0%, #dbe3f4 55%, #b9c9ea 100%)', // Tata blue
    role: 'Simulated Cyber Operations',
    desc: 'Completed simulated enterprise security analyses covering threat profiling, network log reviews, and secure code audits.',
    badge: 'Simulation',
    emoji: '🛡️',
  },
  {
    title: 'Accenture Technology',
    image: '/logos/milestones/accenture.png',
    tint: 'linear-gradient(160deg, #f7f0ff 0%, #ead9ff 55%, #d3b0ff 100%)', // Accenture purple
    role: 'Developer Sandbox Simulation',
    desc: 'Development tracks testing frontend interfaces, database design queries, and cloud deployment APIs.',
    badge: '100% Score',
    emoji: '💻',
  },
];

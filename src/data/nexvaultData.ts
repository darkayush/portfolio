import type { CaseStudyPlaceholder, CaseStudyToken } from './designData';

// Dedicated, modular data source for the NexVault UI/UX & Product Design case study.
// Note: NexVault is an existing engineering build presented as a product-design
// exploration. No user research, interviews, usability testing, design iterations,
// or measured improvements are fabricated here.

export const NEXVAULT_CASE_STUDY = {
  id: 'nexvault',
  projectName: 'NexVault',
  badge: 'Featured Product Design Case Study',
  title: 'Designing a Secure and Intuitive Cloud Storage Experience',
  description:
    'Exploring how secure cloud storage can feel simple and intuitive. NexVault combines encrypted file storage, file management, blockchain-based integrity verification, and wallet-based sharing into one unified product experience.',
  liveUrl: 'https://nexvault.up.railway.app',
  githubUrl: 'https://github.com/sg-0x/NexVault',
  previewImage: '/projects/nexvault/preview.jpg',
  logoImage: '/projects/nexvault/logo.png',
  panel: 'linear-gradient(145deg, #101312 0%, #070807 100%)',
  accent: '#18C964',
  accentSoft: '#EBFBF2',
  focusAreas: [
    'Storage dashboard and information hierarchy',
    'File browsing and management experience',
    'File upload and download interactions',
    'Encryption and security indicators',
    'Wallet connection experience',
    'File-sharing and access management',
    'User-facing feedback and interaction states',
  ],
  highlights: [
    { value: 'AES-256-GCM', label: 'Client-side encryption' },
    { value: 'SHA-256', label: 'Integrity fingerprinting' },
    { value: 'Sepolia', label: 'Ethereum verification' },
    { value: 'MetaMask', label: 'Wallet-based sharing' },
  ],
  sections: [
    { id: 'overview', num: '01', label: 'Project Overview' },
    { id: 'problem', num: '02', label: 'Product Problem and Motivation' },
    { id: 'goals', num: '03', label: 'Design Goals' },
    { id: 'ia', num: '04', label: 'Information Architecture' },
    { id: 'flows', num: '05', label: 'User Flows' },
    { id: 'wireframes', num: '06', label: 'Wireframes' },
    { id: 'dashboard', num: '07', label: 'Dashboard Design' },
    { id: 'file-management', num: '08', label: 'File Management Interface' },
    { id: 'upload-download', num: '09', label: 'Upload and Download Interactions' },
    { id: 'wallet-sharing', num: '10', label: 'Wallet Connection and Sharing Experience' },
    { id: 'components', num: '11', label: 'Design Components and Visual Language' },
    { id: 'final-screens', num: '12', label: 'Final Interface Screenshots' },
    { id: 'implementation', num: '13', label: 'Development and Implementation' },
    { id: 'learnings', num: '14', label: 'Learnings' },
  ] as const,

  overview: {
    summary:
      'NexVault is an encrypted cloud storage application that protects files in the browser before upload, stores ciphertext in AWS S3, verifies file integrity using SHA-256 fingerprints anchored on Ethereum Sepolia, and supports wallet-based access sharing via MetaMask.',
    framing:
      'While the Projects section highlights NexVault’s technical engineering, this case study examines the product through a UI/UX and Product Design lens — focusing on clarity, trust indicators, interaction feedback, and making cryptographic workflows approachable.',
    statusNote:
      'Existing engineering build — Figma wireframes, formal design explorations, and user-testing artifacts are marked as editable placeholders to be added later.',
  },

  problem: {
    statement:
      'Most encrypted storage and Web3 products expose too much technical complexity at the surface — forcing users to interpret hashes, smart-contract confirmations, encryption steps, and wallet permissions before they can simply upload or share a file.',
    points: [
      'Users need confidence that encryption happens on their device without reading cryptographic specifications.',
      'Multi-step uploads (encrypt → fingerprint → store → anchor on-chain) risk feeling slow or opaque without clear progress feedback.',
      'Wallet connections and Ethereum Sepolia interactions can intimidate users unfamiliar with Web3 patterns.',
      'Granting and revoking file access by wallet address requires unmistakable status visibility so users always know who can access a file.',
    ],
    placeholder:
      '[Placeholder: Add firsthand observations or usability feedback collected from real users trying NexVault when available.]',
  },

  goals: [
    {
      title: 'Clarity over jargon',
      desc: 'Translate AES-256-GCM, SHA-256, and Sepolia anchoring into calm, readable labels and status cues.',
    },
    {
      title: 'Visible trust at every step',
      desc: 'Show clear verification signals (sealed, stored, anchored, hash matches chain) so privacy feels tangible.',
    },
    {
      title: 'Familiar file management',
      desc: 'Keep browsing, searching, uploading, and downloading aligned with mental models from everyday cloud storage.',
    },
    {
      title: 'Low-friction wallet sharing',
      desc: 'Guide users clearly through connecting MetaMask, granting wallet access, and revoking permissions cleanly.',
    },
    {
      title: 'Purposeful state feedback',
      desc: 'Design explicit loading, encrypting, confirming, error, and empty states so users are never left guessing.',
    },
    {
      title: 'Focused visual hierarchy',
      desc: 'Use restrained dark surfaces and selective emerald accents so security indicators draw attention only when meaningful.',
    },
  ],

  ia: {
    intro:
      'High-level product structure separating public onboarding (seen in the live landing page) from authenticated vault management, wallet actions, and verification.',
    groups: [
      { title: 'Onboarding & Entry', items: ['Landing overview', 'How it works', 'Security & integrity explainer', 'Firebase Authentication'] },
      { title: 'Storage Dashboard', items: ['Vault summary & limits', 'Recent files preview', 'Quick upload trigger', 'Integrity status overview'] },
      { title: 'File Management', items: ['Encrypted file list', 'File metadata & size', 'Download & decrypt', 'Verify SHA-256 on-chain'] },
      { title: 'Wallet & Sharing', items: ['Connect MetaMask', 'Grant wallet access', 'Revoke access list', 'Transaction feedback'] },
    ],
    placeholder: {
      label: 'IA / SITEMAP · PLACEHOLDER',
      title: 'Complete NexVault Sitemap',
      caption: 'Add a FigJam diagram illustrating screen hierarchy, auth guards, and wallet-required states.',
      ratio: 'wide',
    } satisfies CaseStudyPlaceholder,
  },

  flows: {
    intro:
      'Core structural flows derived from NexVault’s real implementation — covering encrypted uploads, integrity verification, and wallet-based access control.',
    items: [
      {
        title: 'Encrypted upload & on-chain anchoring',
        steps: ['Select File', 'AES-256-GCM Encrypt', 'SHA-256 Fingerprint', 'Store on AWS S3', 'Anchor on Sepolia'],
        note: 'Matches the 4-stage pipeline highlighted in the live NexVault interface preview.',
      },
      {
        title: 'Wallet-based sharing & revocation',
        steps: ['Connect MetaMask', 'Open File Sharing', 'Enter Wallet Address', 'Grant Access (Contract)', 'Revoke Anytime'],
        note: 'Maps the smart-contract permission lifecycle into clear user-facing confirmation states.',
      },
      {
        title: 'Download & integrity check',
        steps: ['Request File', 'Fetch Ciphertext (S3)', 'Decrypt Client-side', 'Compare SHA-256', 'Confirm Integrity'],
        note: 'Gives users visible confirmation that the downloaded file matches the anchored on-chain fingerprint.',
      },
    ],
    placeholder: {
      label: 'FIGJAM FLOW · PLACEHOLDER',
      title: 'Detailed End-to-End User Flows',
      caption: 'Drop an exported FigJam board showing edge cases: rejected MetaMask signatures, network mismatch, and failed hash checks.',
      ratio: 'wide',
    } satisfies CaseStudyPlaceholder,
  },

  wireframes: {
    intro:
      'Labelled slots reserved for low-fidelity Figma/FigJam wireframes exploring hierarchy, card density, and step clarity before visual polish.',
    slots: [
      {
        label: 'WIREFRAME 01 · PLACEHOLDER',
        title: 'Storage Dashboard Layout Exploration',
        caption: 'Low-fi layout balancing file overview, upload entry point, and integrity status indicators.',
        ratio: '16/10',
      },
      {
        label: 'WIREFRAME 02 · PLACEHOLDER',
        title: 'File Browser & Metadata Density',
        caption: 'Exploring row spacing, file-type icons, timestamps, size formatting, and quick action placement.',
        ratio: '16/10',
      },
      {
        label: 'WIREFRAME 03 · PLACEHOLDER',
        title: 'Upload Progress Pipeline',
        caption: 'Designing a calm 4-step indicator covering client encryption, hashing, S3 upload, and chain anchoring.',
        ratio: '16/10',
      },
      {
        label: 'WIREFRAME 04 · PLACEHOLDER',
        title: 'MetaMask Sharing & Access Drawer',
        caption: 'Exploring wallet connection prompts, recipient address input, and grant/revoke confirmation UI.',
        ratio: '16/10',
      },
    ] satisfies CaseStudyPlaceholder[],
  },

  dashboard: {
    intro:
      'The storage dashboard anchors the product experience — surfacing what is stored, how it is protected, and what actions are immediately available without clutter.',
    notes: [
      { title: 'Information hierarchy', desc: 'Lead with key file counts, recent uploads, and a prominent primary upload CTA before secondary metadata.' },
      { title: 'Clear operational bounds', desc: 'Expose real constraints upfront — 256-bit key per file, SHA-256 fingerprints, 300 s link lifetime, and 50 MB upload cap.' },
      { title: 'At-a-glance security cues', desc: 'Use restrained status pills (e.g., Anchored, Hash matches chain) rather than dense technical logs.' },
    ],
    placeholder: {
      label: 'DASHBOARD MOCKUP · PLACEHOLDER',
      title: 'Authenticated Storage Dashboard',
      caption: 'Drop a high-resolution desktop screenshot or Figma frame of the signed-in dashboard view.',
      ratio: '16/9',
    } satisfies CaseStudyPlaceholder,
  },

  fileManagement: {
    intro:
      'Browsing encrypted files should feel as straightforward as a standard cloud drive, while keeping verification and sharing one deliberate click away.',
    aspects: [
      'Scannable file rows showing filename, type icon, size, and verification status.',
      'Clear separation between primary actions (download, verify) and sensitive access actions (share, revoke).',
      'Predictable empty states explaining how the first encrypted upload works.',
      'Accessible dark-surface contrast for filenames, metadata, and interactive icons.',
    ],
    placeholder: {
      label: 'FILE MANAGEMENT · PLACEHOLDER',
      title: 'File Browser, Search & Detail Drawer',
      caption: 'Upload screenshots or Figma designs showing file listing, filtering, and single-file inspection.',
      ratio: '16/10',
    } satisfies CaseStudyPlaceholder,
  },

  uploadDownload: {
    intro:
      'Because NexVault performs client-side AES-256-GCM encryption, SHA-256 hashing, S3 storage, and Sepolia anchoring, clear stage-by-stage feedback is essential to user trust.',
    stages: [
      { num: '01', name: 'Encrypt', tech: 'AES-256-GCM', ux: 'Show encryption runs locally before anything leaves the device.' },
      { num: '02', name: 'Fingerprint', tech: 'SHA-256', ux: 'Generate a unique digest and surface a short readable hash preview.' },
      { num: '03', name: 'Store', tech: 'AWS S3', ux: 'Confirm only ciphertext is saved in cloud storage.' },
      { num: '04', name: 'Anchor', tech: 'Sepolia', ux: 'Indicate transaction confirmation and link status clearly.' },
    ],
    placeholder: {
      label: 'INTERACTION STATES · PLACEHOLDER',
      title: 'Upload, Decrypt & Verification States',
      caption: 'Add Figma frames or clips showing drag-and-drop upload, progress transitions, success confirmations, and error recovery.',
      ratio: 'wide',
    } satisfies CaseStudyPlaceholder,
  },

  walletSharing: {
    intro:
      'Sharing encrypted files via Ethereum wallet addresses requires clear trust boundaries so users know exactly who holds access and how to remove it.',
    principles: [
      { title: 'Readable wallet identity', desc: 'Format truncated addresses clearly (e.g., 0x55e2…b3a8) alongside network context (Ethereum Sepolia).' },
      { title: 'Explicit grant & revoke states', desc: 'Differentiate pending wallet signatures, confirmed access grants, and immediate revocation controls.' },
      { title: 'Graceful error guidance', desc: 'Handle missing MetaMask, rejected prompts, or wrong networks with plain-language recovery steps.' },
    ],
    placeholder: {
      label: 'WALLET & SHARING · PLACEHOLDER',
      title: 'MetaMask Connect & Access Management UI',
      caption: 'Drop screenshots or Figma screens covering wallet connection, sharing modal, and active access list.',
      ratio: '16/10',
    } satisfies CaseStudyPlaceholder,
  },

  components: {
    intro:
      'NexVault’s live interface follows a dark, high-contrast visual language anchored by emerald signal accents — keeping privacy calm and legible rather than loud.',
    palette: [
      { name: 'Vault Canvas', hex: '#080A09', usage: 'Primary dark background' },
      { name: 'Surface Card', hex: '#101412', usage: 'File rows, nav pill & modals' },
      { name: 'Signal Emerald', hex: '#18C964', usage: 'Primary CTAs & verified cues' },
      { name: 'Primary White', hex: '#F5F7F6', usage: 'Headings & key figures' },
      { name: 'Muted Slate', hex: '#8C9490', usage: 'Secondary labels & metadata' },
    ] satisfies CaseStudyToken[],
    items: [
      { name: 'Floating pill navigation', desc: 'Compact top navigation balancing product links with Sign in / Get started actions.' },
      { name: 'Pipeline step tiles', desc: 'Four compact status blocks mapping Encrypt, Fingerprint, Store, and Anchor.' },
      { name: 'Verification badges', desc: 'Restrained indicators such as Anchored and Hash matches chain.' },
      { name: 'File list rows', desc: 'Clean rows pairing file icons, truncated names, sizes, and crisp borders.' },
      { name: 'Primary & ghost buttons', desc: 'High-contrast emerald CTA paired with subtle bordered secondary buttons.' },
      { name: 'Metric callout strip', desc: 'Monospace-paired specifications for key size, hash, link TTL, and upload limit.' },
    ],
    placeholder: {
      label: 'FIGMA LIBRARY · PLACEHOLDER',
      title: 'Component Library, States & Tokens',
      caption: 'Add exported Figma sheets documenting buttons, inputs, status pills, modals, and spacing rules.',
      ratio: 'wide',
    } satisfies CaseStudyPlaceholder,
  },

  finalScreens: {
    intro:
      'Below is the actual landing-page screenshot from the live NexVault application, paired with reserved slots for authenticated dashboard, sharing, and mobile screens.',
    liveCaption: 'Actual live application screenshot — NexVault landing page (public/projects/nexvault/preview.jpg).',
    slots: [
      {
        label: 'SCREENSHOT 01 · PLACEHOLDER',
        title: 'Authenticated Vault Dashboard',
        caption: 'Add screenshot of the signed-in dashboard and file overview.',
        ratio: '16/10',
      },
      {
        label: 'SCREENSHOT 02 · PLACEHOLDER',
        title: 'Upload & Encryption Flow',
        caption: 'Add screenshot showing live encryption progress and Sepolia anchoring.',
        ratio: '16/10',
      },
      {
        label: 'SCREENSHOT 03 · PLACEHOLDER',
        title: 'MetaMask Sharing & Access List',
        caption: 'Add screenshot showing wallet grant/revoke sharing controls.',
        ratio: '16/10',
      },
      {
        label: 'SCREENSHOT 04 · PLACEHOLDER',
        title: 'Responsive Mobile Interface',
        caption: 'Add mobile screenshots demonstrating how navigation, file lists, and upload controls adapt.',
        ratio: '16/10',
      },
    ] satisfies CaseStudyPlaceholder[],
  },

  implementation: {
    intro:
      'NexVault is implemented and deployed end-to-end — grounding every interface exploration in real browser encryption, cloud storage, and smart-contract constraints.',
    capabilities: [
      'AES-256-GCM client-side encryption',
      'AWS S3 encrypted file storage',
      'SHA-256 file integrity verification',
      'Ethereum Sepolia smart contracts',
      'Wallet-based file sharing with grant and revoke access',
      'MetaMask integration',
      'Firebase Authentication',
    ],
    stack: [
      { group: 'Frontend', items: ['React 19', 'Vite 7', 'Tailwind CSS 4', 'Framer Motion'] },
      { group: 'Backend', items: ['Node.js', 'Express', 'Firebase Admin', 'AWS SDK v3'] },
      { group: 'Storage', items: ['AWS S3', 'Firestore'] },
      { group: 'Blockchain', items: ['Solidity', 'Hardhat', 'ethers.js', 'Ethereum Sepolia'] },
    ],
  },

  learnings: {
    intro:
      'Key product-design takeaways from building NexVault’s security architecture and next steps to explore further in Figma.',
    items: [
      'Making complex technical workflows (encryption, hashing, on-chain anchoring) legible is as important as the underlying cryptography.',
      'Transparent feedback states reduce anxiety whenever asynchronous actions like S3 uploads or Sepolia transactions are in flight.',
      'Separating public onboarding clarity from wallet-gated actions keeps first impressions welcoming for non-Web3 users.',
      'Future exploration: formalize wireframes in Figma, refine error recovery around MetaMask states, and validate usability with real users.',
    ],
    placeholder:
      '[Placeholder: Add personal reflections, actual usability observations, and documented refinements once future testing or Figma iterations are completed.]',
  },
};

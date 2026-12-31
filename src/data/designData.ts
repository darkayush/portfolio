// Single source of truth for UI/UX Design, Design Process, Tools, and Case Studies.
// Note: DACexpertsys and NexLock are existing engineering builds presented as
// product-design exploration case studies. No user research, interviews, usability
// testing, or measured UX outcomes are fabricated here.

export type DesignSkill = {
  name: string;
  desc: string;
  primary?: boolean;
  tag: string;
};

export const DESIGN_SKILLS: DesignSkill[] = [
  {
    name: 'Figma',
    tag: 'Primary Tool',
    desc: 'Auto-layout frames, reusable component variants, interactive prototypes, and clean developer handoff.',
    primary: true,
  },
  {
    name: 'UI Design',
    tag: 'Visual Craft',
    desc: 'Balanced typography, spacing rhythm, clear visual hierarchy, and restrained color systems.',
  },
  {
    name: 'UX Design',
    tag: 'Workflows',
    desc: 'Mapping multi-step journeys to reduce friction and clarify complex states and actions.',
  },
  {
    name: 'Interaction Design',
    tag: 'Micro-details',
    desc: 'Purposeful state feedback, hover transitions, focus cues, and scroll-linked motion.',
  },
  {
    name: 'Wireframing',
    tag: 'Structure',
    desc: 'Low-fidelity layout exploration to validate hierarchy and navigation before polishing pixels.',
  },
  {
    name: 'Prototyping',
    tag: 'Validation',
    desc: 'Clickable flows and interactive React proofs-of-concept to test how screens connect.',
  },
  {
    name: 'Responsive Design',
    tag: 'Multi-screen',
    desc: 'Adaptive grids and touch-friendly patterns built consistently for desktop, tablet, and mobile.',
  },
  {
    name: 'Design Systems',
    tag: 'Consistency',
    desc: 'Modular UI tokens, repeatable controls, and scalable component patterns shared in code.',
  },
];

export type ProcessStage = {
  num: string;
  title: string;
  label: string;
  desc: string;
};

export const DESIGN_PROCESS: ProcessStage[] = [
  {
    num: '01',
    title: 'Understand',
    label: 'Context',
    desc: 'Clarify the problem, constraints, technical context, and the roles interacting with the product.',
  },
  {
    num: '02',
    title: 'Define',
    label: 'Scope',
    desc: 'Frame core goals, key friction points, and the essential journeys that need to work effortlessly.',
  },
  {
    num: '03',
    title: 'Structure',
    label: 'Architecture',
    desc: 'Organize information architecture, role-based navigation, and logical step-by-step user flows.',
  },
  {
    num: '04',
    title: 'Wireframe',
    label: 'Exploration',
    desc: 'Sketch low-fidelity layouts in FigJam and Figma to test hierarchy, density, and screen order.',
  },
  {
    num: '05',
    title: 'Design',
    label: 'Interface',
    desc: 'Craft visual direction, typography, spacing, reusable components, and accessible states in Figma.',
  },
  {
    num: '06',
    title: 'Prototype',
    label: 'Interaction',
    desc: 'Link screens and explore transitions, feedback states, and responsive behavior before build.',
  },
  {
    num: '07',
    title: 'Implement',
    label: 'Engineering',
    desc: 'Translate approved designs into modular React components, clean CSS, and smooth animations.',
  },
];

export const PRIMARY_DESIGN_TOOLS = [
  {
    id: 'figma' as const,
    name: 'Figma',
    role: 'Primary Design Tool',
    desc: 'Interface layout, auto-layout grids, component libraries, visual hierarchy, and interactive prototyping.',
  },
  {
    id: 'figjam' as const,
    name: 'FigJam',
    role: 'Thinking & Structure',
    desc: 'Early brainstorming, workflow mapping, information architecture sketches, and user-flow diagrams.',
  },
];

export const DESIGN_CAPABILITIES = [
  'Wireframing',
  'Component-based design',
  'Typography',
  'Visual hierarchy',
  'Responsive layouts',
  'Interaction design',
  'Prototyping',
];

export type CaseStudyId = 'dac-expert-system' | 'nexlock';

export type CaseStudyFact = {
  value: string;
  label: string;
};

export type CaseStudyRole = {
  name: string;
  scope: string;
  access: string;
};

export type CaseStudyToken = {
  name: string;
  hex: string;
  usage: string;
  border?: boolean;
};

export type CaseStudyPlaceholder = {
  label: string;
  title: string;
  caption: string;
  ratio?: '16/9' | '16/10' | '4/3' | 'wide';
};

export type CaseStudyAnnotation = {
  title: string;
  note: string;
  status: 'Implemented in build' | 'Exploration area';
};

export type CaseStudyData = {
  id: CaseStudyId;
  num: string;
  projectName: string;
  shortName: string;
  category: string;
  title: string;
  description: string;
  liveUrl: string;
  repoHint?: string;
  panel: string;
  accent: string;
  accentSoft: string;
  facts: CaseStudyFact[];
  designAreas: string[];
  // 13 structured case-study sections
  overview: {
    summary: string;
    context: string;
    myRole: string;
    statusNote: string;
  };
  problem: {
    statement: string;
    points: string[];
    placeholder: string;
  };
  objectives: string[];
  targetUsers: {
    intro: string;
    roles: CaseStudyRole[];
    placeholder: string;
  };
  userFlows: {
    intro: string;
    flows: { title: string; steps: string[]; note: string }[];
    placeholder: CaseStudyPlaceholder;
  };
  informationArchitecture: {
    intro: string;
    nodes: { group: string; items: string[] }[];
    placeholder: CaseStudyPlaceholder;
  };
  wireframes: {
    intro: string;
    slots: CaseStudyPlaceholder[];
  };
  visualDesign: {
    intro: string;
    direction: string[];
    palette: CaseStudyToken[];
    typographyNote: string;
    slots: CaseStudyPlaceholder[];
  };
  components: {
    intro: string;
    items: { name: string; purpose: string }[];
    placeholder: CaseStudyPlaceholder;
  };
  finalInterface: {
    intro: string;
    liveCaption: string;
    slots: CaseStudyPlaceholder[];
  };
  interaction: {
    intro: string;
    annotations: CaseStudyAnnotation[];
    placeholder: CaseStudyPlaceholder;
  };
  implementation: {
    intro: string;
    stack: string[];
    highlights: string[];
  };
  learnings: {
    intro: string;
    nextSteps: string[];
    placeholder: string;
  };
};

export const CASE_STUDY_SECTIONS = [
  { id: 'overview', num: '01', label: 'Project overview' },
  { id: 'problem', num: '02', label: 'Problem statement' },
  { id: 'objectives', num: '03', label: 'Product objectives' },
  { id: 'target-users', num: '04', label: 'Target users' },
  { id: 'user-flows', num: '05', label: 'User flows' },
  { id: 'information-architecture', num: '06', label: 'Information architecture' },
  { id: 'wireframes', num: '07', label: 'Wireframes' },
  { id: 'visual-design', num: '08', label: 'Visual design' },
  { id: 'components', num: '09', label: 'Components & design system' },
  { id: 'final-interface', num: '10', label: 'Final interface' },
  { id: 'interaction', num: '11', label: 'Interaction & prototyping' },
  { id: 'implementation', num: '12', label: 'Development & implementation' },
  { id: 'learnings', num: '13', label: 'Learnings & improvements' },
] as const;

export const CASE_STUDIES: CaseStudyData[] = [
  {
    id: 'dac-expert-system',
    num: '01',
    projectName: 'DACexpertsys',
    shortName: 'DAC Expert System',
    category: 'Enterprise Workflow · Product Design Exploration',
    title: 'Redesigning complex administrative workflows.',
    description:
      'A university disciplinary case-management platform designed to simplify incident registration, case tracking, administrative workflows, and multi-role approvals.',
    liveUrl: 'https://dacexpertsys.up.railway.app',
    panel: 'linear-gradient(145deg, #e4e7f1 0%, #d9dcea 100%)',
    accent: '#3B3486',
    accentSoft: '#EEEDF7',
    facts: [
      { value: '5', label: 'User roles' },
      { value: '4-stage', label: 'Approval workflow' },
      { value: '~5,000', label: 'Cases' },
      { value: '1,658', label: 'Student records' },
    ],
    designAreas: [
      'Administrative dashboard',
      'Incident registration',
      'Student information management',
      'Case tracking and timelines',
      'Role-based navigation',
      'Approval workflows',
    ],
    overview: {
      summary:
        'DACexpertsys (DAC Expert System) is an existing university disciplinary case-management application built for BML Munjal University. It brings together incident intake, student lookup, policy retrieval, and multi-tier approvals inside one workspace.',
      context:
        'This page frames the existing build as a product-design exploration — documenting the real structural complexity of the system and reserving clear space for future Figma wireframes, visual iterations, and annotated screen explorations.',
      myRole: 'Full Stack Developer · Exploring UI/UX & Product Design Framing',
      statusNote:
        'Existing development build — formal Figma case study, wireframes, and usability notes are planned for addition.',
    },
    problem: {
      statement:
        'Institutional disciplinary processes involve multiple stakeholders, sensitive records, high case volumes, and strict escalation paths. Without clear hierarchy and role-specific views, administrative teams face slow navigation, fragmented context, and avoidable handoff confusion.',
      points: [
        'Five distinct user roles need tailored visibility without cluttering shared interfaces.',
        'Four-stage approval workflows must stay legible so officers know what is pending, escalated, or resolved.',
        'Searching and cross-referencing roughly 5,000 cases and 1,658 student records requires calm, scannable layouts.',
        'Incident intake forms need clear grouping to keep entry accurate under real-world administrative pressure.',
      ],
      placeholder:
        '[Placeholder: Add firsthand observations, stakeholder feedback, or pain points gathered directly from campus administrators when available.]',
    },
    objectives: [
      'Keep administrative dashboards focused on high-priority queues and pending actions.',
      'Break incident registration into structured, predictable steps with clear validation states.',
      'Present student records and case histories in an easily scannable timeline format.',
      'Make role-based navigation explicit so each user only sees tools relevant to their stage.',
      'Clarify approval status and escalation actions at every stage from Warden to Admin.',
      'Integrate policy lookup cleanly into the workflow without breaking case review focus.',
    ],
    targetUsers: {
      intro:
        'The platform serves five institutional user roles. Below is a structural summary of role scope within the application — not persona interviews or fabricated research profiles.',
      roles: [
        { name: 'Warden / Reporting Officer', scope: 'Stage 01 — Initial intake', access: 'Incident registration, initial notes, submission into queue.' },
        { name: 'Intermediate Reviewers', scope: 'Stages 02–03 — Committee review', access: 'Case inspection, history lookup, escalation or feedback.' },
        { name: 'Senior Authority / Admin', scope: 'Stage 04 — Final resolution', access: 'Oversight dashboard, final approvals, full system controls.' },
        { name: 'Policy & Record Support', scope: 'Cross-cutting lookup', access: 'Student record search and policy reference via RAG assistant.' },
      ],
      placeholder:
        '[Placeholder: Replace or expand with confirmed role titles, exact permissions matrix, and observed user workflows for all 5 roles.]',
    },
    userFlows: {
      intro:
        'Core workflow structure reflected in the current platform architecture. Detailed edge cases and decision branches can be dropped in later from FigJam.',
      flows: [
        {
          title: 'Multi-role case lifecycle',
          steps: ['Incident Logged', 'Role Review', 'Committee Escalation', 'Final Approval', 'Archived Record'],
          note: 'Represents the four-stage approval progression from Warden intake through Admin resolution.',
        },
        {
          title: 'Record & policy lookup',
          steps: ['Open Case / Search', 'Filter Student ID', 'Review Timeline', 'Query Policy RAG', 'Record Action'],
          note: 'Intended path to keep student history and policy rules accessible in context.',
        },
      ],
      placeholder: {
        label: 'FIGJAM PLACEHOLDER',
        title: 'Complete User Flow Diagram',
        caption: 'Drop an exported FigJam diagram showing all 5 roles, branching states, rejections, and voice-input intake.',
        ratio: 'wide',
      },
    },
    informationArchitecture: {
      intro:
        'High-level navigation hierarchy designed to separate daily action queues from reference records and system administration.',
      nodes: [
        { group: 'Overview', items: ['Role-scoped dashboard', 'Pending approvals', 'Status summaries'] },
        { group: 'Cases', items: ['Incident registration', 'Case list & filters', 'Case detail & timeline'] },
        { group: 'Directory', items: ['1,658 student records', 'Prior incident history', 'Search & quick view'] },
        { group: 'Support & Admin', items: ['Policy RAG assistant', 'Approval controls', 'Role settings'] },
      ],
      placeholder: {
        label: 'IA PLACEHOLDER',
        title: 'Sitemap & Role-Permission Tree',
        caption: 'Add a full sitemap highlighting which screens and actions appear for each of the 5 user roles.',
        ratio: 'wide',
      },
    },
    wireframes: {
      intro:
        'Clearly labelled slots reserved for low-fidelity Figma/FigJam wireframes exploring alternative layouts for high-density administrative screens.',
      slots: [
        {
          label: 'WIREFRAME 01 · PLACEHOLDER',
          title: 'Administrative Dashboard Exploration',
          caption: 'Low-fi layout exploring queue prioritization, summary metrics, and quick filters.',
          ratio: '16/10',
        },
        {
          label: 'WIREFRAME 02 · PLACEHOLDER',
          title: 'Incident Registration Flow',
          caption: 'Step-by-step form grouping, validation cues, and Hindi-to-English voice entry placement.',
          ratio: '16/10',
        },
        {
          label: 'WIREFRAME 03 · PLACEHOLDER',
          title: 'Case Timeline & Approval Drawer',
          caption: 'Exploring how stage transitions, notes, and escalation actions read chronologically.',
          ratio: '16/10',
        },
        {
          label: 'WIREFRAME 04 · PLACEHOLDER',
          title: 'Student Directory & Detail View',
          caption: 'High-volume table ergonomics for scanning 1,658 student records and linked cases.',
          ratio: '16/10',
        },
      ],
    },
    visualDesign: {
      intro:
        'The existing build uses a calm institutional palette anchored by deep indigo and soft neutral surfaces so long administrative sessions feel readable rather than harsh.',
      direction: [
        'Light neutral canvas keeps dense case tables and approval forms comfortable to scan.',
        'Deep indigo accent signals primary actions, active navigation, and institutional trust.',
        'Soft surface contrast separates navigation, workspace cards, and modal drawers cleanly.',
      ],
      palette: [
        { name: 'Canvas Neutral', hex: '#EEF0F6', usage: 'App backdrop & soft frames', border: true },
        { name: 'Surface White', hex: '#FFFFFF', usage: 'Cards, forms & tables', border: true },
        { name: 'Primary Indigo', hex: '#3B3486', usage: 'Primary CTAs & brand anchor' },
        { name: 'Deep Ink', hex: '#1D1B3A', usage: 'Headings & primary text' },
        { name: 'Muted Slate', hex: '#6B6A85', usage: 'Metadata & secondary copy' },
      ],
      typographyNote:
        '[Placeholder: Add final Figma typography scale, spacing grid, and elevation rules once formalized in a Figma library.]',
      slots: [
        {
          label: 'VISUAL DESIGN · PLACEHOLDER',
          title: 'High-Fidelity Figma Explorations',
          caption: 'Space reserved for before/after visual explorations, color contrast checks, and type hierarchy sheets.',
          ratio: '16/9',
        },
      ],
    },
    components: {
      intro:
        'Reusable UI building blocks needed to keep multi-role dashboards and intake flows visually consistent.',
      items: [
        { name: 'Status badges', purpose: 'Distinguish pending, escalated, reviewed, and resolved stages at a glance.' },
        { name: 'Approval stepper', purpose: 'Communicate progress through the 4-stage escalation workflow.' },
        { name: 'Role-aware sidebar', purpose: 'Surface only permitted destinations per authenticated user role.' },
        { name: 'Filterable data tables', purpose: 'Handle ~5,000 cases and 1,658 student records with clear hierarchy.' },
        { name: 'Timeline entries', purpose: 'Pair timestamps, officer actions, and notes into a readable audit log.' },
        { name: 'Form field & voice control', purpose: 'Consistent inputs, helper text, error states, and voice dictation feedback.' },
      ],
      placeholder: {
        label: 'DESIGN SYSTEM · PLACEHOLDER',
        title: 'Figma Component Library & Variants',
        caption: 'Add screenshots of auto-layout buttons, inputs, status pills, table rows, and modal variants.',
        ratio: 'wide',
      },
    },
    finalInterface: {
      intro:
        'Preview of the existing live sign-in screen alongside dedicated slots for additional interface screenshots (dashboard, case detail, registration, and mobile views).',
      liveCaption: 'Existing live build preview — Sign-in screen rendered from the current React application.',
      slots: [
        {
          label: 'SCREENSHOT 01 · PLACEHOLDER',
          title: 'Administrative Dashboard',
          caption: 'Upload desktop screenshot of the main dashboard and pending approval queue.',
          ratio: '16/10',
        },
        {
          label: 'SCREENSHOT 02 · PLACEHOLDER',
          title: 'Incident Registration Screen',
          caption: 'Upload screenshot showing structured intake fields and voice-input workflow.',
          ratio: '16/10',
        },
        {
          label: 'SCREENSHOT 03 · PLACEHOLDER',
          title: 'Student Record & Case Timeline',
          caption: 'Upload screenshot of the case tracking timeline and student history view.',
          ratio: '16/10',
        },
        {
          label: 'SCREENSHOT 04 · PLACEHOLDER',
          title: 'Responsive Mobile / Tablet Views',
          caption: 'Upload screenshots illustrating how role navigation and case tables adapt on smaller screens.',
          ratio: '16/10',
        },
      ],
    },
    interaction: {
      intro:
        'Key interaction and micro-UX details to refine and document as interactive Figma prototypes.',
      annotations: [
        {
          title: 'Voice-to-text feedback states',
          note: 'Clear listening, processing, and Hindi-to-English transcription confirmation states keep intake trustworthy.',
          status: 'Exploration area',
        },
        {
          title: 'Stage transition clarity',
          note: 'Explicit confirmation cues before escalating or closing a case prevent accidental stage changes.',
          status: 'Exploration area',
        },
        {
          title: 'Contextual RAG policy drawer',
          note: 'Opening policy guidance alongside a case rather than navigating away preserves review context.',
          status: 'Exploration area',
        },
        {
          title: 'Clean authentication screen',
          note: 'Split layout pairs institutional identity with a focused credential form and Google sign-in option.',
          status: 'Implemented in build',
        },
      ],
      placeholder: {
        label: 'PROTOTYPE · PLACEHOLDER',
        title: 'Embedded Figma Prototype / Motion Clip',
        caption: 'Add a clickable Figma prototype link or short screen recording demonstrating key transitions.',
        ratio: 'wide',
      },
    },
    implementation: {
      intro:
        'Built and deployed as a full stack web application, giving direct insight into real data density, role permissions, and performance trade-offs.',
      stack: ['React 19', 'Express 5', 'PostgreSQL', 'Supabase', 'Google Gemini RAG', 'Groq'],
      highlights: [
        'Structured frontend around real institutional scale (~5,000 cases, 1,658 student records).',
        'Supported role-gated workflows across 5 user roles and a 4-stage escalation lifecycle.',
        'Integrated Gemini RAG for policy Q&A and Groq-powered Hindi-to-English voice input.',
      ],
    },
    learnings: {
      intro:
        'Reflections and future design improvements to revisit once formal Figma explorations and user reviews are carried out.',
      nextSteps: [
        'Formalize complete Figma screen explorations for every stage of the 4-tier workflow.',
        'Review form length, empty states, and table filtering with real campus users when possible.',
        'Document accessibility checks (contrast, keyboard navigation, focus states) across data-heavy screens.',
        'Consolidate shared UI primitives into a reusable Figma component library mapped 1:1 to React.',
      ],
      placeholder:
        '[Placeholder: Add personal reflections, actual feedback collected, and specific design changes made after future iterations.]',
    },
  },
  {
    id: 'nexlock',
    num: '02',
    projectName: 'NexLock',
    shortName: 'NexLock',
    category: 'Security Product · Product Design Exploration',
    title: 'Making secure password management feel effortless.',
    description:
      'A zero-knowledge password manager focused on secure credential management, accessible vault interactions, authentication, and user privacy.',
    liveUrl: 'https://nexlock-production.up.railway.app',
    panel: 'linear-gradient(145deg, #0B1A10 0%, #060B07 100%)',
    accent: '#57B887',
    accentSoft: '#ECF7F1',
    facts: [
      { value: 'Zero', label: 'Knowledge architecture' },
      { value: '4 types', label: 'Vault items (Logins, Cards, Notes, Files)' },
      { value: 'WebAuthn', label: 'Passkey support' },
      { value: 'Web + Ext', label: 'Platform surface' },
    ],
    designAreas: [
      'Password vault dashboard',
      'Authentication and onboarding',
      'Password management',
      'Security indicators',
      'Two-factor authentication',
      'Passkey experience',
      'Team sharing',
    ],
    overview: {
      summary:
        'NexLock is an existing zero-knowledge password manager where credentials, payment cards, secure notes, and files are encrypted in the browser (Argon2id, AES-256-GCM) before reaching the server, with vault fingerprints signed and anchored on Ethereum.',
      context:
        'This case study frames NexLock through a product-design lens — focusing on how to make high-assurance cryptography feel calm, approachable, and trustworthy without overwhelming everyday users.',
      myRole: 'Full Stack & Security Developer · Exploring UI/UX & Product Design Framing',
      statusNote:
        'Existing development build — Figma flows, wireframes, visual iterations, and usability testing are planned for future addition.',
    },
    problem: {
      statement:
        'Security tools often overwhelm users with technical jargon, cramped tables, and intimidating setup flows. When password management feels complicated, people avoid strong security habits like passkeys, 2FA, or organized credential hygiene.',
      points: [
        'Explaining zero-knowledge encryption clearly without burying users in cryptographic terms.',
        'Helping new users get past an empty vault quickly across logins, cards, notes, and files.',
        'Making sensitive actions (reveal password, copy secret, share with team) feel deliberate and safe.',
        'Designing authentication, 2FA, and passkey experiences that stay calm and friction-light.',
      ],
      placeholder:
        '[Placeholder: Add actual user feedback, onboarding friction observed, or support questions once gathered.]',
    },
    objectives: [
      'Give the vault dashboard a clear first-run state so users know what to add first.',
      'Surface password health and security indicators clearly without causing alert fatigue.',
      'Simplify authentication, two-factor setup, and WebAuthn passkey prompts into guided flows.',
      'Establish calm, unmistakable visual feedback for sensitive reveal, copy, and lock actions.',
      'Structure team sharing permissions so access scope stays transparent and revocable.',
      'Maintain visual consistency between the web vault and browser extension surface.',
    ],
    targetUsers: {
      intro:
        'Intended user groups for a privacy-first password manager. These represent structural audience categories — not completed user interviews or fabricated personas.',
      roles: [
        { name: 'Individual privacy-focused users', scope: 'Personal vault', access: 'Managing daily logins, payment cards, recovery notes, and encrypted files.' },
        { name: 'Security-conscious developers', scope: 'Keys & passkeys', access: 'Storing secrets, checking vault integrity, and using WebAuthn + 2FA.' },
        { name: 'Small teams / collaborators', scope: 'Shared credentials', access: 'Planned exploration for safe credential sharing with clear visibility.' },
      ],
      placeholder:
        '[Placeholder: Add validated user needs, mental models around zero-knowledge security, or interview takeaways when conducted.]',
    },
    userFlows: {
      intro:
        'Core journeys mapped from the product architecture, highlighting where clarity and trust matter most.',
      flows: [
        {
          title: 'First-time vault onboarding',
          steps: ['Create Account', 'Set Master Password', 'Setup 2FA / Passkey', 'Choose Item Type', 'Encrypt & Save'],
          note: 'Guided setup path designed to build confidence while keeping recovery and encryption expectations clear.',
        },
        {
          title: 'Daily credential & security flow',
          steps: ['Unlock Vault', 'Locate / Filter Item', 'Reveal or Copy Secret', 'Check Security Cue', 'Auto-lock'],
          note: 'Optimized for fast retrieval with intentional protection around sensitive fields.',
        },
      ],
      placeholder: {
        label: 'FIGJAM PLACEHOLDER',
        title: 'Auth, 2FA, Passkey & Sharing Flow Map',
        caption: 'Drop a FigJam flow covering onboarding, master-password unlock, recovery states, and team-sharing handoffs.',
        ratio: 'wide',
      },
    },
    informationArchitecture: {
      intro:
        'Navigation mirrors the live pill-bar structure, keeping core vault views one click away and secondary controls tucked cleanly.',
      nodes: [
        { group: 'Vault', items: ['Start your vault', 'Logins', 'Cards', 'Secure notes', 'Files'] },
        { group: 'Organization', items: ['All items', 'Favorites', 'Quick search'] },
        { group: 'Security', items: ['Strength indicators', 'Integrity status', '2FA & Passkeys'] },
        { group: 'Account & Sharing', items: ['Team sharing (exploration)', 'Settings', 'Profile menu'] },
      ],
      placeholder: {
        label: 'IA PLACEHOLDER',
        title: 'Web Vault & Extension IA Comparison',
        caption: 'Add a diagram showing how navigation condenses cleanly from desktop web app to Chrome extension popup.',
        ratio: 'wide',
      },
    },
    wireframes: {
      intro:
        'Reserved slots for low-fidelity Figma wireframes exploring trust cues, onboarding clarity, and credential management ergonomics.',
      slots: [
        {
          label: 'WIREFRAME 01 · PLACEHOLDER',
          title: 'Vault Dashboard & Empty State',
          caption: 'Low-fi layout exploring item categories, counts, and clear first-run calls to action.',
          ratio: '16/10',
        },
        {
          label: 'WIREFRAME 02 · PLACEHOLDER',
          title: 'Onboarding, 2FA & Passkey Setup',
          caption: 'Progressive disclosure flow turning security setup into approachable, bite-sized steps.',
          ratio: '16/10',
        },
        {
          label: 'WIREFRAME 03 · PLACEHOLDER',
          title: 'Security Indicators & Health View',
          caption: 'Exploring how weak/reused password warnings and tamper-evident integrity read calmly.',
          ratio: '16/10',
        },
        {
          label: 'WIREFRAME 04 · PLACEHOLDER',
          title: 'Team Sharing & Access Control',
          caption: 'Concept wireframe exploring shared vaults, member roles, and revoking access clearly.',
          ratio: '16/10',
        },
      ],
    },
    visualDesign: {
      intro:
        'NexLock uses a focused dark interface paired with restrained sage-green accents — evoking calm precision and private focus rather than loud "cybersecurity neon".',
      direction: [
        'Deep charcoal surfaces establish a quiet, distraction-free vault workspace.',
        'Muted emerald/sage accents highlight primary actions, active navigation, and safe states.',
        'High-contrast typography and crisp 1px borders keep controls scannable in low light.',
      ],
      palette: [
        { name: 'Vault Obsidian', hex: '#0B0C0B', usage: 'Primary dark canvas' },
        { name: 'Panel Charcoal', hex: '#101210', usage: 'Navigation pill & cards' },
        { name: 'Signal Sage', hex: '#57B887', usage: 'Primary CTAs & active bar' },
        { name: 'Soft White', hex: '#E7E9E7', usage: 'Headings & primary labels' },
        { name: 'Muted Steel', hex: '#8A8F8B', usage: 'Descriptions & secondary UI' },
      ],
      typographyNote:
        '[Placeholder: Add formalized Figma typography specs, monospace secret-field rules, and light/dark contrast checks.]',
      slots: [
        {
          label: 'VISUAL DESIGN · PLACEHOLDER',
          title: 'Figma Visual Exploration & Extension UI',
          caption: 'Space reserved for high-fidelity UI explorations across web vault, sign-in, and Chrome extension.',
          ratio: '16/9',
        },
      ],
    },
    components: {
      intro:
        'Core interface components designed to reinforce privacy and quick scanning across credential types.',
      items: [
        { name: 'Vault category tiles', purpose: 'Pair visual previews, counts, and direct “+ New” actions for Logins, Cards, Notes, and Files.' },
        { name: 'Floating pill navigation', purpose: 'Keep Vault, All items, Favorites, Security, and Settings compact and focused.' },
        { name: 'Masked secret fields', purpose: 'Monospace password and card displays with explicit reveal and copy feedback.' },
        { name: 'Strength & security badges', purpose: 'Clear, calm visual cues for credential health and verification status.' },
        { name: 'Passkey / 2FA prompt cards', purpose: 'Focused step cards guiding users through WebAuthn and verification codes.' },
        { name: 'Sharing permission rows', purpose: 'Clear member access indicators and quick revoke controls for future team sharing.' },
      ],
      placeholder: {
        label: 'DESIGN SYSTEM · PLACEHOLDER',
        title: 'Dark-Mode Component Library',
        caption: 'Add Figma screenshots showing input states, masked fields, security badges, toggles, and extension controls.',
        ratio: 'wide',
      },
    },
    finalInterface: {
      intro:
        'Preview of the existing live "Start your vault" screen alongside placeholders for authentication, security, passkeys, and team-sharing screens.',
      liveCaption: 'Existing live build preview — "Start your vault" dashboard rendered from the current application.',
      slots: [
        {
          label: 'SCREENSHOT 01 · PLACEHOLDER',
          title: 'Authentication & Onboarding',
          caption: 'Upload screenshots of sign-up, master-password creation, and unlock views.',
          ratio: '16/10',
        },
        {
          label: 'SCREENSHOT 02 · PLACEHOLDER',
          title: 'Password Management & Detail View',
          caption: 'Upload screenshot showing login editing, strength check, reveal, and copy states.',
          ratio: '16/10',
        },
        {
          label: 'SCREENSHOT 03 · PLACEHOLDER',
          title: '2FA & Passkey Experience',
          caption: 'Upload screenshots showing two-factor setup and WebAuthn passkey prompts.',
          ratio: '16/10',
        },
        {
          label: 'SCREENSHOT 04 · PLACEHOLDER',
          title: 'Security Indicators & Team Sharing',
          caption: 'Upload screenshots of integrity checks, security dashboard, and sharing concepts.',
          ratio: '16/10',
        },
      ],
    },
    interaction: {
      intro:
        'Small interaction cues carry enormous weight in security tools — confirming what stays encrypted, what is copied, and what needs attention.',
      annotations: [
        {
          title: 'First-run category cards',
          note: 'Presenting Logins, Cards, Secure notes, and Files with count badges (0) and instant “+ New” actions reduces blank-slate hesitation.',
          status: 'Implemented in build',
        },
        {
          title: 'Reveal-on-demand masking',
          note: 'Payment cards and passwords remain masked by default with deliberate toggle feedback for privacy in public spaces.',
          status: 'Implemented in build',
        },
        {
          title: 'Plain-language security feedback',
          note: 'Translating Argon2id, AES-256-GCM, and Ethereum anchor checks into short human cues keeps trust visible without jargon.',
          status: 'Exploration area',
        },
        {
          title: 'Passkey & extension handoff',
          note: 'Exploring smooth transitions and clear confirmation states across WebAuthn prompts and Chrome extension autofill.',
          status: 'Exploration area',
        },
      ],
      placeholder: {
        label: 'PROTOTYPE · PLACEHOLDER',
        title: 'Interactive Prototype / Micro-interaction Demo',
        caption: 'Add a clickable Figma prototype link or short recording showing unlock, copy, reveal, and passkey states.',
        ratio: 'wide',
      },
    },
    implementation: {
      intro:
        'Engineered end-to-end as a browser-encrypted web app and extension, informing realistic constraints around encryption latency, key states, and UX copy.',
      stack: ['Argon2id', 'AES-256-GCM', 'Ethereum', 'WebAuthn', 'Chrome Extension', 'React'],
      highlights: [
        'Client-side encryption ensures plaintext credentials never touch the backend.',
        'Signed vault fingerprints anchored on Ethereum detect tampering or rollback client-side.',
        'Built responsive vault categories covering logins, cards, secure notes, and encrypted files.',
      ],
    },
    learnings: {
      intro:
        'Opportunities to deepen the design craft and validate assumptions through future prototyping and feedback.',
      nextSteps: [
        'Design complete Figma explorations for team sharing, 2FA recovery, and extension autofill.',
        'Simplify cryptographic status copy so non-technical users understand tamper-evident checks quickly.',
        'Document accessibility across dark surfaces (contrast ratios, keyboard unlock flows, screen-reader labels).',
        'Gather real usability observations on onboarding and empty-vault clarity once prototypes are ready.',
      ],
      placeholder:
        '[Placeholder: Add real learnings, feedback notes, and follow-up design refinements once future testing is completed.]',
    },
  },
];

export const getCaseStudyById = (id: string): CaseStudyData | undefined =>
  CASE_STUDIES.find((c) => c.id === id);

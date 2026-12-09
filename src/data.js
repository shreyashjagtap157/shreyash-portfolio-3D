// All portfolio content lives here. Source of truth: Master Portfolio Context Dossier (29 Nov 2026).
// Rules: no invented metrics, titles, dates, certifications or availability.
// Maturity labels follow the dossier: Research, Specification, Prototype, In progress, Alpha, Candidate.

export const profile = {
  name: 'Shreyash Satish Jagtap',
  shortName: 'SJ',
  role: 'Research-led software engineer and independent systems builder',
  location: 'India',
  headline: 'Software engineering across languages, platforms, and intelligent systems.',
  tagline:
    'I study how complex systems should work, specify them, build them in verified stages, and report what the evidence supports.',
  intro:
    'I enjoy problems where the architecture matters as much as the implementation. I study the underlying models, examine trade-offs, define the intended behaviour, and build in stages that can be reviewed and tested. My independent projects cross conventional boundaries, from compilers and operating systems to agent platforms and enterprise applications. I care about technical ambition, and I am precise about what is implemented, what has been verified, and what remains open.',
  email: 'ssjagtap2016@gmail.com',
  github: 'https://github.com/shreyashjagtap157',
  linkedin: 'https://www.linkedin.com/in/shreyash-jagtap-48a359356/',
  portfolioUrl: 'https://shreyash-portfolio-3d.ssjagtap2016.workers.dev/',
  repoUrl: 'https://github.com/shreyashjagtap157/shreyash-portfolio-3d',
};

export const about = {
  heading: 'Architecture first, then implementation, then verification.',
  paragraphs: [
    'My work spans programming languages and compilers, operating-system foundations, symbolic-computing research, multi-agent systems, backend services and enterprise platforms. The thread connecting them is a way of working: understand the problem and the underlying model, define requirements and architecture, implement in bounded stages, verify with real tests, and report what is finished and what is not.',
    'Professionally I have worked on Django backend services during a Chordz Technologies internship (December 2024 to March 2026), and on Java, full-stack and generative-AI tooling during an internship at Puneri Pattern (from July 2026). Alongside that I build original systems, including Omni, a language and compiler platform in Rust.',
    'Over the long term I want to build original technology and products. That is an ambition, not a current company or commercial track record.',
  ],
};

// Method: Specify, Build, Verify, Report. Each stage names the artifact it produces.
export const method = [
  { step: '01', title: 'Specify', text: 'Frame the problem and constraints, and set testable acceptance criteria before depending on implementation.', output: 'Requirements, architecture record, acceptance checklist' },
  { step: '02', title: 'Build', text: 'Implement an accepted design through bounded, reviewable milestones with history preserved.', output: 'Working implementation, traceable commits' },
  { step: '03', title: 'Verify', text: 'Test against the declared requirements: unit and integration tests, static checks, CI and builds.', output: 'Dated evidence with revision, command and result' },
  { step: '04', title: 'Report', text: 'State what changed, what the evidence supports, known limits and the next milestone.', output: 'Honest status report and handoff' },
];

export const principles = [
  { title: 'Research before decisions', text: 'Establish the authoritative sources and alternatives before committing to a design.' },
  { title: 'Root causes, not workarounds', text: 'I do not hide failures behind mocks, weakened tests or suppressed warnings.' },
  { title: 'Honest status', text: 'Every project carries a maturity label, so nothing looks more finished than it is.' },
];

// Projects: 14 declared in the dossier. `featured` items get full cards; the rest are listed in the archive.
// `contribution` is intentionally absent until confirmed; forks and team work must be attributed explicitly.
export const projects = [
  {
    id: 'omni', name: 'Omni', group: 'Languages & Compilers', maturity: 'In progress', featured: true,
    summary: 'A programming language and compiler platform in Rust, designed specification-first: grammar, semantic analysis, intermediate representations and code generation.',
    limits: 'Not a stable release. Self-hosting is a long-term milestone, not a current claim.',
    stack: ['Rust', 'Compilers', 'Language specification'],
    href: 'https://github.com/shreyashjagtap157/Omni---New',
  },
  {
    id: 'helios', name: 'Helios', group: 'AI & Agent Systems', maturity: 'Specification', featured: true,
    summary: 'A specification for a deterministic, non-neural symbolic reasoning core. Foundation models are treated as bounded, untrusted perception components.',
    limits: 'No runtime implementation is claimed.',
    stack: ['Symbolic reasoning', 'Knowledge systems', 'Architecture'],
    href: 'https://github.com/shreyashjagtap157/Helios',
  },
  {
    id: 'nexusagent', name: 'NexusAgent', group: 'AI & Agent Systems', maturity: 'Alpha', featured: true,
    summary: 'A multi-agent orchestration platform: task decomposition, coordination, persistent state, and MCP tool integration.',
    limits: 'Alpha scope. Qualification with real model providers is still open.',
    stack: ['Python', 'Multi-agent orchestration', 'MCP'],
    href: 'https://github.com/shreyashjagtap157/nexus-agent',
  },
  {
    id: 'aetheros', name: 'AetherOS', group: 'Systems & Delivery', maturity: 'In progress', featured: true,
    summary: 'Operating-system architecture work: kernel and platform foundations, capability-based permissions and explicit resource budgets.',
    limits: 'Bounded kernel and platform scope. A complete general-purpose desktop or mobile OS is not claimed.',
    stack: ['Rust', 'OS architecture', 'Capabilities'],
    href: 'https://github.com/shreyashjagtap157/AetherOS',
  },
  {
    id: 'mosaic', name: 'Mosaic-µ', group: 'Languages & Compilers', maturity: 'Candidate', featured: true,
    summary: 'A Unicode-aware tokenizer and runtime with byte-authoritative token handling, source spans, a native C runtime, Rust components and Python wrappers.',
    limits: 'Release-acceptance gates (nightly, Miri, fuzzing, cross-platform CI) are still open.',
    stack: ['C', 'Rust', 'Python', 'Unicode'],
    href: 'https://github.com/shreyashjagtap157/Mosaic',
  },
  {
    id: 'uep', name: 'Universal Education Platform', group: 'Backend & APIs', maturity: 'In progress', featured: true,
    summary: 'A configurable, multi-tenant education and institutional platform separating platform, institution and teaching/learning roles.',
    limits: 'Full API coverage and enterprise identity qualification are not yet established.',
    stack: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    href: 'https://github.com/shreyashjagtap157/UEP',
  },
  {
    id: 'kilo', name: 'Kilo Code fork', group: 'AI & Agent Systems', maturity: 'In progress',
    summary: 'Fork-specific work on a specialist-agent coordination foundation: durable state, task claims, recovery and verification.',
    limits: 'Experimental model routing. This is fork work, not upstream Kilo Code.',
    stack: ['TypeScript', 'Agent orchestration'], href: 'https://github.com/shreyashjagtap157/kilocode',
  },
  {
    id: 'dnc', name: 'Dynamic Neural Computation', group: 'AI & Agent Systems', maturity: 'Research',
    summary: 'A research reference for a structural projector that validates governed graphs and builds a deterministic DAG representation.',
    limits: 'A non-production reference execution core.',
    stack: ['Python', 'Execution models', 'Formal methods'], href: 'https://github.com/shreyashjagtap157/Dynamic-Neural-Computing',
  },
  {
    id: 'trd', name: 'Tensor Ring Decomposition', group: 'AI & Agent Systems', maturity: 'In progress',
    summary: 'Tensor-ring decomposition implemented in Python and PyTorch, with experimental evaluation.',
    limits: 'No performance claims are published here until benchmarks are reconciled.',
    stack: ['Python', 'PyTorch', 'Numerical methods'], href: 'https://github.com/shreyashjagtap157/tensor-ring-decomposition',
  },
  {
    id: 'iot', name: 'Decentralized IoT Network', group: 'Systems & Delivery', maturity: 'Prototype',
    summary: 'A multi-component prototype covering IoT devices, decentralized coordination and smart-contract-related components.',
    limits: 'End-to-end device, backend, contract and mobile integration is not established.',
    stack: ['Python', 'IoT', 'Smart contracts'], href: 'https://github.com/shreyashjagtap157/decentralized-iot-network',
  },
  {
    id: 'actsconnect', name: 'ACTSConnect', group: 'Backend & APIs', maturity: 'Prototype',
    summary: 'A networking and application prototype with a React front end and a Spring Boot back end.',
    limits: 'Integrated build and repository layout still need confirmation.',
    stack: ['React', 'Spring Boot'], href: 'https://github.com/shreyashjagtap157/ACTSConnect',
  },
  {
    id: 'oldagehome', name: 'OldAgeHome', group: 'Backend & APIs', maturity: 'In progress',
    summary: 'A Django and REST API application under development.',
    limits: 'Some workflows are incomplete. Not production-validated.',
    stack: ['Python', 'Django', 'REST APIs'], href: 'https://github.com/shreyashjagtap157/OldAgeHome',
  },
  {
    id: 'milkyway', name: 'MilkyWay', group: 'Backend & APIs', maturity: 'In progress',
    summary: 'A Django service-oriented application under development.',
    limits: 'Reproducible setup and deployment qualification are still open.',
    stack: ['Python', 'Django'], href: 'https://github.com/shreyashjagtap157/MilkyWay',
  },
  {
    id: 'aios', name: 'AI-OS', group: 'AI & Agent Systems', maturity: 'Prototype',
    summary: 'An agent and multimodal-input prototype.',
    limits: 'This is not a bootable operating system.',
    stack: ['Python', 'Agents', 'Multimodal input'], href: 'https://github.com/shreyashjagtap157/ai-os',
  },
];

// Experience: only confirmed roles. The earlier trainee role (employer and dates unconfirmed) is omitted.
export const experience = [
  {
    role: 'Java Full Stack Developer with Generative AI (Intern)',
    org: 'Puneri Pattern',
    place: 'Magarpatta IT Park, Pune',
    period: 'Jul 2026 — Present',
    current: true,
  },
  {
    role: 'Django Backend Developer (Intern)',
    org: 'Chordz Technologies',
    place: 'India',
    period: 'Dec 2024 — Mar 2026',
    current: false,
  },
];

export const education = [
  { degree: 'B.E. Computer Science', org: 'Pune Institute of Computer Technology (PICT)', period: '2018 — 2022', detail: 'CGPA 8.73' },
  { degree: 'CDAC PG-DAC', org: 'Centre for Development of Advanced Computing', period: 'Completed 2024', detail: '' },
];

// Anthropic Academy courses are user-provided; no other certifications are listed.
export const certifications = [
  'Claude 101',
  'Building with the Claude API',
  'Claude Code in Action',
  'Introduction to MCP',
];

// Four evidence-linked capability groups. Lists name tools that appear in projects or work; no proficiency levels.
export const capabilities = [
  { group: 'AI & Agent Systems', items: ['Multi-agent orchestration', 'LLM and MCP APIs', 'Retrieval-augmented generation', 'Symbolic reasoning', 'PyTorch'] },
  { group: 'Backend & APIs', items: ['Django and Django REST Framework', 'Spring Boot', 'REST API design', 'PostgreSQL'] },
  { group: 'Languages & Compilers', items: ['Rust', 'Python', 'Java', 'C', 'Compiler construction', 'Language specification'] },
  { group: 'Systems & Delivery', items: ['Systems architecture', 'Operating-system architecture', 'CI/CD and automated testing', 'Git and GitHub', 'Ansible'] },
];

export const ticker = [
  'Specify', 'Build', 'Verify', 'Report', 'Rust', 'Python', 'Java', 'Django', 'Spring Boot', 'MCP', 'Compilers', 'Operating systems', 'Symbolic reasoning',
];

// All portfolio content lives here. Edit this file to change text, projects, experience.
// Rule: no invented metrics, titles, dates or availability. Maturity labels:
// research | specification | prototype | in progress | alpha | candidate

export const profile = {
  name: 'Shreyash Satish Jagtap',
  shortName: 'SJ',
  role: 'Backend Developer · Research-led Software Engineer',
  location: 'Pune, India',
  tagline: 'I build systems from specification to running software: AI agents, languages and backend services.',
  intro:
    'Backend developer based in Pune. I work across Django services, Java and generative-AI tooling, and I build original systems such as the Omni programming language, written in Rust. My long-term aim is to build original products and technology; services are secondary.',
  email: 'ssjagtap2016@gmail.com',
  github: 'https://github.com/shreyashjagtap157',
  linkedin: 'https://www.linkedin.com/in/shreyash-jagtap-48a359356',
};

export const method = [
  { step: '01', title: 'Specify', text: 'Write the problem, constraints and acceptance criteria before code.' },
  { step: '02', title: 'Build', text: 'Implement in small, reviewable increments.' },
  { step: '03', title: 'Verify', text: 'Test each increment against the specification.' },
  { step: '04', title: 'Report', text: 'Record what works, what does not and what changed.' },
];

export const projects = [
  {
    id: 'omni',
    name: 'Omni',
    group: 'Languages & Compilers',
    maturity: 'in progress',
    summary: 'A custom programming language bootstrapped in Rust, designed from a written specification.',
    stack: ['Rust', 'Language design', 'Compilers'],
    href: 'https://github.com/shreyashjagtap157',
  },
  {
    id: 'nexusagent',
    name: 'NexusAgent',
    group: 'AI & Agent Systems',
    maturity: 'in progress',
    summary: 'An AI agent system project. A detailed write-up is pending.',
    stack: ['Python', 'LLM APIs', 'Agents'],
    href: 'https://github.com/shreyashjagtap157',
  },
];

export const experience = [
  {
    role: 'Java Full Stack Developer with Generative AI (Intern)',
    org: 'Puneri Pattern Pvt. Ltd.',
    place: 'Magarpatta IT Park, Pune',
    period: '17 Jun 2026 — Present',
    current: true,
  },
  {
    role: 'Django Backend Developer (Intern)',
    org: 'Chordz Technologies',
    place: 'Pune, India',
    period: 'Dec 2024 — Mar 2026',
    current: false,
  },
];

export const education = [
  {
    degree: 'B.E. Computer Science',
    org: 'Pune Institute of Computer Technology (PICT)',
    period: '2018 — 2022',
    detail: 'CGPA 8.73',
  },
];

export const certifications = [
  'Claude 101',
  'Building with the Claude API',
  'Claude Code in Action',
  'Introduction to MCP',
];

export const capabilities = [
  { group: 'AI & Agent Systems', items: ['Agent design', 'LLM APIs', 'Model Context Protocol (MCP)', 'Claude API'] },
  { group: 'Backend & APIs', items: ['Django', 'REST APIs', 'Backend services', 'Java'] },
  { group: 'Languages & Compilers', items: ['Rust', 'Language design', 'Specification writing'] },
  { group: 'Systems & Delivery', items: ['Git and GitHub', 'Local-first tooling', 'Static deployment'] },
];

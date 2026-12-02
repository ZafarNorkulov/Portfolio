import {
  frontend,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  git,
  sass,
  nextjs,
  antd,
  vitejs,
  redux,
  reactquery,
  expo,
  telegram,
  anthropic,
  topskillDashboard,
  stiTransportation,
  onlessCover,
  seedCover,
  claudeIcon,
  codexIcon,
  geminiIcon,
  kimiIcon,
} from '../assets';
import onlessLogo from '../assets/company/onless.svg';
import mohirdevLogo from '../assets/company/mohirdev.svg';
import freelanceLogo from '../assets/company/freelance.svg';
import topskillLogo from '../assets/company/topskill.jpg';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'projects',
    title: 'Projects',
  },
  {
    id: 'work',
    title: 'Experience',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

export const profile = {
  name: 'Zafar Norkulov',
  role: 'Frontend Developer',
  email: 'norqulovzafar123@gmail.com',
  phone: '+998 95 779 78 89',
  location: 'Tashkent, Uzbekistan · Remote',
  cvUrl: '/Zafar_Norkulov_CV.pdf',
  telegram: 'https://t.me/Zafar_Norkulov',
  telegramHandle: '@Zafar_Norkulov',
  linkedin: 'https://www.linkedin.com/in/zafar-norkulov',
  linkedinHandle: 'in/zafar-norkulov',
  instagram: 'https://www.instagram.com/zafar__norkulov',
  instagramHandle: '@zafar__norkulov',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/zafar-norkulov' },
    { label: 'GitHub', url: 'https://github.com/ZafarNorkulov' },
    { label: 'Telegram', url: 'https://t.me/Zafar_Norkulov' },
  ],
};

export const stats = [
  { value: '4 yrs', label: 'commercial frontend' },
  { value: '9', label: 'products shipped' },
  { value: '3', label: 'platforms: web, mobile, Telegram' },
  { value: '4 AI', label: 'coding agents daily' },
];

const services = [
  {
    title: 'Web Apps',
    text: 'React, Next.js and TypeScript',
    icon: frontend,
  },
  {
    title: 'Mobile Apps',
    text: 'React Native and Expo',
    icon: expo,
  },
  {
    title: 'Telegram Mini Apps',
    text: 'Apps inside Telegram',
    icon: telegram,
  },
  {
    title: 'AI-assisted Development',
    text: 'Claude Code, Codex, Antigravity, Kimi',
    icon: anthropic,
  },
];

// Keep this list at 16 items or fewer: every ball is its own WebGL context
// and browsers drop the oldest context after about 16.
const technologies = [
  { name: 'HTML 5', icon: html },
  { name: 'CSS 3', icon: css },
  { name: 'SCSS', icon: sass },
  { name: 'JavaScript', icon: javascript },
  { name: 'TypeScript', icon: typescript },
  { name: 'React JS', icon: reactjs },
  { name: 'Next JS', icon: nextjs },
  { name: 'React Native / Expo', icon: expo },
  { name: 'TanStack Query', icon: reactquery },
  { name: 'Redux', icon: redux },
  { name: 'Tailwind CSS', icon: tailwind },
  { name: 'Ant Design', icon: antd },
  { name: 'Vite JS', icon: vitejs },
  { name: 'git', icon: git },
];

export const aiAgents = [
  { name: 'Claude Code', icon: claudeIcon },
  { name: 'OpenAI Codex', icon: codexIcon },
  { name: 'Antigravity (Gemini)', icon: geminiIcon },
  { name: 'Kimi Code', icon: kimiIcon },
];

export const aiTools = [
  'Agentic coding',
  'AI tri-review',
  'Prompt & context engineering',
  'MCP',
  'Custom agent skills',
];

const experiences = [
  {
    title: 'Frontend and React Native Developer',
    company_name: 'Onless',
    link: 'https://onless.uz',
    icon: onlessLogo,
    iconFull: true,
    iconBg: '#ffffff',
    date: 'Aug 2026 - Dec 2026',
    summary:
      'Online driving-school platform for Uzbekistan: web, iOS / Android and a Telegram Mini App.',
    points: [
      'Built the Telegram Mini App of the platform, sharing the design system and API with the web and mobile apps.',
      'Built the in-app video explanation player for exam questions (React Native, Expo), shipped behind a feature flag for a staged Android rollout.',
      'Wrote a typed API decoder and TanStack Query hooks that decide video access, and added a moving watermark to protect paid content.',
      'Designed every player state (loading, error, offline, dark mode) in 3 languages, covered with Jest tests.',
      'Introduced an AI tri-review: every PR was checked independently by Claude, Codex, Antigravity and Kimi.',
    ],
  },
  {
    title: 'Frontend Developer',
    company_name: 'Freelance, clients in Russia',
    icon: freelanceLogo,
    iconFull: true,
    iconBg: '#2563eb',
    date: 'Oct 2024 - Dec 2025',
    summary: 'Investment, startup and business web products for Russian-speaking teams.',
    points: [
      'Busipool: investment platform, built the client-facing frontend.',
      'Startup Seed: platform where founders publish projects and assemble teams, built project and profile pages.',
      'Faject: website of a web development studio presenting its services and portfolio.',
    ],
  },
  {
    title: 'Frontend Developer',
    company_name: 'Mohirdev',
    link: 'https://mohir.dev',
    icon: mohirdevLogo,
    iconBg: '#ffffff',
    date: 'Aug 2023 - Jan 2024',
    summary: 'Online IT education platform.',
    points: [
      'Built UI features of the learning platform: turned designs into responsive, reusable components connected to REST APIs.',
    ],
  },
  {
    title: 'Frontend Developer',
    company_name: 'Topskill',
    icon: topskillLogo,
    iconFull: true,
    iconBg: '#333333',
    date: 'Mar 2023 - Aug 2023',
    summary: 'Online platform selling courses in modern professions.',
    points: [
      'Built the course catalog and learning pages for courses in programming, graphic design and motion design (React, Next.js, React Query, Ant Design).',
    ],
  },
];

const projects = [
  {
    id: 'project-1',
    name: 'Onless',
    description:
      'Online driving-school platform for Uzbekistan. I built the Telegram Mini App and worked on the React Native (Expo) mobile app, available on Google Play.',
    tags: [
      { name: 'React Native', color: 'blue-text-gradient' },
      { name: 'Next JS', color: 'green-text-gradient' },
      { name: 'TanStack Query', color: 'pink-text-gradient' },
    ],
    image: onlessCover,
    demo: 'https://onless.uz',
    demoLabel: 'WEBSITE',
    store: 'https://play.google.com/store/apps/details?id=uz.onless.mobile',
  },
  {
    id: 'project-2',
    name: 'Startup Seed',
    description:
      'Platform where founders publish startup projects and assemble teams. I built the project and profile pages.',
    tags: [
      { name: 'React', color: 'blue-text-gradient' },
      { name: 'TypeScript', color: 'green-text-gradient' },
      { name: 'REST API', color: 'pink-text-gradient' },
    ],
    image: seedCover,
    demo: 'https://startap-seed.ru',
  },
  {
    id: 'project-3',
    name: 'Topskill',
    description:
      'Online platform selling courses in modern professions: programming, graphic design and motion design.',
    tags: [
      { name: 'React', color: 'blue-text-gradient' },
      { name: 'Next JS', color: 'green-text-gradient' },
      { name: 'React Query', color: 'green-text-gradient' },
      { name: 'Ant Design', color: 'pink-text-gradient' },
    ],
    image: topskillDashboard,
    repo: 'https://github.com/TopskillUz/topskill-site.git',
  },
  {
    id: 'project-4',
    name: 'STI Transportation',
    description: 'Website of a logistics and transportation company.',
    tags: [
      { name: 'Vite JS', color: 'blue-text-gradient' },
      { name: 'Tailwind CSS', color: 'green-text-gradient' },
    ],
    image: stiTransportation,
    repo: 'https://github.com/ZafarNorkulov/STI-Full.git',
    demo: 'https://sti-full.vercel.app',
  },
];

export { services, technologies, experiences, projects };

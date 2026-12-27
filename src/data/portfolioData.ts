export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  icon: 'sparkles' | 'code' | 'cpu';
}

export interface SkillItem {
  name: string;
  level?: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export type ProjectPreviewKind = 'ideal' | 'roy' | 'forest-hopper';

export interface FeaturedProject {
  id: string;
  number: string;
  title: string;
  category: string;
  status: 'Live' | 'Currently In Development';
  liveUrl?: string;
  githubUrl?: string;
  description: string;
  technologies: string[];
  contributions: string[];
  approach: string;
  highlight: string;
  verifiedNotes?: string[];
  previewKind: ProjectPreviewKind;
}

export interface OtherProject {
  id: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  technologies: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'monitor' | 'layout' | 'atom' | 'refresh' | 'rocket' | 'plug';
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const heroTechStack: string[] = [
  'React.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'MySQL',
  'MongoDB',
];

export const aboutParagraphs: string[] = [
  "I'm a final-year B.Tech Information Technology student and an aspiring professional Web Developer.",
  'I enjoy turning ideas into functional digital products, combining creative thinking with modern web technologies.',
  'My development journey includes building educational websites, restaurant web experiences and an independent 2D platformer game.',
  'I also explore AI-assisted development tools such as Antigravity to improve my workflow, experiment with ideas and accelerate implementation.',
  "I believe good development is not just about writing code. It's about understanding the problem, creating the right experience and delivering something useful.",
];

export const aboutHighlights: HighlightItem[] = [
  {
    id: 'creative-problem-solving',
    title: 'Creative Problem Solving',
    description:
      'Understanding the core user and business need before shaping clean, practical digital solutions.',
    icon: 'sparkles',
  },
  {
    id: 'modern-web-dev',
    title: 'Modern Web Development',
    description:
      'Building responsive, accessible interfaces and structured applications with React, TypeScript, and modern CSS.',
    icon: 'code',
  },
  {
    id: 'ai-assisted-building',
    title: 'AI-Assisted Building',
    description:
      'Using tools like Google Antigravity to accelerate prototyping and iteration while keeping full creative direction.',
    icon: 'cpu',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    subtitle: 'Core languages and UI frameworks',
    skills: [
      { name: 'HTML5', level: 'Advanced' },
      { name: 'CSS3', level: 'Advanced' },
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'React.js', level: 'Comfortable' },
      { name: 'TypeScript', level: 'Used in projects' },
    ],
  },
  {
    title: 'Database',
    subtitle: 'Relational & NoSQL data storage',
    skills: [
      { name: 'MySQL', level: 'Comfortable' },
      { name: 'MongoDB', level: 'Comfortable' },
    ],
  },
  {
    title: 'Development Tools',
    subtitle: 'Version control, AI workflow & game engine',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Google Antigravity' },
      { name: 'Godot Engine' },
    ],
  },
  {
    title: 'Additional Experience',
    subtitle: 'Capabilities across web & interactive media',
    skills: [
      { name: 'AI-assisted development' },
      { name: 'Responsive web design' },
      { name: 'Interactive UI development' },
      { name: '2D game development' },
      { name: 'Website deployment' },
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'ideal-neet-academy',
    number: '01',
    title: 'IDEAL NEET Academy',
    category: 'Educational Website',
    status: 'Live',
    liveUrl: 'https://idealneetacademy.in/',
    githubUrl: 'https://github.com/karuppasami2006/IDEAL',
    description:
      'A digital platform designed to create a welcoming online interface between students and a dedicated NEET coaching academy.',
    technologies: [
      'TypeScript',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Design',
      'Lucide Icons',
      'Backend & DB Integration',
    ],
    contributions: [
      'Independently conceived the website concept.',
      'Created the visual direction and page layouts.',
      'Developed custom background image/video transition experiences.',
      'Worked on responsive design across desktop and mobile viewports.',
      'Implemented navigation and interactive UI elements.',
      'Developed contact forms and student enquiry functionality.',
      'Worked on backend and database integration.',
    ],
    approach: 'Solo concept and creative direction with AI-assisted implementation.',
    highlight:
      "The unique background transition experience designed to make the website feel welcoming and connected to the academy's identity.",
    previewKind: 'ideal',
  },
  {
    id: 'roy-restaurant',
    number: '02',
    title: 'ROY Restaurant',
    category: 'Restaurant Web Application',
    status: 'Live',
    liveUrl: 'https://roy-ruby.vercel.app/',
    githubUrl: 'https://github.com/karuppasami2006/ROY',
    description:
      'A modern restaurant web experience designed to showcase a premium dining identity through an engaging digital interface.',
    technologies: [
      'React.js',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Motion',
      'Express',
      'SQLite',
    ],
    contributions: [
      'Directed the creative concept.',
      'Used Google Antigravity and AI assistance.',
      'Guided the visual design and interface development.',
      'Directed the implementation of project functionality.',
    ],
    approach:
      'AI-assisted development with personal creative and functional direction.',
    highlight:
      'Full-stack restaurant architecture featuring customer landing and restaurant detail views alongside table reservation, space management, and role-based manager/admin dashboards.',
    verifiedNotes: [
      'Customer pages: Landing, Home, and Restaurant Details',
      'Manager tools: Reservations, Spaces, and Dashboard',
      'Admin tools: Restaurants management and Dashboard',
    ],
    previewKind: 'roy',
  },
  {
    id: 'forest-hopper',
    number: '03',
    title: 'Forest Hopper',
    category: '2D Game Development',
    status: 'Currently In Development',
    description:
      'Forest Hopper is an original 2D fantasy platformer where players explore challenging environments, battle enemies and progress through different stages.',
    technologies: [
      'Godot 4.7.2',
      'GDScript',
      'Windows',
      'Android',
      '2D Physics & Combat',
    ],
    contributions: [
      'Designed the main character Finn and enemy roster (Tree Goblin, Spiky Snail, Frog).',
      'Implemented combat system featuring fireball attacks.',
      'Built checkpoints, stage progression, and escalating platforming challenges.',
      'Added Android touch controls alongside desktop playability.',
      'Directed character animations and enemy interaction mechanics.',
    ],
    approach:
      'Developed using Google Antigravity and AI assistance, with personal direction over game design, mechanics and gameplay improvements.',
    highlight:
      'Demonstrates creative systems thinking, combat mechanics, and cross-platform 2D gameplay design beyond conventional web development.',
    verifiedNotes: [
      'Engine: Godot 4.7.2 · Language: GDScript',
      'Target Platforms: Windows & Android (with touch controls)',
      'Status: Ongoing development',
    ],
    previewKind: 'forest-hopper',
  },
];

export const otherProjects: OtherProject[] = [
  {
    id: 'smart-calc',
    title: 'Smart-Calc',
    category: 'JavaScript Project',
    description:
      'A scientific calculator featuring mathematical operations, trigonometric functions, power operations, and keyboard input.',
    githubUrl: 'https://github.com/karuppasami2006/Smart-Calc',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'currency-converter',
    title: 'CC – Currency Converter',
    category: 'JavaScript Project',
    description:
      'A currency conversion project demonstrating interactive frontend development.',
    githubUrl: 'https://github.com/karuppasami2006/CC',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
  },
];

export const services: ServiceItem[] = [
  {
    id: 'responsive-web',
    title: 'Responsive Website Development',
    description:
      'Modern websites that adapt cleanly to desktops, tablets, and mobile devices.',
    icon: 'monitor',
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    description:
      'Interactive and user-friendly interfaces built with HTML, CSS, and JavaScript.',
    icon: 'layout',
  },
  {
    id: 'react-dev',
    title: 'React Website Development',
    description:
      'Component-based frontend applications engineered with React and TypeScript.',
    icon: 'atom',
  },
  {
    id: 'redesign',
    title: 'Website Redesign',
    description:
      'Improving existing website layouts, visual hierarchy, and overall usability.',
    icon: 'refresh',
  },
  {
    id: 'landing-page',
    title: 'Landing Page Development',
    description:
      'Focused, modern landing pages tailored for businesses, products, and services.',
    icon: 'rocket',
  },
  {
    id: 'integration',
    title: 'Website Functionality & Integration',
    description:
      'Contact forms, APIs, and database integration implemented where appropriate.',
    icon: 'plug',
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: '01',
    title: 'Understand',
    description: "Understand the client's requirements, goals and expectations.",
  },
  {
    step: '02',
    title: 'Plan & Design',
    description: 'Establish the structure, layout and visual direction.',
  },
  {
    step: '03',
    title: 'Develop',
    description:
      'Build the website using suitable technologies and test its functionality.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Review, refine and deploy the completed project.',
  },
];

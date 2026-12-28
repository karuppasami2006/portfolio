export type PlanetId =
  | 'sun'
  | 'earth'
  | 'mercury'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'neptune';

export interface PlanetDestination {
  id: PlanetId;
  navLabel: string;
  planetName: string;
  stationTitle: string;
  accent: string;
  secondaryAccent: string;
  position: [number, number, number];
  radius: number;
  stopProgress: number;
  portalStyle: string;
  tagline: string;
}

/**
 * Ordered 7-stop cosmic journey through the Solarverse.
 * Coordinates are spaced along a curved 3D path so the camera physically
 * travels from planet to planet through Droste-style recursive portals.
 */
export const PLANET_STOPS: PlanetDestination[] = [
  {
    id: 'sun',
    navLabel: 'HOME',
    planetName: 'SUN',
    stationTitle: 'Solar Command Platform',
    accent: '#FFD43B',
    secondaryAccent: '#FF8C42',
    position: [0, 0, 0],
    radius: 3.1,
    stopProgress: 0,
    portalStyle: 'Solar Flare Vortex',
    tagline: 'Center of the Digital Universe',
  },
  {
    id: 'earth',
    navLabel: 'ABOUT',
    planetName: 'EARTH',
    stationTitle: 'Earth Orbital Observatory',
    accent: '#35B8FF',
    secondaryAccent: '#36E0D0',
    position: [10, 1.5, -28],
    radius: 2.3,
    stopProgress: 1 / 6,
    portalStyle: 'Atmospheric Horizon Gate',
    tagline: 'Origin & Developer Journey',
  },
  {
    id: 'mercury',
    navLabel: 'SKILLS',
    planetName: 'MERCURY',
    stationTitle: 'Mercury Holo-Ring Array',
    accent: '#B79CFF',
    secondaryAccent: '#36E0D0',
    position: [-9, 2.2, -56],
    radius: 1.9,
    stopProgress: 2 / 6,
    portalStyle: 'Orbital Holo-Aperture',
    tagline: 'Core Stack & Craft Tools',
  },
  {
    id: 'mars',
    navLabel: 'PROJECTS',
    planetName: 'MARS',
    stationTitle: 'Mars Floating Shipyard',
    accent: '#FF654F',
    secondaryAccent: '#FFB15C',
    position: [8, -1.2, -84],
    radius: 2.25,
    stopProgress: 3 / 6,
    portalStyle: 'Crimson Canyon Crater',
    tagline: 'Built Worlds & Live Launches',
  },
  {
    id: 'jupiter',
    navLabel: 'SERVICES',
    planetName: 'JUPITER',
    stationTitle: 'Jupiter Cloud Installations',
    accent: '#FFB15C',
    secondaryAccent: '#FF8C42',
    position: [-10, 1.8, -112],
    radius: 3.0,
    stopProgress: 4 / 6,
    portalStyle: 'Amber Storm Eye',
    tagline: 'What I Build for Clients',
  },
  {
    id: 'saturn',
    navLabel: 'WORKFLOW',
    planetName: 'SATURN',
    stationTitle: 'Saturn Ring Track',
    accent: '#B79CFF',
    secondaryAccent: '#FFD43B',
    position: [9, 2.0, -140],
    radius: 2.55,
    stopProgress: 5 / 6,
    portalStyle: 'Prism Ring Gateway',
    tagline: 'From Idea to Launch',
  },
  {
    id: 'neptune',
    navLabel: 'CONTACT',
    planetName: 'NEPTUNE',
    stationTitle: 'Neptune Signal Station',
    accent: '#36E0D0',
    secondaryAccent: '#35B8FF',
    position: [0, 0.4, -168],
    radius: 2.45,
    stopProgress: 1,
    portalStyle: 'Deep Ocean Signal',
    tagline: 'Open Frequency for Collabs',
  },
];

export interface SolarSkillItem {
  name: string;
  group: 'Frontend' | 'Database' | 'Tools' | 'AI Workflow';
  note: string;
  color: string;
}

/**
 * Exact verified skill list without invented proficiency levels.
 */
export const solarSkills: SolarSkillItem[] = [
  { name: 'HTML', group: 'Frontend', note: 'Semantic structure & accessible markup', color: '#FF8C42' },
  { name: 'CSS', group: 'Frontend', note: 'Responsive layouts, Grid, Flexbox & Tailwind', color: '#35B8FF' },
  { name: 'JavaScript', group: 'Frontend', note: 'Interactive UI logic & modern ES features', color: '#FFD43B' },
  { name: 'React.js', group: 'Frontend', note: 'Component-based web applications & state', color: '#36E0D0' },
  { name: 'TypeScript', group: 'Frontend', note: 'Type-safe frontend & project structure', color: '#35B8FF' },
  { name: 'MySQL', group: 'Database', note: 'Relational database design & queries', color: '#FFB15C' },
  { name: 'MongoDB', group: 'Database', note: 'Document-based NoSQL data storage', color: '#36E0D0' },
  { name: 'Git & GitHub', group: 'Tools', note: 'Version control & collaborative shipping', color: '#B79CFF' },
  { name: 'Godot', group: 'Tools', note: '2D fantasy platformer game development', color: '#35B8FF' },
  { name: 'Antigravity', group: 'AI Workflow', note: 'AI-assisted building & rapid iteration', color: '#FF654F' },
];

export interface SolarServiceItem {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: 'monitor' | 'layout' | 'atom' | 'refresh' | 'database';
}

export const solarServices: SolarServiceItem[] = [
  {
    id: 'responsive',
    title: 'Responsive Website Development',
    description: 'Clean, adaptive websites that feel natural across desktop, tablet, and mobile.',
    color: '#35B8FF',
    icon: 'monitor',
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Interactive, accessible user interfaces built with HTML, CSS, and JavaScript.',
    color: '#FFD43B',
    icon: 'layout',
  },
  {
    id: 'react',
    title: 'React-Based Interfaces',
    description: 'Modular, maintainable component architectures powered by React.js & TypeScript.',
    color: '#36E0D0',
    icon: 'atom',
  },
  {
    id: 'redesign',
    title: 'Website Redesign & UI Improvements',
    description: 'Modernizing visual hierarchy, layout clarity, and user experience for existing sites.',
    color: '#FF8C42',
    icon: 'refresh',
  },
  {
    id: 'database',
    title: 'Database Integration',
    description: 'Connecting forms, APIs, and MySQL or MongoDB storage where appropriate.',
    color: '#B79CFF',
    icon: 'database',
  },
];

export interface SolarWorkflowItem {
  step: string;
  title: string;
  description: string;
  color: string;
}

export const solarWorkflow: SolarWorkflowItem[] = [
  {
    step: '01',
    title: 'Understand',
    description: 'Understand the requirements, goals, and target users.',
    color: '#FFD43B',
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Plan the structure, navigation flow, and user experience.',
    color: '#FF8C42',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Design the interface with clear hierarchy and visual balance.',
    color: '#FF654F',
  },
  {
    step: '04',
    title: 'Build',
    description: 'Build the functionality with clean, modular code.',
    color: '#B79CFF',
  },
  {
    step: '05',
    title: 'Test',
    description: 'Test responsiveness, links, and interactions across devices.',
    color: '#35B8FF',
  },
  {
    step: '06',
    title: 'Deliver',
    description: 'Refine details and deliver the completed project.',
    color: '#36E0D0',
  },
];

import type { IconKey } from '@/components/icons/icon-map';

export const skillsData: { name: string; icon: IconKey }[] = [
  { name: 'Java', icon: 'java' },
  { name: 'Spring Boot', icon: 'spring' },
  { name: 'SQL', icon: 'database' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'GraphQL', icon: 'graphql' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Kubernetes', icon: 'cloud' }, // Reusing cloud for K8s
  { name: 'Firebase', icon: 'firebase' },
  { name: 'Go', icon: 'rocket' }, // Reusing rocket for Go
  { name: 'Blockchain', icon: 'code' },
];

export const projectsData = [
  {
    title: 'E-commerce API - NodeJS Microservice',
    description:
      'Architected a distributed microservices-based e-commerce engine. Implemented high-performance user authentication, RESTful routing, and comprehensive regression testing. Optimized data handling with MongoDB resulting in sub-100ms response times.',
    image: 'https://placehold.co/1200x800.png',
    aiHint: 'e-commerce backend architecture',
    tags: ['Node.js', 'TypeScript', 'MongoDB', 'Docker', 'Redis'],
    links: [
      { icon: 'github', href: '#' },
      { icon: 'externalLink', href: '#' },
    ],
  },
  {
    title: 'GPT-Powered Analysis Tool',
    description:
      'Developed a sophisticated cross-platform application integrating LLM capabilities for real-time code analysis. Leveraged Flutter for the frontend and a Python-based backend for processing complex data queries.',
    image: 'https://placehold.co/1200x800.png',
    aiHint: 'ai analysis app',
    tags: ['Flutter', 'Dart', 'Gemini API', 'Firebase'],
    links: [
      { icon: 'github', href: '#' },
    ],
  },
];

export const experienceData = [
  {
    date: 'Oct 2024 – Present',
    title: 'Senior Software Engineer',
    company: 'Nucleus Software Exports Ltd',
    description:
      'Engineering high-scale digital lending infrastructure. Optimized system efficiency by 25% through advanced caching and database indexing. Leading the transition to a React-based micro-frontend architecture.',
  },
  {
    date: 'Feb 2024 – Sep 2024',
    title: 'Full Stack Engineer',
    company: 'SaralTech',
    description:
      'Led the design of a modular event-driven architecture. Improved system resilience and stability, handling a 30% increase in peak concurrent traffic.',
  },
  {
    date: 'Nov 2023 – Feb 2024',
    title: 'Mobile Engineer (Flutter)',
    company: 'The Vin Solutions',
    description:
      'Spearheaded the development of a real-time automotive inventory system. Focused on state management optimization and cross-platform performance.',
  },
  {
    date: '2020 - 2024',
    title: 'B.Tech in Computer Science',
    company: 'IILM College of Engineering',
    description:
      'Core focus on Operating Systems, Distributed Systems, and Advanced Algorithms. Graduated with Honors.',
  },
];

export const contactData = {
  email: 'jane@software-engineer.dev',
  socials: [
    { name: 'GitHub', icon: 'github', url: 'https://github.com' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com' },
    { name: 'Email', icon: 'mail', url: 'mailto:jane@software-engineer.dev' },
  ],
};

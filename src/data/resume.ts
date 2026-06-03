// Single source of truth for all portfolio content.
// Every word here comes from Shubham's résumé — edit this file to update the site.

export interface NavLink {
  id: string
  label: string
}

export interface Stat {
  value: string
  label: string
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface ExperienceProject {
  name: string
  bullets: string[]
  tech: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  projects: ExperienceProject[]
}

export interface ProjectItem {
  title: string
  org: string
  period: string
  description: string
  tech: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
}

export const profile = {
  name: 'Shubham Laxman Kadlag',
  shortName: 'Shubham Kadlag',
  initials: 'SK',
  title: 'Senior Software Engineer II',
  // A punchy one-liner distilled from the résumé summary.
  tagline:
    'Senior Full-Stack Engineer building high-performance, accessible EdTech for K-12.',
  location: 'Bengaluru, India',
  relocate: 'Open to relocate — Pune, Mumbai',
  email: 'kadlagshubham96@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shubham-kadlag',
  linkedinLabel: 'linkedin.com/in/shubham-kadlag',
  // Lives in /public — served relative to the site base.
  resumeFile: 'Shubham_Kadlag_Resume.pdf',
  summary:
    'Senior Full-Stack Software Engineer with 7+ years of experience building high-performance, accessible web applications in EdTech. Strong expertise in ReactJS, Redux-Saga, TypeScript, and WCAG 2.1 accessibility, with working knowledge of Java, REST APIs and MySQL. Actively leverage AI tools (GitHub Copilot, Cursor, Claude) in day-to-day development to accelerate delivery by ~40%. Proven track record of leading and mentoring frontend teams of 6–7 engineers and shipping scalable products used by K-12 educators and students.',
} as const

export const navLinks: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const stats: Stat[] = [
  { value: '7+', label: 'Years of experience' },
  { value: '6–7', label: 'Engineers led & mentored' },
  { value: '~40%', label: 'Faster delivery with AI' },
  { value: 'WCAG 2.1', label: 'Accessibility standard' },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript'],
  },
  {
    category: 'Frontend Frameworks',
    skills: [
      'ReactJS',
      'Redux',
      'Redux-Saga',
      'React Hooks',
      'Next.js',
      'Micro Frontend Architecture',
      'Monorepo',
      'Create.js',
      'HTML5 Canvas',
    ],
  },
  {
    category: 'UI/UX & Design Systems',
    skills: [
      'Styled-Components',
      'Sass',
      'Storybook',
      'Design Systems',
      'WCAG 2.1 Accessibility',
      'ARIA & Keyboard Navigation',
      'Responsive Design',
    ],
  },
  {
    category: 'Backend',
    skills: ['Node.js (basic)', 'Java (basic)', 'REST APIs', 'Service Integration'],
  },
  {
    category: 'Databases',
    skills: ['MySQL (queries & schema)'],
  },
  {
    category: 'Build & CI/CD',
    skills: ['NPM', 'PNPM', 'Webpack', 'Jenkins', 'Git', 'GitHub'],
  },
  {
    category: 'Testing & Quality',
    skills: ['Jest', 'Playwright', 'SonarQube', 'ESLint', 'Prettier'],
  },
  {
    category: 'Performance',
    skills: [
      'Code Splitting',
      'Lazy Loading',
      'Asset Caching',
      'Core Web Vitals',
      'Chrome DevTools',
    ],
  },
  {
    category: 'AI Tools',
    skills: ['GitHub Copilot', 'Cursor', 'Claude'],
  },
  {
    category: 'Collaboration',
    skills: ['Agile / Scrum', 'JIRA', 'Figma'],
  },
  {
    category: 'Leadership',
    skills: [
      'Team Leadership',
      'Mentoring',
      'Code Reviews',
      'Sprint Planning',
      'Stakeholder Communication',
    ],
  },
]

export const experience: ExperienceItem[] = [
  {
    role: 'Senior Software Engineer II',
    company: 'Curriculum Associates India Pvt. Ltd.',
    location: 'Bengaluru, India',
    period: 'Apr 2025 – Present',
    projects: [
      {
        name: 'Educator Dashboard',
        bullets: [
          'Leading a team of frontend engineers to design and deliver a scalable educator dashboard used by K-12 educators, applying Micro Frontend architecture and a monorepo setup to improve usability and performance across core teaching workflows.',
          'Built rich student reports that surface performance insights and recommend next steps, enabling educators to make timely, data-driven decisions for student growth.',
          'Contributed across the stack — ReactJS + TypeScript UI, Redux-Saga state flows, and Java / MySQL REST APIs — while enforcing WCAG 2.1 accessibility and code quality via ESLint, Prettier, and SonarQube.',
          'Strengthened test coverage with Jest and Playwright and streamlined delivery through Jenkins CI/CD pipelines.',
        ],
        tech: [
          'ReactJS',
          'TypeScript',
          'Redux-Saga',
          'Styled-Components',
          'Java',
          'MySQL',
          'REST APIs',
          'Jenkins',
          'Jest',
          'Playwright',
          'SonarQube',
          'Figma',
          'WCAG 2.1',
        ],
      },
      {
        name: 'Interactive Math & Reading Games',
        bullets: [
          'Led a team of 7 frontend developers to build interactive instructional games for K-12 students, delivering engaging English and Math learning experiences at scale.',
          'Owned architecture decisions, sprint planning, and delivery; mentored juniors on coding standards, accessibility, and peer code reviews; adopted AI tools (GitHub Copilot, Cursor, Claude) to accelerate day-to-day development by ~40%.',
        ],
        tech: ['ReactJS', 'Redux', 'Styled-Components', 'Storybook', 'Jest', 'WCAG 2.1', 'Figma'],
      },
    ],
  },
  {
    role: 'Software Development Team Lead (Frontend)',
    company: 'Mitr Learning & Media Pvt. Ltd.',
    location: 'Mumbai, India',
    period: 'Nov 2018 – Mar 2025',
    projects: [
      {
        name: 'Interactive Math Games',
        bullets: [
          'Built interactive math lessons using HTML5 Canvas and Create.js, delivering highly engaging digital learning experiences for students.',
          'Led a successful migration of the legacy codebase to ReactJS, measurably reducing initial load time and improving Core Web Vitals scores via code splitting, lazy loading, and asset caching — validated using Chrome DevTools.',
          'Managed the full development lifecycle — design, implementation, testing (Jest), deployment via Jenkins, and performance optimization — in a fast-paced agile environment.',
          'Promoted to Development Lead in Aug 2020; led a team of 6+ engineers, defined sprint goals in JIRA, delegated tasks, and ensured on-time, high-quality delivery.',
          'Mentored junior engineers on React best practices, accessibility, and code quality (ESLint, Prettier, peer reviews).',
        ],
        tech: [
          'ReactJS',
          'Create.js',
          'HTML5 Canvas',
          'Sass',
          'Jest',
          'Accessibility',
          'Webpack',
          'Jenkins',
          'Git',
          'GitHub',
        ],
      },
    ],
  },
]

export const projects: ProjectItem[] = [
  {
    title: 'Educator Dashboard',
    org: 'Curriculum Associates',
    period: '2025 – Present',
    description:
      'A scalable educator dashboard for K-12 teachers built on a Micro Frontend + monorepo architecture, with rich student reports that surface performance insights and recommend next steps for student growth.',
    tech: ['React', 'TypeScript', 'Redux-Saga', 'Java', 'MySQL', 'REST APIs', 'WCAG 2.1'],
  },
  {
    title: 'Interactive Math & Reading Games',
    org: 'Curriculum Associates',
    period: '2025',
    description:
      'Interactive instructional games delivering engaging English and Math learning experiences for K-12 students — built with a team of 7 and AI-accelerated development workflows.',
    tech: ['React', 'Redux', 'Styled-Components', 'Storybook', 'Jest'],
  },
  {
    title: 'Interactive Math Games — Canvas → React',
    org: 'Mitr Learning & Media',
    period: '2018 – 2025',
    description:
      'Highly interactive math lessons built with HTML5 Canvas & Create.js, then migrated to React — improving Core Web Vitals through code splitting, lazy loading, and asset caching.',
    tech: ['React', 'Create.js', 'HTML5 Canvas', 'Sass', 'Webpack'],
  },
]

export const education: EducationItem[] = [
  {
    degree: 'MBA — IT & Systems Management (ITSM)',
    institution: 'NMIMS Global University',
    period: '2021 – 2024',
  },
  {
    degree: 'B.E. — Information Technology',
    institution: 'AISSMS IOIT, Savitribai Phule Pune University',
    period: '2014 – 2018',
  },
]

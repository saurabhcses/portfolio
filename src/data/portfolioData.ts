export type ProjectCategory = 'All' | 'Full-Stack' | 'Frontend';

export interface ProjectItem {
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl: string;
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'ClientPulse CRM',
    subtitle: 'B2B SaaS Admin Dashboard',
    category: 'Full-Stack',
    featured: true,
    description:
      'Production-ready SaaS client and revenue dashboard with JWT authentication, role-based access control, PostgreSQL backend, and CSV reporting.',
    highlights: [
      'Server-side search, filter, sort & pagination',
      '6-month MRR analytics trend & KPI cards',
      '1-Click Demo Admin & Viewer access',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://clientpulse-crm-nine.vercel.app',
    repoUrl: 'https://github.com/saurabhcses/clientpulse-crm',
  },
  {
    title: 'NovaCart Store',
    subtitle: 'Full-Stack E-Commerce Platform',
    category: 'Full-Stack',
    featured: true,
    description:
      'Complete online storefront with category filtering, slide-over cart drawer, transactional PostgreSQL checkout, order tracking, and admin inventory panel.',
    highlights: [
      'Transactional order creation & stock updates',
      'Admin panel for products & order statuses',
      '1-Click Demo Customer & Admin login',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    liveUrl: 'https://novacart-store-xi.vercel.app',
    repoUrl: 'https://github.com/saurabhcses/novacart-store',
  },
  {
    title: 'PulseFlow SaaS',
    subtitle: 'Conversion-Focused SaaS Landing Page',
    category: 'Frontend',
    featured: true,
    description:
      'Modern SaaS marketing website featuring interactive product preview tabs, monthly/yearly pricing toggle, dark mode, FAQ accordion, and validated demo form.',
    highlights: [
      'Interactive 3-tab product telemetry preview',
      'Dynamic 20% yearly billing discount toggle',
      'Responsive mobile drawer & dark mode',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
    liveUrl: 'https://pulseflow-saas-gamma.vercel.app',
    repoUrl: 'https://github.com/saurabhcses/pulseflow-saas',
  },
  {
    title: 'MERN Todo App',
    subtitle: 'Authenticated Task Manager',
    category: 'Full-Stack',
    description:
      'Full-stack task management application with JWT authentication, bcrypt password hashing, Express REST API, and MongoDB persistence.',
    highlights: ['JWT auth & protected routes', 'Express 5 + Mongoose backend'],
    stack: ['React', 'Axios', 'Node.js', 'Express', 'MongoDB'],
    repoUrl: 'https://github.com/saurabhcses/mern-todo-app',
  },
  {
    title: 'Social Media App',
    subtitle: 'Interactive Social Platform UI',
    category: 'Frontend',
    description:
      'Social media web application built with React, TypeScript, Redux Toolkit state management, and React Router navigation.',
    highlights: ['Centralized Redux Toolkit state', 'TypeScript strict type safety'],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'React Router'],
    repoUrl: 'https://github.com/saurabhcses/social-media-app',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Frontend',
    skills: ['React.js', 'TypeScript', 'Tailwind CSS', 'JavaScript (ES6+)', 'Redux Toolkit', 'HTML5 / CSS3'],
  },
  {
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Core Java & JDBC'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Schema Design'],
  },
  {
    title: 'Tools & Cloud',
    skills: ['Git & GitHub', 'Vercel', 'Postman', 'Vite'],
  },
];

export const SERVICES = [
  {
    title: 'Custom Full-Stack Web Apps',
    description: 'End-to-end web applications built with React, TypeScript, Node.js, PostgreSQL, or MongoDB.',
  },
  {
    title: 'SaaS Dashboards & Admin Panels',
    description: 'Role-based portals with analytics charts, server-side search/filters, and CSV exports.',
  },
  {
    title: 'E-Commerce & Booking Platforms',
    description: 'Product catalogs, cart & checkout flows, order tracking, and admin inventory management.',
  },
  {
    title: 'High-Converting Landing Pages',
    description: 'Fast, mobile-first React & Tailwind websites designed to convert visitors into leads.',
  },
];

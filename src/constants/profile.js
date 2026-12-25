export const EMAIL = 'haris@agoratechnosolution.id';

export const projects = [
  {
    id: 'radio-coverage',
    title: 'Radio Coverage Communication System',
    tags: 'React, TypeScript, GIS, Data Visualization',
    tasks: [
      'Implemented interactive map visualizations using Cesium for terrain and coverage analysis.',
      'Developed complex form validations and state management for simulation parameters.',
      'Optimized rendering of large coverage datasets to ensure smooth performance.',
      'Integrated REST APIs for authenticating users and managing simulation jobs.',
      'Wrapped the web application into a desktop application using Electron JS.',
    ],
  },
  {
    id: 'asset-management',
    title: 'Asset Management Platform',
    tags: 'Enterprise, React, Management',
    tasks: [
      'Built a modular dashboard for real-time asset tracking and inventory management.',
      'Implemented Role-Based Access Control (RBAC) to manage permissions for different user tiers.',
      'Designed high-performance data tables with advanced filtering, sorting, and export capabilities.',
    ],
  },
  {
    id: 'fleet-management',
    title: 'Fleet Management Platform',
    tags: 'IoT, Real-time, Telemetry',
    tasks: [
      'Integrated WebSocket connections to handle high-frequency real-time vehicle position updates.',
      'Visualized telemetry data (speed, fuel, status) using interactive and responsive charts.',
      "Developed a 'Playback' feature allowing operators to replay historical route data on the map.",
      'Developed a live camera streaming feature with customizable grid layouts.',
    ],
  },
  {
    id: 'online-learning',
    title: 'Online Learning Platform',
    tags: 'React, TypeScript, Hono, PostgreSQL',
    tasks: [
      'Built a full-stack platform for live classes, class recordings, digital products and articles.',
      'Developed the web app in React and TypeScript, backed by a REST API with Hono, Prisma and PostgreSQL.',
      'Integrated Midtrans payments (virtual account, e-wallet and QRIS) with signature-verified webhooks and PDF invoices.',
      'Secured paid files with ownership checks and download links that expire.',
      'Built an admin dashboard to manage classes, products and articles.',
      'Set up unit, integration and end-to-end tests that run automatically in CI.',
    ],
  },
  {
    id: 'school-readiness',
    title: 'School Readiness Assessment',
    tags: 'React, TypeScript, QRIS Payments',
    tasks: [
      'Built a mobile-friendly web app that helps parents understand whether their child is ready to learn in a classroom.',
      'Developed a rule-based scoring engine in TypeScript that also handles unknown and missing answers.',
      "Kept children's data private by calculating results and generating the PDF report entirely on the device.",
      'Integrated Midtrans QRIS payments through serverless functions.',
      'Added saved drafts so parents can pause and continue the questionnaire later.',
      'Wrote unit tests for scoring, storage and payments, plus browser tests for Chrome and WebKit.',
    ],
  },
];

export const experience = [
  {
    years: '2025 - Present',
    role: 'Lead Frontend Developer',
    place: 'Agora Technosolution',
    summary:
      'Orchestrating the frontend architecture and leading a team of developers. Responsible for code quality standards, performance optimization, and scalable design patterns across multiple projects.',
  },
  {
    years: '2024 - 2025',
    role: 'Frontend Developer',
    place: 'Agora Technosolution',
    summary:
      'Developed responsive web applications using the React ecosystem. Collaborated with UI/UX designers to translate high-fidelity mockups into working interfaces.',
  },
  {
    years: '2022 - 2024',
    role: 'Frontend Developer',
    place: 'Alpha Beta Engineering',
    summary:
      'Started my career as a frontend developer, working on various client projects in React.',
  },
];

export const education = [
  { years: '2016 - 2020', name: 'Bachelor of Telecommunication Engineering', place: 'Telkom University' },
  { years: '2013 - 2016', name: 'SMA Muhammadiyah 1 Surakarta', place: 'Jawa Tengah' },
  { years: '2010 - 2013', name: 'SMP Al Fityan School Gowa', place: 'Sulawesi Selatan' },
];

export const certifications = [
  { years: '2022', name: 'The Complete JavaScript Course 2022: From Zero to Expert!', place: 'Udemy Course' },
  { years: '2022', name: 'Belajar Dasar Pemrograman JavaScript', place: 'Dicoding Indonesia' },
  { years: '2021', name: 'MERN Stack Web Development', place: 'BuildWithAngga' },
  { years: '2021', name: 'Belajar Dasar Pemrograman Web', place: 'Dicoding Indonesia' },
];

export const skills = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Vite', 'HTML5', 'CSS3'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'MongoDB'] },
  { title: 'Tools', items: ['Git', 'VS Code', 'Postman', 'Gemini', 'Claude'] },
];

export const socials = [
  { name: 'GitHub', url: 'https://github.com/harysreza' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/harizreza' },
  { name: 'Instagram', url: 'https://instagram.com/harizmohamadreza' },
];

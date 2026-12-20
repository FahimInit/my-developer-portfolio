import { z } from 'zod';
import type {
  CaseStudySpec,
  DeveloperProfile,
  EducationItem,
  ProcessStep,
  ProjectSpec,
  ScopeAddon,
  ServicePackage,
  SkillGroup,
} from '@/types';

export const estimateRequestSchema = z.object({
  packageId: z.enum(['figma-ui', 'node-api', 'fullstack-mvp']),
  addons: z
    .array(
      z.enum(['stripe-webhooks', 'auth-rbac', 'postgres-prisma', 'docker-cicd'])
    )
    .max(4)
    .default([]),
  urgency: z.enum(['standard', 'priority']).default('standard'),
  clientNotes: z
    .string()
    .trim()
    .min(10, 'Tell me a bit more about the project (at least 10 characters).')
    .max(600, 'Please keep it under 600 characters.'),
  targetStack: z
    .string()
    .trim()
    .max(80, 'Keep the stack note under 80 characters.')
    .optional(),
});

export const DEVELOPER_PROFILE: DeveloperProfile = {
  name: 'Md. Fahim Muhtashim',
  shortName: 'Fahim',
  brand: 'Fahim.dev',
  role: 'Full-Stack Web Developer',
  degree: 'BSc. in Computer Science & Engineering',
  university: 'AIUB',
  bio: 'Full-stack software developer based in Bangladesh building web applications with Next.js, React, TypeScript, and Node.js.',
  avatar: '/images/fahim-portrait.jpeg',
};

// Ordered newest-first: always prepend new projects at index 0.
// Both Classic View (ProjectShowcase + Hero CodeCard) and the 3D Concept Store read from here.
export const PROJECTS: ProjectSpec[] = [
  {
    id: 'brightline-plumbing',
    sku: 'Demo',
    aisleId: 'aisle-2',
    shelfLabel: 'Brightline Plumbing',
    title: 'Brightline Plumbing — Demo Website',
    category: 'React UI',
    tags: ['Cloudflare Pages', 'Responsive UI', 'Multi-Page Routing', 'Quote Flow'],
    shortDesc:
      'Demo project with a fictional business and sample licence details, showcasing responsive layout, suburb area tabs, and a quote request flow.',
    problemSolved:
      'Built as a standalone demo project with a fictional business and sample licence details to demonstrate fast mobile-first UI and clean multi-page routing.',
    architecture:
      'Lightweight static multi-page build deployed on Cloudflare Pages with sticky mobile quick-action bar, suburb zone tabs, and dedicated /services, /service-areas, /reviews, and /quote routes.',
    liveUrl: 'https://brightline-plumbing-brisbane.pages.dev/',
    previewImage: '/images/brightline-mobile.png',
  },
  {
    id: 'artist-portfolio',
    sku: 'Project 01',
    aisleId: 'aisle-2',
    shelfLabel: 'Artist Monograph',
    title: '2D Illustration & Artist Portfolio',
    category: 'React UI',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Playwright'],
    feature:
      'Interactive art-book homepage, work gallery with lightbox, before/after process slider and a commission enquiry form.',
    shortDesc:
      'Interactive 2D illustration monograph and commercial artist portfolio with smooth gallery transitions and commission showcase.',
    problemSolved:
      'Gave a commercial 2D illustrator an editorial-grade gallery and commission showcase that loads fast and feels tactile across desktop and mobile.',
    architecture:
      'Next.js App Router with TypeScript, Tailwind CSS layout tokens, and hardware-accelerated Framer Motion transitions.',
    githubUrl: 'https://github.com/FahimInit/Artist_Portfolio',
    liveUrl: 'https://artist-portfolio-bice-gamma.vercel.app/',
    previewImage: '/previews/artist-portfolio.png',
  },
  {
    id: 'learnsphere-lms',
    sku: 'Project 02',
    aisleId: 'aisle-2',
    shelfLabel: 'LearnSphere LMS',
    title: 'LearnSphere LMS',
    category: 'Full-Stack MERN',
    tags: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Docker'],
    feature:
      'Student, instructor and admin roles with auto-graded quizzes, real-time Socket.IO notifications and verifiable completion certificates.',
    shortDesc:
      'Learning management platform for creating courses, managing student enrollments, and tracking lessons in one place.',
    problemSolved:
      'Gave instructors and learners a clean, self-hosted course platform with role-based dashboards and containerized deployment.',
    architecture:
      'TypeScript React (Vite) frontend backed by an Express & MongoDB REST API with Socket.IO, packaged with Docker and GitHub Actions CI.',
    githubUrl: 'https://github.com/FahimInit/learnsphere-lms',
    liveUrl: 'https://learnsphere-lms-three.vercel.app',
    previewImage: '/previews/learnsphere-lms.png',
  },
  {
    id: 'inventory-order-manager',
    sku: 'Project 03',
    aisleId: 'aisle-1',
    shelfLabel: 'Inventory SaaS',
    title: 'Inventory & Order Management',
    category: 'Full-Stack Next.js',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker'],
    feature:
      'Stock reservations use row-level locking to prevent overselling, and every stock change is written to an append-only movement ledger.',
    shortDesc:
      'Multi-tenant SaaS app for tracking product stock, managing incoming orders, and monitoring fulfillment status from one dashboard.',
    problemSolved:
      'Replaced scattered spreadsheets with a centralized order and inventory tracker so stock levels stay accurate as orders move through.',
    architecture:
      'Next.js 15 frontend paired with an ASP.NET Core (.NET 9) Clean Architecture backend and PostgreSQL.',
    githubUrl: 'https://github.com/FahimInit/Enterprise-Inventory-and-Order-Management-SaaS',
    liveUrl: 'https://enterprise-inventory-and-order-mana.vercel.app/',
    previewImage: '/previews/inventory-order-manager.jpg',
  },
  {
    id: 'multi-tenant-saas',
    sku: 'Project 04',
    aisleId: 'aisle-1',
    shelfLabel: 'MultiTenantSaaS',
    title: 'MultiTenantSaaS',
    category: 'Full-Stack Next.js',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Redis'],
    feature:
      'Tenant-isolated workspaces with custom RBAC roles, email invitations, plan-based seat quotas and audit logs.',
    shortDesc:
      'A team workspace app where every organization gets its own isolated space, with roles and permissions for its members.',
    problemSolved:
      'Gave multiple teams a single deployed app where each organization only sees its own data, members, and billing settings.',
    architecture:
      'Next.js App Router frontend connected to an ASP.NET Core Clean Architecture API with tenant-scoped role checks.',
    githubUrl: 'https://github.com/FahimInit/MultiTenantSaaS',
    liveUrl: 'https://multi-tenant-saa-s-seven.vercel.app/',
    previewImage: '/previews/multi-tenant-saas.png',
  },
];

export const TECH_STACK: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    label: 'Backend & Languages',
    items: ['Node.js', 'Express', 'Python', 'C++', 'Java', 'PostgreSQL', 'Prisma', 'MongoDB', 'Redis'],
  },
  {
    label: 'Tools & Workflow',
    items: ['Git', 'Docker', 'Vercel', 'Figma', 'Stripe API', 'REST APIs'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'BSc. in Computer Science & Engineering',
    institution: 'American International University-Bangladesh (AIUB)',
    duration: '2023 – Present',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Rajshahi Education Board Govt. Model School & College',
    duration: '2020 – 2022',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Niamatpur Government Bahumukhi Model High School',
    duration: '2015 – 2020',
  },
];

export const CASE_STUDIES: CaseStudySpec[] = [
  {
    id: 'cs-artist-portfolio',
    projectId: 'artist-portfolio',
    title: '2D Illustration & Artist Portfolio',
    problem:
      'A commercial 2D illustrator needed an editorial-grade showcase and commission storefront that stayed quick to load across desktop and mobile without heavy template bloat.',
    built:
      'Built a Next.js App Router storefront with TypeScript, structured Tailwind layout tokens, responsive gallery views, and hardware-accelerated transitions deployed on Vercel.',
    result:
      'TODO: Add verified client launch outcome, page speed metrics, or commission conversion notes.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    liveUrl: 'https://artist-portfolio-bice-gamma.vercel.app/',
    githubUrl: 'https://github.com/FahimInit/Artist_Portfolio',
  },
  {
    id: 'cs-inventory-order-manager',
    projectId: 'inventory-order-manager',
    title: 'Inventory & Order Management SaaS',
    problem:
      'Manual spreadsheets left multi-warehouse stock counts and incoming order statuses out of sync across fulfillment steps.',
    built:
      'Built a Next.js 15 multi-tenant dashboard integrated with a typed backend API and PostgreSQL to centralize SKU levels, orders, and replenishment tracking.',
    result:
      'TODO: Add real business impact metrics, user count, or time-saved outcomes once confirmed.',
    stack: ['Next.js 15', 'TypeScript', 'ASP.NET Core', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://enterprise-inventory-and-order-mana.vercel.app/',
    githubUrl:
      'https://github.com/FahimInit/Enterprise-Inventory-and-Order-Management-SaaS',
  },
  {
    id: 'cs-multi-tenant-saas',
    projectId: 'multi-tenant-saas',
    title: 'MultiTenantSaaS Workspace Platform',
    problem:
      'Growing teams needed a shared SaaS deployment where each organization kept strict workspace isolation, member invites, and role-based permissions.',
    built:
      'Engineered an App Router React/Next.js frontend connected to an API with tenant-scoped RBAC checks, seat tracking, and organization overview controls.',
    result:
      'TODO: Add production adoption metrics, agency/client feedback, or Lighthouse audit numbers.',
    stack: ['Next.js', 'TypeScript', 'ASP.NET Core', 'RBAC', 'Tailwind CSS'],
    liveUrl: 'https://multi-tenant-saa-s-seven.vercel.app/',
    githubUrl: 'https://github.com/FahimInit/MultiTenantSaaS',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Brief & scope',
    text: 'We talk through what you need and agree a written scope of pages and features.',
  },
  {
    title: 'Fixed-price quote',
    text: 'You get one fixed price for that scope. Work starts after a 50% upfront payment.',
  },
  {
    title: 'Build with a live preview',
    text: 'You get a live preview link early, so you can review progress and give feedback as it is built.',
  },
  {
    title: 'Handover',
    text: 'I deploy the project and hand over the code, accounts and access.',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'figma-ui',
    title: 'Figma to React',
    priceRange: '$60 – $150',
    minUsd: 60,
    maxUsd: 150,
    turnaround: '2–4 days',
    minDays: 2,
    maxDays: 4,
    description: 'Your design, built as a clean, responsive React or Next.js site.',
    deliverables: [
      'Looks right on mobile, tablet and desktop',
      'Reusable components',
      'Live preview link to review',
    ],
    iconName: 'laptop',
  },
  {
    id: 'node-api',
    title: 'Node.js API',
    priceRange: '$80 – $200',
    minUsd: 80,
    maxUsd: 200,
    turnaround: '3–5 days',
    minDays: 3,
    maxDays: 5,
    description: 'A backend for your app: endpoints, database, auth and integrations.',
    deliverables: [
      'Login and user roles',
      'PostgreSQL or MongoDB setup',
      'Docs and a Postman collection',
    ],
    iconName: 'server',
  },
  {
    id: 'fullstack-mvp',
    title: 'Full-stack MVP',
    priceRange: '$250 – $600+',
    minUsd: 250,
    maxUsd: 600,
    turnaround: '1–3 weeks',
    minDays: 7,
    maxDays: 21,
    description: 'Your idea taken from zero to a working, deployed product.',
    deliverables: [
      'Frontend, backend and database',
      'Admin dashboard and auth',
      'Deployed on your domain',
    ],
    iconName: 'cpu',
  },
];

export const SCOPE_ADDONS: ScopeAddon[] = [
  {
    id: 'stripe-webhooks',
    label: 'Payments (Stripe)',
    addedMinUsd: 55,
    addedMaxUsd: 110,
    addedDays: 2,
  },
  {
    id: 'auth-rbac',
    label: 'Login & user roles',
    addedMinUsd: 45,
    addedMaxUsd: 90,
    addedDays: 1,
  },
  {
    id: 'postgres-prisma',
    label: 'Database setup',
    addedMinUsd: 50,
    addedMaxUsd: 100,
    addedDays: 2,
  },
  {
    id: 'docker-cicd',
    label: 'Docker & auto-deploy',
    addedMinUsd: 40,
    addedMaxUsd: 75,
    addedDays: 1,
  },
];

export const PORTFOLIO_CATALOG = {
  profile: DEVELOPER_PROFILE,
  projects: PROJECTS,
  skills: TECH_STACK,
  education: EDUCATION,
  processSteps: PROCESS_STEPS,
  packages: SERVICE_PACKAGES,
  addons: SCOPE_ADDONS,
  caseStudies: CASE_STUDIES,
} as const;

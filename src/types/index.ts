export type ThemeId = 'obsidian' | 'linear' | 'emerald';

export type ViewMode = '3d' | 'classic';

export type DemoType = 'ecommerce' | 'visualizer' | 'analytics';

export type ProjectCategory =
  | 'Full-Stack Next.js'
  | 'Full-Stack MERN'
  | 'React UI'
  | 'Node.js & Python';

export type AisleId = 'aisle-1' | 'aisle-2';

export interface ProjectSpec {
  id: string;
  sku: string;
  aisleId: AisleId;
  shelfLabel: string;
  title: string;
  category: ProjectCategory;
  tags: string[];
  shortDesc: string;
  /** One concrete feature line shown on the project card. */
  feature?: string;
  problemSolved?: string;
  architecture?: string;
  codeSnippet?: string;
  githubUrl?: string;
  liveUrl?: string;
  previewImage?: string;
  demoType?: DemoType;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export interface CaseStudySpec {
  id: string;
  projectId: string;
  title: string;
  problem: string;
  built: string;
  result: string;
  stack: string[];
  liveUrl: string;
  githubUrl?: string;
}

export interface DeveloperProfile {
  name: string;
  shortName: string;
  brand: string;
  role: string;
  degree: string;
  university: string;
  bio: string;
  avatar: string;
}

export type PackageId = 'figma-ui' | 'node-api' | 'fullstack-mvp';

export type AddonId =
  | 'stripe-webhooks'
  | 'auth-rbac'
  | 'postgres-prisma'
  | 'docker-cicd';

export type UrgencyLevel = 'standard' | 'priority';

export interface ServicePackage {
  id: PackageId;
  title: string;
  priceRange: string;
  minUsd: number;
  maxUsd: number;
  turnaround: string;
  minDays: number;
  maxDays: number;
  description: string;
  deliverables: string[];
  iconName: 'laptop' | 'server' | 'cpu';
}

export interface ScopeAddon {
  id: AddonId;
  label: string;
  addedMinUsd: number;
  addedMaxUsd: number;
  addedDays: number;
}

export interface EstimateMilestone {
  phase: string;
  percentage: number;
  amountMin: number;
  amountMax: number;
  deliverable: string;
}

export interface EstimateRequestPayload {
  packageId: PackageId;
  addons: AddonId[];
  urgency: UrgencyLevel;
  clientNotes: string;
  targetStack?: string;
}

export interface EstimateResponsePayload {
  id: string;
  generatedAt: string;
  packageTitle: string;
  estimatedMinUsd: number;
  estimatedMaxUsd: number;
  estimatedTimeline: string;
  milestones: EstimateMilestone[];
  sanitizedNotes: string;
  briefMarkdown: string;
  securityMeta: {
    validatedBy: 'zod';
    sanitized: boolean;
    originVerified: boolean;
  };
}

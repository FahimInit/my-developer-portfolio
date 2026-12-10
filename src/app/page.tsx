import Image from 'next/image';
import {
  Code2,
  GraduationCap,
  Linkedin,
  Mail,
  MessageSquare,
  Monitor,
  Rocket,
  Server,
  Wrench,
} from 'lucide-react';
import { PortfolioShell } from '@/components/layout/PortfolioShell';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  DEVELOPER_PROFILE,
  EDUCATION,
  PROCESS_STEPS,
  TECH_STACK,
} from '@/data/portfolio-catalog';
import { ForAgencies } from '@/features/agencies/ForAgencies';
import { CaseStudies } from '@/features/case-studies/CaseStudies';
import { Hero } from '@/features/hero/Hero';
import { TechMarquee } from '@/features/hero/TechMarquee';
import { ProjectShowcase } from '@/features/project-sandboxes/ProjectShowcase';
import { ScopeCalculator } from '@/features/scope-calculator/ScopeCalculator';
import { env } from '@/lib/env';

const SKILL_ICONS: Record<string, typeof Monitor> = {
  Frontend: Monitor,
  'Backend & Languages': Server,
  'Tools & Workflow': Wrench,
};

const STEP_ICONS = [MessageSquare, Code2, Rocket];

export default function HomePage() {
  const classicView = (
    <>
      <Hero
        availability={env.NEXT_PUBLIC_AVAILABILITY_STATUS}
        githubUrl={env.NEXT_PUBLIC_GITHUB_URL}
      />
      <TechMarquee />

      <ForAgencies
        contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL}
        linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
      />

      <CaseStudies />

      <ProjectShowcase />

      <section id="skills" className="scroll-mt-20 border-t border-line-subtle">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="02 — Skills & Education" title="What I work with" />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TECH_STACK.map((group) => {
              const Icon = SKILL_ICONS[group.label] ?? Wrench;
              return (
                <Card key={group.label} interactive className="p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-glow text-accent-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-ink-primary">{group.label}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-line-subtle bg-canvas/60 px-3 py-1.5 text-sm text-ink-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {EDUCATION.map((item) => (
              <Card key={item.degree} interactive className="flex items-start gap-3.5 p-5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-subtle bg-canvas text-accent-primary">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <span className="font-mono text-[11px] text-accent-primary">
                    {item.duration}
                  </span>
                  <h4 className="mt-0.5 text-sm font-semibold text-ink-primary">
                    {item.degree}
                  </h4>
                  <p className="mt-1 text-xs text-ink-muted">{item.institution}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-20 border-t border-line-subtle bg-elevated/30">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="03 — Process" title="How we'd work together" />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = STEP_ICONS[i] ?? Code2;
              return (
                <Card key={step.title} interactive className="relative overflow-hidden p-6">
                  <span className="absolute -right-2 -top-4 font-mono text-7xl font-bold text-white/[0.04]">
                    0{i + 1}
                  </span>
                  <Icon className="h-6 w-6 text-accent-primary" />
                  <h3 className="mt-4 text-lg font-semibold text-ink-primary">{step.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{step.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <ScopeCalculator
        contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL}
        linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
      />

      <section id="contact" className="scroll-mt-20 border-t border-line-subtle bg-elevated/30">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex items-start gap-4 sm:items-center">
            <Image
              src={DEVELOPER_PROFILE.avatar}
              alt={DEVELOPER_PROFILE.name}
              width={64}
              height={64}
              sizes="64px"
              className="h-16 w-16 shrink-0 rounded-2xl border border-line-hover object-cover object-top shadow-lg shadow-black/40"
            />
            <div>
              <h3 className="text-xl font-semibold text-ink-primary">
                Ready to ship your next build?
              </h3>
              <p className="mt-1.5 max-w-xl text-sm text-ink-muted">
                Available for white-label agency overflow and direct fixed-price projects across the
                UK, US, Canada, and Australia. Small paid test projects welcome.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${env.NEXT_PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent(
                'Project inquiry — Next.js development'
              )}`}
              className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-5 py-2.5 text-sm font-semibold text-[#05080D] shadow-glow-sm transition hover:shadow-glow hover:brightness-110"
            >
              <Mail className="h-4 w-4" />
              Hire me (Email)
            </a>
            <a
              href={env.NEXT_PUBLIC_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line-subtle bg-elevated px-4 py-2.5 text-sm font-medium text-ink-primary transition hover:border-line-hover"
            >
              <Linkedin className="h-4 w-4 text-accent-primary" />
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <PortfolioShell
      contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL}
      linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
      githubUrl={env.NEXT_PUBLIC_GITHUB_URL}
      classicView={classicView}
    />
  );
}

import Image from 'next/image';
import { Github, Linkedin, Mail } from 'lucide-react';
import { DEVELOPER_PROFILE, EDUCATION } from '@/data/portfolio-catalog';

interface ProcessAboutSectionProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free 5-Minute Check',
    body: 'Send your current site or trade and suburbs. I reply within 1 business day with clear notes and a fixed quote.',
  },
  {
    step: '02',
    title: 'Built On Schedule',
    body: 'Share your logo, phone number, services, and real job photos. You get a private preview link to test on your phone.',
  },
  {
    step: '03',
    title: 'Launch & Support',
    body: 'We connect your domain cleanly and go live. Whenever you need changes, support replies within 1 business day.',
  },
];

const STACK_TILES = [
  { abbr: 'NX', label: 'Next.js', color: 'text-white' },
  { abbr: 'RE', label: 'React', color: 'text-[#38bdf8]' },
  { abbr: 'TS', label: 'TypeScript', color: 'text-[#60a5fa]' },
  { abbr: 'ND', label: 'Node.js', color: 'text-[#4ade80]' },
  { abbr: 'TW', label: 'Tailwind', color: 'text-[#22d3ee]' },
  { abbr: 'PG', label: 'Postgres', color: 'text-[#93c5fd]' },
  { abbr: 'DK', label: 'Docker', color: 'text-[#38bdf8]' },
  { abbr: 'CF', label: 'Cloudflare', color: 'text-[#fb923c]' },
];

export function ProcessAboutSection({
  contactEmail,
  linkedinUrl,
  githubUrl,
}: ProcessAboutSectionProps) {
  return (
    <>
      <section id="process" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="mx-auto mb-14 max-w-[560px] text-center">
            <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
              Process
            </h2>
            <p className="text-sm text-ink-muted sm:text-[0.95rem]">
              A streamlined three-step workflow from website check to live launch and ongoing care.
            </p>
          </div>

          <div className="mb-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="card-hover-lift group process-card-bg relative overflow-hidden rounded-2xl border border-white/[0.08] p-7"
              >
                <div className="-ml-2 -mt-2 mb-7 select-none text-[5.25rem] font-extrabold leading-[0.82] tracking-tighter text-[#2563eb]/90 transition-colors duration-300 group-hover:text-[#3b82f6] sm:text-[6rem]">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-ink-primary">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="card-hover-lift flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0a0f1c] px-6 py-4 sm:px-7">
            <strong className="text-sm font-medium text-ink-primary sm:text-[0.95rem]">
              Have a specific timeline, trade site, or custom web app in mind?
            </strong>
            <a
              href="#contact"
              className="btn-blue-primary inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-white"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="mx-auto mb-14 max-w-[560px] text-center">
            <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
              About Me
            </h2>
            <p className="text-sm text-ink-muted sm:text-[0.95rem]">
              Direct full-stack engineering paired with clean, reliable delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.88fr_1.32fr]">
            {/* Left Lit Portrait Profile Card */}
            <div className="card-hover-lift flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0f1c] p-7 text-center">
              <div className="relative mb-3 flex h-[250px] w-full items-center justify-center">
                <div
                  aria-hidden="true"
                  className="hero-blue-glow pointer-events-none absolute h-[240px] w-[240px] rounded-full"
                />
                <div className="portrait-blend-mask relative z-10 h-[245px] w-[220px]">
                  <Image
                    src={DEVELOPER_PROFILE.avatar}
                    alt={DEVELOPER_PROFILE.name}
                    fill
                    sizes="220px"
                    className="object-cover object-top brightness-[0.94] contrast-[1.06]"
                  />
                </div>
              </div>

              <span className="mb-3 inline-flex items-center rounded-full border border-[#4ade80]/20 bg-[#4ade80]/10 px-3 py-1 text-[11px] font-medium text-[#4ade80]">
                ● Available for new projects
              </span>

              <h3 className="text-base font-bold uppercase tracking-[0.06em] text-ink-primary sm:text-lg">
                {DEVELOPER_PROFILE.name}
              </h3>
              <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
                Full-Stack Web Developer · Trades &amp; Next.js
              </p>

              <div className="my-5 flex items-center justify-center gap-3">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#10182b] text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-[#3b82f6]/60 hover:text-white hover:shadow-[0_0_16px_rgba(37,99,235,0.35)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#10182b] text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-[#3b82f6]/60 hover:text-white hover:shadow-[0_0_16px_rgba(37,99,235,0.35)]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                    'Free website check'
                  )}`}
                  aria-label={`Email ${contactEmail}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#10182b] text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-[#3b82f6]/60 hover:text-white hover:shadow-[0_0_16px_rgba(37,99,235,0.35)]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <a
                href="#contact"
                className="btn-blue-primary inline-flex w-full items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-white"
              >
                Get in Touch
              </a>
            </div>

            {/* Right Bento Stack */}
            <div className="flex flex-col gap-5">
              <div className="card-hover-lift rounded-2xl border border-white/[0.08] bg-[#0a0f1c] p-7">
                <h3 className="mb-3 text-lg font-semibold text-ink-primary">
                  Hi, I&apos;m Fahim.
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  I&apos;m completing my BSc in Computer Science &amp; Engineering while building
                  fast, conversion-focused websites for Australian trades businesses and full-stack
                  React, Next.js, and Node.js products.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  You deal directly with the engineer writing the code — zero agency layers,
                  honest advice even when a simple fix beats a rebuild, and direct email replies
                  within 1 business day.
                </p>
              </div>

              <div className="card-hover-lift flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0a0f1c] px-7 py-5 sm:flex-row sm:items-center">
                <strong className="shrink-0 text-sm font-semibold text-ink-primary sm:text-base">
                  My Core Stack
                </strong>
                <div className="flex flex-wrap gap-2">
                  {STACK_TILES.map((tile) => (
                    <div
                      key={tile.label}
                      title={tile.label}
                      className="badge-hover-pop inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#10182b] px-2.5 py-1.5"
                    >
                      <span className={`font-mono text-[11px] font-bold ${tile.color}`}>
                        {tile.abbr}
                      </span>
                      <span className="text-xs text-ink-muted">{tile.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-hover-lift rounded-2xl border border-white/[0.08] bg-[#0a0f1c] p-7">
                <h3 className="mb-3 text-lg font-semibold text-ink-primary">
                  Education &amp; Background
                </h3>
                <div className="divide-y divide-white/[0.07]">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="grid grid-cols-1 gap-1 py-3 text-sm first:pt-1 last:pb-1 sm:grid-cols-12 sm:items-center sm:gap-3"
                    >
                      <strong className="font-medium text-ink-primary sm:col-span-5">
                        {edu.degree}
                      </strong>
                      <span className="text-xs text-ink-muted sm:col-span-5">
                        {edu.institution}
                      </span>
                      <span className="text-xs text-ink-muted sm:col-span-2 sm:text-right">
                        {edu.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

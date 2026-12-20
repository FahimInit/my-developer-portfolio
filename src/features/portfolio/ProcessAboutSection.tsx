import Image from 'next/image';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { DEVELOPER_PROFILE, EDUCATION } from '@/data/portfolio-catalog';

interface ProcessAboutSectionProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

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
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto mb-14 max-w-[560px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            About Me
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Full-stack software developer based in Bangladesh, focused on Next.js, React,
            TypeScript, and Node.js.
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
                  width={220}
                  height={245}
                  sizes="220px"
                  className="h-full w-full object-cover object-top brightness-[0.94] contrast-[1.06]"
                />
              </div>
            </div>

            <span className="mb-3 inline-flex items-center rounded-full border border-[#4ade80]/20 bg-[#4ade80]/10 px-3 py-1 text-[11px] font-medium text-[#4ade80]">
              ● Open to developer roles &amp; freelance projects
            </span>

            <h3 className="text-base font-bold uppercase tracking-[0.06em] text-ink-primary sm:text-lg">
              {DEVELOPER_PROFILE.name}
            </h3>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-ink-muted sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-[#60a5fa]" />
              <span>Full-Stack Developer · Based in Bangladesh</span>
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
                  'Hello from your portfolio'
                )}`}
                aria-label={`Email ${contactEmail}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#10182b] text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-[#3b82f6]/60 hover:text-white hover:shadow-[0_0_16px_rgba(37,99,235,0.35)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                'Hello from your portfolio'
              )}`}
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
                Based in Bangladesh, I&apos;m completing my BSc in Computer Science &amp;
                Engineering while building full-stack web applications with Next.js, React,
                TypeScript, Node.js, PostgreSQL, and MongoDB.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                I care about clean modular architecture, strict TypeScript contracts, fast mobile
                rendering, and shipping maintainable codebases ready for production teams.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                I also work with C#/.NET (ASP.NET Core, EF Core) and use AI-assisted workflows in my
                day-to-day development.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                My BSc thesis direction is computer vision: weather-aware object detection.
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
  );
}

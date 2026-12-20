import Image from 'next/image';
import { ArrowUpRight, Check, Gauge, Github } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio-catalog';

const DEMO_NOTES = [
  'Demo UI built for a fictional Brisbane plumbing business with sample licence details',
  'Responsive mobile layout with tap-to-call CTA and sticky quick-action bar',
  'Interactive 5-region Brisbane suburb coverage selector and service catalogue',
  'Dedicated /services, /service-areas, /reviews, and /quote routes on Cloudflare Pages',
];

const BRIGHTLINE_URL = 'https://brightline-plumbing-brisbane.pages.dev/';
const BRIGHTLINE = PROJECTS.find((p) => p.id === 'brightline-plumbing');
const BRIGHTLINE_PAGESPEED_URL = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(
  BRIGHTLINE_URL
)}`;

function getHostname(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

export function WorkSection() {
  const otherProjects = PROJECTS.filter((p) => p.id !== 'brightline-plumbing');

  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto mb-14 max-w-[560px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            Recent Projects
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Four live full-stack applications and one demo website for a fictional business, each
            with a live link and source where available.
          </p>
        </div>

        {/* Brightline Plumbing Demo Project Spotlight Card */}
        <article
          id="demo"
          className="card-hover-lift group scroll-mt-28 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0f1c]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="project-stage-glow flex items-center justify-center border-b border-white/[0.08] p-6 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r">
              <a
                href={BRIGHTLINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open live Brightline Plumbing demo website"
                className="group block w-full max-w-[196px] rounded-[24px] border border-[#3b82f6]/35 bg-[#04060b] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-colors hover:border-[#3b82f6]/70"
              >
                <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/15" />
                <div className="relative aspect-[390/844] overflow-hidden rounded-[16px] border border-white/[0.08] bg-darker">
                  <Image
                    src="/images/brightline-mobile.png"
                    alt="Brightline Plumbing demo project mobile preview"
                    width={196}
                    height={424}
                    sizes="196px"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
              </a>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-block rounded-full bg-[#3b82f6]/15 px-3 py-1 text-xs font-medium text-[#60a5fa]">
                    Demo Project · Fictional Business
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    brightline-plumbing-brisbane.pages.dev
                  </span>
                </div>

                <h3 className="text-xl font-bold text-ink-primary sm:text-2xl">
                  Brightline Plumbing — Demo Website
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Demo project with a fictional business and sample licence details, built to
                  showcase mobile-first layout, service area tabs, and structured quote flows.
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-5">
                  {DEMO_NOTES.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm text-ink-primary/95"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3b82f6]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>

                {BRIGHTLINE && BRIGHTLINE.tags.length > 0 && (
                  <ul aria-label="Highlights" className="mt-5 flex flex-wrap gap-1.5">
                    {BRIGHTLINE.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-0.5 text-[11px] text-ink-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
                <a
                  href={BRIGHTLINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-blue-primary group/link inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium text-white sm:text-sm"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
                <a
                  href={BRIGHTLINE_PAGESPEED_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-secondary inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium text-ink-primary sm:text-sm"
                >
                  <Gauge className="h-4 w-4 text-[#3b82f6]" />
                  <span>PageSpeed Audit</span>
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* 2x2 Illuminated Stage Project Cards */}
        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2">
          {otherProjects.map((project) => {
            const imgSrc = project.previewImage;
            const hostname = getHostname(project.liveUrl);

            return (
              <article
                key={project.id}
                className="card-hover-lift group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0f1c]"
              >
                <div className="project-stage-glow h-60 border-b border-white/[0.08] px-5 pt-5">
                  <div className="relative h-full w-full overflow-hidden rounded-t-xl border border-b-0 border-[#3b82f6]/30 bg-[#04060b] shadow-[0_0_30px_rgba(37,99,235,0.18)]">
                    <div className="flex h-6 items-center justify-between border-b border-white/[0.08] bg-[#0a0f1c]/90 px-3">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                      </div>
                      {hostname && (
                        <span className="truncate font-mono text-[10px] text-ink-muted">
                          {hostname}
                        </span>
                      )}
                      <span className="font-mono text-[10px] text-[#60a5fa]">{project.sku}</span>
                    </div>

                    <div className="relative h-[calc(100%-1.5rem)] w-full overflow-hidden bg-[#04060b]">
                      {imgSrc && (
                        <Image
                          src={imgSrc}
                          alt={`${project.title} preview`}
                          width={560}
                          height={350}
                          sizes="(max-width: 768px) 100vw, 520px"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-5">
                    <span className="mb-3 inline-block rounded-full bg-[#3b82f6]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#60a5fa]">
                      {project.category}
                    </span>
                    <h3 className="mb-1.5 text-lg font-semibold text-ink-primary sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {project.shortDesc}
                    </p>

                    {project.feature && (
                      <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-ink-primary/90">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#3b82f6]"
                        />
                        <span>{project.feature}</span>
                      </p>
                    )}

                    <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-0.5 text-[11px] text-ink-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-[#60a5fa] transition-colors hover:text-white"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                      </a>
                    ) : (
                      <span />
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink-primary"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

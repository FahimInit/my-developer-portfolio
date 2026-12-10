import Image from 'next/image';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Gauge,
  Github,
  Smartphone,
} from 'lucide-react';
import { PROJECTS } from '@/data/portfolio-catalog';

const DEMO_NOTES = [
  'Tap-to-call button pinned upfront so emergency jobs call in one tap',
  'Short 4-field quote request form built for thumbs on a 4G phone',
  'Clear service list & suburbs covered to match local Google searches',
  'Licence numbers, insurance badge, and real job photos upfront',
];

function getHostname(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

export function WorkSection() {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-line-subtle bg-darker py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
            Selected Work
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Demo tradie site &amp; shipped web applications
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            How a local Australian trades website is structured alongside four live software
            products already running in production.
          </p>
        </div>

        {/* Brightline Plumbing Tradie Concept Showcase */}
        <div
          id="demo"
          className="mt-10 scroll-mt-24 rounded-2xl border border-line-subtle bg-canvas p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-[248px] rounded-[28px] border border-line-subtle bg-elevated p-3">
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/15" />
                <div className="flex aspect-[9/16] flex-col items-center justify-center rounded-2xl border border-dashed border-[#c9f31d]/45 bg-darker p-5 text-center">
                  <Smartphone className="h-7 w-7 text-accent-primary" />
                  <p className="mt-3 text-sm font-semibold text-ink-primary">
                    Brightline Plumbing
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    TODO: Replace with real mobile screenshot (/images/brightline-mobile.png).
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent-primary">
                  Demo Case Study · Australian Plumbing
                </span>
                <h3 className="mt-2 text-xl font-bold text-ink-primary sm:text-2xl">
                  Brightline Plumbing — Designed for urgent local calls
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  When a homeowner searches for a plumber on mobile, they call the first clean
                  site that loads quickly, proves they are licensed, and puts the phone button
                  front and centre.
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-line-subtle pt-5">
                {DEMO_NOTES.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm text-ink-primary"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 gap-3 border-t border-line-subtle pt-5 sm:grid-cols-2">
                <div className="rounded-lg border border-amber-500/30 bg-elevated p-3.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-amber-300">
                    <Gauge className="h-3.5 w-3.5" />
                    Lighthouse Mobile
                  </div>
                  <p className="mt-1.5 text-xs text-ink-muted">
                    TODO: Add verified mobile PageSpeed score after deploy.
                  </p>
                </div>

                <div className="rounded-lg border border-amber-500/30 bg-elevated p-3.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-amber-300">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo URL
                  </div>
                  <p className="mt-1.5 text-xs text-ink-muted">
                    TODO: Add Brightline Plumbing live demo link.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Real Shipped Portfolio Projects */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const fallbackShot = project.liveUrl
              ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(project.liveUrl)}?w=1200&h=750`
              : null;
            const imgSrc = project.previewImage ?? fallbackShot;
            const hostname = getHostname(project.liveUrl);

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-line-subtle bg-canvas transition-colors hover:border-line-hover"
              >
                <div className="border-b border-line-subtle bg-elevated p-2">
                  <div className="relative h-48 w-full overflow-hidden rounded-lg border border-line-subtle bg-darker sm:h-52">
                    {imgSrc && (
                      <Image
                        src={imgSrc}
                        alt={`${project.title} live preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 540px"
                        unoptimized={!project.previewImage}
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                    <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
                      <span className="rounded border border-white/20 bg-darker px-2 py-0.5 font-mono text-[11px] font-medium text-ink-primary shadow-sm">
                        {project.sku}
                      </span>
                      {index === 0 && (
                        <span className="rounded bg-accent-primary px-2 py-0.5 font-mono text-[11px] font-semibold text-darker shadow-sm">
                          Latest
                        </span>
                      )}
                    </div>
                    {hostname && (
                      <span className="absolute bottom-2.5 right-2.5 rounded border border-white/20 bg-darker px-2 py-0.5 font-mono text-[11px] text-ink-primary shadow-sm">
                        {hostname}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-ink-muted">{project.category}</p>
                  <h3 className="mt-1.5 text-lg font-bold text-ink-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {project.shortDesc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-line-subtle bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-line-subtle pt-5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-primary transition-colors hover:text-accent-primary"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4 text-accent-primary" />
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

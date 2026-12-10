import Image from 'next/image';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Gauge,
  Github,
} from 'lucide-react';
import { PROJECTS } from '@/data/portfolio-catalog';

const DEMO_NOTES = [
  'Tap-to-call buttons pinned in the header, hero & sticky mobile bar for urgent calls',
  'Dedicated quote request flow & 6 clear service cards built for thumbs on 4G',
  '50+ Brisbane suburbs across 5 metro zones structured for local Google searches',
  'QBCC licence, $20M public liability & upfront fixed-pricing cues above the fold',
];

const BRIGHTLINE_URL = 'https://brightline-plumbing-brisbane.pages.dev/';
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
              <a
                href={BRIGHTLINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open live Brightline Plumbing Brisbane mobile demo"
                className="group/phone block w-full max-w-[248px] rounded-[28px] border border-line-subtle bg-elevated p-3 transition-colors hover:border-[#c9f31d]/45"
              >
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/15" />
                <div className="relative aspect-[390/844] overflow-hidden rounded-2xl border border-line-subtle bg-darker">
                  <Image
                    src="/images/brightline-mobile.png"
                    alt="Brightline Plumbing Brisbane mobile homepage"
                    fill
                    sizes="240px"
                    className="object-cover object-top transition-transform duration-300 group-hover/phone:scale-[1.02]"
                  />
                </div>
              </a>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent-primary">
                    Demo Case Study · Brisbane Plumbing
                  </span>
                  <span className="rounded bg-accent-primary px-2 py-0.5 font-mono text-[11px] font-semibold text-darker">
                    Latest
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-ink-primary sm:text-2xl">
                  Brightline Plumbing — Designed for urgent local calls
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  When a homeowner searches for a plumber on mobile, they call the first clean
                  site that loads quickly, proves they are licensed, and puts the phone button
                  front and centre.
                </p>
                <div className="mt-4">
                  <a
                    href={BRIGHTLINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-4 py-2 text-xs font-semibold text-darker transition-colors hover:bg-accent-secondary"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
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
                <a
                  href={BRIGHTLINE_PAGESPEED_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/card rounded-lg border border-line-subtle bg-elevated p-3.5 transition-colors hover:border-line-hover"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wide text-accent-primary">
                    <span className="flex items-center gap-2">
                      <Gauge className="h-3.5 w-3.5" />
                      Mobile Speed Audit
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
                  </div>
                  <p className="mt-1.5 text-xs text-ink-primary">
                    Run live Google PageSpeed Mobile check
                  </p>
                </a>

                <a
                  href={BRIGHTLINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/card rounded-lg border border-line-subtle bg-elevated p-3.5 transition-colors hover:border-line-hover"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wide text-accent-primary">
                    <span className="flex items-center gap-2">
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo URL
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
                  </div>
                  <p className="mt-1.5 truncate font-mono text-xs text-ink-primary">
                    brightline-plumbing-brisbane.pages.dev
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Other Shipped Portfolio Projects */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {otherProjects.map((project) => {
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

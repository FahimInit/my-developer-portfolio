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
import { EyebrowPill } from '@/features/weblance/WeblancePrimitives';

const DEMO_HIGHLIGHTS = [
  'Tap-to-call button pinned upfront so emergency plumbing jobs ring straight through',
  'Fast 4-field quote request form built for customers using one hand on a phone',
  'Clear service list and suburbs covered for local Google search visibility',
  'Licence number, insurance badge, and real team photos to earn immediate trust',
];

function getHostname(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

export function WeblanceWork() {
  return (
    <section
      id="demo"
      className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-3 py-6 sm:px-5"
    >
      <div className="bg-section-dark rounded-[28px] border border-white/10 px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        {/* Part 1: Australian Tradie Demo Case Study */}
        <div className="text-center">
          <EyebrowPill label="Demo & Shipped Work" />
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Brightline Plumbing &amp; Live Builds
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            See how an Australian trades site is structured to convert local searches, alongside
            real full-stack applications already deployed in production.
          </p>
        </div>

        {/* Brightline Plumbing Featured Demo Card */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#161616] p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-[260px] rounded-[28px] border-2 border-white/15 bg-[#0f0f0f] p-3">
                <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/15" />
                <div className="flex aspect-[9/16] flex-col items-center justify-center rounded-2xl border border-dashed border-[#FB3602]/60 bg-[#FB3602]/10 p-5 text-center">
                  <Smartphone className="h-8 w-8 text-[#FB3602]" />
                  <p className="mt-3 text-sm font-semibold text-white">
                    Brightline Plumbing — Mobile View
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    TODO: Replace with a real mobile screenshot (e.g.
                    /images/brightline-mobile.png).
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <span className="inline-block rounded-full border border-[#FB3602]/40 bg-[#FB3602]/15 px-3 py-1 text-xs font-semibold text-[#FB3602]">
                  Demo Tradie Concept · Australian Plumbing
                </span>
                <h3 className="mt-3 text-2xl font-bold text-white">
                  Brightline Plumbing — Built for Mobile Calls &amp; Quotes
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Homeowners searching for an urgent plumber choose the site that opens fast on
                  4G, proves they are licensed and local, and puts the phone number upfront.
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-white/10 pt-5">
                {DEMO_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/90"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FB3602]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-300">
                    <Gauge className="h-4 w-4" />
                    Lighthouse Mobile Speed
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    TODO: Add verified Lighthouse mobile score once Brightline demo is deployed.
                  </p>
                </div>

                <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-300">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo Link
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    TODO: Add live Brightline Plumbing URL when ready.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: 4 Real Shipped Portfolio Projects (from unified PROJECTS catalog) */}
        <div id="work" className="mt-14 scroll-mt-24 border-t border-white/10 pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FB3602]">
                Shipped Production Work
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                4 Live Projects &amp; Web Applications
              </h3>
            </div>
            <p className="max-w-md text-sm text-ink-muted">
              Every project below is live in production — click any card to inspect the running
              site or source repository.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS.map((project, index) => {
              const fallbackShot = project.liveUrl
                ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(project.liveUrl)}?w=1200&h=750`
                : null;
              const imgSrc = project.previewImage ?? fallbackShot;
              const hostname = getHostname(project.liveUrl);

              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#161616] transition-colors duration-200 hover:border-[#FB3602]/50"
                >
                  <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-[#0b0b0b]">
                    {imgSrc && (
                      <Image
                        src={imgSrc}
                        alt={`${project.title} live homepage preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 620px"
                        unoptimized={!project.previewImage}
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span className="rounded-full border border-white/15 bg-black/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                        {project.sku}
                      </span>
                      {index === 0 && (
                        <span className="rounded-full bg-[#FB3602] px-2.5 py-1 text-[11px] font-semibold text-white">
                          Latest
                        </span>
                      )}
                    </div>
                    {hostname && (
                      <span className="absolute bottom-3 right-3 rounded-md border border-white/10 bg-black/80 px-2.5 py-1 font-mono text-[11px] text-white/80">
                        {hostname}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-[#FB3602]">{project.category}</p>
                    <h4 className="mt-1 text-xl font-bold text-white">{project.title}</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {project.shortDesc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-[#1d1d1d] px-2.5 py-1 text-xs text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 text-sm font-semibold text-white transition-colors hover:text-[#FB3602]"
                        >
                          <span>Live Demo</span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FB3602] text-white">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </a>
                      ) : (
                        <span />
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#1d1d1d] px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-white/25 hover:text-white"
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
      </div>
    </section>
  );
}

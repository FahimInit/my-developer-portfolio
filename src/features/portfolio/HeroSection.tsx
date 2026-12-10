import Image from 'next/image';
import { DEVELOPER_PROFILE, PROJECTS } from '@/data/portfolio-catalog';

export function HeroSection() {
  return (
    <section className="border-b border-line-subtle bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-md border border-line-subtle bg-elevated px-3 py-1.5 font-mono text-xs text-ink-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-sm bg-accent-primary"
              />
              <span>Available · Australian Trades &amp; Full-Stack Web</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-ink-primary sm:text-5xl">
              Fast, mobile-friendly websites that turn Google searches into booked jobs.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Built for Australian plumbers, electricians, HVAC &amp; roofers — alongside custom
              Next.js and Node.js applications. Fixed prices, direct support.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg bg-accent-primary px-5 py-3 text-sm font-semibold text-darker transition-colors hover:bg-accent-secondary"
              >
                Get a free website check
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-lg border border-line-subtle bg-elevated px-5 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-white/25"
              >
                See recent work
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-line-subtle pt-8">
              <div>
                <dt className="text-xs text-ink-muted">Starting at</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink-primary sm:text-base">
                  AUD $1,490
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Email support</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink-primary sm:text-base">
                  1 business day
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Shipped builds</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-accent-primary sm:text-base">
                  {PROJECTS.length} live apps
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="w-full max-w-[360px] rounded-2xl border border-line-subtle bg-elevated p-2.5">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-darker">
                <Image
                  src={DEVELOPER_PROFILE.avatar}
                  alt={DEVELOPER_PROFILE.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 340px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="flex items-center justify-between px-2 pt-3 pb-1 text-xs">
                <span className="font-medium text-ink-primary">
                  {DEVELOPER_PROFILE.name}
                </span>
                <span className="font-mono text-ink-muted">Direct Developer</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

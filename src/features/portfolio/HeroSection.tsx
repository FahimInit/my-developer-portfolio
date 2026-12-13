import Image from 'next/image';
import { DEVELOPER_PROFILE, PROJECTS } from '@/data/portfolio-catalog';

const HERO_BADGES = [
  {
    value: `${PROJECTS.length} Live Apps`,
    label: 'In Production',
    posClass: 'sm:left-0 sm:top-5',
  },
  {
    value: 'AUD $1,490',
    label: 'Fixed Starting',
    posClass: 'sm:right-2 sm:top-0',
  },
  {
    value: '1 Business Day',
    label: 'Direct Support',
    posClass: 'sm:bottom-7 sm:left-2',
  },
  {
    value: 'Mobile-First',
    label: 'Fast 4G Speed',
    posClass: 'sm:bottom-2 sm:right-0',
  },
];

const CORE_PLATFORMS = [
  'NEXT.JS',
  'REACT',
  'TYPESCRIPT',
  'NODE.JS',
  'TAILWIND CSS',
  'CLOUDFLARE',
];

export function HeroSection() {
  return (
    <>
      <section className="relative pb-20 pt-36 sm:pt-40">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink-primary">
              I Design &amp; Build Fast Digital Experiences.
            </h1>

            <p className="mb-8 mt-5 max-w-[480px] text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
              Helping Australian trades businesses and founders turn Google searches into booked
              jobs and ship reliable Next.js web applications.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <a
                href="#contact"
                className="btn-blue-primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                Start a Project
              </a>
              <a
                href="#work"
                className="btn-glass-secondary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium text-ink-primary"
              >
                View My Work
              </a>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center sm:min-h-[370px]">
            <div
              aria-hidden="true"
              className="hero-blue-glow pointer-events-none absolute h-[280px] w-[280px] rounded-full sm:h-[340px] sm:w-[340px]"
            />

            <div className="relative z-10 h-[310px] w-[260px] overflow-hidden rounded-[24px] border border-[#3b82f6]/30 bg-elevated sm:h-[320px] sm:w-[280px]">
              <Image
                src={DEVELOPER_PROFILE.avatar}
                alt={DEVELOPER_PROFILE.name}
                fill
                priority
                sizes="(max-width: 640px) 260px, 280px"
                className="object-cover object-top"
              />
            </div>

            <div className="relative z-10 mt-5 grid w-full max-w-[340px] grid-cols-2 gap-2.5 sm:contents">
              {HERO_BADGES.map((badge) => (
                <div
                  key={badge.value}
                  className={`rounded-xl border border-line-subtle bg-[#0b101d]/85 px-3.5 py-2.5 text-left text-xs shadow-[0_10px_25px_rgba(0,0,0,0.4)] backdrop-blur-md sm:absolute sm:z-20 ${badge.posClass}`}
                >
                  <strong className="block text-sm font-bold text-ink-primary sm:text-base">
                    {badge.value}
                  </strong>
                  <span className="text-ink-muted">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-line-subtle py-10 text-center">
        <div className="mx-auto max-w-[1120px] px-6">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
            Core Stack &amp; Platforms
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-bold tracking-[0.06em] text-ink-primary/60 sm:text-base">
            {CORE_PLATFORMS.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

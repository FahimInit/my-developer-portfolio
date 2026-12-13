import Image from 'next/image';
import { DEVELOPER_PROFILE, PROJECTS } from '@/data/portfolio-catalog';
import { HeroTypingText } from '@/features/portfolio/HeroTypingText';

const HERO_BADGES = [
  {
    value: `${PROJECTS.length} Live Projects`,
    label: 'Deployed Online',
    posClass: 'sm:left-0 sm:top-6',
    accent: false,
  },
  {
    value: 'Full-Stack',
    label: 'Next.js · Node · SQL',
    posClass: 'sm:right-0 sm:top-2',
    accent: true,
  },
  {
    value: 'TypeScript',
    label: 'Strict End-to-End',
    posClass: 'sm:bottom-8 sm:left-2',
    accent: false,
  },
  {
    value: 'BSc CSE',
    label: 'AIUB · 2023–Present',
    posClass: 'sm:bottom-4 sm:right-2',
    accent: false,
  },
];

const CORE_PLATFORMS = [
  'NEXT.JS',
  'REACT',
  'TYPESCRIPT',
  'NODE.JS',
  'TAILWIND',
  'CLOUDFLARE',
];

export function HeroSection() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36">
        <div
          aria-hidden="true"
          className="hero-ambient-spotlight pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <h1 className="text-[clamp(2.15rem,4.5vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ink-primary/90">
              Hi, I&apos;m Fahim, building{' '}
              <HeroTypingText />
            </h1>

            <p className="mb-8 mt-5 max-w-[440px] text-sm leading-relaxed text-ink-muted sm:text-[0.98rem]">
              I build fast Australian trades websites that turn Google searches into booked calls,
              alongside production Next.js and Node.js applications.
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
                View Work
              </a>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center sm:min-h-[400px]">
            <div
              aria-hidden="true"
              className="hero-blue-glow pointer-events-none absolute h-[320px] w-[320px] rounded-full sm:h-[380px] sm:w-[380px]"
            />

            <div className="portrait-blend-mask relative z-10 h-[340px] w-[290px] sm:h-[380px] sm:w-[320px]">
              <Image
                src={DEVELOPER_PROFILE.avatar}
                alt={DEVELOPER_PROFILE.name}
                width={320}
                height={380}
                priority
                sizes="(max-width: 640px) 290px, 320px"
                className="h-full w-full object-cover object-top brightness-[0.94] contrast-[1.06]"
              />
            </div>

            <div className="relative z-20 mt-4 grid w-full max-w-[340px] grid-cols-2 gap-2.5 sm:contents">
              {HERO_BADGES.map((badge) => (
                <div
                  key={badge.value}
                  className={`badge-hover-pop rounded-xl border px-3.5 py-2.5 text-left text-xs shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-md sm:absolute sm:z-20 ${
                    badge.accent
                      ? 'border-[#3b82f6]/35 bg-[#0e1b3d]/80'
                      : 'border-white/[0.1] bg-[#0a0f1c]/82'
                  } ${badge.posClass}`}
                >
                  <strong className="block text-sm font-bold text-ink-primary sm:text-base">
                    {badge.value}
                  </strong>
                  <span className="text-[11px] text-ink-muted">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-white/[0.06] py-9 text-center">
        <div className="mx-auto max-w-[1120px] px-6">
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted/80">
            Built With
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-bold tracking-[0.08em] text-ink-primary/65 sm:text-base">
            {CORE_PLATFORMS.map((item) => (
              <span
                key={item}
                className="cursor-default transition-all duration-200 hover:-translate-y-0.5 hover:text-white"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

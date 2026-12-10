import Image from 'next/image';
import { Github, Linkedin, Mail } from 'lucide-react';
import { DEVELOPER_PROFILE } from '@/data/portfolio-catalog';
import {
  CircularSeal,
  EyebrowPill,
  WeblanceButton,
} from '@/features/weblance/WeblancePrimitives';

interface WeblanceHeroProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

export function WeblanceHero({
  contactEmail,
  linkedinUrl,
  githubUrl,
}: WeblanceHeroProps) {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="bg-fluted-hero relative overflow-hidden rounded-[28px] border border-white/10 px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        {/* Top Row: Eyebrow + Oversized Display Name + Rotating Seal */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="max-w-3xl">
            <EyebrowPill label="Websites For Australian Trades & Full-Stack Web Apps" />

            <h1 className="mt-6 text-4xl font-extrabold uppercase leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[72px]">
              Hello! I&apos;m
              <br />
              {DEVELOPER_PROFILE.shortName} Muhtashim
            </h1>

            <p className="mt-5 max-w-2xl text-lg font-medium leading-snug text-white/95 sm:text-2xl">
              Fast, mobile-friendly websites that turn Google searches into booked jobs.
            </p>
          </div>

          <CircularSeal className="hidden h-28 w-28 md:flex" />
        </div>

        {/* Lower Split: Intro + Socials (Left) & Start a Project + Portrait Cards (Right) */}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-white/10 pt-8 lg:mt-14 lg:grid-cols-12 lg:pt-10">
          <div className="space-y-5 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-white">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#FB3602]"
              />
              <span>Available for new projects</span>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
              Built for Australian plumbers, electricians, HVAC, and roofers — backed by
              real full-stack Next.js and Node.js engineering. Fixed prices, ongoing support.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                  'Free website check'
                )}`}
                aria-label="Email Fahim"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1d1d1d] text-white transition-colors hover:border-[#FB3602] hover:bg-[#FB3602]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1d1d1d] text-white transition-colors hover:border-[#FB3602] hover:bg-[#FB3602]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1d1d1d] text-white transition-colors hover:border-[#FB3602] hover:bg-[#FB3602]"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#141414]/95 p-6">
              <div>
                <h2 className="text-xl font-bold text-white">Start a Project</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Send your current website or trade details for a free 5-minute check and
                  fixed quote.
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <WeblanceButton href="#contact" fullWidth>
                  Get a free website check
                </WeblanceButton>
                <a
                  href="#demo"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-[#1d1d1d] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/30"
                >
                  See a demo tradie site
                </a>
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-white/15 bg-[#1a1a1a]">
              <Image
                src={DEVELOPER_PROFILE.avatar}
                alt={DEVELOPER_PROFILE.name}
                fill
                priority
                sizes="(max-width: 640px) 100vw, 320px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
              />
              <span className="absolute bottom-3.5 right-4 text-sm font-extrabold uppercase tracking-wider text-white">
                FAHIM M.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

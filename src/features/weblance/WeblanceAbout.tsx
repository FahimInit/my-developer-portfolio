import Image from 'next/image';
import { Layers } from 'lucide-react';
import { DEVELOPER_PROFILE, PROJECTS } from '@/data/portfolio-catalog';
import { EyebrowPill, WeblanceButton } from '@/features/weblance/WeblancePrimitives';

export function WeblanceAbout() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Portrait with Weblance-style orange geometric accent & dot matrix */}
        <div className="relative flex justify-center lg:col-span-5">
          <div className="relative w-full max-w-[380px]">
            <div
              aria-hidden="true"
              className="bg-dot-matrix-orange absolute -bottom-5 -right-4 h-36 w-36 rounded-2xl opacity-75"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-28 w-28 rounded-2xl bg-[#FB3602]"
            />
            <div className="relative aspect-square overflow-hidden rounded-[24px] border border-white/15 bg-[#121212]">
              <Image
                src={DEVELOPER_PROFILE.avatar}
                alt={DEVELOPER_PROFILE.name}
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Right: Narrative + Outlined Stat + Card */}
        <div className="lg:col-span-7">
          <EyebrowPill label="About Me" />

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Straightforward websites &amp; web apps built directly with the developer
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            I’m {DEVELOPER_PROFILE.name}, a Computer Science &amp; Engineering student and
            full-stack developer working directly with Australian trades businesses and digital
            teams. Whether you need a fast tradie website that gets local calls or a multi-tenant
            Next.js platform, you deal directly with the person writing the code.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 sm:items-center">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-stroke-white text-5xl font-extrabold leading-none sm:text-6xl">
                  1-Day
                </span>
                <span className="text-3xl font-extrabold text-[#FB3602]">+</span>
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                Direct email support reply time within 1 business day
              </p>

              <div className="mt-5">
                <WeblanceButton href="#services">See Pricing Plans</WeblanceButton>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0F0F0F] p-6">
              <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1d1d1d] text-white">
                <Layers className="h-5 w-5" />
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#FB3602]"
                />
              </div>
              <p className="mt-5 text-3xl font-bold text-white">
                {PROJECTS.length}+ Apps
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Production websites &amp; full-stack platforms live on the web
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

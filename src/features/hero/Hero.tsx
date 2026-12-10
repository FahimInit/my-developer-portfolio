import Image from 'next/image';
import { DEVELOPER_PROFILE } from '@/data/portfolio-catalog';

export function Hero() {
  return (
    <section className="border-b border-line-subtle bg-canvas">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <Image
            src={DEVELOPER_PROFILE.avatar}
            alt={DEVELOPER_PROFILE.name}
            width={288}
            height={288}
            priority
            sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 288px"
            className="h-44 w-44 rounded-2xl border border-line-subtle object-cover object-top sm:h-56 sm:w-56 lg:h-72 lg:w-72"
          />
        </div>

        <div className="text-center lg:order-1 lg:col-span-7 lg:text-left">
          <p className="text-sm font-semibold text-accent-primary">
            {DEVELOPER_PROFILE.name}
          </p>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink-primary sm:text-4xl lg:text-[42px]">
            Fast, mobile-friendly websites that turn Google searches into booked jobs.
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg lg:mx-0">
            For Australian plumbers, electricians and tradies. Fixed prices, ongoing support.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-xl border border-line-subtle bg-canvas px-5 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-line-hover hover:bg-elevated"
            >
              See a demo tradie site
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl bg-accent-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-secondary"
            >
              Get a free website check
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

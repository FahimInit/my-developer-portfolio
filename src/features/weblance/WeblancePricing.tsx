import { Laptop, Layers, ShieldCheck } from 'lucide-react';
import {
  EyebrowPill,
  SparkleStar,
  WeblanceButton,
} from '@/features/weblance/WeblancePrimitives';

const PLANS = [
  {
    name: 'Fast-Track Tradie Website',
    price: 'AUD $1,490',
    cadence: 'Fixed one-off',
    summary:
      'For sole traders and small crews who need a fast, trustworthy website live quickly.',
    items: [
      'Up to 5 pages (Home, Services, Areas, About, Contact)',
      'Tap-to-call header & quick mobile quote request form',
      'Local suburb & trade structure set up for Google search',
    ],
    icon: Laptop,
    popular: false,
  },
  {
    name: 'Quote & Job-Booking Upgrade',
    price: 'AUD $2,890',
    cadence: 'Fixed one-off',
    summary:
      'For established plumbing, electrical, HVAC, or roofing teams covering multiple services.',
    items: [
      'Dedicated service & key suburb landing pages',
      'Multi-step mobile quote form (job type, urgency, suburb)',
      'Before & after gallery, reviews & Google speed check',
    ],
    icon: Layers,
    popular: true,
  },
  {
    name: 'Tech Care',
    price: 'AUD $149',
    cadence: '/month · Cancel anytime',
    summary:
      'Keep your site fast, backed up, and updated without touching code or dashboards.',
    items: [
      'Fast hosting, SSL security & regular site backups',
      'Small text, photo, pricing, or service-area edits included',
      'Direct email support within 1 business day',
    ],
    icon: ShieldCheck,
    popular: false,
  },
];

export function WeblancePricing() {
  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-3 py-6 sm:px-5"
    >
      <div className="bg-section-dark rounded-[28px] border border-white/10 px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        <div className="text-center">
          <EyebrowPill label="Services & Prices" />
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Affordable, fixed-price plans in AUD
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Clear upfront numbers with zero surprise extras and direct developer support within 1
            business day.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-6 sm:p-7 ${
                  plan.popular
                    ? 'border-[#FB3602]/60 bg-[#161616]'
                    : 'border-white/10 bg-[#141414]'
                }`}
              >
                {plan.popular && (
                  <span className="absolute right-5 top-5 rounded-full bg-[#FB3602] px-3 py-1 text-[11px] font-bold text-white">
                    Most Popular
                  </span>
                )}

                <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#1d1d1d] text-white">
                  <Icon className="h-5 w-5" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#FB3602]"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight text-white">
                    {plan.price}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {plan.cadence}
                  </span>
                </div>

                <div className="mt-5 border-t border-white/10 pt-5">
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {plan.summary}
                  </p>
                </div>

                <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/90"
                    >
                      <SparkleStar className="mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <WeblanceButton href="#contact" fullWidth>
                    Get Started With Plan
                  </WeblanceButton>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <SparkleStar /> Fixed quotes upfront
          </span>
          <span className="inline-flex items-center gap-2">
            <SparkleStar /> Full domain &amp; code ownership
          </span>
          <span className="inline-flex items-center gap-2">
            <SparkleStar /> Support within 1 business day
          </span>
        </div>
      </div>
    </section>
  );
}

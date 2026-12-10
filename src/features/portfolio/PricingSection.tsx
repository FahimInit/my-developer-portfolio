import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Fast-Track Tradie Website',
    price: 'AUD $1,490',
    cadence: 'Fixed one-off',
    summary:
      'For sole traders and small teams who need a clean, mobile-friendly site live fast.',
    items: [
      'Up to 5 pages (Home, Services, Areas, About, Contact)',
      'Tap-to-call bar & simple quote request form',
      'Local suburb & trade structure for Google search',
      'Licence numbers, insurance & customer review section',
    ],
    featured: false,
  },
  {
    name: 'Quote & Job-Booking Upgrade',
    price: 'AUD $2,890',
    cadence: 'Fixed one-off',
    summary:
      'For established plumbing, electrical, HVAC, or roofing businesses with multiple services.',
    items: [
      'Everything in Fast-Track Tradie Website',
      'Dedicated pages for high-value services & main suburbs',
      'Multi-step mobile quote form (job type, urgency, suburb)',
      'Before & after gallery, reviews & speed check',
    ],
    featured: true,
  },
  {
    name: 'Tech Care',
    price: 'AUD $149',
    cadence: '/month · Cancel anytime',
    summary:
      'Hosting, updates, and small site edits handled directly without you touching a dashboard.',
    items: [
      'Fast hosting, SSL security & automated backups',
      'Text, photo, pricing, or suburb edits included',
      'Monthly mobile speed & broken-link checks',
      'Direct email support within 1 business day',
    ],
    featured: false,
  },
];

export function PricingSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-line-subtle bg-darker py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
            Services &amp; Prices
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Clear fixed-price packages in AUD
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Upfront quotes before work begins, full site ownership, and direct support replies
            within 1 business day. Need custom full-stack software? Ask for a scoped quote.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col overflow-hidden rounded-xl border bg-canvas p-6 sm:p-7 ${
                plan.featured
                  ? 'border-line-hover border-t-2 border-t-accent-primary'
                  : 'border-line-subtle'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold text-ink-primary">{plan.name}</h3>
                {plan.featured && (
                  <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-primary">
                    Popular
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight text-ink-primary">
                  {plan.price}
                </span>
                <span className="font-mono text-xs text-ink-muted">{plan.cadence}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{plan.summary}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line-subtle pt-5">
                {plan.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-primary"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <a
                  href="#contact"
                  className={`inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    plan.featured
                      ? 'bg-accent-primary text-darker hover:bg-accent-secondary'
                      : 'border border-line-subtle bg-elevated text-ink-primary hover:border-white/25'
                  }`}
                >
                  Ask about this plan
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

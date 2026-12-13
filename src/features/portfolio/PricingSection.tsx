import { Check, Layers, ShieldCheck, Zap } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio-catalog';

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
    icon: Zap,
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
    icon: Layers,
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
    icon: ShieldCheck,
  },
];

const STATS = [
  { value: `${PROJECTS.length}`, label: 'Live Deployed Apps' },
  { value: 'AUD $1,490', label: 'Fixed Starting Price' },
  { value: '1 Day', label: 'Email Support Reply' },
  { value: '100%', label: 'Code & Domain Ownership' },
];

export function PricingSection() {
  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto mb-14 max-w-[600px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            Services &amp; Pricing
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Clear fixed-price packages in AUD with full domain ownership. Need custom Next.js or
            Node.js development? Ask for a scoped quote.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`service-card-bg flex flex-col rounded-2xl border p-7 ${
                  plan.featured ? 'border-[#3b82f6]/40' : 'border-line-subtle'
                }`}
              >
                <div className="mb-6 flex h-[112px] flex-col items-center justify-center rounded-xl border border-[#3b82f6]/20 bg-[#05070c]/60 px-4 text-center">
                  <Icon className="mb-1.5 h-6 w-6 text-[#3b82f6]" />
                  <span className="text-2xl font-bold tracking-tight text-ink-primary">
                    {plan.price}
                  </span>
                  <span className="mt-0.5 text-xs text-ink-muted">{plan.cadence}</span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-ink-primary">{plan.name}</h3>
                  {plan.featured && (
                    <span className="shrink-0 rounded-full bg-[#3b82f6]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#3b82f6]">
                      Popular
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{plan.summary}</p>

                <ul className="mt-6 space-y-2.5 border-t border-line-subtle pt-5">
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-primary"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3b82f6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <a
                    href="#contact"
                    className={`inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium ${
                      plan.featured ? 'btn-blue-primary text-white' : 'btn-glass-secondary'
                    }`}
                  >
                    Ask about this plan
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 rounded-2xl border border-line-subtle bg-elevated px-6 py-9 text-center md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <strong className="mb-1 block text-2xl font-bold text-ink-primary sm:text-[2rem]">
                {stat.value}
              </strong>
              <span className="text-xs text-ink-muted sm:text-[0.85rem]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

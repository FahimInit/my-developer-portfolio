import { Check } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';

const PACKAGES = [
  {
    name: 'Fast-Track Tradie Website',
    price: 'AUD $1,490',
    cadence: 'Fixed one-off price',
    summary:
      'For sole traders and small crews who need a clean, fast website live quickly.',
    items: [
      'Up to 5 pages (Home, Services, Areas, About, Contact)',
      'Tap-to-call bar & simple quote request form',
      'Local suburb & trade headings set up for Google',
      'Licence numbers, insurance & review section',
      'Live preview before launch + support within 1 business day',
    ],
    featured: false,
  },
  {
    name: 'Quote & Job-Booking Upgrade',
    price: 'AUD $2,890',
    cadence: 'Fixed one-off price',
    summary:
      'For growing plumbing, electrical, HVAC, or roofing businesses with multiple services.',
    items: [
      'Everything in Fast-Track Tradie Website',
      'Dedicated pages for each high-value service & main suburb',
      'Interactive multi-step quote form (job type, urgency, suburb)',
      'Before & after job gallery + customer review highlights',
      'Google Business Profile alignment & mobile speed check',
    ],
    featured: true,
  },
  {
    name: 'Tech Care',
    price: 'AUD $149/month',
    cadence: 'Ongoing · Cancel anytime',
    summary:
      'Keep your site fast, secure, and up to date without ever touching a dashboard.',
    items: [
      'Fast hosting, SSL security & regular backups',
      'Small text, photo, pricing, or service-area edits included',
      'Monthly mobile speed & broken-link checks',
      'Direct email support within 1 business day',
      'No lock-in contract — stop anytime',
    ],
    featured: false,
  },
];

export function ServicesPricing() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-line-subtle bg-elevated py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services & Prices"
          title="Straightforward pricing in AUD"
          description="Fixed quotes before any work starts, no surprise extras, and direct support within 1 business day."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <Card
              key={pkg.name}
              className={`flex flex-col p-6 ${
                pkg.featured ? 'border-accent-primary ring-1 ring-accent-primary/20' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-ink-primary">{pkg.name}</h3>
                {pkg.featured && (
                  <span className="shrink-0 rounded-full bg-accent-glow px-2.5 py-0.5 text-xs font-semibold text-accent-primary">
                    Most popular
                  </span>
                )}
              </div>

              <div className="mt-4">
                <p className="text-3xl font-bold tracking-tight text-ink-primary">
                  {pkg.price}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted">{pkg.cadence}</p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{pkg.summary}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line-subtle pt-5">
                {pkg.items.map((item) => (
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
                  className={`inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    pkg.featured
                      ? 'bg-accent-primary text-white hover:bg-accent-secondary'
                      : 'border border-line-subtle bg-canvas text-ink-primary hover:border-line-hover hover:bg-elevated'
                  }`}
                >
                  Ask about this package
                </a>
              </div>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-sm text-ink-muted">
          Not sure where to start? Ask for a free 5-minute website check — replies within 1
          business day.
        </p>
      </div>
    </section>
  );
}

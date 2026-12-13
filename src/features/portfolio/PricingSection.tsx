import { Check } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio-catalog';

function BrowserCodeWireframe() {
  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      aria-hidden="true"
      className="h-24 w-44 drop-shadow-[0_0_16px_rgba(37,99,235,0.45)]"
    >
      <rect
        x="16"
        y="10"
        width="148"
        height="76"
        rx="10"
        fill="#08122b"
        stroke="#3b82f6"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      <line x1="16" y1="26" x2="164" y2="26" stroke="#3b82f6" strokeOpacity="0.3" />
      <circle cx="28" cy="18" r="2.2" fill="#60a5fa" />
      <circle cx="36" cy="18" r="2.2" fill="#3b82f6" fillOpacity="0.55" />
      <circle cx="44" cy="18" r="2.2" fill="#3b82f6" fillOpacity="0.35" />
      <path
        d="M74 47L63 56L74 65M106 47L117 56L106 65M94 43L86 69"
        stroke="#60a5fa"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MultiDeviceWireframe() {
  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      aria-hidden="true"
      className="h-24 w-44 drop-shadow-[0_0_16px_rgba(37,99,235,0.45)]"
    >
      <rect
        x="18"
        y="12"
        width="112"
        height="72"
        rx="8"
        fill="#08122b"
        stroke="#3b82f6"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      <rect
        x="28"
        y="24"
        width="54"
        height="8"
        rx="3"
        fill="#3b82f6"
        fillOpacity="0.35"
      />
      <rect
        x="28"
        y="38"
        width="44"
        height="26"
        rx="4"
        fill="#1d4ed8"
        fillOpacity="0.25"
        stroke="#60a5fa"
        strokeOpacity="0.35"
      />
      <rect
        x="104"
        y="24"
        width="44"
        height="60"
        rx="7"
        fill="#0a183b"
        stroke="#60a5fa"
        strokeOpacity="0.75"
        strokeWidth="1.5"
      />
      <rect
        x="132"
        y="38"
        width="30"
        height="48"
        rx="6"
        fill="#0d1f4c"
        stroke="#93c5fd"
        strokeOpacity="0.85"
        strokeWidth="1.5"
      />
      <line x1="142" y1="79" x2="152" y2="79" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CareDashboardWireframe() {
  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      aria-hidden="true"
      className="h-24 w-44 drop-shadow-[0_0_16px_rgba(37,99,235,0.45)]"
    >
      <rect
        x="24"
        y="12"
        width="132"
        height="66"
        rx="8"
        fill="#08122b"
        stroke="#3b82f6"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      <path
        d="M14 78H166L160 85H20L14 78Z"
        fill="#172554"
        stroke="#3b82f6"
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />
      <path
        d="M90 25L106 31V44C106 54 99 61 90 65C81 61 74 54 74 44V31L90 25Z"
        fill="#1d4ed8"
        fillOpacity="0.3"
        stroke="#60a5fa"
        strokeWidth="1.8"
      />
      <path
        d="M84 44L88.5 48.5L97 39.5"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
      'Licence numbers, insurance & review section',
    ],
    featured: false,
    Wireframe: BrowserCodeWireframe,
  },
  {
    name: 'Quote & Job-Booking Upgrade',
    price: 'AUD $2,890',
    cadence: 'Fixed one-off',
    summary:
      'For established plumbing, electrical, HVAC, or roofing businesses with multiple services.',
    items: [
      'Everything in Fast-Track Tradie Website',
      'Dedicated pages for key services & main suburbs',
      'Multi-step mobile quote form (job type, urgency)',
      'Before & after gallery, reviews & speed check',
    ],
    featured: true,
    Wireframe: MultiDeviceWireframe,
  },
  {
    name: 'Tech Care & Support',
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
    Wireframe: CareDashboardWireframe,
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
        <div className="mx-auto mb-14 max-w-[560px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            Services
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Fixed-price AUD packages with full ownership. Need custom Next.js or Node.js
            development? Ask for a scoped quote.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const Wireframe = plan.Wireframe;
            return (
              <div
                key={plan.name}
                className={`card-hover-lift group service-card-bg flex flex-col rounded-2xl border p-6 sm:p-7 ${
                  plan.featured ? 'border-[#3b82f6]/45' : 'border-white/[0.08]'
                }`}
              >
                <div className="mb-6 flex h-[126px] items-center justify-center rounded-xl border border-[#3b82f6]/20 bg-[#040814]/80">
                  <div className="transition-transform duration-300 group-hover:scale-[1.06]">
                    <Wireframe />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-ink-primary">{plan.name}</h3>
                  {plan.featured && (
                    <span className="shrink-0 rounded-full bg-[#3b82f6]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#60a5fa]">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-2.5 flex items-baseline gap-2">
                  <span className="text-xl font-bold text-white">{plan.price}</span>
                  <span className="text-xs text-ink-muted">{plan.cadence}</span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{plan.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-primary/90 sm:text-sm"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3b82f6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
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

        <div className="mt-10 grid grid-cols-2 divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0f1c] text-center md:grid-cols-4 md:divide-x">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="px-4 py-8 transition-colors duration-200 hover:bg-white/[0.03]"
            >
              <strong className="mb-1 block text-2xl font-bold tracking-tight text-white sm:text-[2.1rem]">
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

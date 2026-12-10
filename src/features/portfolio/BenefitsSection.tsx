import {
  FileCheck2,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';

const BENEFITS = [
  {
    code: '01',
    title: 'Tap-to-call & mobile quotes',
    description:
      'Phone buttons and short quote forms placed where local customers look first.',
    icon: PhoneCall,
  },
  {
    code: '02',
    title: 'Fast load times on 4G',
    description:
      'Clean pages engineered without template bloat so mobile visitors do not bounce.',
    icon: Smartphone,
  },
  {
    code: '03',
    title: 'Local Google structure',
    description:
      'Dedicated headings for each service and suburb so local search intent matches.',
    icon: MapPin,
  },
  {
    code: '04',
    title: 'Real licences & trust upfront',
    description:
      'Room for your team photos, trade licence number, insurance, and customer reviews.',
    icon: ShieldCheck,
  },
  {
    code: '05',
    title: 'Fixed quotes, full ownership',
    description:
      'You know the total price before work starts, and you own your domain and code 100%.',
    icon: FileCheck2,
  },
  {
    code: '06',
    title: 'Sorted while you are on the tools',
    description:
      'Send your services, suburbs, and photos by email — no jargon or long meetings.',
    icon: Wrench,
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="border-b border-line-subtle bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
              What You Get
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Built for phone callers, engineered without bloat
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Everything a trade website needs to bring in local enquiries — zero agency
              padding.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line-subtle bg-line-subtle sm:grid-cols-2 lg:col-span-8">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.code} className="bg-canvas p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-accent-primary">{item.code}</span>
                    <Icon className="h-4 w-4 text-ink-muted" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

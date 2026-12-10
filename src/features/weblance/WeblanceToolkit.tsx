import {
  FileCheck2,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { EyebrowPill } from '@/features/weblance/WeblancePrimitives';

const TRADIE_BENEFITS = [
  {
    title: 'More Phone Calls & Quote Requests',
    description:
      'Tap-to-call headers and short quote forms placed where homeowners look first on mobile.',
    icon: PhoneCall,
  },
  {
    title: 'Fast Load Times on 4G Mobile Data',
    description:
      'Clean Next.js pages built to open fast out on the road without heavy template bloat.',
    icon: Smartphone,
  },
  {
    title: 'Set Up for Local Google Searches',
    description:
      'Structured trade pages, service headings, and suburb lists so local customers find you.',
    icon: MapPin,
  },
  {
    title: 'Trust Signals Upfront',
    description:
      'Display your licence numbers, insurance details, real job photos, and customer feedback.',
    icon: ShieldCheck,
  },
  {
    title: 'Fixed Quotes & Full Ownership',
    description:
      'Upfront pricing before we start — you own 100% of your domain name, site, and code.',
    icon: FileCheck2,
  },
  {
    title: 'Handled While You Work',
    description:
      'No jargon or endless meetings. Email your services and suburbs and I build the lot.',
    icon: Wrench,
  },
];

const CORE_CAPABILITIES = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js APIs',
  'PostgreSQL',
  'Tailwind CSS',
  'Mobile Speed',
  'Local SEO Basics',
];

export function WeblanceToolkit() {
  return (
    <section
      id="benefits"
      className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="text-center">
        <EyebrowPill label="What You Get" />
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Built to win local calls — engineered to stay fast
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Practical benefits for trade business owners paired with clean modern web architecture.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TRADIE_BENEFITS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#0F0F0F] p-6 transition-colors duration-200 hover:border-[#FB3602]/45"
            >
              <div className="flex items-start gap-4">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#1d1d1d] text-white">
                  <Icon className="h-5 w-5" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#FB3602]"
                  />
                </div>
                <h3 className="text-lg font-bold leading-snug text-white">
                  {item.title}
                </h3>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {CORE_CAPABILITIES.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0F0F0F] px-4 py-2 text-xs font-medium text-white"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#FB3602]"
            />
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

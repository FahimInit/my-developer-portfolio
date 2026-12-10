import { Check, ExternalLink, Gauge, Smartphone } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';

const DEMO_HIGHLIGHTS = [
  'Tap-to-call button pinned at the top of the screen so urgent jobs ring through in one tap',
  'Short 4-field quote request form built for customers filling it out on a phone',
  'Clear service list and suburbs served so local Google searches match what you do',
  'Licence number, insurance badge, and real job photos upfront to build trust fast',
];

export function DemoCaseStudy() {
  return (
    <section
      id="demo"
      className="scroll-mt-20 border-b border-line-subtle bg-elevated py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Demo Case Study"
          title="Brightline Plumbing"
          description="An example site built for an Australian local plumbing business, designed around mobile speed and phone enquiries."
        />

        <Card className="mt-10 p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Phone Screenshot Placeholder */}
            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-[260px] rounded-[28px] border-2 border-slate-300 bg-elevated p-3">
                <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-300" />
                <div className="flex aspect-[9/16] flex-col items-center justify-center rounded-2xl border border-dashed border-amber-400 bg-amber-50 p-5 text-center">
                  <Smartphone className="h-8 w-8 text-amber-700" />
                  <p className="mt-3 text-sm font-semibold text-ink-primary">
                    Brightline Plumbing — Phone Preview
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-amber-900">
                    TODO: Replace with a real mobile screenshot (e.g.
                    /images/brightline-mobile.png).
                  </p>
                </div>
              </div>
            </div>

            {/* Details & TODO Metrics */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="text-xl font-bold text-ink-primary">
                  Built to turn local searches into phone calls and quote requests
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  When a homeowner searches for an emergency plumber or hot water repair on their
                  phone, they pick the first site that loads quickly, looks trustworthy, and lets
                  them call or request a quote without hunting for a number.
                </p>
              </div>

              <ul className="space-y-2.5">
                {DEMO_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-primary"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 gap-3 border-t border-line-subtle pt-5 sm:grid-cols-2">
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-800">
                    <Gauge className="h-4 w-4" />
                    Google Mobile Speed
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-amber-950">
                    TODO: Add verified Lighthouse mobile score (e.g. 98/100 on 4G).
                  </p>
                </div>

                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-800">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo Site
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-amber-950">
                    TODO: Add live Brightline Plumbing demo URL once deployed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

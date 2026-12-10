import {
  CheckCircle2,
  Clock,
  FlaskConical,
  Linkedin,
  Mail,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ForAgenciesProps {
  contactEmail: string;
  linkedinUrl: string;
}

const AGENCY_SERVICES = [
  'White-label Next.js & React builds from Figma or Loom specs',
  'High-converting marketing & campaign landing pages',
  'Custom Node.js REST APIs, webhooks & database wiring',
  'Core Web Vitals speed tuning & technical SEO fixes',
  'Ongoing monthly maintenance, upgrades & bug-fix retainers',
];

const AGENCY_SELLING_POINTS = [
  {
    title: 'Fixed-price quotes',
    text: 'Clear upfront numbers per deliverable or sprint so your agency margin stays predictable.',
    icon: ReceiptText,
  },
  {
    title: 'You keep the client relationship',
    text: 'Strictly white-label. I work quietly under your repo, branch rules, or Slack if needed.',
    icon: ShieldCheck,
  },
  {
    title: 'Overnight UK/US/CA/AU turnaround',
    text: 'Hand over tasks at your EOD and wake up to committed PRs and Vercel previews by morning.',
    icon: Clock,
  },
  {
    title: 'Small paid test project welcome',
    text: 'Start with one landing page, audit fix, or single feature before trusting a full build.',
    icon: FlaskConical,
  },
];

export function ForAgencies({ contactEmail, linkedinUrl }: ForAgenciesProps) {
  const mailHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    'White-label development inquiry'
  )}`;

  return (
    <section
      id="agencies"
      className="scroll-mt-20 border-b border-line-subtle bg-elevated/25"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="For Agencies"
          title="Reliable white-label overflow capacity"
          description="Built for small web studios and digital agencies across the UK, US, Canada, and Australia that need senior Next.js execution without full-time overhead."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
                What I handle
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink-primary">
                White-label web engineering on tap
              </h3>
              <ul className="mt-5 space-y-3">
                {AGENCY_SERVICES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-muted"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-line-subtle pt-5">
              <a
                href={mailHref}
                className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-4 py-2.5 text-xs font-semibold text-[#05080D] transition hover:brightness-110"
              >
                <Mail className="h-3.5 w-3.5" />
                Email me
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line-subtle bg-canvas px-4 py-2.5 text-xs font-medium text-ink-primary transition hover:border-line-hover"
              >
                <Linkedin className="h-3.5 w-3.5 text-accent-primary" />
                LinkedIn
              </a>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {AGENCY_SELLING_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <Card key={point.title} interactive className="p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-glow text-accent-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h4 className="mt-4 text-base font-semibold text-ink-primary">
                    {point.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {point.text}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

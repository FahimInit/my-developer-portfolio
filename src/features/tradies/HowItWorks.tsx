import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';

const STEPS = [
  {
    number: '01',
    title: 'Free 5-minute website check',
    description:
      'Send your current site (or tell me what trade and suburbs you cover). I send back plain-English notes and a fixed quote.',
  },
  {
    number: '02',
    title: 'Built while you are on the tools',
    description:
      'Share your logo, phone number, services, and a few real job photos. You get a working preview link to check on your phone.',
  },
  {
    number: '03',
    title: 'Launch & 1-business-day support',
    description:
      'Once you are happy, we connect your domain and go live. Whenever you need changes, reply by email within 1 business day.',
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-line-subtle bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Three simple steps from check to launch"
          description="Built around busy trade schedules — quick updates by email without long phone meetings."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((step) => (
            <Card key={step.number} className="p-6">
              <span className="inline-block rounded-lg bg-accent-glow px-2.5 py-1 text-xs font-bold text-accent-primary">
                Step {step.number}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

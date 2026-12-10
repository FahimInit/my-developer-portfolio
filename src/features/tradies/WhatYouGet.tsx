import {
  FileCheck2,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';

const BENEFITS = [
  {
    title: 'More calls & quote requests',
    description:
      'Clear phone buttons and short quote forms placed right where local customers look first.',
    icon: PhoneCall,
  },
  {
    title: 'Fast on mobile data',
    description:
      'Lightweight pages that open cleanly on 4G out on the road without heavy animations slowing visitors down.',
    icon: Smartphone,
  },
  {
    title: 'Set up for local Google searches',
    description:
      'Proper page titles, suburb coverage, and clear trade headings so Google knows what jobs you do and where.',
    icon: MapPin,
  },
  {
    title: 'Looks trustworthy straight away',
    description:
      'Room for your real team photos, trade licence details, and customer reviews — not cheesy stock pictures.',
    icon: ShieldCheck,
  },
  {
    title: 'Fixed price, zero lock-in',
    description:
      'You know the total cost upfront, and you own your domain name and website 100%.',
    icon: FileCheck2,
  },
  {
    title: 'Sorted while you are on the tools',
    description:
      'No endless meetings or confusing jargon. Send me your services and suburbs, and I handle the build.',
    icon: Wrench,
  },
];

export function WhatYouGet() {
  return (
    <section
      id="benefits"
      className="scroll-mt-20 border-b border-line-subtle bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What You Get"
          title="Everything your trade business needs online — nothing you don’t"
          description="Plain-English websites built around getting your phone ringing and your quote inbox filled."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card key={benefit.title} className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-glow text-accent-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink-primary">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {benefit.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

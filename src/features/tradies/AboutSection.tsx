import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DEVELOPER_PROFILE } from '@/data/portfolio-catalog';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-line-subtle bg-elevated py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Card className="p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="flex justify-center md:col-span-4 md:justify-start">
              <Image
                src={DEVELOPER_PROFILE.avatar}
                alt={DEVELOPER_PROFILE.name}
                width={200}
                height={200}
                sizes="200px"
                className="h-40 w-40 rounded-2xl border border-line-subtle object-cover object-top sm:h-48 sm:w-48"
              />
            </div>

            <div className="space-y-4 md:col-span-8">
              <SectionHeading
                eyebrow="About Me"
                title={`Hi, I’m ${DEVELOPER_PROFILE.name}`}
              />
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                I’m a software developer completing my BSc in Computer Science &amp; Engineering,
                and I build fast, straightforward websites directly with Australian plumbers,
                electricians, HVAC techs, and roofers.
              </p>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                You deal directly with the person building your site — no account managers,
                no agency markups, and no jargon. If your current website only needs a few
                quick speed or layout fixes instead of a full rebuild, I’ll tell you upfront.
              </p>
              <p className="text-sm font-medium text-ink-primary">
                Support response: within 1 business day.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

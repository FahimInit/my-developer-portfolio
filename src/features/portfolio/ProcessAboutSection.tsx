import Image from 'next/image';
import { DEVELOPER_PROFILE, EDUCATION, TECH_STACK } from '@/data/portfolio-catalog';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free 5-minute website check',
    body: 'Send your current site or trade and suburbs. I reply within 1 business day with clear notes and a fixed quote.',
  },
  {
    step: '02',
    title: 'Built while you are on the tools',
    body: 'Share your logo, phone number, services, and real job photos. You get a private preview link to test on your phone.',
  },
  {
    step: '03',
    title: 'Launch & ongoing support',
    body: 'We connect your domain cleanly and go live. Whenever you need changes, support replies within 1 business day.',
  },
];

export function ProcessAboutSection() {
  const stackItems = TECH_STACK.flatMap((group) => group.items);

  return (
    <section id="process" className="scroll-mt-20 border-b border-line-subtle bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* How It Works */}
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
            How It Works
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Three steps from website check to booked jobs
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-line-subtle bg-elevated p-6"
              >
                <span className="font-mono text-xs font-semibold text-accent-primary">
                  Step {item.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-ink-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* About & Engineering Background */}
        <div
          id="about"
          className="mt-16 scroll-mt-24 border-t border-line-subtle pt-16 sm:mt-20 sm:pt-20"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex items-center gap-4">
                <Image
                  src={DEVELOPER_PROFILE.avatar}
                  alt={DEVELOPER_PROFILE.name}
                  width={72}
                  height={72}
                  sizes="72px"
                  className="h-16 w-16 shrink-0 rounded-xl border border-line-subtle object-cover object-top sm:h-[72px] sm:w-[72px]"
                />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
                    About Me
                  </p>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink-primary">
                    {DEVELOPER_PROFILE.name}
                  </h2>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                I’m a developer completing my BSc in Computer Science &amp; Engineering, building
                fast websites for Australian trades businesses as well as full-stack React,
                Next.js, and Node.js applications.
              </p>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                You work directly with the person writing the code — no agency markups, no
                confusing jargon, and honest advice even if a few quick fixes beat a full
                rebuild.
              </p>

              <div className="pt-2">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Technical Toolkit
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {stackItems.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line-subtle bg-elevated px-2.5 py-1 font-mono text-xs text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-line-subtle bg-elevated p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Education &amp; Track Record
                </p>
                <div className="mt-4 divide-y divide-line-subtle">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="py-4 first:pt-0 last:pb-0">
                      <span className="font-mono text-xs text-accent-primary">
                        {edu.duration}
                      </span>
                      <h3 className="mt-1 text-sm font-semibold text-ink-primary">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-muted">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

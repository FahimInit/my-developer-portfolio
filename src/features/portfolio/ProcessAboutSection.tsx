import Image from 'next/image';
import { DEVELOPER_PROFILE, EDUCATION, TECH_STACK } from '@/data/portfolio-catalog';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free 5-Minute Website Check',
    body: 'Send your current site or trade and suburbs. I reply within 1 business day with clear notes and a fixed quote.',
  },
  {
    step: '02',
    title: 'Built While You Are on the Tools',
    body: 'Share your logo, phone number, services, and real job photos. You get a private preview link to test on your phone.',
  },
  {
    step: '03',
    title: 'Launch & Direct Support',
    body: 'We connect your domain cleanly and go live. Whenever you need changes, support replies within 1 business day.',
  },
];

export function ProcessAboutSection() {
  const stackItems = TECH_STACK.flatMap((group) => group.items);

  return (
    <>
      <section id="process" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="mx-auto mb-14 max-w-[600px] text-center">
            <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
              Process
            </h2>
            <p className="text-sm text-ink-muted sm:text-[0.95rem]">
              A streamlined three-step workflow from your website check to a live launch.
            </p>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="process-card-bg rounded-2xl border border-line-subtle p-7"
              >
                <div className="mb-6 text-[3.5rem] font-extrabold leading-none text-[#3b82f6]/85">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-ink-primary">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-line-subtle bg-elevated px-7 py-5">
            <strong className="text-sm font-semibold text-ink-primary sm:text-base">
              Have a specific timeline, trade site, or custom web app in mind?
            </strong>
            <a
              href="#contact"
              className="btn-blue-primary inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-white"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="mx-auto mb-14 max-w-[600px] text-center">
            <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
              About Me
            </h2>
            <p className="text-sm text-ink-muted sm:text-[0.95rem]">
              A closer look at my background, toolkit, and education.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.3fr]">
            <div className="flex flex-col items-center justify-between rounded-2xl border border-line-subtle bg-elevated p-7 text-center">
              <div className="relative mb-5 h-[260px] w-full overflow-hidden rounded-xl border border-[#3b82f6]/30 bg-darker">
                <Image
                  src={DEVELOPER_PROFILE.avatar}
                  alt={DEVELOPER_PROFILE.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-top"
                />
              </div>

              <span className="mb-3 inline-flex items-center rounded-full bg-[#4ade80]/10 px-3 py-1 text-xs font-medium text-[#4ade80]">
                ● Available for new projects
              </span>

              <h3 className="text-lg font-semibold text-ink-primary">
                {DEVELOPER_PROFILE.name}
              </h3>
              <p className="mb-5 mt-1.5 text-sm text-ink-muted">
                Full-Stack Web Developer · Trades &amp; Next.js
              </p>

              <a
                href="#contact"
                className="btn-blue-primary inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                Get in Touch
              </a>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-line-subtle bg-elevated p-7">
                <h3 className="mb-2.5 text-lg font-semibold text-ink-primary">
                  A bit about me
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  I&apos;m a developer completing my BSc in Computer Science &amp; Engineering,
                  building fast websites for Australian trades businesses alongside full-stack
                  React, Next.js, and Node.js applications. You work directly with the person
                  writing the code — zero agency markups and straightforward advice.
                </p>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line-subtle bg-elevated p-7 sm:flex-row sm:items-center">
                <strong className="shrink-0 text-base font-semibold text-ink-primary">
                  Core Stack
                </strong>
                <div className="flex flex-wrap gap-2">
                  {stackItems.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[10px] border border-line-subtle bg-surfaceLight px-3 py-1.5 text-xs font-medium text-ink-primary sm:text-[0.85rem]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-line-subtle bg-elevated p-7">
                <h3 className="mb-3 text-lg font-semibold text-ink-primary">
                  Education &amp; Track Record
                </h3>
                <div>
                  {EDUCATION.map((edu, idx) => (
                    <div
                      key={edu.degree}
                      className={`flex flex-col justify-between gap-1 py-3 text-sm sm:flex-row sm:items-center sm:gap-4 ${
                        idx < EDUCATION.length - 1 ? 'border-b border-line-subtle' : ''
                      }`}
                    >
                      <div>
                        <strong className="block font-medium text-ink-primary">
                          {edu.degree}
                        </strong>
                        <span className="text-xs text-ink-muted">{edu.institution}</span>
                      </div>
                      <span className="shrink-0 text-xs text-ink-muted sm:text-sm">
                        {edu.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

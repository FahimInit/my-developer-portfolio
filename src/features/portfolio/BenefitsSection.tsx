const TOP_ROW_HIGHLIGHTS = [
  {
    code: '01',
    title: 'Tap-to-Call First',
    subtitle: 'Mobile enquiry layout',
    description:
      'Emergency phone buttons and short quote forms placed where local mobile visitors tap first — built without template bloat.',
    spanClass: 'md:col-span-3',
    featured: false,
  },
  {
    code: '02',
    title: 'Direct Full-Stack Engineer — Zero Agency Markup',
    subtitle: 'From wireframe to production deploy',
    description:
      'You work directly with the person designing and writing every line of code. Upfront AUD quotes before work begins, honest advice if quick fixes beat a full rebuild, and direct email replies within 1 business day.',
    spanClass: 'md:col-span-6',
    featured: true,
  },
  {
    code: '03',
    title: '4G Mobile Speed',
    subtitle: 'Clean Next.js & Cloudflare',
    description:
      'Fast, lightweight pages engineered cleanly so local homeowners on mobile connections never bounce.',
    spanClass: 'md:col-span-3',
    featured: false,
  },
];

const BOTTOM_ROW_HIGHLIGHTS = [
  {
    code: '04',
    title: 'Fixed AUD Quotes',
    subtitle: 'Predictable scope',
    description:
      'Clear fixed pricing starting at AUD $1,490 so there are zero surprise retainers or hourly billing spikes.',
  },
  {
    code: '05',
    title: '100% Ownership',
    subtitle: 'Your domain & code',
    description:
      'Your domain name, hosting configuration, content, and source code belong completely to your business.',
  },
  {
    code: '06',
    title: 'Built On Your Schedule',
    subtitle: 'Simple email handover',
    description:
      'Send your services, licence details, suburbs, and job photos by email — no jargon or long meetings.',
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto mb-14 max-w-[560px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            Why Work With Me
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Practical engineering built around local calls, fast load times, and clear ownership.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {TOP_ROW_HIGHLIGHTS.map((item) => (
            <div
              key={item.code}
              className={`card-hover-lift group flex flex-col justify-between gap-6 rounded-2xl border p-6 ${item.spanClass} ${
                item.featured
                  ? 'highlight-center-glow border-[#3b82f6]/35'
                  : 'border-white/[0.08] bg-[#0a0f1c]'
              }`}
            >
              <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#3b82f6]/40 bg-[#172554] text-xs font-bold text-[#60a5fa] transition-all duration-200 group-hover:scale-105 group-hover:border-[#3b82f6]/70">
                  {item.code}
                </div>
                <div>
                  <strong className="block text-sm font-semibold text-ink-primary">
                    {item.title}
                  </strong>
                  <span className="text-xs text-ink-muted">{item.subtitle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BOTTOM_ROW_HIGHLIGHTS.map((item) => (
            <div
              key={item.code}
              className="card-hover-lift group flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#0a0f1c] p-6"
            >
              <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#10182b] text-xs font-bold text-[#60a5fa] transition-all duration-200 group-hover:scale-105 group-hover:border-[#3b82f6]/70">
                  {item.code}
                </div>
                <div>
                  <strong className="block text-sm font-semibold text-ink-primary">
                    {item.title}
                  </strong>
                  <span className="text-xs text-ink-muted">{item.subtitle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

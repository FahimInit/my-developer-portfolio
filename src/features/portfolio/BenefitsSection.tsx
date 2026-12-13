const DIRECT_BENEFITS = [
  {
    code: '01',
    title: 'Built for Mobile Callers',
    subtitle: 'Tap-to-call & 4G speed',
    description:
      'Phone buttons, short quote forms, and clean local suburb pages placed right where mobile customers look first — without heavy template bloat.',
  },
  {
    code: '02',
    title: 'Fixed Quotes & Ownership',
    subtitle: 'AUD pricing upfront',
    description:
      'You know the fixed project price before work begins, and your business owns its domain name, hosting setup, and source code 100%.',
  },
  {
    code: '03',
    title: 'Direct Developer Support',
    subtitle: '1 business day replies',
    description:
      'Work directly with the engineer writing the code — no agency markups, no ticket queues, and straightforward answers even if quick fixes beat a rebuild.',
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto mb-14 max-w-[600px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            Why Work Directly With Me
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Practical engineering focused on phone enquiries, clean code, and predictable pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {DIRECT_BENEFITS.map((item) => (
            <div
              key={item.code}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-line-subtle bg-elevated p-6"
            >
              <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>

              <div className="flex items-center gap-3">
                <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-accent-primary text-xs font-bold text-white">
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

const FAQS = [
  {
    q: 'What types of websites and apps do you build?',
    a: 'I build fast, mobile-first websites for Australian trades businesses (plumbers, electricians, HVAC, roofers) as well as custom React, Next.js, and Node.js web applications.',
  },
  {
    q: 'How long does a tradie website take to launch?',
    a: 'Most Fast-Track Tradie Websites go from your initial details to a live preview link within a week, and launch as soon as you approve it on your phone.',
  },
  {
    q: 'Do I own my domain name and source code?',
    a: 'Yes, 100%. Your domain name, content, and code belong completely to your business — no lock-in or proprietary builder traps.',
  },
  {
    q: 'How do you structure pricing and ongoing care?',
    a: 'Fixed one-off quotes upfront (AUD $1,490 or $2,890), plus optional Tech Care at AUD $149/month for hosting, small text/photo edits, and monthly mobile speed checks.',
  },
  {
    q: 'How fast do you reply when we get started?',
    a: 'Direct email support replies within 1 business day — both during the build and after your site goes live.',
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto mb-14 max-w-[560px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Clear answers about timelines, pricing, ownership, and ongoing support.
          </p>
        </div>

        <div className="template-faq mx-auto flex max-w-[820px] flex-col gap-3">
          {FAQS.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="rounded-xl border border-white/[0.08] bg-[#0a1224] px-6 py-[18px] transition-all duration-200 hover:scale-[1.008] hover:border-[#3b82f6]/35 hover:bg-[#0d1830]"
            >
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-ink-primary sm:text-[0.98rem]">
                <span>{item.q}</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

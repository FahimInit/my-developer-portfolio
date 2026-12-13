const FAQS = [
  {
    q: 'How long does a tradie website take to build?',
    a: 'Most Fast-Track Tradie Websites go from your initial details to a live preview link within a week, and go live as soon as you approve it on your phone.',
  },
  {
    q: 'Do I own my domain name and website?',
    a: 'Yes, 100%. Your domain name, content, and code belong completely to your business — no lock-in.',
  },
  {
    q: 'How fast do you reply when I need changes?',
    a: 'Direct email support replies within 1 business day. If you are on Tech Care (AUD $149/month), small edits, backups, and mobile speed checks are included.',
  },
  {
    q: 'Do you also build custom web apps or backend APIs?',
    a: 'Yes — alongside trades websites like the Brightline Plumbing demo, I build custom React, Next.js, and Node.js applications, with four live web apps featured above.',
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto mb-14 max-w-[600px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Quick answers on timelines, pricing, ownership, and support.
          </p>
        </div>

        <div className="template-faq mx-auto flex max-w-[780px] flex-col gap-3.5">
          {FAQS.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="rounded-xl border border-line-subtle bg-elevated px-6 py-[18px] transition-colors"
            >
              <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold text-ink-primary sm:text-base">
                <span>{item.q}</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.92rem]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

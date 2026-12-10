'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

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
    a: 'Yes — alongside trades websites, I build custom React, Next.js, and Node.js applications (you can inspect four live builds in the Selected Work section above).',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-line-subtle bg-darker py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
              Common Questions
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Quick answers before we start
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Plain-English answers on pricing, ownership, and support.
            </p>
          </div>

          <div className="divide-y divide-line-subtle border-y border-line-subtle lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-sm font-semibold text-ink-primary sm:text-base">
                      {item.q}
                    </span>
                    <span className="shrink-0 text-accent-primary">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-ink-muted">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

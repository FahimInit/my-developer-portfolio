'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EyebrowPill, WeblanceButton } from '@/features/weblance/WeblancePrimitives';
import { cn } from '@/lib/utils';

const FAQS = [
  {
    question: '1. How long does it take to launch a tradie website?',
    answer:
      'Most Fast-Track Tradie Websites go from your initial details to a live preview in under a week, and launch as soon as you approve the mobile preview.',
  },
  {
    question: '2. Do I own my domain name and website?',
    answer:
      'Yes, 100%. Your domain, website copy, and codebase belong completely to your business — zero agency lock-in or holding fees.',
  },
  {
    question: '3. How fast do you reply if I need text or photo changes?',
    answer:
      'Support replies are within 1 business day. If you are on Tech Care (AUD $149/month), small edits, backups, and speed checks are handled for you.',
  },
  {
    question: '4. What do I need to send to get started?',
    answer:
      'Just your business name, phone number, trade/suburbs covered, and any current website link. Even if you only have phone photos from jobs, we can work with that.',
  },
  {
    question: '5. Do you also build custom web apps or APIs?',
    answer:
      'Yes. Alongside trades websites, I build custom Next.js, React, and Node.js dashboards, client portals, and multi-tenant SaaS apps (examples shown in Shipped Work above).',
  },
];

export function WeblanceFaq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-3 py-6 sm:px-5"
    >
      <div className="bg-section-dark rounded-[28px] border border-white/10 px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <EyebrowPill label="Frequently Asked Questions" />
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Clear answers about pricing, timelines &amp; support
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Everything upfront in plain English so you know what to expect before sending a
              single dollar.
            </p>
            <div className="mt-7">
              <WeblanceButton href="#contact">Ask a Question</WeblanceButton>
            </div>
          </div>

          <div className="space-y-3.5 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#1D1D1D]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FB3602] text-white">
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-200',
                          isOpen && 'rotate-180'
                        )}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-ink-muted">
                      {item.answer}
                    </div>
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

'use client';

import { Fragment, useState } from 'react';
import { EDUCATION } from '@/data/portfolio-catalog';
import { EyebrowPill, SparkleStar } from '@/features/weblance/WeblancePrimitives';
import { cn } from '@/lib/utils';

const PROCESS_ROWS = [
  {
    code: 'Step 01',
    place: 'Free 5-Min Check',
    title: 'Website Audit & Fixed Quote',
    text: 'Send your existing site or tell me what trade and suburbs you cover. I reply within 1 business day with plain-English notes and an exact AUD quote.',
  },
  {
    code: 'Step 02',
    place: 'Build Sprint',
    title: 'Built While You Are on the Tools',
    text: 'Share your logo, phone number, services, and real job photos. I build everything quickly and send a private mobile preview link to check on your phone.',
  },
  {
    code: 'Step 03',
    place: 'Launch & Care',
    title: 'Go Live & Ongoing Support',
    text: 'We connect your domain cleanly with zero downtime. Whenever you want edits, new photos, or extra service pages, support replies within 1 business day.',
  },
];

const MARQUEE_ITEMS = [
  'Tradie Websites',
  'Tap-to-Call Lead Flows',
  'Next.js App Builds',
  'Mobile Speed Fixes',
  'Quote Request Forms',
  'Node.js APIs',
];

function MarqueeTrack({ dark = false }: { dark?: boolean }) {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className={cn(
        'flex w-max items-center gap-6 whitespace-nowrap py-3 text-sm font-bold uppercase tracking-wider',
        dark ? 'animate-marquee-reverse text-white' : 'animate-marquee-forward text-white'
      )}
    >
      {repeated.map((label, idx) => (
        <Fragment key={`${label}-${idx}`}>
          <span>{label}</span>
          <SparkleStar className={dark ? 'text-[#FB3602]' : 'text-white'} />
        </Fragment>
      ))}
    </div>
  );
}

export function WeblanceProcessTabs() {
  const [tab, setTab] = useState<'process' | 'education'>('process');

  return (
    <section
      id="how-it-works"
      className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="text-center">
        <EyebrowPill label="How It Works" />
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Simple process &amp; engineering background
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Switch between how we launch your site and my formal computer science training.
        </p>

        {/* Weblance Segmented Pill Tab Switcher */}
        <div
          role="tablist"
          aria-label="Process and education tabs"
          className="mt-7 inline-flex rounded-full border border-white/10 bg-[#0F0F0F] p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'process'}
            onClick={() => setTab('process')}
            className={cn(
              'rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm',
              tab === 'process'
                ? 'bg-[#FB3602] text-white'
                : 'text-ink-muted hover:text-white'
            )}
          >
            How It Works
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'education'}
            onClick={() => setTab('education')}
            className={cn(
              'rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm',
              tab === 'education'
                ? 'bg-[#FB3602] text-white'
                : 'text-ink-muted hover:text-white'
            )}
          >
            My Education
          </button>
        </div>
      </div>

      {/* Tabbed Container matching Weblance stacked horizontal rows */}
      <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[24px] border border-white/10 bg-[#0F0F0F]">
        {tab === 'process'
          ? PROCESS_ROWS.map((row, idx) => (
              <div
                key={row.code}
                className={cn(
                  'grid grid-cols-1 gap-4 p-6 sm:p-8 md:grid-cols-12 md:items-center',
                  idx > 0 && 'border-t border-white/10'
                )}
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-xs text-[#FB3602]">
                    [ {row.code} ]
                  </span>
                  <p className="mt-1.5 text-lg font-bold text-white">{row.place}</p>
                </div>
                <div className="md:col-span-8">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-[#FB3602] bg-black"
                    />
                    <h3 className="text-lg font-bold text-white">{row.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {row.text}
                  </p>
                </div>
              </div>
            ))
          : EDUCATION.map((edu, idx) => (
              <div
                key={edu.degree}
                className={cn(
                  'grid grid-cols-1 gap-4 p-6 sm:p-8 md:grid-cols-12 md:items-center',
                  idx > 0 && 'border-t border-white/10'
                )}
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-xs text-[#FB3602]">
                    [ {edu.duration} ]
                  </span>
                  <p className="mt-1.5 text-base font-bold text-white">Academic Study</p>
                </div>
                <div className="md:col-span-8">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-[#FB3602] bg-black"
                    />
                    <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {edu.institution}
                  </p>
                </div>
              </div>
            ))}
      </div>

      {/* Signature Weblance X-Crossed Dual Marquee Ribbon (strictly overflow-clipped) */}
      <div
        aria-hidden="true"
        className="relative mt-16 w-full overflow-hidden py-10 sm:py-12"
      >
        <div className="-mx-8 rotate-2 border-y border-white/10 bg-[#141414]">
          <MarqueeTrack dark />
        </div>
        <div className="-mx-8 -mt-12 -rotate-2 bg-[#FB3602] shadow-lg">
          <MarqueeTrack />
        </div>
      </div>
    </section>
  );
}

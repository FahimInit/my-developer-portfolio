'use client';

import { Fragment } from 'react';
import { ArrowUpRight, Box, Mail } from 'lucide-react';
import { useViewMode } from '@/components/layout/ViewModeProvider';
import { CircularSeal } from '@/features/weblance/WeblancePrimitives';

interface FooterProps {
  contactEmail: string;
}

const FOOTER_LINKS = [
  { href: '#demo', label: 'Demo' },
  { href: '#work', label: 'Projects' },
  { href: '#services', label: 'Pricing' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Footer({ contactEmail }: FooterProps) {
  const { setViewMode, webglSupported } = useViewMode();

  return (
    <footer className="mx-auto w-full max-w-[1400px] px-3 pb-4 pt-6 sm:px-5 sm:pb-6">
      <div className="bg-section-dark rounded-[28px] border border-white/10 px-6 py-10 sm:px-10 sm:py-14">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-10 sm:flex-row sm:items-center">
          <div>
            <a href="#" className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FB3602]"
              >
                <span className="h-3 w-3 rotate-45 rounded-[2px] bg-white" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Fahim<span className="text-[#FB3602]">.</span>
              </span>
            </a>

            <p className="mt-5 text-sm text-ink-muted">
              Ready for a fast website that wins more local jobs?
            </p>
            <a
              href="#contact"
              className="group mt-2 inline-flex items-center gap-3 text-4xl font-bold tracking-tight text-white transition-colors hover:text-[#FB3602] sm:text-5xl lg:text-6xl"
            >
              <span>Let&apos;s Work</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FB3602] text-white transition-transform duration-200 group-hover:translate-x-1">
                <ArrowUpRight className="h-6 w-6" />
              </span>
            </a>
          </div>

          <CircularSeal className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" />
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 text-sm text-ink-muted lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {FOOTER_LINKS.map((link, idx) => (
              <Fragment key={link.href}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#FB3602]"
                  />
                )}
                <a
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                'Free website check'
              )}`}
              className="inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-[#FB3602]"
            >
              <Mail className="h-4 w-4 text-[#FB3602]" />
              <span>{contactEmail}</span>
            </a>

            {webglSupported && (
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1d1d1d] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#FB3602]"
              >
                <Box className="h-3.5 w-3.5 text-[#FB3602]" />
                Explore 3D view
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-xs text-white/50">
          © {new Date().getFullYear()} Fahim Muhtashim. Websites for Australian trades businesses &amp; full-stack web apps.
        </p>
      </div>
    </footer>
  );
}

'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WeblanceButton } from '@/features/weblance/WeblancePrimitives';

const NAV_LINKS = [
  { href: '#demo', label: 'Demo' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 mx-auto w-full max-w-[1400px] bg-gradient-to-b from-black via-black/85 to-transparent px-3 pb-1 pt-3 sm:px-5 sm:pt-4">
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111111]/95 px-4 py-3 shadow-lg backdrop-blur-md sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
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

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <WeblanceButton href="#contact">Free Website Check</WeblanceButton>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#contact"
            className="rounded-xl bg-[#FB3602] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#e02f00]"
          >
            Free Check
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-xl border border-white/10 bg-[#1d1d1d] p-2 text-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-2 rounded-2xl border border-white/10 bg-[#111111] p-4 shadow-xl lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-[#1d1d1d] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-5 z-50 flex flex-col items-center px-4 sm:px-5">
      <div className="flex w-full max-w-[860px] items-center justify-between gap-3 rounded-full border border-line-subtle bg-[#0b101d]/80 py-2 pl-5 pr-2.5 backdrop-blur-md">
        <a
          href="#"
          className="text-sm font-bold tracking-tight text-ink-primary sm:text-base"
        >
          Fahim Muhtashim
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="btn-blue-primary inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-medium text-white sm:px-4.5 sm:text-sm"
          >
            <span className="sm:hidden">Free Check</span>
            <span className="hidden sm:inline">Start a Project</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-subtle bg-white/5 text-ink-primary transition hover:bg-white/10 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-2.5 w-full max-w-[860px] rounded-2xl border border-line-subtle bg-[#0b101d]/95 p-3 backdrop-blur-md md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-muted transition hover:bg-white/5 hover:text-ink-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#3b82f6] transition hover:bg-white/5"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

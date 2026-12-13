'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#work', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-5 z-50 flex flex-col items-center px-4 sm:px-5">
      <div className="flex w-full max-w-[820px] items-center justify-between gap-3 rounded-full border border-white/[0.08] bg-[#0a0f1c]/80 py-2 pl-4 pr-2.5 backdrop-blur-md">
        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-ink-primary sm:text-[0.95rem]"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#3b82f6]/40 bg-[#172554] text-[10px] font-bold text-[#60a5fa]"
          >
            FM
          </span>
          <span className="sm:hidden">Fahim</span>
          <span className="hidden sm:inline">Fahim Muhtashim</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline text-sm text-ink-muted transition-colors hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="btn-blue-primary inline-flex items-center justify-center whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium text-white sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Free Check</span>
            <span className="hidden sm:inline">Book a Call</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/5 text-ink-primary transition hover:bg-white/10 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-2.5 w-full max-w-[820px] rounded-2xl border border-white/[0.08] bg-[#0a0f1c]/95 p-3 backdrop-blur-md md:hidden">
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
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#60a5fa] transition hover:bg-white/5"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

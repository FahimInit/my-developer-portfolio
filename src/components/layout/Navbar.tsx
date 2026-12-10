'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line-subtle bg-canvas">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-line-subtle bg-elevated font-mono text-xs font-bold tracking-tight text-accent-primary">
            FM
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink-primary sm:text-base">
            Fahim Muhtashim
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            className="rounded-lg bg-accent-primary px-4 py-2 text-xs font-semibold text-darker transition-colors hover:bg-accent-secondary"
          >
            Free website check
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#contact"
            className="rounded-lg bg-accent-primary px-3 py-1.5 text-xs font-semibold text-darker transition-colors hover:bg-accent-secondary"
          >
            Free check
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-lg border border-line-subtle bg-elevated p-2 text-ink-primary"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line-subtle bg-canvas px-4 py-3 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink-muted hover:bg-elevated hover:text-ink-primary"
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

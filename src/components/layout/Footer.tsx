'use client';

import { Box, Mail } from 'lucide-react';
import { useViewMode } from '@/components/layout/ViewModeProvider';

interface FooterProps {
  contactEmail: string;
}

const FOOTER_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Footer({ contactEmail }: FooterProps) {
  const { setViewMode, webglSupported } = useViewMode();

  return (
    <footer className="border-t border-line-subtle bg-darker">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-line-subtle bg-elevated font-mono text-xs font-bold tracking-tight text-accent-primary">
              FM
            </span>
            <p className="text-sm text-ink-muted">
              © {new Date().getFullYear()} Fahim Muhtashim. Built for Australian trades &amp; web
              apps.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-sm text-ink-muted">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-ink-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line-subtle pt-6 sm:flex-row sm:items-center">
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(
              'Free website check'
            )}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-primary transition-colors hover:text-accent-primary"
          >
            <Mail className="h-4 w-4 text-accent-primary" />
            <span>{contactEmail}</span>
          </a>

          {webglSupported && (
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-subtle bg-elevated px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-line-hover hover:text-ink-primary"
            >
              <Box className="h-3.5 w-3.5 text-accent-primary" />
              Explore 3D view
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}

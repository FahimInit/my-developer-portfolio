'use client';

import { Box, Mail } from 'lucide-react';
import { useViewMode } from '@/components/layout/ViewModeProvider';

interface FooterProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

const FOOTER_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export function Footer({ contactEmail, linkedinUrl, githubUrl }: FooterProps) {
  const { setViewMode, webglSupported } = useViewMode();

  return (
    <footer className="border-t border-line-subtle bg-canvas pb-9 pt-16 text-center">
      <div className="mx-auto max-w-[1120px] px-6">
        <div
          aria-hidden="true"
          className="footer-wordmark-gradient mb-8 select-none text-[clamp(2.2rem,9.5vw,6.75rem)] font-extrabold leading-none tracking-[0.04em]"
        >
          FAHIM MUHTASHIM
        </div>

        <nav
          aria-label="Footer"
          className="mb-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-ink-muted"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink-primary"
          >
            LinkedIn
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink-primary"
          >
            GitHub
          </a>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-subtle pt-6 text-xs text-ink-muted">
          <span>© {new Date().getFullYear()} Fahim Muhtashim. All rights reserved.</span>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                'Free website check'
              )}`}
              className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-ink-primary"
            >
              <Mail className="h-3.5 w-3.5 text-[#3b82f6]" />
              <span>{contactEmail}</span>
            </a>

            {webglSupported && (
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-subtle bg-elevated px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-[#3b82f6]/40 hover:text-ink-primary"
              >
                <Box className="h-3.5 w-3.5 text-[#3b82f6]" />
                Explore 3D view
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

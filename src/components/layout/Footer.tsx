'use client';

import { Box, Github, Linkedin, Mail } from 'lucide-react';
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
  { href: '#contact', label: 'Contact' },
];

export function Footer({ contactEmail, linkedinUrl, githubUrl }: FooterProps) {
  const { setViewMode, webglSupported } = useViewMode();

  return (
    <footer className="border-t border-white/[0.08] bg-canvas pb-9 pt-16 text-center">
      <div className="mx-auto max-w-[1120px] px-6">
        <div
          aria-hidden="true"
          className="footer-wordmark-gradient mb-7 select-none whitespace-nowrap text-[clamp(1.65rem,7.2vw,6.15rem)] font-extrabold leading-none tracking-[0.04em]"
        >
          FAHIM MUHTASHIM
        </div>

        <nav
          aria-label="Footer"
          className="mb-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-sm text-ink-muted"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline transition-colors hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mb-9 flex items-center justify-center gap-3">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#0a0f1c] text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-[#3b82f6]/50 hover:text-ink-primary hover:shadow-[0_0_16px_rgba(37,99,235,0.35)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#0a0f1c] text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-[#3b82f6]/50 hover:text-ink-primary hover:shadow-[0_0_16px_rgba(37,99,235,0.35)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(
              'Free website check'
            )}`}
            aria-label={`Email ${contactEmail}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#0a0f1c] text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-[#3b82f6]/50 hover:text-ink-primary hover:shadow-[0_0_16px_rgba(37,99,235,0.35)]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-ink-muted">
          <span>© {new Date().getFullYear()} Fahim Muhtashim. All rights reserved.</span>

          {webglSupported && (
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0a0f1c] px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-all duration-200 hover:scale-[1.03] hover:border-[#3b82f6]/40 hover:text-ink-primary"
            >
              <Box className="h-3.5 w-3.5 text-[#3b82f6]" />
              Explore 3D view
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}

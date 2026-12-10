'use client';

import { Box, Mail } from 'lucide-react';
import { useViewMode } from '@/components/layout/ViewModeProvider';

interface FooterProps {
  contactEmail: string;
}

export function Footer({ contactEmail }: FooterProps) {
  const { setViewMode, webglSupported } = useViewMode();

  return (
    <footer className="border-t border-line-subtle bg-canvas">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Fahim Muhtashim. Websites for Australian trades businesses.</p>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent('Free website check')}`}
            className="inline-flex items-center gap-1.5 font-medium text-ink-primary transition-colors hover:text-accent-primary"
          >
            <Mail className="h-4 w-4 text-accent-primary" />
            {contactEmail}
          </a>
          {webglSupported && (
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className="inline-flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-ink-primary"
            >
              <Box className="h-3.5 w-3.5" />
              Explore 3D view
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}

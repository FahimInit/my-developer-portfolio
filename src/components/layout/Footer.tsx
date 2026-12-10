'use client';

import { Box, Github, Linkedin, Mail } from 'lucide-react';
import { useViewMode } from '@/components/layout/ViewModeProvider';

interface FooterProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

export function Footer({ contactEmail, linkedinUrl, githubUrl }: FooterProps) {
  const { setViewMode, webglSupported } = useViewMode();

  return (
    <footer className="border-t border-line-subtle">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-ink-muted sm:flex-row sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Fahim. Full-stack Next.js developer.</p>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-ink-primary"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-ink-primary"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          {webglSupported && (
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className="inline-flex items-center gap-1.5 transition hover:text-ink-primary"
            >
              <Box className="h-3.5 w-3.5 text-accent-primary" />
              Explore 3D view
            </button>
          )}
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent('Project inquiry')}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent-primary px-3.5 py-1.5 text-xs font-semibold text-[#05080D] transition hover:brightness-110"
          >
            <Mail className="h-3.5 w-3.5" />
            Hire me
          </a>
        </div>
      </div>
    </footer>
  );
}

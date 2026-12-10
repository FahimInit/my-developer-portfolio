'use client';

import dynamic from 'next/dynamic';
import { useEffect, type ReactNode } from 'react';
import { LayoutGrid } from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { useViewMode } from '@/components/layout/ViewModeProvider';

export function StoreLoadingShell() {
  const { setViewMode } = useViewMode();

  return (
    <div className="relative flex h-[100dvh] w-screen flex-col items-center justify-center overflow-hidden bg-[#dbe7f3] px-4 text-slate-900">
      <div className="relative z-10 flex max-w-md flex-col items-center text-center">
        <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white/85 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-700 shadow-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
          Fahim.dev // Concept Store
        </div>

        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Entering 3D Storefront
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Building daylight aisles, product shelves, and interactive stations…
        </p>

        <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-slate-300">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-amber-500" />
        </div>

        <button
          type="button"
          onClick={() => setViewMode('classic')}
          className="mt-8 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
        >
          <LayoutGrid className="h-3.5 w-3.5 text-amber-600" />
          Open Classic View instead
        </button>
      </div>
    </div>
  );
}

const Store3DExperience = dynamic(
  () => import('@/features/store-3d/Store3DExperience'),
  {
    ssr: false,
    loading: () => <StoreLoadingShell />,
  }
);

interface PortfolioShellProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
  classicView: ReactNode;
}

export function PortfolioShell({
  contactEmail,
  linkedinUrl,
  githubUrl,
  classicView,
}: PortfolioShellProps) {
  const { viewMode, ready } = useViewMode();

  useEffect(() => {
    if (ready && viewMode === 'classic') {
      window.scrollTo({ top: 0 });
    }
  }, [ready, viewMode]);

  if (viewMode === '3d') {
    return (
      <Store3DExperience
        contactEmail={contactEmail}
        linkedinUrl={linkedinUrl}
        githubUrl={githubUrl}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{classicView}</main>
      <Footer
        contactEmail={contactEmail}
        linkedinUrl={linkedinUrl}
        githubUrl={githubUrl}
      />
    </div>
  );
}

import { ArrowUpRight } from 'lucide-react';

interface FreelanceStripProps {
  agencyUrl?: string;
}

export function FreelanceStrip({ agencyUrl }: FreelanceStripProps) {
  if (!agencyUrl) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="card-hover-lift flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0a0f1c] px-6 py-5 sm:px-7">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#60a5fa]">
              Freelance work
            </span>
            <p className="text-sm text-ink-muted sm:text-[0.95rem]">
              Looking for freelance website or contract product development? See my freelance
              services separately.
            </p>
          </div>

          <a
            href={agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass-secondary group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium text-ink-primary"
          >
            <span>Visit freelance site</span>
            <ArrowUpRight className="h-4 w-4 text-[#60a5fa] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

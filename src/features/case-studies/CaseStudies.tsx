import { ExternalLink, Github } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CASE_STUDIES } from '@/data/portfolio-catalog';

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Case Studies"
        title="How recent builds went live"
        description="Real shipped projects broken down by problem, implementation, and verified outcome."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {CASE_STUDIES.map((cs, index) => (
          <Card key={cs.id} interactive className="flex flex-col p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-accent-primary">
                0{index + 1}
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                Shipped build
              </span>
            </div>

            <h3 className="mt-3 text-lg font-semibold text-ink-primary">
              {cs.title}
            </h3>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Problem
                </dt>
                <dd className="mt-1 leading-relaxed text-ink-muted">{cs.problem}</dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  What I built
                </dt>
                <dd className="mt-1 leading-relaxed text-ink-primary">{cs.built}</dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Result
                </dt>
                <dd className="mt-1 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed text-amber-200">
                  {cs.result}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {cs.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
              <a
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-primary px-3.5 py-1.5 text-xs font-semibold text-[#05080D] transition hover:brightness-110"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live site
              </a>
              {cs.githubUrl && (
                <a
                  href={cs.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-subtle bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink-primary transition hover:border-line-hover"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Printer,
  Receipt,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import {
  DEVELOPER_PROFILE,
  EDUCATION,
  PROCESS_STEPS,
  PROJECTS,
  SCOPE_ADDONS,
  SERVICE_PACKAGES,
  TECH_STACK,
  estimateRequestSchema,
} from '@/data/portfolio-catalog';
import { FAST_TRAVEL_ZONES } from '@/features/store-3d/engine/storeLayout';
import { useStore3D } from '@/features/store-3d/store';
import { cn, formatCurrency } from '@/lib/utils';
import type {
  AddonId,
  EstimateResponsePayload,
  PackageId,
  UrgencyLevel,
} from '@/types';

interface StoreModalsProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

function ProjectInspectBody({ projectId }: { projectId: string }) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return null;

  const fallbackScreenshot = project.liveUrl
    ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(project.liveUrl)}?w=1200&h=750`
    : null;
  const imgSrc = project.previewImage ?? fallbackScreenshot;

  return (
    <div className="space-y-5">
      {imgSrc && (
        <div className="relative h-56 overflow-hidden rounded-xl border border-line-subtle bg-canvas">
          <Image
            src={imgSrc}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            unoptimized={!project.previewImage}
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
        <span className="rounded border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-amber-400">
          {project.sku}
        </span>
        <span>{project.category}</span>
      </div>

      <p className="text-sm leading-relaxed text-ink-primary">{project.shortDesc}</p>

      {(project.problemSolved || project.architecture) && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.problemSolved && (
            <div className="rounded-xl border border-line-subtle bg-elevated/80 p-3.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Problem Solved
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-primary">
                {project.problemSolved}
              </p>
            </div>
          )}
          {project.architecture && (
            <div className="rounded-xl border border-line-subtle bg-elevated/80 p-3.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Architecture
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-primary">
                {project.architecture}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line-subtle bg-elevated px-2.5 py-1 font-mono text-xs text-ink-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 border-t border-line-subtle pt-4">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-[#0f1217] transition hover:brightness-110"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Visit Live App
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-elevated px-4 py-2 text-xs font-medium text-ink-primary transition hover:border-line-hover"
          >
            <Github className="h-3.5 w-3.5" />
            View GitHub Repo
          </a>
        )}
      </div>
    </div>
  );
}

function SkillsInspectBody({ initialIndex }: { initialIndex: number }) {
  const [tab, setTab] = useState(initialIndex);

  useEffect(() => {
    setTab(initialIndex);
  }, [initialIndex]);

  const activeGroup = TECH_STACK[tab] ?? TECH_STACK[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {TECH_STACK.map((group, idx) => (
          <button
            key={group.label}
            type="button"
            onClick={() => setTab(idx)}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
              tab === idx
                ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                : 'border-line-subtle bg-elevated text-ink-muted hover:text-ink-primary'
            )}
          >
            {group.label}
          </button>
        ))}
      </div>

      {activeGroup && (
        <div className="rounded-xl border border-line-subtle bg-elevated/70 p-4">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Bay 0{tab + 1} {'//'} {activeGroup.label}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {activeGroup.items.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-line-subtle bg-canvas px-3 py-1.5 text-sm font-medium text-ink-primary"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AboutInspectBody({
  contactEmail,
  linkedinUrl,
  githubUrl,
}: {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Image
          src={DEVELOPER_PROFILE.avatar}
          alt={DEVELOPER_PROFILE.name}
          width={64}
          height={64}
          className="h-16 w-16 rounded-2xl border border-line-hover object-cover"
        />
        <div>
          <h4 className="text-lg font-semibold text-ink-primary">
            {DEVELOPER_PROFILE.name}
          </h4>
          <p className="text-xs font-medium text-amber-400">
            {DEVELOPER_PROFILE.role} · {DEVELOPER_PROFILE.university}
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">{DEVELOPER_PROFILE.bio}</p>
        </div>
      </div>

      <div className="space-y-2.5">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
          Education
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-xl border border-line-subtle bg-elevated/80 p-3"
            >
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-amber-400">
                <GraduationCap className="h-3.5 w-3.5" />
                {edu.duration}
              </div>
              <p className="mt-1 text-xs font-semibold text-ink-primary">
                {edu.degree}
              </p>
              <p className="mt-0.5 text-[11px] text-ink-muted">{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
          How We Work Together
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.title}
              className="rounded-xl border border-line-subtle bg-elevated/80 p-3"
            >
              <span className="font-mono text-[11px] text-ink-muted">0{i + 1}</span>
              <p className="text-sm font-semibold text-ink-primary">{step.title}</p>
              <p className="mt-1 text-xs text-ink-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 border-t border-line-subtle pt-4">
        <a
          href={`mailto:${contactEmail}?subject=${encodeURIComponent(
            'Project inquiry — Fahim.dev'
          )}`}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-[#0f1217] transition hover:brightness-110"
        >
          <Mail className="h-3.5 w-3.5" />
          Email Me
        </a>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-elevated px-4 py-2 text-xs font-medium text-ink-primary transition hover:border-line-hover"
        >
          <Linkedin className="h-3.5 w-3.5" />
          LinkedIn
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-elevated px-4 py-2 text-xs font-medium text-ink-primary transition hover:border-line-hover"
        >
          <Github className="h-3.5 w-3.5" />
          GitHub Profile
        </a>
      </div>
    </div>
  );
}

function DirectoryBody() {
  const fastTravel = useStore3D((s) => s.fastTravel);

  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">
        Pick any zone below to teleport immediately, or click the store floor to walk.
      </p>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {FAST_TRAVEL_ZONES.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => fastTravel(zone.x, zone.z, zone.rotY)}
            className="flex items-center justify-between rounded-xl border border-line-subtle bg-elevated/80 p-3.5 text-left transition hover:border-amber-500/60"
          >
            <div>
              <p className="text-sm font-semibold text-ink-primary">{zone.label}</p>
              <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                Instant Fast Travel
              </p>
            </div>
            <MapPin className="h-4 w-4 shrink-0 text-amber-500" />
          </button>
        ))}
      </div>
    </div>
  );
}

function CheckoutBody({
  initialTab,
  contactEmail,
  linkedinUrl,
  githubUrl,
}: {
  initialTab: 'estimate' | 'receipt';
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}) {
  const [tab, setTab] = useState<'estimate' | 'receipt'>(initialTab);
  const [selectedPkg, setSelectedPkg] = useState<PackageId>('fullstack-mvp');
  const [selectedAddons, setSelectedAddons] = useState<AddonId[]>([]);
  const [urgency, setUrgency] = useState<UrgencyLevel>('standard');
  const [targetStack, setTargetStack] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [estimate, setEstimate] = useState<EstimateResponsePayload | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const toggleAddon = (id: AddonId) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsed = estimateRequestSchema.safeParse({
      packageId: selectedPkg,
      addons: selectedAddons,
      urgency,
      clientNotes,
      targetStack: targetStack.trim() || undefined,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please check the form.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as
        | EstimateResponsePayload
        | { error?: string };

      if (!response.ok) {
        setError('error' in data && data.error ? data.error : 'Unable to generate estimate.');
        return;
      }

      setEstimate(data as EstimateResponsePayload);
    } catch {
      setError('Network error reaching /api/estimate.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const receiptSummaryText = [
    `FAHIM.DEV // DEVELOPER RECEIPT SUMMARY`,
    `Name: ${DEVELOPER_PROFILE.name}`,
    `Role: ${DEVELOPER_PROFILE.role}`,
    `Degree: ${DEVELOPER_PROFILE.degree} (${DEVELOPER_PROFILE.university})`,
    ``,
    `SHIPPED PROJECTS:`,
    ...PROJECTS.map(
      (p) => `- [${p.sku}] ${p.title}: ${p.liveUrl ?? p.githubUrl ?? ''}`
    ),
    ``,
    `SKILLS:`,
    ...TECH_STACK.map((g) => `- ${g.label}: ${g.items.join(', ')}`),
    ``,
    `Email: ${contactEmail}`,
    `LinkedIn: ${linkedinUrl}`,
    `GitHub: ${githubUrl}`,
  ].join('\n');

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-line-subtle pb-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('estimate')}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
              tab === 'estimate'
                ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                : 'border-line-subtle bg-elevated text-ink-muted hover:text-ink-primary'
            )}
          >
            Start a Project (Estimate)
          </button>
          <button
            type="button"
            onClick={() => setTab('receipt')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition',
              tab === 'receipt'
                ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                : 'border-line-subtle bg-elevated text-ink-muted hover:text-ink-primary'
            )}
          >
            <Receipt className="h-3.5 w-3.5" />
            Print Receipt (Resume)
          </button>
        </div>

        <span className="font-mono text-[11px] text-ink-muted">
          Direct &amp; White-Label
        </span>
      </div>

      {tab === 'estimate' ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink-primary">
                Package
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {SERVICE_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkg(pkg.id)}
                    className={cn(
                      'rounded-lg border p-2.5 text-left text-xs transition',
                      selectedPkg === pkg.id
                        ? 'border-amber-500/60 bg-amber-500/15 text-ink-primary'
                        : 'border-line-subtle bg-elevated text-ink-muted hover:text-ink-primary'
                    )}
                  >
                    <span className="block font-semibold">{pkg.title}</span>
                    <span className="text-[11px] opacity-80">{pkg.priceRange}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink-primary">
                Extras
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SCOPE_ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={cn(
                        'flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs transition',
                        active
                          ? 'border-amber-500/60 bg-amber-500/15 text-ink-primary'
                          : 'border-line-subtle bg-elevated text-ink-muted hover:text-ink-primary'
                      )}
                    >
                      <span>{addon.label}</span>
                      <span className="font-mono text-[11px]">+${addon.addedMinUsd}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-ink-primary">
                  Timeline
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setUrgency('standard')}
                    className={cn(
                      'rounded-lg border px-2.5 py-2 text-xs transition',
                      urgency === 'standard'
                        ? 'border-amber-500/60 bg-amber-500/15 text-ink-primary'
                        : 'border-line-subtle bg-elevated text-ink-muted'
                    )}
                  >
                    Normal
                  </button>
                  <button
                    type="button"
                    onClick={() => setUrgency('priority')}
                    className={cn(
                      'rounded-lg border px-2.5 py-2 text-xs transition',
                      urgency === 'priority'
                        ? 'border-amber-500/60 bg-amber-500/15 text-ink-primary'
                        : 'border-line-subtle bg-elevated text-ink-muted'
                    )}
                  >
                    Rush (+25%)
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-stack"
                  className="block text-xs font-medium text-ink-primary"
                >
                  Preferred stack (optional)
                </label>
                <input
                  id="checkout-stack"
                  type="text"
                  maxLength={80}
                  value={targetStack}
                  onChange={(e) => setTargetStack(e.target.value)}
                  placeholder="Next.js + PostgreSQL"
                  className="w-full rounded-lg border border-line-subtle bg-elevated px-3 py-2 text-xs text-ink-primary placeholder:text-ink-muted/60 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="checkout-notes"
                className="block text-xs font-medium text-ink-primary"
              >
                What are you building?
              </label>
              <textarea
                id="checkout-notes"
                rows={3}
                maxLength={600}
                value={clientNotes}
                onChange={(e) => setClientNotes(e.target.value)}
                placeholder="Describe your screens, APIs, or timeline (min 10 chars)..."
                className="w-full rounded-lg border border-line-subtle bg-elevated px-3 py-2 text-xs text-ink-primary placeholder:text-ink-muted/60 focus:border-amber-500 focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-rose-400">
                {error}
              </p>
            )}

            <Button type="submit" isLoading={isSubmitting}>
              <Send className="h-3.5 w-3.5" />
              Generate Estimate
            </Button>
          </form>

          <div className="flex flex-col justify-between rounded-xl border border-line-subtle bg-elevated/70 p-4 lg:col-span-5">
            {!estimate ? (
              <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
                <p className="text-xs text-ink-muted">
                  Submit the form to validate your scope via{' '}
                  <code className="font-mono text-amber-400">POST /api/estimate</code> and
                  generate a project milestone brief.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-ink-muted">{estimate.packageTitle}</p>
                  <p className="text-2xl font-bold text-ink-primary">
                    {formatCurrency(estimate.estimatedMinUsd)} –{' '}
                    {formatCurrency(estimate.estimatedMaxUsd)}
                  </p>
                  <p className="text-xs text-amber-400">{estimate.estimatedTimeline}</p>
                </div>

                <div className="space-y-1.5 border-t border-line-subtle pt-2.5">
                  {estimate.milestones.map((m) => (
                    <div
                      key={m.phase}
                      className="flex justify-between gap-2 text-[11px]"
                    >
                      <span className="text-ink-primary">{m.phase}</span>
                      <span className="shrink-0 font-mono text-ink-muted">
                        {formatCurrency(m.amountMin)}–{formatCurrency(m.amountMax)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-[10px] uppercase text-ink-muted">
                    Project Brief
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(estimate.briefMarkdown)}
                    className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-ink-primary"
                  >
                    {copiedText ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <pre className="custom-scrollbar max-h-28 overflow-auto whitespace-pre-wrap rounded-lg bg-canvas p-2.5 font-mono text-[11px] text-ink-muted">
                  {estimate.briefMarkdown}
                </pre>

                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                    `Project Inquiry: ${estimate.packageTitle}`
                  )}&body=${encodeURIComponent(estimate.briefMarkdown)}`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-semibold text-[#0f1217] transition hover:brightness-110"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send Brief by Email
                </a>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Thermal-receipt-styled developer resume summary */
        <div className="space-y-4">
          <div className="print-receipt mx-auto max-w-lg rounded-xl border border-dashed border-slate-600 bg-[#12161e] p-5 font-mono text-xs text-slate-200">
            <div className="border-b border-dashed border-slate-700 pb-3 text-center">
              <p className="text-sm font-bold tracking-widest text-slate-100">
                FAHIM.DEV // RECEIPT
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {DEVELOPER_PROFILE.name} — {DEVELOPER_PROFILE.role}
              </p>
              <p className="text-[11px] text-amber-400">
                {DEVELOPER_PROFILE.degree} · {DEVELOPER_PROFILE.university}
              </p>
            </div>

            <div className="space-y-1.5 border-b border-dashed border-slate-700 py-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                Shipped Inventory
              </p>
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-slate-100">
                    {proj.sku} · {proj.title}
                  </span>
                  <span className="shrink-0 text-[10px] text-slate-400">
                    {proj.category}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 border-b border-dashed border-slate-700 py-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                Tech Stack
              </p>
              {TECH_STACK.map((g) => (
                <p key={g.label} className="text-[11px] leading-relaxed text-slate-300">
                  <span className="text-slate-100">{g.label}:</span> {g.items.join(', ')}
                </p>
              ))}
            </div>

            <div className="pt-3 text-center text-[11px] text-slate-400">
              <p>DIRECT &amp; WHITE-LABEL ENGAGEMENTS</p>
              <p className="mt-1 text-slate-500">*** THANK YOU FOR VISITING ***</p>
            </div>
          </div>

          <div className="no-print flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-[#0f1217] transition hover:brightness-110"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Receipt
            </button>
            <button
              type="button"
              onClick={() => handleCopy(receiptSummaryText)}
              className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-elevated px-4 py-2 text-xs font-medium text-ink-primary transition hover:border-line-hover"
            >
              {copiedText ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied Summary
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Summary
                </>
              )}
            </button>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-elevated px-4 py-2 text-xs font-medium text-ink-primary transition hover:border-line-hover"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn Profile
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function StoreModals({
  contactEmail,
  linkedinUrl,
  githubUrl,
}: StoreModalsProps) {
  const activeModal = useStore3D((s) => s.activeModal);
  const closeModal = useStore3D((s) => s.closeModal);

  if (!activeModal) return null;

  let title = '';
  let subtitle = '';

  switch (activeModal.type) {
    case 'project': {
      const proj = PROJECTS.find((p) => p.id === activeModal.projectId);
      title = proj?.title ?? 'Project';
      subtitle = proj ? `${proj.sku} · ${proj.category}` : 'Project';
      break;
    }
    case 'skills':
      title = 'Tech Stack Wall';
      subtitle = 'Skills & Tooling';
      break;
    case 'about':
      title = 'About & Experience';
      subtitle = 'West Counter';
      break;
    case 'directory':
      title = 'Store Directory';
      subtitle = 'Fast Travel';
      break;
    case 'checkout':
      title = 'Checkout Counter';
      subtitle = 'Project Estimate & Receipt';
      break;
  }

  return (
    <Modal
      open
      onClose={closeModal}
      title={title}
      subtitle={subtitle}
      maxWidthClass="max-w-3xl"
    >
      {activeModal.type === 'project' && (
        <ProjectInspectBody projectId={activeModal.projectId} />
      )}
      {activeModal.type === 'skills' && (
        <SkillsInspectBody initialIndex={activeModal.groupIndex} />
      )}
      {activeModal.type === 'about' && (
        <AboutInspectBody
          contactEmail={contactEmail}
          linkedinUrl={linkedinUrl}
          githubUrl={githubUrl}
        />
      )}
      {activeModal.type === 'directory' && <DirectoryBody />}
      {activeModal.type === 'checkout' && (
        <CheckoutBody
          initialTab={activeModal.tab}
          contactEmail={contactEmail}
          linkedinUrl={linkedinUrl}
          githubUrl={githubUrl}
        />
      )}
    </Modal>
  );
}
